'use client'

import { useState, useEffect } from 'react'
import { Bell, Zap, Heart, Sparkles, MessageCircle } from 'lucide-react'
import Image from 'next/image'

function AnimatedCounter({ end, duration = 2000, delay = 0 }: { end: number; duration?: number; delay?: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const startTime = Date.now() + delay
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime
      if (elapsed < 0) return
      
      const progress = Math.min(elapsed / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(end * easeOut))
      
      if (progress >= 1) clearInterval(timer)
    }, 16)
    
    return () => clearInterval(timer)
  }, [end, duration, delay])

  return <>{count}</>
}

export default function HeroAnimation() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div 
      className={`
        relative w-full max-w-md mx-auto
        transform transition-all duration-700
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
    >
      {/* LinkedIn Notification Panel */}
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div className="w-10 h-10 rounded-lg bg-[#0A66C2] flex items-center justify-center">
            <span className="text-white font-bold text-lg">in</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Bell className="w-6 h-6 text-gray-600" />
              <span 
                className={`
                  absolute -top-1 -right-1 min-w-[20px] h-5 px-1 bg-red-500 text-white text-[10px] font-bold 
                  rounded-full flex items-center justify-center
                  transform transition-all duration-300 delay-500
                  ${isVisible ? 'scale-100' : 'scale-0'}
                `}
              >
                99
              </span>
            </div>
            <span className="font-semibold text-gray-900">Notifications</span>
          </div>
        </div>

        {/* Notification 1 - Amanda Johnson */}
        <div 
          className={`
            p-4 border-b border-gray-100
            transform transition-all duration-500 delay-200
            ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}
          `}
        >
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full flex-shrink-0 overflow-hidden relative">
              <Image 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=80&h=80&fit=crop&crop=face"
                alt="Amanda Johnson"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-semibold text-gray-900 text-sm">Amanda Johnson </span>
                  <span className="text-red-500 text-sm">liked your comment</span>
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">49 minutes ago</span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Chief Product Officer at Series B Startup</p>
              <p className="text-xs text-gray-600 mt-1">On &quot;Building AI-Native Products from Day One&quot;</p>
              <p className="text-sm text-gray-500 italic mt-2 leading-relaxed border-l-2 border-gray-200 pl-2">
                This is the playbook we wish we had 2 years ago. Your insights on LLM integration are incredibly valuable...
              </p>
              <button className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 bg-red-50 text-red-600 rounded-full text-sm font-medium border border-red-100">
                <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                Talent Interest
              </button>
            </div>
          </div>
        </div>

        {/* Notification 2 - Robert Chen */}
        <div 
          className={`
            p-4 border-b border-gray-100
            transform transition-all duration-500 delay-400
            ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}
          `}
        >
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full flex-shrink-0 overflow-hidden relative">
              <Image 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
                alt="Robert Chen"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-semibold text-gray-900 text-sm">Robert Chen </span>
                  <span className="text-blue-600 text-sm">sent you a connection request</span>
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">41 minutes ago</span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Angel Investor (3 Unicorn Exits)</p>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                Love your approach to product-market fit. I invest $250K-$500K in seed-stage SaaS. Would love to learn more about what you&apos;re building.
              </p>
              <button className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-medium border border-blue-100">
                <Sparkles className="w-4 h-4" />
                New Connection Request
              </button>
            </div>
          </div>
        </div>

        {/* Notification 3 - Lisa Wang */}
        <div 
          className={`
            p-4 border-b border-gray-100
            transform transition-all duration-500 delay-600
            ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}
          `}
        >
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full flex-shrink-0 overflow-hidden relative">
              <Image 
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face"
                alt="Lisa Wang"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-semibold text-gray-900 text-sm">Lisa Wang </span>
                  <span className="text-green-600 text-sm">replied to your comment</span>
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">33 minutes ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div 
          className={`
            grid grid-cols-3 p-4 bg-white
            transform transition-all duration-500 delay-700
            ${isVisible ? 'opacity-100' : 'opacity-0'}
          `}
        >
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-gray-900">
              <AnimatedCounter end={99} delay={800} duration={1500} />
            </div>
            <div className="text-xs text-gray-500">New Engagements</div>
            <div className="text-[10px] text-gray-400">(last 8 hours)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-gray-900">
              <AnimatedCounter end={287} delay={1000} duration={2000} />
            </div>
            <div className="text-xs text-gray-500">VCs Reached</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-gray-900">24/7</div>
            <div className="text-xs text-gray-500">Automated</div>
          </div>
        </div>

        {/* Footer */}
        <div 
          className={`
            bg-[#0A66C2] px-4 py-3 flex items-center justify-center gap-2 text-white
            transform transition-all duration-500 delay-900
            ${isVisible ? 'opacity-100' : 'opacity-0'}
          `}
        >
          <Zap className="w-4 h-4" />
          <span className="text-sm font-medium">
            Results Generated by LiSeller AI • <span className="font-bold">While You Build</span>
          </span>
        </div>
      </div>
    </div>
  )
}
