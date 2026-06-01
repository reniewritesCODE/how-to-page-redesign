'use client'

export default function TopNav() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-2.5 glass-nav rounded-full mt-4 mx-4 md:mt-5 md:mx-auto max-w-5xl border shadow-lg transition-all duration-300"
      style={{ borderColor: 'rgb()', backgroundColor: 'rgba(17, 17, 17, 0.8)' }}
    >
      {/* Brand Logo */}
      <div className="flex items-center gap-2 cursor-pointer group">
        <div className="relative w-4 h-4 rounded-full flex items-center justify-center bg-[#1b5cfb] transition-transform duration-500 group-hover:rotate-180">
          <div className="w-1.5 h-1.5 rounded-full bg-[#0a0a0a]" />
          <div className="absolute w-1 h-1 rounded-full bg-[#ffffff] top-0 left-0" />
        </div>
        <div className="flex items-center font-sans tracking-tight">
          {/* <span className="font-light text-white text-lg">its</span> */}
          <span className="font-bold text-white text-lg">ItsRyan.ai</span>
          {/* <span className="text-[9px] font-black tracking-widest px-1.5 py-0.5 ml-1.5 rounded bg-[#1b5cfb]/15 text-[#1b5cfb] border border-[#1b5cfb]/25 uppercase select-none">
            .AI
          </span> */}
        </div>
      </div>

      {/* Back to site link - Pill style button with micro-interactions */}
      <a
        className="group flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer"
        style={{
          color: '#a1a1a1',
          borderColor: 'rgba(255, 255, 255, 0.08)',
          backgroundColor: 'rgba(255, 255, 255, 0.02)',
        }}
        // onMouseEnter={(e) => {
        //   e.currentTarget.style.color = '#ffffff'
        //   e.currentTarget.style.borderColor = '#1b5cfb'
        //   e.currentTarget.style.backgroundColor = 'rgba(109, 59, 242, 0.06)'
        // }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = '#a1a1a1'
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)'
          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)'
        }}
        href="#"
      >
        <span className="material-symbols-outlined text-xs font-bold transition-transform duration-300 group-hover:-translate-x-0.5">
          arrow_left
        </span>
        Back to site
      </a>
    </nav>
  )
}
