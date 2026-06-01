'use client'

import { useState, useMemo } from 'react'
import GuideCard from './guide-card'

const guidesData = [
  { title: 'How to Build good saas', description: 'Paste this into ChatGPT or Claude if you want a step-by-step guide for safely launching and testing your SaaS product.', category: 'AI', date: 'May 28, 2026', icon: 'rocket_launch' },
  { title: 'Using Claude Agent SDK', description: 'A detailed step-by-step guide on how to install, configure, and construct autonomous agents using the new Claude SDK.', category: 'AI', date: 'May 28, 2026', icon: 'terminal' },
  { title: 'Using Claude Code Computer Use feature', description: 'What this does: This prompt generates a beginner-friendly, step-by-step guide to control your desktop with Claude.', category: 'AI', date: 'Apr 22, 2026', icon: 'desktop_windows' },
  { title: 'How to Automate grunt work', description: 'What this does: This prompt generates a practical, ready-to-use guide with scripts to delegate boring manual tasks to AI.', category: 'Automation', date: 'Apr 21, 2026', icon: 'construction' },
  { title: 'Auto your open source code', description: 'What this does: This prompt generates a comprehensive guide with ready-to-use CI/CD workflows for automating repository tasks.', category: 'Automation', date: 'Apr 20, 2026', icon: 'code' },
  { title: 'How to Build AI Agents', description: 'What this does: This prompt generates a comprehensive, beginner-friendly setup guide for autonomous agents.', category: 'AI', date: 'Apr 18, 2026', icon: 'smart_toy' },
  { title: 'Audit Your Business With AI', description: 'What this does: This prompt generates a plain-English guide teaching non-technical business owners how to spot inefficiencies.', category: 'AI', date: 'Apr 16, 2026', icon: 'analytics' },
  { title: 'Optimize your team', description: 'What this does: This prompt generates a plain-English guide that teaches non-technical leads how to leverage generative AI models.', category: 'General', date: 'Apr 15, 2026', icon: 'groups' },
  { title: 'Use Claude on your Phone', description: 'What this does: This prompt generates a quick, punchy how-to guide that teaches you to access advanced features on mobile.', category: 'General', date: 'Apr 14, 2026', icon: 'smartphone' },
  { title: 'Build a CTO', description: 'What this does: This prompt generates a complete, beginner-friendly guide to build an AI agent acting as your technical co-founder.', category: 'AI', date: 'Apr 13, 2026', icon: 'psychology' },
  { title: 'Do not get hacked by AI', description: 'What this does: This prompt installs and configures Codex (OpenAI\'s security and formatting tool) to guard your environments.', category: 'Automation', date: 'Apr 12, 2026', icon: 'security' },
  { title: 'How to Create Prototypes', description: 'A prompt you can copy and paste inside of Claude that will give you a complete web app prototype using Tailwind in minutes.', category: 'AI', date: 'Apr 11, 2026', icon: 'layers' },
  { title: 'Turn Claude into Your Personal Designer', description: 'What you\'re building: This prompt sets up a complete AI-powered design assistant for brand guidelines, UI mockups, and logos.', category: 'AI', date: 'Apr 10, 2026', icon: 'palette' },
  { title: 'Claude Library', description: 'Use this Prompt in any LLM ChatGPT or Claude and get everything you need to start saving hours of work today.', category: 'AI', date: 'Apr 9, 2026', icon: 'auto_stories' },
  { title: 'Automate your Email Inbox', description: 'Automate your email inbox with Co-Work and AI triggers. Categorize, draft replies, and prioritize critical alerts automatically.', category: 'Automation', date: 'Apr 8, 2026', icon: 'mail' },
  { title: 'Flight Saving Agent', description: 'Save money on Flights with this agent. Learn how to configure a scraper-agent that monitors low prices and alerts you.', category: 'Automation', date: 'Apr 4, 2026', icon: 'flight' },
  { title: 'GEO Prompt', description: 'Understand Gen-Engine Optimization. The complete guide to ranking highly on AI searches like Perplexity, Gemini, and ChatGPT.', category: 'AI', date: 'Apr 1, 2026', icon: 'travel_explore' },
  { title: 'CLAUDE CODE GUIDE', description: 'How to Properly set up Claude Code! Claude Code is Anthropic\'s agentic terminal helper that makes local editing a breeze.', category: 'AI', date: 'Mar 16, 2026', icon: 'terminal' },
  { title: 'How to Build An AI Technical Co-founder', description: 'The #1 reason non-technical founders fail to ship product is same reason why they should read this guide on AI building blocks.', category: 'AI', date: 'Mar 16, 2026', icon: 'handshake' },
]

export default function GuidesGrid() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'AI', 'Automation', 'General']

  const filteredGuides = useMemo(() => {
    return guidesData.filter((guide) => {
      const matchesSearch =
        guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        guide.description.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesCategory =
        selectedCategory === 'All' || guide.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  return (
    <section className="mb-24 mx-4 md:mx-auto max-w-5xl">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          {/* <span
            className="inline-block text-xs font-bold uppercase tracking-[0.2em] mb-3"
            style={{ color: '#195cfb' }}
          >
            ✦ The Repository ✦
          </span> */}
          <h2
            className="text-4xl md:text-5xl font-black tracking-tight"
            style={{ color: '#ffffff', letterSpacing: '-0.02em' }}
          >
            All AI{' '}
            <span
              className="italic font-normal"
              style={{ fontFamily: 'var(--font-playfair)', color: '#195cfb' }}
            >
              How-To Guides
            </span>
          </h2>
        </div>

        {/* Categories Chips */}
        <div className="hidden sm:flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className="px-4 py-2 rounded-full text-sm font-semibold tracking-tight transition-all duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer"
              style={{
                backgroundColor: selectedCategory === category ? '#195cfb' : '#111111',
                color: selectedCategory === category ? '#ffffff' : '#a1a1a1',
                border: selectedCategory === category ? '1px solid #195cfb' : '1px solid rgba(27, 92, 251, 0.1)',
                boxShadow: selectedCategory === category 
                  ? '0 4px 14px rgba(27, 92, 251, 0.25)' 
                  : '0 2px 8px rgba(0, 0, 0, 0.2)',
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="relative mb-10 max-w-xl mx-auto md:mx-0">
        <span
          className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 select-none pointer-events-none"
          style={{ color: 'rgba(27, 92, 251, 0.5)' }}
        >
          search
        </span>
        <input
          type="text"
          placeholder="Search guides by keywords (e.g. Claude, Automation, prototype...)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-10 py-4 rounded-[var(--radius-xl)] text-sm transition-all duration-300 outline-none border"
          style={{
            backgroundColor: '#111111',
            borderColor: 'rgba(255, 255, 255, 0.05)',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
            color: '#ffffff',
            fontFamily: 'poppins, sans-serif',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#195cfb'
            e.target.style.boxShadow = '0 0 0 4px rgba(27, 92, 251, 0.15), 0 4px 16px rgba(27, 92, 251, 0.05)'
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(255, 255, 255, 0.05)'
            e.target.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.2)'
          }}
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors duration-200"
            aria-label="Clear search"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        )}
      </div>

      {/* Grid container with transition trigger */}
      {filteredGuides.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredGuides.map((guide, idx) => (
            <div
              key={guide.title}
              className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]"
              style={{ animationDelay: `${Math.min(idx * 50, 400)}ms` }}
            >
              <GuideCard
                title={guide.title}
                description={guide.description}
                category={guide.category}
                date={guide.date}
                icon={guide.icon}
              />
            </div>
          ))}
        </div>
      ) : (
        <div 
          className="text-center py-20 rounded-[var(--radius-xl)] border border-dashed flex flex-col items-center justify-center p-8"
          style={{ borderColor: 'rgba(27, 92, 251, 0.18)', backgroundColor: 'rgba(17, 17, 17, 0.3)' }}
        >
          <span className="material-symbols-outlined text-5xl mb-4" style={{ color: 'rgba(27, 92, 251, 0.4)' }}>
            sentiment_dissatisfied
          </span>
          <h3 className="text-xl font-bold mb-2" style={{ color: '#ffffff' }}>No guides found</h3>
          <p className="text-sm max-w-sm mb-6" style={{ color: '#a1a1a1' }}>
            We couldn't find any guides matching "{searchQuery}" in the category "{selectedCategory}".
          </p>
          <button
            onClick={() => {
              setSearchQuery('')
              setSelectedCategory('All')
            }}
            className="px-6 py-2.5 rounded-full font-bold text-white text-xs hover:opacity-90 transition-all duration-300 cursor-pointer"
            style={{ backgroundColor: '#195cfb' }}
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  )
}
