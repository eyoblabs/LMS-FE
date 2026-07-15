'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, Star, Users, Clock, BookOpen, CheckCircle, Lock, Play } from 'lucide-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'

interface Lesson {
  id: string
  title: string
  duration: string
  type: 'video' | 'reading' | 'quiz'
  completed: boolean
  locked: boolean
}

interface CourseDetail {
  id: string
  title: string
  description: string
  instructor: string
  rating: number
  students_count: number
  duration: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  category: string
  price: number
  image?: string
  enrolled: boolean
  progress: number
  lessons: Lesson[]
  requirements: string[]
  outcomes: string[]
}

export default function CourseDetailPage() {
  const params = useParams()
  const courseId = params.id as string
  const [course, setCourse] = useState<CourseDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [isEnrolled, setIsEnrolled] = useState(false)

  useEffect(() => {
    // TODO: Fetch course from API
    // GET /api/v1/courses/{courseId}/
    setCourse({
      id: courseId,
      title: 'Introduction to Orthodox Christianity',
      description: 'Learn the fundamentals of Orthodox Christian faith, theology, and practice. This comprehensive course covers the essential doctrines, liturgical traditions, and spiritual disciplines of the Orthodox Church.',
      instructor: 'Dr. Abebe Kassa',
      rating: 4.8,
      students_count: 1240,
      duration: '8 weeks',
      level: 'Beginner',
      category: 'Theology',
      price: 0,
      enrolled: true,
      progress: 65,
      requirements: [
        'Basic understanding of Christianity',
        'Commitment to weekly study',
        'Access to course materials',
      ],
      outcomes: [
        'Understand core Orthodox Christian theology',
        'Learn the structure and meaning of the Divine Liturgy',
        'Develop a deeper spiritual life',
        'Understand Orthodox history and tradition',
        'Engage meaningfully with Orthodox Christian practice',
      ],
      lessons: [
        { id: '1', title: 'What is Orthodoxy?', duration: '15 min', type: 'video', completed: true, locked: false },
        { id: '2', title: 'The Trinity and Christology', duration: '25 min', type: 'video', completed: true, locked: false },
        { id: '3', title: 'Reading: Orthodox Theology', duration: '20 min', type: 'reading', completed: true, locked: false },
        { id: '4', title: 'Quiz: Week 1 Assessment', duration: '30 min', type: 'quiz', completed: true, locked: false },
        { id: '5', title: 'The Role of the Holy Spirit', duration: '20 min', type: 'video', completed: false, locked: false },
        { id: '6', title: 'Theosis: Deification in Orthodoxy', duration: '30 min', type: 'video', completed: false, locked: false },
        { id: '7', title: 'Reading: Patristic Writings', duration: '25 min', type: 'reading', completed: false, locked: true },
        { id: '8', title: 'Quiz: Week 2 Assessment', duration: '30 min', type: 'quiz', completed: false, locked: true },
      ],
    })
    setIsEnrolled(true)
    setLoading(false)
  }, [courseId])

  if (loading) {
    return (
      <div className="flex-1 p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-10 bg-muted rounded w-24" />
          <div className="h-64 bg-muted rounded" />
        </div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="flex-1 p-6 text-center">
        <p className="text-foreground/60">Course not found</p>
      </div>
    )
  }

  const completedLessons = course.lessons.filter((l) => l.completed).length
  const totalLessons = course.lessons.length

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Back Button */}
      <Link href="/dashboard/courses">
        <button className="flex items-center gap-2 text-primary hover:underline text-sm font-medium">
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </button>
      </Link>

      {/* Course Header */}
      <div className="space-y-4">
        {/* Hero Image */}
        <div className="w-full h-80 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center overflow-hidden">
          {course.image ? (
            <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
          ) : (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-blue-500/10 to-green-500/20" />
              <BookOpen className="h-24 w-24 text-primary/40 relative z-10" />
            </>
          )}
        </div>

        {/* Course Info */}
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
              <p className="text-foreground/70 text-base leading-relaxed mb-4">
                {course.description}
              </p>
              <div className="flex items-center gap-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-amber-500 text-amber-500" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-sm text-foreground/60">({course.students_count.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/60">
                  <Clock className="h-5 w-5" />
                  <span>{course.duration}</span>
                </div>
                <div className="text-sm font-semibold px-3 py-1 bg-primary/10 rounded-full text-primary">
                  {course.level}
                </div>
              </div>
            </div>

            {/* Instructor Card */}
            <Card className="p-4 border border-border min-w-64 sticky top-6">
              <p className="text-xs font-medium text-foreground/60 mb-2">Instructor</p>
              <h3 className="font-semibold mb-4">{course.instructor}</h3>

              {isEnrolled ? (
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm font-bold text-primary">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                  <p className="text-xs text-foreground/60">
                    {completedLessons} of {totalLessons} lessons completed
                  </p>
                  <Link href={`/dashboard/courses/${courseId}/learning`}>
                    <Button className="w-full" size="sm">
                      Continue Learning
                    </Button>
                  </Link>
                </div>
              ) : (
                <Button className="w-full">{course.price === 0 ? 'Enroll Now' : `Enroll - ${course.price} ETB`}</Button>
              )}
            </Card>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="lessons">Lessons {isEnrolled && `(${completedLessons}/${totalLessons})`}</TabsTrigger>
          <TabsTrigger value="requirements">Requirements</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-6 border border-border">
              <h3 className="font-semibold text-lg mb-4">Course Outcomes</h3>
              <ul className="space-y-3">
                {course.outcomes.map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/80">{outcome}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 border border-border">
              <h3 className="font-semibold text-lg mb-4">Course Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-border pb-3">
                  <span className="text-sm text-foreground/60">Level</span>
                  <span className="font-semibold">{course.level}</span>
                </div>
                <div className="flex justify-between items-center border-b border-border pb-3">
                  <span className="text-sm text-foreground/60">Duration</span>
                  <span className="font-semibold">{course.duration}</span>
                </div>
                <div className="flex justify-between items-center border-b border-border pb-3">
                  <span className="text-sm text-foreground/60">Students</span>
                  <span className="font-semibold">{course.students_count.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-foreground/60">Price</span>
                  <span className="font-semibold">{course.price === 0 ? 'Free' : `${course.price} ETB`}</span>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Lessons Tab */}
        <TabsContent value="lessons" className="space-y-3">
          <Card className="p-6 border border-border">
            <h3 className="font-semibold text-lg mb-4">Course Curriculum</h3>
            <div className="space-y-2">
              {course.lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors group"
                >
                  <div className="flex items-center gap-3 flex-1">
                    {lesson.locked ? (
                      <Lock className="h-5 w-5 text-foreground/40" />
                    ) : lesson.completed ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <Play className="h-5 w-5 text-primary" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-sm">{lesson.title}</p>
                      <p className="text-xs text-foreground/60">{lesson.type.charAt(0).toUpperCase() + lesson.type.slice(1)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-foreground/60">{lesson.duration}</span>
                    {!lesson.locked && (
                      <Button variant="outline" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        {lesson.completed ? 'Review' : 'Start'}
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Requirements Tab */}
        <TabsContent value="requirements" className="space-y-6">
          <Card className="p-6 border border-border">
            <h3 className="font-semibold text-lg mb-4">Requirements</h3>
            <ul className="space-y-2">
              {course.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm">
                  <span className="font-bold text-primary">{idx + 1}.</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </Card>
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value="reviews" className="space-y-6">
          <Card className="p-6 border border-border">
            <h3 className="font-semibold text-lg mb-4">Student Reviews</h3>
            <div className="space-y-4">
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="border-b border-border pb-4 last:border-b-0">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < 4 ? 'fill-amber-500 text-amber-500' : 'text-foreground/30'}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-semibold">Excellent course</span>
                  </div>
                  <p className="text-sm text-foreground/70">
                    This course has significantly deepened my understanding of Orthodox theology. Highly recommended for anyone seeking to learn.
                  </p>
                  <p className="text-xs text-foreground/60 mt-2">John Doe • 2 weeks ago</p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
