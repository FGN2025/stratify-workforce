// Shared grouping for the Skills Catalog and the Work Orders page, so both
// always list the same set: every active Work Order exactly once, by Industry.
import { getFullGameName } from '@/lib/passport-sharing';

export interface CatalogIndustry {
  key: string;
  title: string;
  subtitle?: string | null;
  icon_key?: string | null;
  accent_color?: string | null;
  default_game_titles: string[];
}

export interface CatalogWorkOrderInput {
  id: string;
  game_title: string;
  category_key?: string | null;
}

export interface CatalogCourseInput {
  id: string;
  title: string;
  game_title?: string | null;
}

export interface CatalogCourseLink {
  workOrderId: string;
  courseTitle: string;
}

export interface CatalogSection<W extends CatalogWorkOrderInput, C extends CatalogCourseInput> {
  key: string;
  title: string;
  subtitle: string | null;
  iconKey: string | null;
  accentColor: string | null;
  workOrders: (W & { courseTitles: string[] })[];
  courses: C[];
}

export const GENERAL_SECTION_KEY = 'general';

function industryKeyFor(
  item: { game_title?: string | null; category_key?: string | null },
  industries: CatalogIndustry[],
): string | null {
  if (item.category_key && industries.some((i) => i.key === item.category_key)) return item.category_key;
  if (!item.game_title) return null;
  return industries.find((i) => i.default_game_titles.includes(item.game_title as string))?.key ?? `game:${item.game_title}`;
}

export function buildCatalogSections<W extends CatalogWorkOrderInput, C extends CatalogCourseInput>(input: {
  workOrders: W[];
  courses: C[];
  industries: CatalogIndustry[];
  links: CatalogCourseLink[];
}): CatalogSection<W, C>[] {
  const { workOrders, courses, industries, links } = input;

  const titlesByWorkOrder = new Map<string, string[]>();
  for (const link of links) {
    const list = titlesByWorkOrder.get(link.workOrderId) ?? [];
    if (!list.includes(link.courseTitle)) list.push(link.courseTitle);
    titlesByWorkOrder.set(link.workOrderId, list);
  }

  const sections = new Map<string, CatalogSection<W, C>>();
  const ensure = (key: string, gameTitle?: string | null) => {
    let section = sections.get(key);
    if (!section) {
      const industry = industries.find((i) => i.key === key);
      section = {
        key,
        title: industry?.title
          ?? (key === GENERAL_SECTION_KEY ? 'Across industries' : getFullGameName(gameTitle) ?? 'Other'),
        subtitle: industry?.subtitle ?? null,
        iconKey: industry?.icon_key ?? null,
        accentColor: industry?.accent_color ?? null,
        workOrders: [],
        courses: [],
      };
      sections.set(key, section);
    }
    return section;
  };

  const seen = new Set<string>();
  for (const wo of workOrders) {
    if (seen.has(wo.id)) continue;
    seen.add(wo.id);
    const key = industryKeyFor(wo, industries) ?? GENERAL_SECTION_KEY;
    ensure(key, wo.game_title).workOrders.push({ ...wo, courseTitles: titlesByWorkOrder.get(wo.id) ?? [] });
  }
  for (const course of courses) {
    const key = industryKeyFor({ game_title: course.game_title }, industries) ?? GENERAL_SECTION_KEY;
    ensure(key, course.game_title).courses.push(course);
  }

  // Industries in their configured order, then simulators with no industry, then general.
  const order = (key: string) => {
    const idx = industries.findIndex((i) => i.key === key);
    if (idx >= 0) return idx;
    return key === GENERAL_SECTION_KEY ? industries.length + 1 : industries.length;
  };
  return [...sections.values()].sort((a, b) => order(a.key) - order(b.key) || a.title.localeCompare(b.title));
}
