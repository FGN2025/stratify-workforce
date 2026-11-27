import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from '@/hooks/use-toast';
import { createOpaquePassportSlug } from '@/lib/passport-sharing';
import { Copy, Check, RefreshCw, Shield, Lock } from 'lucide-react';

export interface PassportSharingState {
  id: string;
  is_public: boolean;
  allow_recruiter_messages: boolean;
  public_url_slug: string | null;
}

export function PassportSharingCard() {
  const { user, session } = useAuth();
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  const queryKey = ['skill-passport-sharing', user?.id, session?.access_token];

  const { data: passport, isLoading } = useQuery<PassportSharingState | null>({
    queryKey,
    queryFn: async () => {
      if (!user?.id) return null;
      const { data, error } = await supabase
        .from('skill_passport')
        .select('id, is_public, allow_recruiter_messages, public_url_slug')
        .eq('user_id', user.id)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id && !!session?.access_token,
  });

  const ensurePassportId = async (): Promise<string> => {
    if (passport?.id) return passport.id;
    if (!user?.id) throw new Error('Not signed in');
    const { data, error } = await supabase.rpc('ensure_skill_passport', { p_user_id: user.id });
    if (error || !data) throw error ?? new Error('Could not initialize Skill Passport');
    return data as string;
  };

  const refreshState = async () => {
    await queryClient.invalidateQueries({ queryKey: ['skill-passport-sharing', user?.id] });
  };

  const handleSharingToggle = async (nextShared: boolean) => {
    if (!user?.id || saving) return;
    setSaving(true);
    try {
      const passportId = await ensurePassportId();
      const update = nextShared
        ? { is_public: true, public_url_slug: createOpaquePassportSlug() }
        : { is_public: false, allow_recruiter_messages: false, public_url_slug: null };

      const { error } = await supabase
        .from('skill_passport')
        .update(update)
        .eq('id', passportId);
      if (error) throw error;

      await refreshState();
      toast({
        title: nextShared ? 'Sharing turned on' : 'Sharing turned off',
        description: nextShared
          ? 'Your private link is ready. Only people you send it to can open your record.'
          : 'Your link has been blocked and recruiter messages are off.',
      });
    } catch {
      toast({ title: 'Could not update sharing', description: 'Please try again.', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const handleMessagingToggle = async (nextAllow: boolean) => {
    if (!user?.id || !passport?.id || !passport.is_public || saving) return;
    setSaving(true);
    try {
      const { error } = await supabase
        .from('skill_passport')
        .update({ allow_recruiter_messages: nextAllow })
        .eq('id', passport.id);
      if (error) throw error;

      await refreshState();
    } catch {
      toast({ title: 'Could not update messaging setting', description: 'Please try again.', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const shareUrl =
    passport?.is_public && passport.public_url_slug
      ? `${window.location.origin}/passport/${passport.public_url_slug}`
      : null;

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast({ title: 'Link copied. Only people you send it to can see your record.' });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: 'Could not copy link', description: 'Copy the link directly from the field.', variant: 'destructive' });
    }
  };

  const handleMakeNewLink = async () => {
    if (!user?.id || !passport?.id || !passport.is_public || saving) return;
    setSaving(true);
    try {
      const nextSlug = createOpaquePassportSlug();
      const { error } = await supabase
        .from('skill_passport')
        .update({ public_url_slug: nextSlug })
        .eq('id', passport.id);
      if (error) throw error;

      await refreshState();
      toast({ title: 'New link created', description: 'Your previous link no longer works.' });
    } catch {
      toast({ title: 'Could not create a new link', description: 'Please try again.', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) {
    return <Skeleton className="h-44 w-full rounded-xl" />;
  }

  const isShared = Boolean(passport?.is_public);
  const allowMessages = Boolean(passport?.is_public && passport?.allow_recruiter_messages);

  return (
    <section className="glass-card p-6 space-y-5" aria-label="Recruiter sharing settings">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            {isShared ? <Shield className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
          </div>
          <div>
            <h2 className="text-lg font-display font-bold uppercase tracking-wide">
              SimRecruiter Sharing
            </h2>
            <p className="text-xs text-muted-foreground">
              Your record stays private until you turn sharing on.
            </p>
          </div>
        </div>
        <Badge variant={isShared ? 'default' : 'secondary'}>
          {isShared ? 'Shared via private link' : 'Private'}
        </Badge>
      </div>

      <div className="space-y-4 border-t border-border/60 pt-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <Label htmlFor="share-simrecruiter-switch" className="text-sm font-medium cursor-pointer">
              Show my record to recruiters on SimRecruiter
            </Label>
            <p className="text-xs text-muted-foreground">
              Only people you send your private link to can see your verified results. Turning this off blocks the link immediately.
            </p>
          </div>
          <Switch
            id="share-simrecruiter-switch"
            checked={isShared}
            disabled={saving}
            onCheckedChange={handleSharingToggle}
            aria-label="Show my record to recruiters on SimRecruiter"
          />
        </div>

        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <Label
              htmlFor="allow-recruiter-messages-switch"
              className={`text-sm font-medium ${isShared ? 'cursor-pointer' : 'text-muted-foreground cursor-not-allowed'}`}
            >
              Let recruiters message me
            </Label>
            <p className="text-xs text-muted-foreground">
              {isShared
                ? 'Your email address stays hidden unless you choose to reply.'
                : 'Turn on record sharing first to allow recruiter messages.'}
            </p>
          </div>
          <Switch
            id="allow-recruiter-messages-switch"
            checked={allowMessages}
            disabled={!isShared || saving}
            onCheckedChange={handleMessagingToggle}
            aria-label="Let recruiters message me"
          />
        </div>
      </div>

      {shareUrl && (
        <div className="rounded-lg border border-border/70 bg-muted/30 p-4 space-y-3">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Private record link
          </p>
          <div
            data-testid="private-share-link"
            className="rounded-md border border-border bg-background/80 px-3 py-2 font-mono text-xs text-foreground break-all select-all"
          >
            {shareUrl}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" size="sm" onClick={handleCopyLink} disabled={saving} className="gap-1.5">
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              Copy link
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={handleMakeNewLink}
              disabled={saving}
              className="gap-1.5"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${saving ? 'animate-spin' : ''}`} />
              Make a new link
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}