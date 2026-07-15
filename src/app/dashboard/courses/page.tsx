'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Filter, Star, Users, Clock, BookOpen } from 'lucide-react'
import Link from 'next/link'

interface Course {
  id: string
  title: string
  description: string
  instructor: string
  rating: number
  students_count: number
  duration: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  price: number
  image?: string
  category: string
}

export default function CourseCatalogPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(true)

  const categories = ['All', 'Scripture', 'Liturgy', 'Church History', 'Theology', 'Languages']

  useEffect(() => {
    // TODO: Fetch courses from API
    // GET /api/v1/courses/
    setCourses([
      {
        id: '1',
        title: 'Introduction to Orthodox Christianity',
        description: 'Learn the fundamentals of Orthodox Christian faith, theology, and practice. Perfect for beginners.',
        instructor: 'Dr. Abebe Kassa',
        rating: 4.8,
        students_count: 1240,
        duration: '8 weeks',
        level: 'Beginner',
        price: 0,
        category: 'Theology',
      },
      {
        id: '2',
        title: 'Liturgical Studies: The Divine Liturgy',
        description: 'Deep dive into the structure, history, and theology of the Orthodox Divine Liturgy.',
        instructor: 'Fr. Michael Tadesse',
        rating: 4.9,
        students_count: 890,
        duration: '10 weeks',
        level: 'Intermediate',
        price: 0,
        category: 'Liturgy',
      },
      {
        id: '3',
        title: 'Biblical Greek Fundamentals',
        description: 'Master biblical Greek language to understand the New Testament in its original language.',
        instructor: 'Dr. Yohannes Solomon',
        rating: 4.7,
        students_count: 456,
        duration: '12 weeks',
        level: 'Intermediate',
        price: 0,
        category: 'Languages',
      },
      {
        id: '4',
        title: 'Church History: Early Christianity to Present',
        description: 'Comprehensive overview of Christian history from the apostolic age to the modern era.',
        instructor: 'Prof. Almaz Negash',
        rating: 4.6,
        students_count: 1100,
        duration: '12 weeks',
        level: 'Intermediate',
        price: 0,
        category: 'Church History',
      },
      {
        id: '5',
        title: 'Scripture Study: The Four Gospels',
        description: 'In-depth analysis of Matthew, Mark, Luke, and John with historical and theological context.',
        instructor: 'Dr. Abebe Kassa',
        rating: 4.9,
        students_count: 2100,
        duration: '14 weeks',
        level: 'Advanced',
        price: 0,
        category: 'Scripture',
      },
      {
        id: '6',
        title: 'Amharic Language for Religious Studies',
        description: 'Learn Amharic language with focus on religious texts and liturgical use.',
        instructor: 'Dr. Hiwot Tesfaye',
        rating: 4.5,
        students_count: 680,
        duration: '8 weeks',
        level: 'Beginner',
        price: 0,
        category: 'Languages',
      },
    ])
    setFilteredCourses(courses)
    setLoading(false)
  }, [])

  useEffect(() => {
    let results = courses

    // Filter by search query
    if (searchQuery.trim()) {
      results = results.filter(
        (course) =>
          course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      results = results.filter((course) => course.category === selectedCategory)
    }

    setFilteredCourses(results)
  }, [searchQuery, selectedCategory, courses])

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Browse Courses</h1>
          <p className="text-foreground/60 mt-1">
            Discover a wide range of courses to enhance your learning
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-2 bg-input rounded-lg px-3 py-2 border border-border">
          <Search className="h-4 w-4 text-foreground/60" />
          <Input
            placeholder="Search courses by title, instructor, or topic..."
            className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-foreground hover:bg-muted/80'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Results Info */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-foreground/60">
          Showing <span className="font-semibold">{filteredCourses.length}</span> course
          {filteredCourses.length !== 1 ? 's' : ''}
        </p>
        <button className="flex items-center gap-2 text-sm font-medium text-primary hover:underline">
          <Filter className="h-4 w-4" />
          Advanced Filters
        </button>
      </div>

      {/* Courses Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course) => (
          <Link key={course.id} href={`/dashboard/courses/${course.id}`}>
            <Card className="overflow-hidden hover:shadow-lg transition-all hover:scale-105 cursor-pointer border border-border h-full flex flex-col">
              {/* Course Image Placeholder */}
              <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative">
                {course.image ? (
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-blue-500/10 to-green-500/20" />
                    <BookOpen className="h-16 w-16 text-primary/40 relative z-10" />
                  </>
                )}
                <div className="absolute top-3 right-3 bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {course.level}
                </div>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col">
                {/* Course Title & Description */}
                <div className="flex-1">
                  <h3 className="font-semibold line-clamp-2 text-base">{course.title}</h3>
                  <p className="text-sm text-foreground/60 mt-1 line-clamp-2">{course.description}</p>
                </div>

                {/* Instructor */}
                <p className="text-xs font-medium text-primary">{course.instructor}</p>

                {/* Stats */}
                <div className="flex items-center justify-between pt-3 border-t border-border text-xs text-foreground/60">
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                    <span className="font-semibold">{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    <span>{(course.students_count / 1000).toFixed(1)}k</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                {/* Action Button */}
                <Button className="w-full mt-3" size="sm">
                  {course.price === 0 ? 'Enroll Now' : `Enroll - ${course.price} ETB`}
                </Button>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 mx-auto mb-4 text-foreground/30" />
          <h3 className="text-lg font-semibold mb-2">No courses found</h3>
          <p className="text-foreground/60 mb-6">
            Try adjusting your search or filters
          </p>
          <Button onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}>
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  )
}
