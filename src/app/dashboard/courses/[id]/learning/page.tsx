'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, ArrowRight, CheckCircle, Play, FileText, MessageSquare, BookOpen } from 'lucide-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'

interface Lesson {
  id: string
  title: string
  duration: string
  type: 'video' | 'reading' | 'quiz'
  completed: boolean
  content?: string
  videoUrl?: string
}

export default function CourseLearningPage() {
  const params = useParams()
  const courseId = params.id as string
  const [currentLessonId, setCurrentLessonId] = useState<string>('1')
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Fetch lessons from API
    // GET /api/v1/courses/{courseId}/lessons/
    setLessons([
      { id: '1', title: 'What is Orthodoxy?', duration: '15 min', type: 'video', completed: true, videoUrl: 'https://example.com/video1' },
      { id: '2', title: 'The Trinity and Christology', duration: '25 min', type: 'video', completed: true, videoUrl: 'https://example.com/video2' },
      { id: '3', title: 'Reading: Orthodox Theology', duration: '20 min', type: 'reading', completed: true, content: 'Orthodoxy is...' },
      { id: '4', title: 'Quiz: Week 1 Assessment', duration: '30 min', type: 'quiz', completed: true },
      { id: '5', title: 'The Role of the Holy Spirit', duration: '20 min', type: 'video', completed: false },
      { id: '6', title: 'Theosis: Deification in Orthodoxy', duration: '30 min', type: 'video', completed: false },
    ])
    setLoading(false)
  }, [courseId])

  const currentLesson = lessons.find((l) => l.id === currentLessonId)
  const currentIndex = lessons.findIndex((l) => l.id === currentLessonId)
  const completedCount = lessons.filter((l) => l.completed).length

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentLessonId(lessons[currentIndex - 1].id)
      window.scrollTo(0, 0)
    }
  }

  const handleNext = () => {
    if (currentIndex < lessons.length - 1) {
      setCurrentLessonId(lessons[currentIndex + 1].id)
      window.scrollTo(0, 0)
    }
  }

  const handleMarkComplete = () => {
    // TODO: Mark lesson as complete via API
    // POST /api/v1/courses/{courseId}/lessons/{lessonId}/complete/
    if (currentLesson) {
      setLessons(
        lessons.map((l) =>
          l.id === currentLessonId ? { ...l, completed: true } : l
        )
      )
    }
  }

  if (loading) {
    return (
      <div className="flex-1 p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-10 bg-muted rounded w-32" />
          <div className="h-96 bg-muted rounded" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 p-6">
      <Link href={`/dashboard/courses/${courseId}`}>
        <button className="flex items-center gap-2 text-primary hover:underline text-sm font-medium mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Course
        </button>
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {currentLesson && (
            <>
              {/* Lesson Video/Content */}
              <Card className="border border-border overflow-hidden">
                {currentLesson.type === 'video' ? (
                  <div className="w-full bg-black/10 aspect-video flex items-center justify-center">
                    <div className="flex flex-col items-center gap-3">
                      <Play className="h-16 w-16 text-primary/50" />
                      <p className="text-sm text-foreground/60">Video Player</p>
                      <p className="text-xs text-foreground/40">{currentLesson.duration}</p>
                    </div>
                  </div>
                ) : currentLesson.type === 'reading' ? (
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-foreground/60 mb-4">
                      <FileText className="h-4 w-4" />
                      <span className="text-sm">Reading Material</span>
                    </div>
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <p className="text-foreground/80 leading-relaxed">
                        Orthodox Christianity represents a distinct tradition within Christian faith, maintaining direct continuity with the apostolic church and early Christian practices. The Orthodox Church, often referred to as the Eastern Orthodox Church, traces its heritage back to Jerusalem and developed its theological and liturgical traditions through the first seven ecumenical councils.
                      </p>
                      <p className="text-foreground/80 leading-relaxed mt-4">
                        The central focus of Orthodox theology is theosis or deification, the understanding that through Christ, humanity is called to participate in the divine life. This ancient concept, rooted in the works of the Church Fathers, emphasizes that God became human so that humans might become divine—not in essence, but by participation in God's energies.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-foreground/60 mb-4">
                      <BookOpen className="h-4 w-4" />
                      <span className="text-sm">Quiz Assessment</span>
                    </div>
                    <div className="space-y-3">
                      {Array.from({ length: 4 }).map((_, idx) => (
                        <div key={idx} className="p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                          <label className="flex items-center gap-3">
                            <input type="radio" name="quiz" className="cursor-pointer" />
                            <span className="text-sm">Quiz option {idx + 1}</span>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>

              {/* Lesson Info */}
              <Card className="p-6 border border-border">
                <h2 className="text-2xl font-bold mb-2">{currentLesson.title}</h2>
                <div className="flex items-center gap-4 text-sm text-foreground/60 mb-6">
                  <span>{currentLesson.duration}</span>
                  <span>•</span>
                  <span className="capitalize">{currentLesson.type}</span>
                  {currentLesson.completed && (
                    <>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-green-600">
                        <CheckCircle className="h-4 w-4" />
                        Completed
                      </span>
                    </>
                  )}
                </div>

                {!currentLesson.completed && (
                  <Button onClick={handleMarkComplete} className="w-full mb-6">
                    Mark as Complete
                  </Button>
                )}

                {/* Lesson Description */}
                <div className="prose prose-sm dark:prose-invert max-w-none text-foreground/80">
                  <p>
                    In this lesson, we explore the fundamental concepts and beliefs that define Orthodox Christianity. You will learn about the historical development of the Orthodox Church, its theological principles, and the practices that characterize Orthodox Christian life.
                  </p>
                </div>
              </Card>

              {/* Navigation */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentIndex === 0}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={currentIndex === lessons.length - 1}
                  className="flex items-center gap-2 ml-auto"
                >
                  Next
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Progress */}
          <Card className="p-6 border border-border sticky top-6">
            <h3 className="font-semibold mb-3">Course Progress</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-2 text-sm">
                  <span className="text-foreground/60">Completed</span>
                  <span className="font-semibold">{completedCount}/{lessons.length}</span>
                </div>
                <Progress value={(completedCount / lessons.length) * 100} className="h-2" />
              </div>
              <p className="text-xs text-foreground/60">
                {Math.round((completedCount / lessons.length) * 100)}% complete
              </p>
            </div>
          </Card>

          {/* Lessons List */}
          <Card className="p-6 border border-border">
            <h3 className="font-semibold mb-3">Curriculum</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {lessons.map((lesson, idx) => (
                <button
                  key={lesson.id}
                  onClick={() => setCurrentLessonId(lesson.id)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    currentLessonId === lesson.id
                      ? 'bg-primary/10 border border-primary'
                      : 'border border-border hover:bg-muted/50'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {lesson.completed ? (
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    ) : (
                      <div className="h-4 w-4 border-2 border-foreground/30 rounded mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold line-clamp-2">{lesson.title}</p>
                      <p className="text-xs text-foreground/60 mt-1">{lesson.duration}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Support */}
          <Card className="p-6 border border-border">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Need Help?
            </h3>
            <Button variant="outline" className="w-full text-sm">
              Ask in Forum
            </Button>
            <Button variant="outline" className="w-full text-sm mt-2">
              Contact Instructor
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
