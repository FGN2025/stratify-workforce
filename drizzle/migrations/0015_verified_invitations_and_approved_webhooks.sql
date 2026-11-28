CREATE OR REPLACE FUNCTION public.handle_invitation_on_signup()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_invitation public.user_invitations%ROWTYPE;
BEGIN
  -- Auto-confirmed signup is not mailbox proof. Only an invited account's
  -- subsequent Auth-verified confirmation can consume a pending invitation.
  IF TG_OP <> 'UPDATE' THEN RETURN NEW; END IF;
  IF OLD.email_confirmed_at IS NOT NULL OR NEW.email_confirmed_at IS NULL
     OR OLD.invited_at IS NULL OR NEW.invited_at IS DISTINCT FROM OLD.invited_at
     OR lower(NEW.email) IS DISTINCT FROM lower(OLD.email) THEN RETURN NEW; END IF;
  SELECT * INTO v_invitation FROM public.user_invitations
  WHERE lower(email) = lower(NEW.email) AND status = 'pending' AND expires_at > now()
  ORDER BY created_at LIMIT 1 FOR UPDATE;
  IF NOT FOUND THEN RETURN NEW; END IF;
  INSERT INTO public.user_roles(user_id, role) VALUES(NEW.id, v_invitation.role)
    ON CONFLICT(user_id, role) DO NOTHING;
  UPDATE public.user_invitations SET status = 'accepted', accepted_at = now() WHERE id = v_invitation.id;
  IF v_invitation.tenant_id IS NOT NULL THEN
    UPDATE public.profiles SET tenant_id = v_invitation.tenant_id WHERE id = NEW.id;
  END IF;
  IF v_invitation.username IS NOT NULL THEN
    UPDATE public.profiles SET username = v_invitation.username WHERE id = NEW.id AND username IS NULL;
  END IF;
  RETURN NEW;
END $$;
CREATE OR REPLACE TRIGGER on_auth_user_verified_invitation
AFTER UPDATE OF email_confirmed_at ON auth.users FOR EACH ROW
EXECUTE FUNCTION public.handle_invitation_on_signup();

ALTER TABLE public.webhook_subscriptions ADD COLUMN IF NOT EXISTS approved_url text;
ALTER TABLE public.webhook_subscriptions ADD COLUMN IF NOT EXISTS approved_by uuid;
ALTER TABLE public.webhook_subscriptions ADD COLUMN IF NOT EXISTS approved_at timestamptz;
CREATE OR REPLACE FUNCTION public.guard_webhook_destination_approval()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE platform_admin boolean := public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'admin');
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF (NEW.approved_url IS NOT NULL OR NEW.approved_by IS NOT NULL OR NEW.approved_at IS NOT NULL) AND NOT platform_admin THEN
      RAISE EXCEPTION 'Platform administrator approval required' USING ERRCODE = '42501';
    END IF;
  ELSIF (NEW.approved_url IS DISTINCT FROM OLD.approved_url OR NEW.approved_by IS DISTINCT FROM OLD.approved_by OR NEW.approved_at IS DISTINCT FROM OLD.approved_at)
    AND (NEW.approved_url IS NOT NULL OR NEW.approved_by IS NOT NULL OR NEW.approved_at IS NOT NULL) AND NOT platform_admin THEN
    RAISE EXCEPTION 'Platform administrator approval required' USING ERRCODE = '42501';
  END IF;
  IF TG_OP = 'UPDATE' AND NEW.webhook_url IS DISTINCT FROM OLD.webhook_url THEN
    NEW.approved_url := NULL; NEW.approved_by := NULL; NEW.approved_at := NULL; NEW.is_active := false;
  END IF;
  IF NEW.approved_url IS NOT NULL AND (NEW.approved_url IS DISTINCT FROM NEW.webhook_url
      OR NEW.approved_by IS NULL OR NEW.approved_at IS NULL
      OR NEW.webhook_url !~ '^https://[A-Za-z][A-Za-z0-9-]*(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}(:443)?(/[^[:space:]]*)?$'
      OR NEW.webhook_url ~* '^https://[^/]*(\.(local|internal|localhost|test|invalid))(:443)?(/|$)') THEN
    RAISE EXCEPTION 'A public secure destination and exact approval are required' USING ERRCODE = '22023';
  END IF;
  IF NEW.is_active AND (NEW.approved_url IS DISTINCT FROM NEW.webhook_url OR NEW.approved_by IS NULL OR NEW.approved_at IS NULL) THEN
    RAISE EXCEPTION 'Approve this destination before activating it' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END $$;
CREATE OR REPLACE TRIGGER guard_webhook_destination_approval BEFORE INSERT OR UPDATE ON public.webhook_subscriptions
FOR EACH ROW EXECUTE FUNCTION public.guard_webhook_destination_approval();

CREATE OR REPLACE FUNCTION public.approve_webhook_destination(p_subscription_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT (public.has_role(auth.uid(), 'super_admin') OR public.has_role(auth.uid(), 'admin')) THEN
    RAISE EXCEPTION 'Platform administrator approval required' USING ERRCODE = '42501';
  END IF;
  UPDATE public.webhook_subscriptions SET approved_url = webhook_url, approved_by = auth.uid(), approved_at = now(), is_active = true, updated_at = now()
  WHERE id = p_subscription_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'Subscription not found' USING ERRCODE = 'P0002'; END IF;
END $$;
REVOKE ALL ON FUNCTION public.approve_webhook_destination(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.approve_webhook_destination(uuid) TO authenticated;
REVOKE ALL ON FUNCTION public.handle_invitation_on_signup() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.guard_webhook_destination_approval() FROM PUBLIC, anon, authenticated;