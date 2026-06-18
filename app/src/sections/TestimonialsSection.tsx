import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import SectionLabel from '@/components/SectionLabel'
import ScrollReveal from '@/components/ScrollReveal'

export default function TestimonialsSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
        setIsPlaying(false)
      } else {
        videoRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  return (
    <section className="section-padding bg-deep-black">
      <div className="content-container max-w-[1000px] mx-auto text-center">
        <ScrollReveal direction="up" distance={30}>
          <SectionLabel text="Testimonials" />
        </ScrollReveal>

        <ScrollReveal direction="up" distance={30} delay={0.1}>
          <h2 className="heading-2 mt-4 mb-12 md:mb-16">
            What Our Partners Say
          </h2>
        </ScrollReveal>

        {/* Video Container */}
        <ScrollReveal direction="up" distance={40} delay={0.2}>
          <div className="relative w-full aspect-video max-w-[800px] mx-auto rounded-xl overflow-hidden shadow-video">
            {/* Decorative golden border frame */}
            <div
              className="absolute inset-[-8px] rounded-xl border border-gold/30 pointer-events-none z-10"
            />

            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              poster="./assets/hero-fallback.jpg"
              onEnded={() => setIsPlaying(false)}
            >
              <source src="./assets/testimonial-video.mp4" type="video/mp4" />
            </video>

            {/* Play Button */}
            {!isPlaying && (
              <button
                onClick={handlePlay}
                className="absolute inset-0 flex items-center justify-center z-20 group"
                aria-label="Play video"
              >
                <div className="w-16 h-16 rounded-full bg-gold/90 flex items-center justify-center group-hover:bg-gold group-hover:scale-110 transition-all duration-300">
                  <Play className="w-6 h-6 text-deep-black ml-1" fill="currentColor" />
                </div>
              </button>
            )}
          </div>
        </ScrollReveal>

        {/* Quote */}
        <ScrollReveal direction="up" distance={30} delay={0.3}>
          <div className="mt-12 relative">
            <span className="font-display text-[60px] md:text-[80px] text-gold/20 leading-none absolute -top-8 left-1/2 -translate-x-1/2">
              &ldquo;
            </span>
            <blockquote className="font-display text-[22px] md:text-[28px] font-normal leading-[1.5] text-off-white italic pt-8">
              Leuven International has been an exceptional distribution partner for
              our brand. Their deep understanding of the Qatar market, combined with
              their professional logistics and reliable delivery, has helped us
              expand our reach significantly. They truly care about building
              long-term partnerships.
            </blockquote>
          </div>
        </ScrollReveal>

        {/* Attribution */}
        <ScrollReveal direction="up" distance={20} delay={0.4}>
          <div className="mt-6">
            <p className="font-body text-[16px] text-white">Ahmed Al-Rashidi</p>
            <p className="font-body text-[14px] text-warm-gray">
              Regional Sales Director, POWNTY Middle East
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
