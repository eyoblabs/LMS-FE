'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Users, BookOpen, Activity, BarChart3, AlertTriangle, CheckCircle,
  Clock, TrendingUp, Lock, Edit, Trash2, Eye, Filter, Search,
  Plus, Settings, Database, LogOut
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

const adminStats = [
  { icon: Users, label: 'Total Users', value: '1,234', change: '+8.2%', color: 'text-blue-500' },
  { icon: BookOpen, label: 'Active Courses', value: '48', change: '+2', color: 'text-green-500' },
  { icon: Activity, label: 'Daily Active Users', value: '342', change: '+12.5%', color: 'text-[#d9a441]' },
  { icon: TrendingUp, label: 'Revenue', value: '$12.5K', change: '+18%', color: 'text-purple-500' },
]

const platformActivityData = [
  { time: '12 AM', users: 120, courses: 45, submissions: 32 },
  { time: '6 AM', users: 180, courses: 52, submissions: 48 },
  { time: '12 PM', users: 420, courses: 78, submissions: 95 },
  { time: '6 PM', users: 650, courses: 95, submissions: 142 },
  { time: '12 AM', users: 380, courses: 65, submissions: 78 },
]

const recentUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'student', joined: '2 days ago', status: 'active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'teacher', joined: '5 days ago', status: 'active' },
  { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'student', joined: '1 week ago', status: 'inactive' },
  { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', role: 'teacher', joined: '2 weeks ago', status: 'active' },
]

const courseReviewQueue = [
  { id: 1, title: 'New Testament Advanced', teacher: 'Dr. Abraham', status: 'pending', submitted: '3 days ago', quality: 'high' },
  { id: 2, title: 'Ethiopian Languages', teacher: 'Prof. Tekle', status: 'pending', submitted: '5 days ago', quality: 'medium' },
  { id: 3, title: 'Church Theology', teacher: 'Fr. Elias', status: 'approved', submitted: '1 week ago', quality: 'high' },
]

const flaggedContent = [
  { id: 1, type: 'forum_post', user: 'John Doe', content: 'Inappropriate forum post', reports: 3, date: '2 hours ago' },
  { id: 2, type: 'comment', user: 'Jane Smith', content: 'Offensive comment on course', reports: 2, date: '4 hours ago' },
  { id: 3, type: 'assignment', user: 'Mike Johnson', content: 'Potential plagiarism detected', reports: 1, date: '1 day ago' },
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-foreground/60">Platform management and analytics</p>
        </div>
        <Button variant="outline" className="border-border">
          <Settings className="w-4 h-4 mr-2" />
          System Settings
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-6 bg-background/50 border border-border">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="moderation">Moderation</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-8">
          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-4">
            {adminStats.map(({ icon: Icon, label, value, change, color }, i) => (
              <Card key={i} className="p-6 border-border hover:border-[#d9a441]/50 transition-all duration-300 hover:shadow-lg group">
                <div className="flex items-start justify-between mb-4">
                  <Icon className={`w-8 h-8 ${color}`} />
                  <span className="text-xs font-semibold text-green-500 px-2 py-1 rounded-full bg-green-500/10">
                    {change}
                  </span>
                </div>
                <p className="text-2xl font-bold mb-1">{value}</p>
                <p className="text-sm text-foreground/60">{label}</p>
              </Card>
            ))}
          </div>

          {/* Platform Activity Chart */}
          <Card className="p-6 border-border">
            <h3 className="font-semibold mb-4">Platform Activity (24h)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={platformActivityData}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d9a441" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#d9a441" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(217,164,65,0.5)' }} />
                <Area type="monotone" dataKey="users" stroke="#d9a441" fillOpacity={1} fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { title: 'Create Admin', desc: 'Add new admin user', icon: Plus },
              { title: 'System Health', desc: 'Check server status', icon: Activity },
              { title: 'Backups', desc: 'View database backups', icon: Database },
            ].map(({ title, desc, icon: Icon }, i) => (
              <Card key={i} className="p-6 border-border hover:border-[#d9a441] transition-all duration-300 cursor-pointer group">
                <Icon className="w-8 h-8 text-[#d9a441] mb-3 group-hover:scale-110 transition-transform" />
                <h4 className="font-semibold mb-1">{title}</h4>
                <p className="text-sm text-foreground/60">{desc}</p>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-4 h-4 text-foreground/50" />
                <Input
                  placeholder="Search users..."
                  className="pl-10 bg-background/50 border-border"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" className="border-border">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>

            <div className="space-y-3">
              {recentUsers.map((user) => (
                <Card key={user.id} className="p-4 border-border hover:border-[#d9a441]/50 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d9a441]/20 to-blue-500/20 flex items-center justify-center font-bold text-[#d9a441]">
                        {user.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{user.name}</p>
                        <p className="text-xs text-foreground/60">{user.email}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.role === 'teacher'
                          ? 'bg-blue-500/10 text-blue-500'
                          : 'bg-green-500/10 text-green-500'
                      }`}>
                        {user.role}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-right">
                      <div>
                        <p className="text-xs text-foreground/60">{user.joined}</p>
                        <span className={`inline-block px-2 py-1 rounded text-xs font-semibold mt-1 ${
                          user.status === 'active'
                            ? 'bg-green-500/10 text-green-500'
                            : 'bg-gray-500/10 text-gray-500'
                        }`}>
                          {user.status}
                        </span>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="hover:border-red-500/50 hover:text-red-500">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Courses Tab */}
        <TabsContent value="courses" className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Course Review Queue</h3>
              <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-500 text-sm font-semibold">
                2 pending
              </span>
            </div>

            <div className="space-y-3">
              {courseReviewQueue.map((course) => (
                <Card key={course.id} className="p-6 border-border hover:border-[#d9a441]/50 transition-all duration-300">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-lg mb-2">{course.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-foreground/60 mb-4">
                        <span>👨‍🏫 {course.teacher}</span>
                        <span>•</span>
                        <span>Submitted {course.submitted}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          course.status === 'approved'
                            ? 'bg-green-500/10 text-green-500'
                            : 'bg-orange-500/10 text-orange-500'
                        }`}>
                          {course.status === 'approved' ? 'Approved' : 'Pending Review'}
                        </span>
                        <span className="px-2 py-1 rounded text-xs font-semibold bg-[#d9a441]/10 text-[#d9a441]">
                          Quality: {course.quality}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2 md:justify-end md:items-center">
                      <Button variant="outline">Preview</Button>
                      {course.status === 'pending' && (
                        <>
                          <Button variant="outline" className="hover:border-red-500/50 hover:text-red-500">
                            Reject
                          </Button>
                          <Button className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Moderation Tab */}
        <TabsContent value="moderation" className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Flagged Content</h3>
              <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-500 text-sm font-semibold">
                3 reports
              </span>
            </div>

            <div className="space-y-3">
              {flaggedContent.map((item) => (
                <Card key={item.id} className="p-6 border-2 border-red-500/30 bg-red-500/5 hover:border-red-500/50 transition-all duration-300">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-start gap-3 mb-3">
                        <AlertTriangle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-semibold">{item.content}</p>
                          <p className="text-sm text-foreground/60 mt-1">
                            Reported by: {item.user} • {item.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="px-2 py-1 rounded bg-red-500/10 text-red-500 font-semibold">
                          {item.type}
                        </span>
                        <span className="px-2 py-1 rounded bg-orange-500/10 text-orange-500 font-semibold">
                          {item.reports} reports
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2 md:justify-end md:items-center">
                      <Button variant="outline">Review</Button>
                      <Button variant="outline" className="hover:border-red-500/50 hover:text-red-500">
                        Remove
                      </Button>
                      <Button className="bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground">
                        Take Action
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 border-border">
              <p className="text-sm text-foreground/60 mb-2">Platform Revenue</p>
              <p className="text-3xl font-bold mb-2">$42.5K</p>
              <p className="text-xs text-green-500">+24% vs last month</p>
            </Card>
            <Card className="p-6 border-border">
              <p className="text-sm text-foreground/60 mb-2">Avg. Completion Rate</p>
              <p className="text-3xl font-bold mb-2">68%</p>
              <p className="text-xs text-green-500">+8% vs last month</p>
            </Card>
            <Card className="p-6 border-border">
              <p className="text-sm text-foreground/60 mb-2">User Retention</p>
              <p className="text-3xl font-bold mb-2">76%</p>
              <p className="text-xs text-green-500">+12% vs last month</p>
            </Card>
          </div>
        </TabsContent>

        {/* System Tab */}
        <TabsContent value="system" className="space-y-6">
          <Card className="p-8 border-border space-y-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">System Configuration</h3>
              
              {[
                { label: 'Database Status', value: 'Healthy', status: 'online' },
                { label: 'API Server', value: 'Running', status: 'online' },
                { label: 'Cache Server', value: 'Active', status: 'online' },
                { label: 'Email Service', value: 'Configured', status: 'online' },
              ].map(({ label, value, status }, i) => (
                <div key={i} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <span className="font-medium">{label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-foreground/60">{value}</span>
                    <div className={`w-3 h-3 rounded-full ${status === 'online' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-6 space-y-4">
              <h3 className="font-semibold">Danger Zone</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <Button variant="outline" className="border-orange-500/50 hover:border-orange-500 hover:text-orange-500">
                  <Database className="w-4 h-4 mr-2" />
                  Create Backup
                </Button>
                <Button variant="outline" className="border-red-500/50 hover:border-red-500 hover:text-red-500">
                  Clear Cache
                </Button>
                <Button variant="outline" className="border-red-500/50 hover:border-red-500 hover:text-red-500">
                  Restart Services
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
