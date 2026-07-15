'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  BookOpen, Clock, Target, TrendingUp, Play, CheckCircle2, Lock, 
  Star, Users, FileText, MessageSquare, Award, Calendar, AlertCircle,
  ArrowRight, Flame, Trophy
} from 'lucide-react'
import Link from 'next/link'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const learningData = [
  { date: 'Mon', hours: 1.2 },
  { date: 'Tue', hours: 2.1 },
  { date: 'Wed', hours: 1.5 },
  { date: 'Thu', hours: 2.8 },
  { date: 'Fri', hours: 3.2 },
  { date: 'Sat', hours: 2.5 },
  { date: 'Sun', hours: 1.8 },
]

const courseProgressData = [
  { name: 'Scripture', progress: 75 },
  { name: 'Liturgy', progress: 60 },
  { name: 'Church History', progress: 45 },
  { name: 'Theology', progress: 80 },
]

const enrolledCourses = [
  {
    id: 1,
    title: 'New Testament Foundations',
    instructor: 'Dr. Abraham',
    progress: 75,
    lessons: 24,
    completed: 18,
    category: 'Scripture',
  },
  {
    id: 2,
    title: 'Ethiopian Liturgy Essentials',
    instructor: 'Fr. Tekle',
    progress: 60,
    lessons: 20,
    completed: 12,
    category: 'Liturgy',
  },
  {
    id: 3,
    title: 'Church History Overview',
    instructor: 'Prof. Elias',
    progress: 45,
    lessons: 30,
    completed: 13,
    category: 'History',
  },
]

const recentAssignments = [
  { id: 1, title: 'Gospel of Matthew - Chapter 5', course: 'Scripture', dueDate: 'Today', status: 'pending' },
  { id: 2, title: 'Liturgical Response Analysis', course: 'Liturgy', dueDate: 'Tomorrow', status: 'pending' },
  { id: 3, title: 'Council of Nicaea Essay', course: 'History', dueDate: '2 days', status: 'completed' },
]

const upcomingSessions = [
  { id: 1, title: 'Live Session: Deep Dive into Psalms', teacher: 'Dr. Abraham', time: 'Today 3:00 PM', type: 'Gubae' },
  { id: 2, title: 'Q&A: Liturgical Questions', teacher: 'Fr. Tekle', time: 'Tomorrow 5:00 PM', type: 'Gubae' },
]

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, Learner!</h1>
          <p className="text-foreground/60">Keep up your learning streak and reach your goals</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className="flex items-center gap-1 justify-center text-2xl font-bold text-orange-500">
              <Flame className="w-6 h-6" />
              12
            </div>
            <p className="text-xs text-foreground/60">Day Streak</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">2,450</div>
            <p className="text-xs text-foreground/60">XP Points</p>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-background/50 border border-border">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="learning">Learning</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
          <TabsTrigger value="sessions">Live Sessions</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-8">
          {/* Quick Stats Grid */}
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: BookOpen, label: 'Active Courses', value: '3', color: 'text-blue-500' },
              { icon: Target, label: 'Learning Goal', value: '60 min/day', color: 'text-[#d9a441]' },
              { icon: TrendingUp, label: 'Avg. Progress', value: '60%', color: 'text-green-500' },
              { icon: Award, label: 'Certificates', value: '2', color: 'text-purple-500' },
            ].map(({ icon: Icon, label, value, color }, i) => (
              <Card key={i} className="p-6 border-border hover:border-[#d9a441]/50 transition-all duration-300 hover:shadow-lg group">
                <div className="flex items-start justify-between mb-4">
                  <Icon className={`w-8 h-8 ${color}`} />
                  <div className="text-2xl font-bold group-hover:scale-110 transition-transform">{value}</div>
                </div>
                <p className="text-sm text-foreground/60">{label}</p>
              </Card>
            ))}
          </div>

          {/* Analytics Row */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Learning Activity Chart */}
            <Card className="p-6 border-border">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#d9a441]" />
                Weekly Learning Activity
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={learningData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
                  <YAxis stroke="rgba(255,255,255,0.5)" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(217,164,65,0.5)' }}
                    formatter={(value) => `${value}h`}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="hours" 
                    stroke="#d9a441" 
                    strokeWidth={2}
                    dot={{ fill: '#d9a441' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            {/* Course Progress Chart */}
            <Card className="p-6 border-border">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#d9a441]" />
                Course Progress
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={courseProgressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
                  <YAxis stroke="rgba(255,255,255,0.5)" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(217,164,65,0.5)' }}
                    formatter={(value) => `${value}%`}
                  />
                  <Bar dataKey="progress" fill="#d9a441" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Recommended Courses */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Recommended For You</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { title: 'Old Testament Wisdom Books', level: 'Beginner', students: '2.3K' },
                { title: 'Advanced Theology', level: 'Advanced', students: '450' },
                { title: 'Amharic Language Basics', level: 'Beginner', students: '1.8K' },
              ].map((course, i) => (
                <Card key={i} className="p-6 border-border hover:border-[#d9a441] transition-all duration-300 group cursor-pointer">
                  <div className="aspect-video bg-gradient-to-br from-[#d9a441]/20 to-blue-500/20 rounded-lg mb-4 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <BookOpen className="w-8 h-8 text-[#d9a441]/50" />
                  </div>
                  <h4 className="font-semibold mb-2">{course.title}</h4>
                  <div className="flex items-center justify-between text-xs text-foreground/60 mb-3">
                    <span>{course.level}</span>
                    <span>{course.students} students</span>
                  </div>
                  <Button size="sm" variant="outline" className="w-full">
                    Explore
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Learning Tab */}
        <TabsContent value="learning" className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">My Active Courses</h3>
            <div className="space-y-4">
              {enrolledCourses.map((course) => (
                <Card key={course.id} className="p-6 border-border hover:border-[#d9a441]/50 transition-all duration-300 hover:shadow-lg group">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-lg">{course.title}</h4>
                          <p className="text-sm text-foreground/60">{course.instructor}</p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-[#d9a441]/10 text-[#d9a441] text-xs font-medium">
                          {course.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-foreground/60">
                        <span>Lesson {course.completed}/{course.lessons}</span>
                        <span>•</span>
                        <span>{course.lessons - course.completed} remaining</span>
                      </div>
                    </div>
                    <div className="space-y-3 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Progress</span>
                          <span className="text-sm font-bold text-[#d9a441]">{course.progress}%</span>
                        </div>
                        <div className="h-2 bg-border rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#d9a441] to-[#c89a2e] transition-all duration-500"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                      <Link href={`/dashboard/courses/${course.id}/learning`}>
                        <Button size="sm" className="w-full bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground">
                          <Play className="w-4 h-4 mr-2" />
                          Continue Learning
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Assignments Tab */}
        <TabsContent value="assignments" className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">My Assignments</h3>
              <Link href="/dashboard/assignments">
                <Button variant="outline" size="sm">
                  View All
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="space-y-3">
              {recentAssignments.map((assignment) => (
                <Card key={assignment.id} className={`p-4 border-2 transition-all duration-300 hover:shadow-lg cursor-pointer ${
                  assignment.status === 'completed'
                    ? 'border-green-500/30 bg-green-500/5'
                    : 'border-border hover:border-[#d9a441]/50'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {assignment.status === 'completed' ? (
                        <CheckCircle2 className="w-6 h-6 text-green-500" />
                      ) : (
                        <FileText className="w-6 h-6 text-[#d9a441]" />
                      )}
                      <div>
                        <p className="font-medium">{assignment.title}</p>
                        <p className="text-xs text-foreground/60">{assignment.course}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium text-foreground/60">{assignment.dueDate}</p>
                      <span className={`inline-block px-2 py-1 rounded text-xs font-semibold mt-1 ${
                        assignment.status === 'completed'
                          ? 'bg-green-500/10 text-green-500'
                          : 'bg-[#d9a441]/10 text-[#d9a441]'
                      }`}>
                        {assignment.status === 'completed' ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Submit Assignment CTA */}
            <Card className="p-6 border-2 border-[#d9a441]/30 bg-[#d9a441]/5 space-y-4">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-[#d9a441] flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">Submit Your Work</h4>
                  <p className="text-sm text-foreground/70">Have an assignment ready? Submit it now and get feedback from your instructors.</p>
                </div>
              </div>
              <Link href="/dashboard/assignments/submit">
                <Button className="w-full bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground">
                  Submit Assignment
                </Button>
              </Link>
            </Card>
          </div>
        </TabsContent>

        {/* Live Sessions Tab */}
        <TabsContent value="sessions" className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Upcoming Live Sessions (Gubae)</h3>
            
            {upcomingSessions.map((session) => (
              <Card key={session.id} className="p-6 border-border hover:border-[#d9a441]/50 transition-all duration-300 hover:shadow-lg">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{session.title}</h4>
                    <div className="flex items-center gap-4 text-sm text-foreground/60">
                      <span>🎥 {session.type}</span>
                      <span>•</span>
                      <span>👨‍🏫 {session.teacher}</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-500 text-sm font-medium">
                    {session.time}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="border-border">
                    Add to Calendar
                    <Calendar className="w-4 h-4 ml-2" />
                  </Button>
                  <Button className="bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground">
                    Join Session
                    <Play className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            ))}

            {/* Schedule Your Own Session */}
            <Card className="p-6 border-2 border-dashed border-border hover:border-[#d9a441]/50 transition-all duration-300 flex flex-col items-center justify-center text-center py-12">
              <Users className="w-12 h-12 text-[#d9a441]/50 mb-4" />
              <h4 className="font-semibold mb-2">Want a Private Session?</h4>
              <p className="text-sm text-foreground/60 mb-4">Request a one-on-one session with your instructor</p>
              <Button variant="outline">Request Session</Button>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
