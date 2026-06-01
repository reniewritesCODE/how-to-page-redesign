'use client'

import { useEffect, useState } from 'react'

interface Guide {
  title: string
  titleAccent: string
  subtitle: string
  desc: string
  icon: string
  category: string
  tag: string
}

const featuredGuides: Guide[] = [
  {
    title: 'Claude Agent',
    titleAccent: 'SDK Guide',
    subtitle: 'Master autonomous AI systems.',
    desc: 'Dive deep into building autonomous AI agents with the Claude Agent SDK. Learn practical implementation steps and architectural patterns used by top engineers.',
    icon: 'psychology',
    category: 'AI Engineering',
    tag: 'Most Popular',
  },
  {
    title: 'The GEO',
    titleAccent: 'Prompt',
    subtitle: 'Master Gen-Engine Optimization.',
    desc: 'Learn how to optimize your content for AI search engines like Perplexity and ChatGPT. A complete breakdown of GEO strategies that actually drive traffic.',
    icon: 'travel_explore',
    category: 'AI Marketing',
    tag: 'Trending',
  },
  {
    title: 'Build an',
    titleAccent: 'Autonomous CTO',
    subtitle: 'Your AI technical co-founder.',
    desc: 'A step-by-step guide to building a technical co-founder using AI. Perfect for non-technical founders who want to ship products without hiring engineers.',
    icon: 'computer',
    category: 'AI Agents',
    tag: 'New',
  },
  {
    title: 'Mastering the',
    titleAccent: 'Claude Library',
    subtitle: 'Essential tools and prompts.',
    desc: 'Unlock the full potential of Claude with this curated library of advanced prompts, workflows, and use cases for maximum day-to-day productivity.',
    icon: 'auto_stories',
    category: 'Productivity',
    tag: 'Free',
  },
  {
    title: 'How to Build',
    titleAccent: 'AI Agents',
    subtitle: 'From zero to autonomous.',
    desc: 'A comprehensive beginner-friendly guide to building your first AI agent. No coding experience required — just curiosity and a Claude account.',
    icon: 'smart_toy',
    category: 'AI Basics',
    tag: 'Beginner',
  },
]

export default function FeaturedShowcase() {
  type Direction = 'next' | 'prev'

  const [current, setCurrent] = useState(0)
  const [pendingIndex, setPendingIndex] = useState<number | null>(null)
  const [direction, setDirection] = useState<Direction>('next')
  const [isHovered, setIsHovered] = useState(false)

  const isAnimating = pendingIndex !== null
  const swipeDuration = 520
  const swipeEasing = 'cubic-bezier(0.22, 1, 0.36, 1)'

  // Auto-advance using functional setState to avoid stale closure (pauses on hover or while animating)
  useEffect(() => {
    if (isHovered || isAnimating) return

    const timer = setInterval(() => {
      setDirection('next')
      setPendingIndex((prev) => (prev === null ? (current + 1) % featuredGuides.length : prev))
    }, 3000)
    return () => clearInterval(timer)
  }, [current, isHovered, isAnimating])

  useEffect(() => {
    if (pendingIndex === null) return

    const timeout = window.setTimeout(() => {
      setCurrent(pendingIndex)
      setPendingIndex(null)
    }, swipeDuration)

    return () => window.clearTimeout(timeout)
  }, [pendingIndex, swipeDuration])

  const moveTo = (target: number, dir: Direction) => {
    if (isAnimating || target === current) return
    setDirection(dir)
    setPendingIndex(target)
  }

  const prev = () => moveTo((current - 1 + featuredGuides.length) % featuredGuides.length, 'prev')
  const next = () => moveTo((current + 1) % featuredGuides.length, 'next')

  const prevIdx = (current - 1 + featuredGuides.length) % featuredGuides.length
  const nextIdx = (current + 1) % featuredGuides.length

  const centerCardBase = {
    top: '50%',
    left: '50%',
    width: '360px',
    maxWidth: 'calc(100vw - 40px)',
    transform: 'translate3d(-50%, -50%, 0px) rotateY(0deg) scale(1)',
    zIndex: 10,
  }

  const outgoingCardStyle = {
    ...centerCardBase,
    zIndex: 9,
    animation: `swipe-out-${direction === 'next' ? 'left' : 'right'} ${swipeDuration}ms ${swipeEasing} forwards`,
    pointerEvents: 'none' as const,
  }

  const incomingCardStyle = {
    ...centerCardBase,
    zIndex: 11,
    animation: `swipe-in-${direction === 'next' ? 'right' : 'left'} ${swipeDuration}ms ${swipeEasing} forwards`,
    pointerEvents: 'none' as const,
  }

  const idleCardStyle = {
    ...centerCardBase,
    transform: isHovered
      ? 'translate3d(-50%, -52%, 40px) rotateY(0deg) scale(1.03)'
      : 'translate3d(-50%, -50%, 0px) rotateY(0deg) scale(1)',
    opacity: 1,
    transition: 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease, filter 0.72s ease',
    filter: 'none',
  }

  return (
    <section className="relative py-14 mb-4 overflow-hidden" style={{ fontFamily: 'var(--font-poppins)' }}>
      {/* Background glow blob */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(27, 92, 251, 0.05) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Section header */}
      <div className="text-center mb-5 relative z-10">
        {/* <span
          className="inline-block text-xs font-bold uppercase tracking-[0.2em] mb-3"
          style={{ color: '#1b5cfb' }}
        >
          ✦ Featured Guides ✦
        </span> */}
        <h2
          className="font-black tracking-tight"
          style={{ color: '#ffffff', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', letterSpacing: '-0.02em' }}
        >
          Most Popular{' '}
          <span
            className="italic font-normal"
            style={{ fontFamily: 'var(--font-poppins)', color: '#1b5cfb' }}
          >
            This Month
          </span>
        </h2>
      </div>

      {/* 3-card perspective carousel */}
      <div
        className="relative mx-auto"
        style={{ height: '460px', perspective: '1400px', maxWidth: '1100px' }}
      >
        {/* Left (prev) card — hidden on mobile */}
        <div
          className="absolute hidden md:block cursor-pointer"
          style={{
            top: '50%',
            left: '50%',
            width: '300px',
            transform: 'translate3d(calc(-50% - 280px), -52%, -110px) rotateY(22deg) scale(0.85)',
            opacity: 0.55,
            filter: 'blur(1.5px)',
            zIndex: 1,
            transition: 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease, filter 0.72s ease',
          }}
          onClick={prev}
        >
          <ShowcaseCard guide={featuredGuides[prevIdx]} />
        </div>

        {/* Center (current) card */}
        {pendingIndex !== null ? (
          <>
            <div className="absolute cursor-default" style={outgoingCardStyle}>
              <ShowcaseCard guide={featuredGuides[current]} featured />
            </div>
            <div className="absolute cursor-default" style={incomingCardStyle}>
              <ShowcaseCard guide={featuredGuides[pendingIndex]} featured />
            </div>
          </>
        ) : (
          <div
            className="absolute cursor-pointer"
            style={idleCardStyle}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <ShowcaseCard guide={featuredGuides[current]} featured />
          </div>
        )}

        {/* Right (next) card — hidden on mobile */}
        <div
          className="absolute hidden md:block cursor-pointer"
          style={{
            top: '50%',
            left: '50%',
            width: '300px',
            transform: 'translate3d(calc(-50% + 280px), -52%, -110px) rotateY(-22deg) scale(0.85)',
            opacity: 0.55,
            filter: 'blur(1.5px)',
            zIndex: 1,
            transition: 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease, filter 0.72s ease',
          }}
          onClick={next}
        >
          <ShowcaseCard guide={featuredGuides[nextIdx]} />
        </div>
      </div>

      {/* Navigation controls */}
      <div className="flex justify-center items-center gap-4 mt-8 relative z-10">
        <button
          onClick={prev}
          className="w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
          style={{
            borderColor: 'rgba(27, 92, 251, 0.2)',
            color: '#1b5cfb',
            backgroundColor: 'rgba(27, 92, 251, 0.05)',
          }}
          aria-label="Previous guide"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_back</span>
        </button>

        {/* Progress dots */}
        <div className="flex items-center gap-2">
          {featuredGuides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="rounded-full transition-all duration-400 cursor-pointer"
              style={{
                width: i === current ? '24px' : '8px',
                height: '8px',
                backgroundColor: i === current ? '#1b5cfb' : 'rgba(27, 92, 251, 0.2)',
              }}
              aria-label={`Go to guide ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
          style={{
            borderColor: 'rgba(27, 92, 251, 0.2)',
            color: '#1b5cfb',
            backgroundColor: 'rgba(27, 92, 251, 0.05)',
          }}
          aria-label="Next guide"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
        </button>
      </div>
    </section>
  )
}

// ─── Internal ShowcaseCard ───────────────────────────────────────────────────

function ShowcaseCard({ guide, featured }: { guide: Guide; featured?: boolean }) {
  return (
    <div
      className="w-full flex flex-col justify-between rounded-[var(--radius-xl)] p-8 relative overflow-hidden"
      style={{
        height: featured ? '430px' : '390px',
        background: 'linear-gradient(135deg, #111111 0%, #181818 100%)',
        border: featured
          ? '1px solid rgba(27, 92, 251, 0.25)'
          : '1px solid rgba(255, 255, 255, 0.05)',
        boxShadow: featured
          ? '0 28px 72px rgba(27, 92, 251, 0.08), 0 8px 24px rgba(0, 0, 0, 0.3)'
          : '0 8px 24px rgba(0, 0, 0, 0.2)',
      }}
    >
      {/* Decorative gradient blob inside card */}
      <div
        className="absolute top-0 right-0 w-52 h-52 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(27, 92, 251, 0.06) 0%, transparent 70%)',
          transform: 'translate(30%, -30%)',
        }}
      />

      {/* Top row: icon + tag */}
      <div className="flex justify-between items-start relative z-10">
        <div
          className="w-12 h-12 rounded-[var(--radius-lg)] flex items-center justify-center"
          style={{ backgroundColor: 'rgba(27, 92, 251, 0.09)', color: '#1b5cfb' }}
        >
          <span className="material-symbols-outlined">{guide.icon}</span>
        </div>
        <span
          className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full"
          style={{
            backgroundColor: featured ? 'rgba(27, 92, 251, 0.12)' : 'rgba(255, 255, 255, 0.05)',
            color: featured ? '#1b5cfb' : '#a1a1a1',
          }}
        >
          {guide.tag}
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <p
          className="text-[10px] font-bold uppercase tracking-widest mb-2"
          style={{ color: 'rgba(27, 92, 251, 0.65)' }}
        >
          {guide.category}
        </p>
        <h3
          className="leading-none mb-4"
          style={{
            fontFamily: 'var(--font-poppins)',
            color: '#ffffff',
            fontSize: featured ? '2.15rem' : '1.75rem',
          }}
        >
          {guide.title}
          <br />
          <strong style={{ color: '#1b5cfb' }}>{guide.titleAccent}</strong>
        </h3>
        {featured ? (
          <p className="text-sm leading-relaxed" style={{ color: '#a1a1a1' }}>
            {guide.desc}
          </p>
        ) : (
          <p className="text-sm" style={{ color: '#a1a1a1' }}>
            {guide.subtitle}
          </p>
        )}
      </div>

      {/* CTA — featured center card only */}
      {featured && (
        <button
          className="w-full py-3.5 rounded-full font-bold text-white text-sm transition-all duration-300 hover:opacity-90 hover:scale-[1.02] active:scale-95 relative z-10 cursor-pointer"
          style={{
            backgroundColor: '#1b5cfb',
            boxShadow: '0 4px 16px rgba(27, 92, 251, 0.3)',
          }}
        >
          Read Full Guide →
        </button>
      )}
    </div>
  )
}
