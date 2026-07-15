'use client'

import { useEffect, useState } from 'react'
import { BookOpen, Clock, Trophy, TrendingUp } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/app/stores/authStore'
import { Progress } from '@/components/ui/progress'
import Link from 'next/link'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

interface CourseProgress {
  id: string
  title: string
  progress: number
  lessons_completed: number
  total_lessons: number
  instructor: string
  image?: string
}

export default function DashboardPage() {
  const { user } = useAuthStore()
  const [courses, setCourses] = useState<CourseProgress[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Fetch courses from API
    // For now, show placeholder data
    setCourses([
      {
        id: '1',
        title: 'Introduction to Orthodox Christianity',
        progress: 65,
        lessons_completed: 13,
        total_lessons: 20,
        instructor: 'Dr. Abebe',
      },
      {
        id: '2',
        title: 'Liturgical Studies',
        progress: 45,
        lessons_completed: 9,
        total_lessons: 20,
        instructor: 'Fr. Michael',
      },
      {
        id: '3',
        title: 'Biblical Greek Fundamentals',
        progress: 80,
        lessons_completed: 16,
        total_lessons: 20,
        instructor: 'Dr. Yohannes',
      },
    ])
    setLoading(false)
  }, [])

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Welcome Section */}
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {user?.name?.split(' ')[0]}!
        </h1>
        <p className="text-foreground/60">
          Here&apos;s what&apos;s happening with your learning journey
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="p-6 border border-border">
          <div className="flex items-center justify-between space-y-2">
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground/60">Active Courses</p>
              <p className="text-2xl font-bold">3</p>
            </div>
            <div className="p-3 bg-primary/10 rounded-lg">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border border-border">
          <div className="flex items-center justify-between space-y-2">
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground/60">Hours Learned</p>
              <p className="text-2xl font-bold">24.5</p>
            </div>
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <Clock className="h-5 w-5 text-blue-500" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border border-border">
          <div className="flex items-center justify-between space-y-2">
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground/60">Certificates</p>
              <p className="text-2xl font-bold">2</p>
            </div>
            <div className="p-3 bg-amber-500/10 rounded-lg">
              <Trophy className="h-5 w-5 text-amber-500" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border border-border">
          <div className="flex items-center justify-between space-y-2">
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground/60">This Week</p>
              <p className="text-2xl font-bold">+2.3h</p>
            </div>
            <div className="p-3 bg-green-500/10 rounded-lg">
              <TrendingUp className="h-5 w-5 text-green-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Learning Progress Chart */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6 border border-border">
          <h3 className="text-lg font-semibold mb-4">Learning Progress by Course</h3>
          <div className="flex items-center justify-center h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={courses}
                  dataKey="progress"
                  nameKey="title"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ title, progress }) => `${title.substring(0, 15)}... ${progress}%`}
                >
                  {courses.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={['#d9a441', '#3b82f6', '#10b981'][index % 3]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6 border border-border">
          <h3 className="text-lg font-semibold mb-4">Weekly Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Study Time This Week</p>
                <p className="text-2xl font-bold">2h 15m</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-foreground/60">vs last week</p>
                <p className="text-sm font-semibold text-green-600">+45 min</p>
              </div>
            </div>
            <div className="pt-4 border-t border-border space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>Monday</span>
                <span className="font-semibold">35 min</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Wednesday</span>
                <span className="font-semibold">50 min</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Friday</span>
                <span className="font-semibold">50 min</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Current Courses Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Continue Learning</h2>
          <Link href="/dashboard/courses">
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Link key={course.id} href={`/dashboard/courses/${course.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer border border-border h-full">
                {/* Course Image Placeholder */}
                <div className="w-full h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <BookOpen className="h-16 w-16 text-primary/40" />
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold line-clamp-2">{course.title}</h3>
                    <p className="text-sm text-foreground/60 mt-1">{course.instructor}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium">Progress</span>
                      <span className="text-foreground/60">
                        {course.lessons_completed}/{course.total_lessons} lessons
                      </span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                    <span className="text-xs font-medium text-primary">
                      {course.progress}% Complete
                    </span>
                  </div>

                  <Button className="w-full" size="sm">
                    Continue Learning
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Links Section */}
      <div>
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link href="/dashboard/courses">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer border border-border">
              <BookOpen className="h-8 w-8 mx-auto mb-2 text-primary" />
              <h3 className="font-semibold mb-1">Browse Courses</h3>
              <p className="text-xs text-foreground/60">Find new courses to learn</p>
            </Card>
          </Link>

          <Link href="/dashboard/assignments">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer border border-border">
              <div className="h-8 w-8 mx-auto mb-2 rounded-full bg-blue-500/10 flex items-center justify-center">
                <span className="text-blue-500 font-bold">✓</span>
              </div>
              <h3 className="font-semibold mb-1">My Assignments</h3>
              <p className="text-xs text-foreground/60">View your pending work</p>
            </Card>
          </Link>

          <Link href="/dashboard/forums">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer border border-border">
              <div className="h-8 w-8 mx-auto mb-2 rounded-full bg-green-500/10 flex items-center justify-center">
                <span className="text-green-500 font-bold">💬</span>
              </div>
              <h3 className="font-semibold mb-1">Discussion Forums</h3>
              <p className="text-xs text-foreground/60">Join community discussions</p>
            </Card>
          </Link>

          <Link href="/dashboard/certificates">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer border border-border">
              <div className="h-8 w-8 mx-auto mb-2 rounded-full bg-amber-500/10 flex items-center justify-center">
                <span className="text-amber-500 font-bold">🏆</span>
              </div>
              <h3 className="font-semibold mb-1">My Certificates</h3>
              <p className="text-xs text-foreground/60">View your achievements</p>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
