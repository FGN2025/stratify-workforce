import { AcademyLayout } from '@/components/layout/AcademyLayout';
import { PageHero } from '@/components/marketplace/PageHero';
import { HorizontalCarousel } from '@/components/marketplace/HorizontalCarousel';
import { CourseCard } from '@/components/learn/CourseCard';
import { EnrolledCourses } from '@/components/learn/EnrolledCourses';
import { ExternalResourceCard } from '@/components/marketplace/ExternalResourceCard';
import { useCourses } from '@/hooks/useCourses';
import { useEnrollments } from '@/hooks/useEnrollment';
import { useAuth } from '@/contexts/AuthContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen, GraduationCap, Sparkles, Target, Truck } from 'lucide-react';
import { EventCard } from '@/components/marketplace/EventCard';
import { useSkillsCatalog } from '@/hooks/useSkillsCatalog';
import { getIconByKey } from '@/lib/sim-icons';
import { ATS_RESOURCES } from '@/config/simResources';

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export default function Learn() {
  const { user } = useAuth();
  const { data: courses, isLoading: coursesLoading } = useCourses();
  const { data: enrollments, isLoading: enrollmentsLoading } = useEnrollments();

  const { sections, workOrderCount, courseCount, isLoading: catalogLoading } = useSkillsCatalog();

  const enrolledCourseIds = new Set(enrollments?.map((e) => e.course_id) || []);
  const enrolledCourses = courses?.filter((c) => enrolledCourseIds.has(c.id)) || [];

  return (
    <AcademyLayout>
      <div className="space-y-8">
        {/* Hero Section */}
        <PageHero
          title="Learning Center"
          subtitle="Master new skills through structured courses, simulations, and hands-on training. Earn XP, unlock achievements, and build your Skill Passport."
          locationKey="learn_hero"
        />

        {/* Course Tabs */}
        <div className="container mx-auto px-4">
          <Tabs defaultValue={user ? 'my-courses' : 'catalog'} className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="catalog" className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Skills Catalog
              </TabsTrigger>
              {user && (
                <TabsTrigger value="my-courses" className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4" />
                  My Courses
                </TabsTrigger>
              )}
            </TabsList>

            {/* Skills Catalog: every Work Order and Course, by Industry */}
            <TabsContent value="catalog" className="space-y-8">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="text-sm">
                  {plural(workOrderCount, 'Work Order')} and {plural(courseCount, 'Course')} across{' '}
                  {plural(sections.length, 'industry', 'industries')}
                  {!user && ' — sign in to start one'}
                </span>
              </div>

              {catalogLoading ? (
                <div className="flex gap-4 overflow-hidden">
                  {[...Array(4)].map((_, i) => (
                    <Skeleton key={i} className="h-72 w-[85vw] sm:w-72 lg:w-80 shrink-0 rounded-lg" />
                  ))}
                </div>
              ) : sections.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Nothing in the catalog yet</h3>
                  <p className="text-muted-foreground">
                    Check back soon for new learning opportunities.
                  </p>
                </div>
              ) : (
                sections.map((section) => {
                  const Icon = section.iconKey ? getIconByKey(section.iconKey) : Target;
                  const icon = <Icon className="h-5 w-5" style={section.accentColor ? { color: section.accentColor } : undefined} />;
                  return (
                    <div key={section.key} className="space-y-6" data-testid={`catalog-section-${section.key}`}>
                      {section.workOrders.length > 0 && (
                        <HorizontalCarousel
                          title={section.title}
                          subtitle={plural(section.workOrders.length, 'Work Order')}
                          icon={icon}
                          gridOnDesktop
                        >
                          {section.workOrders.map((wo) => (
                            <div key={wo.id} data-testid="catalog-work-order">
                              <EventCard workOrder={wo} />
                              {wo.courseTitles.length > 0 && (
                                <p className="mt-2 text-xs text-muted-foreground">
                                  Part of <span className="text-foreground">{wo.courseTitles.join(', ')}</span>
                                </p>
                              )}
                            </div>
                          ))}
                        </HorizontalCarousel>
                      )}
                      {section.courses.length > 0 && (
                        <HorizontalCarousel
                          title={`${section.title} Courses`}
                          subtitle={plural(section.courses.length, 'Course')}
                          icon={<BookOpen className="h-5 w-5" />}
                        >
                          {section.courses.map((course) => (
                            <div key={course.id} className="w-[85vw] sm:w-72 lg:w-80 shrink-0 snap-start">
                              <CourseCard course={course} />
                            </div>
                          ))}
                        </HorizontalCarousel>
                      )}
                    </div>
                  );
                })
              )}
            </TabsContent>

            {/* My Courses */}
            {user && (
              <TabsContent value="my-courses">
                <EnrolledCourses
                  courses={enrolledCourses}
                  enrollments={enrollments || []}
                  isLoading={coursesLoading || enrollmentsLoading}
                />
              </TabsContent>
            )}
          </Tabs>
        </div>

        {/* External Training Resources */}
        <div className="container mx-auto px-4">
        <HorizontalCarousel
          title="External Training Resources"
          subtitle="Deep-dive curriculum for American Truck Simulator"
          icon={<Truck className="h-5 w-5" />}
        >
          <div className="w-[85vw] sm:w-72 lg:w-80 shrink-0 snap-start">
            <ExternalResourceCard
              title={ATS_RESOURCES.cdlQuest.title}
              description="Access the full CDL curriculum with structured modules, telemetry labs, and certification tracking"
              href={ATS_RESOURCES.cdlQuest.href}
              icon={<GraduationCap className="h-6 w-6" />}
              ctaLabel="Access Full Curriculum"
              accentColor={ATS_RESOURCES.cdlQuest.accentColor}
            />
          </div>
        </HorizontalCarousel>
        </div>
      </div>
    </AcademyLayout>
  );
}
