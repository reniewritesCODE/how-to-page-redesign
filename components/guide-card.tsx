'use client'

interface GuideCardProps {
  title: string
  description: string
  category: string
  date: string
  icon?: string
}

export default function GuideCard({
  title,
  description,
  category,
  date,
  icon = 'settings',
}: GuideCardProps) {
  return (
    <div
      className="group relative flex flex-col h-full pop-out rounded-[var(--radius-xl)] p-6 overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, #111111 0%, #161616 100%)',
        border: '1px solid rgba(255, 255, 255, 0.04)',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
        cursor: 'pointer',
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[var(--radius-xl)]"
        style={{
          background:
            'radial-gradient(ellipse at top left, rgba(27, 92, 251, 0.06) 0%, transparent 65%)',
        }}
      />

      {/* Icon + badge */}
      <div className="flex justify-between items-start mb-5 relative z-10">
        <div
          className="w-10 h-10 rounded-[var(--radius-md)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: 'rgba(27, 92, 251, 0.08)', color: '#195cfb' }}
        >
          <span className="material-symbols-outlined text-base">{icon}</span>
        </div>
        <span
          className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
          style={{ backgroundColor: 'rgba(4, 194, 4, 0.12)', color: '#ffffffff' }}
        >
          Available
        </span>
      </div>

      {/* Title */}
      <h3
        className="text-lg font-bold mb-2 leading-snug relative z-10"
        style={{ color: '#ffffff' }}
      >
        {title}
      </h3>

      {/* Description */}
      <p
        className="text-sm mb-5 flex-grow leading-relaxed relative z-10"
        style={{ color: '#a1a1a1' }}
      >
        {description}
      </p>

      {/* Footer */}
      <div className="mt-auto relative z-10">
        <p
          className="text-[10px] font-semibold uppercase tracking-wider mb-3"
          style={{ color: 'rgba(161, 161, 161, 0.5)' }}
        >
          {category} · {date}
        </p>
        <button
          className="
            w-full py-2.5 rounded-full text-xs font-bold tracking-wider
            border cursor-pointer transition-all duration-300
            text-[#195cfb]
            border-[rgba(27,92,251,0.25)]
            group-hover:bg-[#195cfb]
            group-hover:text-white
            group-hover:border-[#195cfb]
          "
          style={{
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Free — View Prompt
        </button>
      </div>
    </div>
  )
}
