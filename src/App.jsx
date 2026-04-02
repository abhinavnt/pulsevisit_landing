import { useEffect, useRef } from 'react';

export default function App() {
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const dotRef = useRef(null);

  // Subtle mouse movement parallax for the glass card + cursor follow
  useEffect(() => {
    const handleMouseMove = (e) => {
      // Glow and Dot movement
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }

      // Card parallax
      if (cardRef.current) {
        const x = (window.innerWidth / 2 - e.pageX) / 50;
        const y = (window.innerHeight / 2 - e.pageY) / 50;
        cardRef.current.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* ---- Cursor Follower ---- */}
      <div ref={glowRef} className="cursor-glow hidden sm:block" />
      <div ref={dotRef} className="cursor-dot hidden sm:block" />

      {/* ---- Ambient Background Blobs ---- */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="blob" />
        <div className="blob blob-blue" />
      </div>

      {/* ---- SECTION 1: HERO ---- */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-5 py-10 relative">
        {/* Logo GIF */}
        <div className="mb-10 logo-animate">
          <img
            src="/pulsevisit.gif"
            alt="PulseVisit Logo"
            style={{ 
              width: '420px', 
              height: 'auto',
              mixBlendMode: 'multiply',
              filter: 'contrast(1.1) brightness(1.1)'
            }}
          />
        </div>

        {/* Headline */}
        <h1
          className="font-extrabold tracking-tight mb-4 text-[clamp(2.2rem,8vw,4rem)]"
          style={{ color: '#0A3D62', letterSpacing: '-1.5px' }}
        >
          Launching Soon
        </h1>

        {/* Tagline */}
        <p
          className="text-[1.1rem] font-bold uppercase tracking-[4px] mb-12"
          style={{ color: '#16A085' }}
        >
          Your Smart Healthcare Experience
        </p>

        {/* Scroll hint */}
        <div
          className="absolute bottom-10 scroll-bounce text-xs font-bold uppercase tracking-[3px]"
          style={{ color: '#16A085' }}
        >
          Scroll to explore
        </div>
      </section>

      {/* ---- SECTION 2: KNOW MORE ---- */}
      <section
        id="info"
        className="min-h-screen flex flex-col justify-center items-center text-center px-5 py-10 relative"
      >
        <div
          ref={cardRef}
          className="glass-card"
        >
          <h2 className="card-h2 font-extrabold">
            Know More
          </h2>
          <p className="card-p">
            Experience the next evolution in healthcare. PulseVisit connects you
            with top-tier medical professionals through a seamless, smart, and
            simplified interface.
          </p>

          <p
            className="text-xs font-extrabold uppercase tracking-[2px] mb-3"
            style={{ color: '#16A085' }}
          >
            Contact Us
          </p>
          <a
            href="mailto:hello@pulsevisit.com"
            className="email-pill mt-2"
          >
            hello@pulsevisit.com
          </a>
        </div>
      </section>

      {/* ---- Footer ---- */}
      <footer>
        © PulseVisit | Healthcare Simplified
      </footer>
    </>
  );
}
