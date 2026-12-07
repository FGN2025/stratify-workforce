import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkOrders } from '@/hooks/useWorkOrders';
import { useCourses } from '@/hooks/useCourses';
import { useSimCategories } from '@/hooks/useSimCategories';
import { buildCatalogSections, type CatalogCourseLink } from '@/lib/skillsCatalog';

interface RawLinks {
  lessonLinks: { course_id: string; work_order_id: string }[];
  bundleLinks: CatalogCourseLink[];
}

/** Every active Work Order and published Course, grouped by Industry. Works signed out. */
export function useSkillsCatalog() {
  const { user, session, isLoading: authLoading } = useAuth();
  const { data: workOrders = [], isLoading: loadingWorkOrders } = useWorkOrders('all');
  const { data: courses = [], isLoading: loadingCourses } = useCourses();
  const { data: industries = [], isLoading: loadingIndustries } = useSimCategories();

  const { data: rawLinks } = useQuery({
    queryKey: ['skills-catalog-links', session?.access_token ? user?.id : 'anon'],
    enabled: !authLoading,
    staleTime: 5 * 60 * 1000,
    queryFn: async (): Promise<RawLinks> => {
      // Visitor-safe outline view; link rows are optional detail, so a refusal never blocks the catalog.
      const outlines = await (supabase.from('public_lesson_outlines') as unknown as {
        select: (c: string) => { not: (col: string, op: string, v: null) => Promise<{ data: { course_id: string; work_order_id: string }[] | null }> };
      }).select('course_id, work_order_id').not('work_order_id', 'is', null);

      let bundleLinks: CatalogCourseLink[] = [];
      if (user) {
        const [{ data: bundleRows }, { data: bundles }] = await Promise.all([
          supabase.from('scorm_course_work_orders').select('course_id, work_order_id'),
          supabase.from('scorm_courses').select('id, title').eq('is_published', true),
        ]);
        const titles = new Map((bundles ?? []).map((b) => [b.id, b.title]));
        bundleLinks = (bundleRows ?? [])
          .filter((r) => titles.has(r.course_id))
          .map((r) => ({ workOrderId: r.work_order_id, courseTitle: titles.get(r.course_id) as string }));
      }
      return { lessonLinks: outlines.data ?? [], bundleLinks };
    },
  });

  const sections = useMemo(() => {
    const courseTitles = new Map(courses.map((c) => [c.id, c.title]));
    const links: CatalogCourseLink[] = [
      ...(rawLinks?.lessonLinks ?? [])
        .filter((l) => courseTitles.has(l.course_id))
        .map((l) => ({ workOrderId: l.work_order_id, courseTitle: courseTitles.get(l.course_id) as string })),
      ...(rawLinks?.bundleLinks ?? []),
    ];
    return buildCatalogSections({ workOrders, courses, industries, links });
  }, [workOrders, courses, industries, rawLinks]);

  return {
    sections,
    workOrderCount: workOrders.length,
    courseCount: courses.length,
    isLoading: loadingWorkOrders || loadingCourses || loadingIndustries,
  };
}
