'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Clock, BookOpen, CheckCircle, Star } from 'lucide-react'
import Link from 'next/link'

interface EnrolledCourse {
  id: string
  title: string
  instructor: string
  progress: number
  lessons_completed: number
  total_lessons: number
  status: 'in-progress' | 'completed' | 'not-started'
  rating?: number
  image?: string
  daysRemaining?: number
}

export default function MyCoursesPage() {
  const [courses, setCourses] = useState<EnrolledCourse[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Fetch enrolled courses from API
    // GET /api/v1/courses/my/
    setCourses([
      {
        id: '1',
        title: 'Introduction to Orthodox Christianity',
        instructor: 'Dr. Abebe Kassa',
        progress: 65,
        lessons_completed: 13,
        total_lessons: 20,
        status: 'in-progress',
        daysRemaining: 14,
      },
      {
        id: '2',
        title: 'Liturgical Studies: The Divine Liturgy',
        instructor: 'Fr. Michael Tadesse',
        progress: 100,
        lessons_completed: 20,
        total_lessons: 20,
        status: 'completed',
        rating: 4.8,
      },
      {
        id: '3',
        title: 'Biblical Greek Fundamentals',
        instructor: 'Dr. Yohannes Solomon',
        progress: 5,
        lessons_completed: 1,
        total_lessons: 20,
        status: 'not-started',
      },
      {
        id: '4',
        title: 'Church History: Early Christianity to Present',
        instructor: 'Prof. Almaz Negash',
        progress: 45,
        lessons_completed: 9,
        total_lessons: 20,
        status: 'in-progress',
        daysRemaining: 28,
      },
      {
        id: '5',
        title: 'Scripture Study: The Four Gospels',
        instructor: 'Dr. Abebe Kassa',
        progress: 100,
        lessons_completed: 28,
        total_lessons: 28,
        status: 'completed',
        rating: 4.9,
      },
    ])
    setLoading(false)
  }, [])

  const inProgressCourses = courses.filter((c) => c.status === 'in-progress')
  const completedCourses = courses.filter((c) => c.status === 'completed')
  const notStartedCourses = courses.filter((c) => c.status === 'not-started')

  if (loading) {
    return (
      <div className="flex-1 p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-12 bg-muted rounded w-48" />
          <div className="grid gap-6 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-64 bg-muted rounded" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
        <p className="text-foreground/60">
          Manage and continue your learning journey
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="p-4 border border-border">
          <p className="text-xs font-medium text-foreground/60 mb-1">Total Enrolled</p>
          <p className="text-2xl font-bold">{courses.length}</p>
        </Card>
        <Card className="p-4 border border-border">
          <p className="text-xs font-medium text-foreground/60 mb-1">In Progress</p>
          <p className="text-2xl font-bold">{inProgressCourses.length}</p>
        </Card>
        <Card className="p-4 border border-border">
          <p className="text-xs font-medium text-foreground/60 mb-1">Completed</p>
          <p className="text-2xl font-bold">{completedCourses.length}</p>
        </Card>
        <Card className="p-4 border border-border">
          <p className="text-xs font-medium text-foreground/60 mb-1">Not Started</p>
          <p className="text-2xl font-bold">{notStartedCourses.length}</p>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="in-progress" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="in-progress">
            In Progress ({inProgressCourses.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedCourses.length})
          </TabsTrigger>
          <TabsTrigger value="not-started">
            Not Started ({notStartedCourses.length})
          </TabsTrigger>
        </TabsList>

        {/* In Progress Tab */}
        <TabsContent value="in-progress" className="space-y-4">
          {inProgressCourses.length === 0 ? (
            <Card className="p-12 border border-border text-center">
              <BookOpen className="h-12 w-12 mx-auto mb-4 text-foreground/30" />
              <p className="text-foreground/60">No courses in progress</p>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {inProgressCourses.map((course) => (
                <Card
                  key={course.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow border border-border flex flex-col"
                >
                  {/* Course Image Placeholder */}
                  <div className="w-full h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-blue-500/10 to-green-500/20" />
                    <BookOpen className="h-12 w-12 text-primary/40 relative z-10" />
                  </div>

                  <div className="p-5 space-y-4 flex-1 flex flex-col">
                    <div className="flex-1">
                      <h3 className="font-semibold line-clamp-2">{course.title}</h3>
                      <p className="text-xs text-foreground/60 mt-1">{course.instructor}</p>
                    </div>

                    <div className="space-y-2 border-t border-border pt-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium">Progress</span>
                        <span className="text-foreground/60">
                          {course.lessons_completed}/{course.total_lessons}
                        </span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                      <div className="flex items-center justify-between text-xs text-foreground/60">
                        <span>{course.progress}% complete</span>
                        {course.daysRemaining && (
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {course.daysRemaining}d left
                          </span>
                        )}
                      </div>
                    </div>

                    <Link href={`/dashboard/courses/${course.id}/learning`}>
                      <Button className="w-full" size="sm">
                        Continue
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Completed Tab */}
        <TabsContent value="completed" className="space-y-4">
          {completedCourses.length === 0 ? (
            <Card className="p-12 border border-border text-center">
              <CheckCircle className="h-12 w-12 mx-auto mb-4 text-foreground/30" />
              <p className="text-foreground/60">No completed courses yet</p>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {completedCourses.map((course) => (
                <Card
                  key={course.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow border border-border flex flex-col"
                >
                  {/* Course Image Placeholder */}
                  <div className="w-full h-40 bg-gradient-to-br from-green-500/20 to-green-500/5 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 via-emerald-500/10 to-teal-500/20" />
                    <CheckCircle className="h-12 w-12 text-green-600 relative z-10" />
                  </div>

                  <div className="p-5 space-y-4 flex-1 flex flex-col">
                    <div className="flex-1">
                      <h3 className="font-semibold line-clamp-2">{course.title}</h3>
                      <p className="text-xs text-foreground/60 mt-1">{course.instructor}</p>
                    </div>

                    <div className="space-y-2 border-t border-border pt-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium">Certificate Earned</span>
                        {course.rating && (
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                            <span className="text-xs font-semibold">{course.rating}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <Link href={`/dashboard/courses/${course.id}`}>
                      <Button variant="outline" className="w-full" size="sm">
                        View Course
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Not Started Tab */}
        <TabsContent value="not-started" className="space-y-4">
          {notStartedCourses.length === 0 ? (
            <Card className="p-12 border border-border text-center">
              <BookOpen className="h-12 w-12 mx-auto mb-4 text-foreground/30" />
              <p className="text-foreground/60">All courses started</p>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {notStartedCourses.map((course) => (
                <Card
                  key={course.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow border border-border flex flex-col"
                >
                  {/* Course Image Placeholder */}
                  <div className="w-full h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-500/20 via-slate-500/10 to-gray-500/20" />
                    <BookOpen className="h-12 w-12 text-foreground/40 relative z-10" />
                  </div>

                  <div className="p-5 space-y-4 flex-1 flex flex-col">
                    <div className="flex-1">
                      <h3 className="font-semibold line-clamp-2">{course.title}</h3>
                      <p className="text-xs text-foreground/60 mt-1">{course.instructor}</p>
                    </div>

                    <div className="space-y-2 border-t border-border pt-3">
                      <p className="text-xs text-foreground/60">Ready to start learning?</p>
                    </div>

                    <Link href={`/dashboard/courses/${course.id}/learning`}>
                      <Button className="w-full" size="sm">
                        Get Started
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
