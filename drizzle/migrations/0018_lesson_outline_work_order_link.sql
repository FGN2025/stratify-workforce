GRANT SELECT (work_order_id) ON public.lessons TO anon;

CREATE OR REPLACE VIEW public.public_lesson_outlines
WITH (security_barrier = true, security_invoker = true) AS
SELECT l.id,
       l.module_id,
       m.course_id,
       l.title,
       l.lesson_type,
       l.xp_reward,
       l.order_index,
       l.work_order_id
FROM public.lessons l
JOIN public.modules m ON m.id = l.module_id
JOIN public.courses c ON c.id = m.course_id
WHERE c.is_published = true;