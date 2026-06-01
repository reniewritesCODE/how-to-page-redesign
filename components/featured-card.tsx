'use client'

import { useEffect, useState } from 'react'

interface Guide {
  title: string
  subtitle: string
  desc: string
}

const guides: Guide[] = [
  {
    title: 'Claude Agent<br/>SDK Guide',
    subtitle: 'Master autonomous AI systems.',
    desc: 'Dive deep into building autonomous AI agents with the Claude Agent SDK. Learn practical implementation steps and architectural patterns.',
  },
  {
    title: 'The GEO<br/>Prompt',
    subtitle: 'Master Gen-Engine Optimization.',
    desc: 'Learn how to optimize your content for AI search engines like Perplexity and ChatGPT. A complete breakdown of GEO strategies.',
  },
  {
    title: 'Build an<br/>Autonomous CTO',
    subtitle: 'Your AI technical co-founder.',
    desc: 'A step-by-step guide to building a technical co-founder using AI. Perfect for non-technical founders looking to ship products fast.',
  },
  {
    title: 'Mastering the<br/>Claude Library',
    subtitle: 'Essential tools and prompts.',
    desc: 'Unlock the full potential of Claude with this curated library of advanced prompts, workflows, and use cases for productivity.',
  },
]

export default function FeaturedCard() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [animClass, setAnimClass] = useState<'slide-active' | 'slide-out' | 'slide-in'>('slide-active')

  useEffect(() => {
    const interval = setInterval(() => {
      // Slide out
      setAnimClass('slide-out')

      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % guides.length)
        // Jump to slide-in position instantly (no transition)
        setAnimClass('slide-in')

        // Force next frame to re-add transition and slide in
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setAnimClass('slide-active')
          })
        })
      }, 600)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const currentGuide = guides[currentIndex]

  return (
    <div className="bento-card glass-panel hover-lift-float animate-float-custom shine-wrapper p-2 w-[350px] h-[450px] relative z-10 group">
      <div className="w-full h-full rounded-[24px] overflow-hidden relative" style={{ backgroundColor: 'rgba(255, 255, 255, 0.5)' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom right, rgba(0, 82, 255, 0.1) 0%, transparent 100%)' }} />
        <div className={`guide-transition p-8 h-full flex flex-col justify-between ${animClass}`}>
          <div className="flex justify-between items-start">
            <div
              className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border"
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', color: '#0052ff', borderColor: 'rgba(0, 82, 255, 0.2)' }}
            >
              FEATURED
            </div>
            <span className="material-symbols-outlined" style={{ color: '#0052ff' }}>bookmark</span>
          </div>
          <div>
            <h3
              className="text-5xl mb-4 leading-tight italic"
              style={{ color: '#1c1b1b', fontFamily: 'var(--font-playfair)' }}
              dangerouslySetInnerHTML={{ __html: currentGuide.title }}
            />
            <p className="text-sm" style={{ color: '#434656' }}>{currentGuide.subtitle}</p>
          </div>
        </div>
        {/* Hover Details */}
        <div
          className="absolute inset-0 backdrop-blur p-8 flex flex-col justify-center opacity-0 transition-opacity duration-300 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)' }}
        >
          <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#0052ff' }}>GUIDE DETAILS</h4>
          <p className="text-sm mb-6" style={{ color: '#434656' }}>{currentGuide.desc}</p>
          <button
            className="px-6 py-3 rounded-full font-bold w-full hover:scale-105 transition-transform duration-300 text-white"
            style={{ backgroundColor: '#0052ff' }}
          >
            Read Full Guide
          </button>
        </div>
      </div>
    </div>
  )
}
