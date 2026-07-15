'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  BookOpen, Users, BarChart3, MessageSquare, FileText, Clock,
  Plus, Eye, Edit, Trash2, CheckCircle, AlertCircle, TrendingUp,
  Play, GraduationCap, PlusCircle, Calendar
} from 'lucide-react'
import Link from 'next/link'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const teacherStats = [
  { icon: BookOpen, label: 'Published Courses', value: '5', color: 'text-blue-500' },
  { icon: Users, label: 'Total Students', value: '342', color: 'text-green-500' },
  { icon: FileText, label: 'Pending Assignments', value: '23', color: 'text-orange-500' },
  { icon: TrendingUp, label: 'Avg. Rating', value: '4.8★', color: 'text-[#d9a441]' },
]

const studentEngagementData = [
  { week: 'Week 1', engaged: 280, inactive: 62 },
  { week: 'Week 2', engaged: 290, inactive: 52 },
  { week: 'Week 3', engaged: 310, inactive: 32 },
  { week: 'Week 4', engaged: 330, inactive: 12 },
]

const enrollmentByCategory = [
  { name: 'Scripture', value: 120, color: '#d9a441' },
  { name: 'Liturgy', value: 95, color: '#3b82f6' },
  { name: 'History', value: 78, color: '#10b981' },
  { name: 'Theology', value: 49, color: '#8b5cf6' },
]

const publishedCourses = [
  {
    id: 1,
    title: 'New Testament Foundations',
    students: 120,
    rating: 4.9,
    reviews: 45,
    status: 'published',
    lessons: 24,
    avgCompletion: 72,
  },
  {
    id: 2,
    title: 'Ethiopian Liturgy Essentials',
    students: 95,
    rating: 4.8,
    reviews: 32,
    status: 'published',
    lessons: 20,
    avgCompletion: 65,
  },
  {
    id: 3,
    title: 'Advanced Theology - Draft',
    students: 0,
    rating: 0,
    reviews: 0,
    status: 'draft',
    lessons: 15,
    avgCompletion: 0,
  },
]

const pendingSubmissions = [
  { id: 1, studentName: 'John Doe', course: 'Scripture', assignment: 'Gospel Analysis', submitted: '2 hours ago', status: 'submitted' },
  { id: 2, studentName: 'Jane Smith', course: 'Liturgy', assignment: 'Liturgical Response', submitted: '4 hours ago', status: 'submitted' },
  { id: 3, studentName: 'Mike Johnson', course: 'History', assignment: 'Council Essay', submitted: '1 day ago', status: 'reviewing' },
]

const upcomingSessions = [
  { id: 1, title: 'Deep Dive: Psalms Study', time: 'Today 3:00 PM', students: 28, type: 'Gubae' },
  { id: 2, title: 'Q&A Session', time: 'Tomorrow 5:00 PM', students: 15, type: 'Gubae' },
]

export default function TeacherDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
          <p className="text-foreground/60">Manage your courses and engage with students</p>
        </div>
        <Link href="/dashboard/teacher/create-course">
          <Button className="bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground">
            <Plus className="w-4 h-4 mr-2" />
            Create Course
          </Button>
        </Link>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-background/50 border border-border">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="submissions">Submissions</TabsTrigger>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-8">
          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-4">
            {teacherStats.map(({ icon: Icon, label, value, color }, i) => (
              <Card key={i} className="p-6 border-border hover:border-[#d9a441]/50 transition-all duration-300 hover:shadow-lg group">
                <div className="flex items-start justify-between mb-4">
                  <Icon className={`w-8 h-8 ${color}`} />
                  <div className="text-2xl font-bold group-hover:scale-110 transition-transform">{value}</div>
                </div>
                <p className="text-sm text-foreground/60">{label}</p>
              </Card>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Student Engagement */}
            <Card className="p-6 border-border">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#d9a441]" />
                Student Engagement Over Time
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={studentEngagementData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="week" stroke="rgba(255,255,255,0.5)" />
                  <YAxis stroke="rgba(255,255,255,0.5)" />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(217,164,65,0.5)' }} />
                  <Line type="monotone" dataKey="engaged" stroke="#d9a441" strokeWidth={2} dot={{ fill: '#d9a441' }} />
                  <Line type="monotone" dataKey="inactive" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444' }} />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            {/* Enrollment by Category */}
            <Card className="p-6 border-border">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#d9a441]" />
                Enrollment by Category
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={enrollmentByCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {enrollmentByCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { title: 'Create New Course', desc: 'Start building your next course', icon: PlusCircle },
              { title: 'Schedule Session', desc: 'Schedule a live Gubae session', icon: Calendar },
              { title: 'View Reports', desc: 'Check detailed analytics', icon: BarChart3 },
            ].map(({ title, desc, icon: Icon }, i) => (
              <Card key={i} className="p-6 border-border hover:border-[#d9a441] transition-all duration-300 cursor-pointer group">
                <Icon className="w-8 h-8 text-[#d9a441] mb-3 group-hover:scale-110 transition-transform" />
                <h4 className="font-semibold mb-1">{title}</h4>
                <p className="text-sm text-foreground/60">{desc}</p>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Courses Tab */}
        <TabsContent value="courses" className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">My Courses</h3>
              <Link href="/dashboard/teacher/create-course">
                <Button size="sm" className="bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground">
                  <Plus className="w-4 h-4 mr-2" />
                  New Course
                </Button>
              </Link>
            </div>

            <div className="space-y-4">
              {publishedCourses.map((course) => (
                <Card key={course.id} className="p-6 border-border hover:border-[#d9a441]/50 transition-all duration-300 hover:shadow-lg">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold text-lg">{course.title}</h4>
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              course.status === 'published'
                                ? 'bg-green-500/10 text-green-500'
                                : 'bg-orange-500/10 text-orange-500'
                            }`}>
                              {course.status === 'published' ? 'Published' : 'Draft'}
                            </span>
                          </div>
                          <p className="text-sm text-foreground/60">{course.lessons} lessons</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div>
                          <span className="font-bold text-lg">{course.students}</span>
                          <p className="text-foreground/60">Students</p>
                        </div>
                        <div>
                          <span className="font-bold text-lg text-[#d9a441]">{course.rating}★</span>
                          <p className="text-foreground/60">{course.reviews} reviews</p>
                        </div>
                        <div>
                          <span className="font-bold text-lg">{course.avgCompletion}%</span>
                          <p className="text-foreground/60">Avg. Completion</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 justify-between md:items-end">
                      <div className="flex gap-2 md:ml-auto">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Link href={`/dashboard/teacher/courses/${course.id}/edit`}>
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Button size="sm" variant="outline" className="hover:border-red-500/50 hover:text-red-500">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      {course.status === 'published' && (
                        <Link href={`/dashboard/teacher/courses/${course.id}`} className="md:w-auto">
                          <Button size="sm" className="bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground w-full md:w-auto">
                            Manage Course
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Submissions Tab */}
        <TabsContent value="submissions" className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Student Submissions</h3>
            
            <div className="space-y-3">
              {pendingSubmissions.map((submission) => (
                <Card key={submission.id} className="p-4 border-border hover:border-[#d9a441]/50 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d9a441]/20 to-blue-500/20 flex items-center justify-center">
                        <Users className="w-6 h-6 text-[#d9a441]" />
                      </div>
                      <div>
                        <p className="font-medium">{submission.studentName}</p>
                        <p className="text-xs text-foreground/60">{submission.assignment} • {submission.course}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-foreground/60">{submission.submitted}</p>
                      <Button size="sm" className="mt-2 bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground">
                        Review
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Sessions Tab */}
        <TabsContent value="sessions" className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Upcoming Live Sessions</h3>
              <Button size="sm" className="bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Schedule Session
              </Button>
            </div>

            {upcomingSessions.map((session) => (
              <Card key={session.id} className="p-6 border-border hover:border-[#d9a441]/50 transition-all duration-300">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-2">{session.title}</h4>
                    <div className="flex items-center gap-4 text-sm text-foreground/60 mb-4">
                      <span>🎥 {session.type}</span>
                      <span>•</span>
                      <span>{session.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#d9a441]" />
                      <span className="text-sm">{session.students} students registered</span>
                    </div>
                  </div>
                  <div className="flex gap-2 md:justify-end">
                    <Button variant="outline">Reschedule</Button>
                    <Button className="bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground">
                      <Play className="w-4 h-4 mr-2" />
                      Start Session
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <Card className="p-6 border-border">
            <h3 className="font-semibold mb-4">Course Performance Metrics</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <p className="text-sm text-foreground/60">Total Enrollments</p>
                <p className="text-3xl font-bold">342</p>
                <p className="text-xs text-green-500">+12% from last month</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-foreground/60">Average Completion Rate</p>
                <p className="text-3xl font-bold">68%</p>
                <p className="text-xs text-green-500">+5% from last month</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-foreground/60">Average Rating</p>
                <p className="text-3xl font-bold">4.85★</p>
                <p className="text-xs text-green-500">Excellent</p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
