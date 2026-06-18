import { useCustomCursor } from '@/hooks/useCustomCursor'

export default function CustomCursor() {
  const cursorRef = useCustomCursor()

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-50 pointer-events-none hidden md:block"
      style={{
        width: '12px',
        height: '12px',
        borderRadius: '50%',
        border: '1px solid rgba(255,255,255,0.8)',
        backgroundColor: 'transparent',
        transition: 'width 0.3s ease, height 0.3s ease, background-color 0.3s ease, border-color 0.3s ease',
        mixBlendMode: 'difference',
      }}
    >
      <style>{`
        .cursor-hover {
          width: 48px !important;
          height: 48px !important;
          background-color: rgba(200, 183, 122, 0.2) !important;
          border-color: #c8b77a !important;
        }
      `}</style>
    </div>
  )
}
