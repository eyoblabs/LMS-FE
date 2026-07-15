'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, BookOpen, Users, Award } from 'lucide-react'

export function ModernHero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-background via-background to-background pt-20 md:pt-32">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient orbs */}
        <div
          className="absolute top-20 -left-20 w-72 h-72 bg-gradient-to-r from-[#d9a441]/20 to-transparent rounded-full blur-3xl opacity-0 transition-opacity duration-1000"
          style={{ opacity: isLoaded ? 0.5 : 0 }}
        />
        <div
          className="absolute bottom-40 -right-20 w-96 h-96 bg-gradient-to-l from-blue-500/10 to-transparent rounded-full blur-3xl opacity-0 transition-opacity duration-1000 delay-300"
          style={{ opacity: isLoaded ? 0.4 : 0 }}
        />

        {/* Animated grid background */}
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-1000"
          style={{
            opacity: isLoaded ? 0.05 : 0,
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(217, 164, 65, 0.1) 25%, rgba(217, 164, 65, 0.1) 26%, transparent 27%, transparent 74%, rgba(217, 164, 65, 0.1) 75%, rgba(217, 164, 65, 0.1) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(217, 164, 65, 0.1) 25%, rgba(217, 164, 65, 0.1) 26%, transparent 27%, transparent 74%, rgba(217, 164, 65, 0.1) 75%, rgba(217, 164, 65, 0.1) 76%, transparent 77%, transparent)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#d9a441] rounded-full opacity-0"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${i * 0.1}s`,
              opacity: isLoaded ? Math.random() * 0.5 : 0,
            }}
          />
        ))}
      </div>

      {/* Cursor follower */}
      <div
        className="pointer-events-none fixed w-96 h-96 bg-gradient-to-r from-[#d9a441]/5 to-transparent rounded-full blur-3xl transition-all duration-200 ease-out"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          opacity: isLoaded ? 0.3 : 0,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center min-h-[600px]">
          {/* Left Content */}
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-background/50 backdrop-blur-sm mb-6 animate-bounce" style={{ animationDuration: '3s' }}>
              <Sparkles className="w-4 h-4 text-[#d9a441]" />
              <span className="text-sm font-medium">New: AI-Powered Learning Assistant</span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-foreground via-[#d9a441] to-foreground bg-clip-text text-transparent">
                Transform Your Mind
              </span>
              <br />
              <span className="text-foreground">With Modern Learning</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed max-w-md">
              Join thousands of students mastering Scripture, Liturgy, and Church traditions through interactive lessons, live sessions, and community support.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col md:flex-row gap-4 mb-12">
              <Link href="/auth/signup">
                <Button
                  size="lg"
                  className="w-full md:w-auto bg-gradient-to-r from-[#d9a441] to-[#c89a2e] hover:from-[#e6b84f] hover:to-[#d9a441] text-foreground font-semibold group"
                >
                  Start Learning Now
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="w-full md:w-auto border-border hover:bg-background/80"
                asChild
              >
                <Link href="#features">Explore Features</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/50">
              {[
                { icon: Users, label: '5K+', desc: 'Active Students' },
                { icon: BookOpen, label: '200+', desc: 'Courses' },
                { icon: Award, label: '50K+', desc: 'Certificates Issued' },
              ].map(({ icon: Icon, label, desc }, i) => (
                <div
                  key={i}
                  className="opacity-0 animate-fade-in"
                  style={{ animationDelay: `${500 + i * 100}ms` }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className="w-5 h-5 text-[#d9a441]" />
                    <span className="text-xl font-bold">{label}</span>
                  </div>
                  <p className="text-sm text-foreground/60">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className={`relative transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            {/* Animated 3D card effect */}
            <div className="relative">
              {/* Outer glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#d9a441]/20 to-blue-500/20 rounded-2xl blur-2xl opacity-50 animate-pulse" />

              {/* Card container */}
              <div className="relative bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-xl border border-border rounded-2xl p-8 shadow-2xl">
                {/* Animated background grid inside card */}
                <div className="absolute inset-0 overflow-hidden rounded-2xl">
                  <div
                    className="absolute inset-0 opacity-5"
                    style={{
                      backgroundImage: `
                        radial-gradient(circle at 20% 50%, rgba(217, 164, 65, 0.1) 1px, transparent 1px)
                      `,
                      backgroundSize: '30px 30px',
                      animation: 'drift 20s linear infinite',
                    }}
                  />
                </div>

                {/* Content */}
                <div className="relative z-10 space-y-6">
                  {/* Learning card 1 */}
                  <div className="group p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-background/80 hover:border-[#d9a441]/50 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:-translate-y-1">
                    <div className="flex items-start gap-3 mb-2">
                      <BookOpen className="w-5 h-5 text-[#d9a441] mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">Interactive Lessons</h3>
                        <p className="text-sm text-foreground/60 line-clamp-2">Engage with video, quizzes, and assignments</p>
                      </div>
                    </div>
                    <div className="h-1 bg-border rounded-full overflow-hidden mt-3">
                      <div className="h-full w-2/3 bg-gradient-to-r from-[#d9a441] to-[#c89a2e] group-hover:w-full transition-all duration-300" />
                    </div>
                  </div>

                  {/* Learning card 2 */}
                  <div className="group p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-background/80 hover:border-[#d9a441]/50 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:-translate-y-1">
                    <div className="flex items-start gap-3 mb-2">
                      <Users className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">Live Sessions (Gubae)</h3>
                        <p className="text-sm text-foreground/60 line-clamp-2">Connect with teachers in real-time</p>
                      </div>
                    </div>
                    <div className="h-1 bg-border rounded-full overflow-hidden mt-3">
                      <div className="h-full w-3/4 bg-gradient-to-r from-blue-400 to-blue-500 group-hover:w-full transition-all duration-300" />
                    </div>
                  </div>

                  {/* Learning card 3 */}
                  <div className="group p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-background/80 hover:border-[#d9a441]/50 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:-translate-y-1">
                    <div className="flex items-start gap-3 mb-2">
                      <Award className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">Earn Certificates</h3>
                        <p className="text-sm text-foreground/60 line-clamp-2">Get recognized for your achievements</p>
                      </div>
                    </div>
                    <div className="h-1 bg-border rounded-full overflow-hidden mt-3">
                      <div className="h-full w-1/2 bg-gradient-to-r from-green-400 to-emerald-500 group-hover:w-full transition-all duration-300" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 px-4 py-2 rounded-full bg-[#d9a441]/10 border border-[#d9a441]/30 backdrop-blur-sm animate-bounce text-sm font-semibold text-[#d9a441]" style={{ animationDelay: '0.5s' }}>
                4.9★ from 1K+ reviews
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#d9a441]/50 rounded-full flex items-center justify-center">
          <div className="w-1 h-2 bg-[#d9a441] rounded-full animate-pulse" />
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 0.5; }
        }

        @keyframes drift {
          0% { transform: translateX(0px); }
          100% { transform: translateX(30px); }
        }

        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  )
}
