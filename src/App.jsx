import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { useCountdown } from './hooks/useCountdown'
import posterImg from './assets/poster-new.jpg'
import lhLogo from './assets/livehouse-logo.png'

const SKILLBOX_URL = 'https://skillboxes.com/'

const SONGS = [
  { name: 'Champakali', album: 'Keychain Laalu', year: '2025', color: '#FBBF24', ytId: 'hI0F69b7BYk' },
  { name: 'Pyari Amaanat', album: 'Keychain Laalu', year: '2025', color: '#EC4899', ytId: 'pn7-ZM81hQM' },
  { name: 'Taaron Se', album: 'Keychain Laalu', year: '2025', color: '#06B6D4', ytId: 'WrczwHORF60' },
  { name: 'Rakhlo Tum Chupaake', album: 'Keychain Laalu', year: '2025', color: '#D946EF', ytId: 'slN2QlYr_-c' },
  { name: 'Chuppi', album: 'Keychain Laalu', year: '2025', color: '#10B981', ytId: 'GslCie3vS4o' },
  { name: 'Gulabo', album: 'Single', year: '2024', color: '#EC4899', ytId: 'tVAfKIyVJ-M' },
  { name: 'Maharani', album: 'Single', year: '2024', color: '#FBBF24', ytId: 'VhRJ-3T4Rcw' },
  { name: 'Bargad', album: 'Single', year: '2024', color: '#10B981', ytId: 'jfjXJpUNayg' },
]

export default function App() {
  const [ticketModal, setTicketModal] = useState(null)
  const [loading, setLoading] = useState(true)
  const [viewerCount] = useState(Math.floor(100 + Math.random() * 100))
  const [currentView, setCurrentView] = useState('home')
  const [activeSongId, setActiveSongId] = useState('jfjXJpUNayg')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  const handleBuyNow = () => { window.open(SKILLBOX_URL, '_blank'); setTicketModal(null) }

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div className="loading-screen" exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
            <div className="loading-logo">LIVEHOUSE</div>
            <div className="loading-bar"><div className="loading-bar-inner" /></div>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', marginTop: '1.5rem', letterSpacing: '0.2em' }}>ENTERING THE PARTY</p>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar currentView={currentView} setCurrentView={setCurrentView} />

      {currentView === 'home' && (
        <main>
          <HomeHero />
          <UpcomingEvents onShowDetails={() => setCurrentView('event')} />
          <ContactSection />
        </main>
      )}

      {currentView === 'work' && (
        <main>
          <WorkWithUsSection />
          <ContactSection />
        </main>
      )}

      {currentView === 'event' && (
        <>
          {/* Global YouTube Video Background — Arpit Bala Live Performance */}
          <div className="global-video-bg">
            <iframe
              src="https://www.youtube.com/embed/qCqMVOWpDSQ?autoplay=1&mute=1&loop=1&playlist=qCqMVOWpDSQ&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&start=30&vq=hd1080"
              title="Arpit Bala Live Performance"
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="global-video-iframe"
              style={{ filter: 'contrast(1.15) brightness(1.1) saturate(1.2)' }}
            />
          </div>

          {/* Global Autoplay Audio (Dynamic Track) */}
          {activeSongId && (
            <iframe
              src={`https://www.youtube.com/embed/${activeSongId}?autoplay=1&loop=1&playlist=${activeSongId}&controls=0`}
              title="Arpit Bala Audio Track"
              allow="autoplay; encrypted-media"
              style={{ position: 'absolute', width: 0, height: 0, border: 'none', opacity: 0, pointerEvents: 'none' }}
            />
          )}

          <main>
            <HeroSection />
            <CountdownSection />
            <DetailsSection />
            <MusicSection activeSongId={activeSongId} setActiveSongId={setActiveSongId} />
            <VenueSection />
            <TicketsSection onBuy={setTicketModal} />
          </main>
          
          {/* Floating CTA */}
          <motion.button
            className="floating-cta"
            onClick={() => window.open(SKILLBOX_URL, '_blank')}
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            transition={{ delay: 1, type: 'spring' }}
            whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
          >
            🎟️ Book Now — ⚡ 2,500 seats left
          </motion.button>

          <motion.div className="social-proof" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2 }}>
            🔥 {viewerCount} people viewing
          </motion.div>
        </>
      )}

      <footer className="footer">
        LiveHouse Events © 2026 — All rights reserved.
      </footer>

      {/* Ticket Modal */}
      <AnimatePresence>
        {ticketModal && (
          <motion.div className="ticket-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setTicketModal(null)}>
            <motion.div className="ticket-modal" initial={{ scale: 0.85, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.85, y: 40 }} transition={{ type: 'spring', stiffness: 200 }} onClick={e => e.stopPropagation()}>
              <button className="lightbox-close" onClick={() => setTicketModal(null)} style={{ position: 'absolute', top: '1rem', right: '1rem' }}>✕</button>
              <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🎟️</div>
              <h2>{ticketModal.name}</h2>
              <p style={{ fontSize: '1.8rem', fontWeight: 700, color: ticketModal.color, marginBottom: '0.5rem' }}>{ticketModal.price}</p>
              <p style={{ color: 'rgba(255,255,255,0.6)' }}>{ticketModal.desc}</p>
              <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', margin: '1rem 0', flexWrap: 'wrap' }}>
                <span className="badge badge-early">🐦 Early Bird: 12 days left</span>
                <span className="badge badge-phase">📅 Phase 1: 24 days left</span>
              </div>
              <button className="ticket-modal-buy" onClick={handleBuyNow}>🚀 Buy Tickets</button>
              <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>Secure checkout</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ── HOME HERO ── */
function HomeHero() {
  return (
    <section className="section home-hero-section" id="home">
      <div className="section-bg" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&q=80&w=2070)`, opacity: 0.15 }} />
      <motion.div className="section-content" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1 }}>
        <img src={lhLogo} alt="LiveHouse Events" className="home-logo" />
        <p className="home-quote">ENJOY EVERY BEAT LIVE</p>
      </motion.div>
    </section>
  )
}

/* ── UPCOMING EVENTS ── */
function UpcomingEvents({ onShowDetails }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <section className="section" id="events" ref={ref} style={{ background: 'var(--bg-dark)' }}>
      <div className="section-bg" style={{ backgroundImage: `url(${concertCrowd})`, opacity: 0.05 }} />
      <div className="section-content">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <h2 className="section-title">UPCOMING EVENTS</h2>
          <p className="section-subtitle">Experience the magic live</p>
        </motion.div>
        
        <motion.div className="upcoming-grid" initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }} style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center' }}>
          <div className="event-tile" style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(139, 92, 246, 0.2)', maxWidth: '400px', width: '100%' }}>
            <img src={posterImg} alt="Keychain Laalu Tour" className="event-tile-img" style={{ width: '100%', borderRadius: '12px', marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.1)' }} />
            <h3 className="event-tile-title" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.4rem', marginBottom: '0.5rem' }}>Arpit Bala - The Keychain Laalu Tour</h3>
            <p className="event-tile-date" style={{ color: 'var(--party-pink)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '1.5rem' }}>Bhopal • 1st May 2026</p>
            <button className="tile-btn hero-cta" onClick={() => { onShowDetails(); window.scrollTo(0,0); }} style={{ width: '100%', justifyContent: 'center' }}>
              Show Details ✨
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ── WORK WITH US ── */
function WorkWithUsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <section className="section" id="work" ref={ref} style={{ minHeight: '60vh', paddingTop: '150px' }}>
      <div className="section-content">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <h2 className="section-title">WORK WITH US</h2>
          <p className="section-subtitle">Join the LiveHouse Events family.</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }} style={{ maxWidth: '600px', margin: '3rem auto', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2.5rem' }}>
            Whether you're an artist looking to tour, a sponsor wanting to partner with India's most energetic youth events, or a passionate individual wanting to join our crew, we want to hear from you.
          </p>
          <button className="hero-cta" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} style={{ background: 'var(--party-purple)', color: '#fff' }}>
            ✉️ Get In Touch
          </button>
        </motion.div>
      </div>
    </section>
  )
}

/* ── NAVBAR ── */
function Navbar({ currentView, setCurrentView }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const homeLinks = ['Home', 'Events', 'Work With Us', 'Contact']
  const eventLinks = ['Home', 'Countdown', 'Details', 'Music', 'Venue', 'Tickets']
  const workLinks = ['Home', 'Work', 'Contact']
  const links = currentView === 'home' ? homeLinks : currentView === 'work' ? workLinks : eventLinks
  
  return (
    <motion.nav className="navbar" initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 2.5 }}>
      <div className="navbar-brand">LIVEHOUSE</div>
      <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        {currentView !== 'home' && (
          <li style={{ color: 'var(--party-cyan)' }} onClick={() => { setCurrentView('home'); setMenuOpen(false); window.scrollTo(0,0); }}>
            ← Back
          </li>
        )}
        {links.map(l => (
          <li key={l} onClick={() => { 
            if (l === 'Home' && currentView !== 'home') {
               setCurrentView('home'); window.scrollTo(0,0); setMenuOpen(false); return;
            }
            if (l === 'Work With Us') {
               setCurrentView('work'); window.scrollTo(0,0); setMenuOpen(false); return;
            }
            const sectionId = l === 'Work' ? 'work' : l.toLowerCase();
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' }); 
            setMenuOpen(false) 
          }}>
            {l}
          </li>
        ))}
      </ul>
      <div className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </div>
    </motion.nav>
  )
}

/* ── HERO ── */
function HeroSection() {
  return (
    <section className="section hero-section" id="home">
      <div className="section-overlay" style={{ background: 'linear-gradient(180deg, rgba(10,10,26,0.15) 0%, rgba(10,10,26,0.85) 100%)' }} />
      <motion.div className="section-content" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 2.8 }}>
        <h1 className="hero-title">ARPIT BALA</h1>
        <p className="hero-subtitle">The Keychain Laalu Tour</p>
        <p className="hero-city">BHOPAL</p>
        <p className="hero-date">1st May 2026 &nbsp;|&nbsp; 4:30 PM – 10:30 PM</p>
        <div className="hero-badges">
          <span className="badge badge-early">🐦 Early Bird — 12 days left</span>
          <span className="badge badge-phase">📅 Phase 1 — 24 days left</span>
        </div>
        <div className="hero-actions">
          <button className="hero-cta" onClick={() => window.open(SKILLBOX_URL, '_blank')}>
            🎟️ Get Your Tickets
          </button>
        </div>
      </motion.div>
    </section>
  )
}

/* ── COUNTDOWN ── */
function CountdownSection() {
  const { days, hours, minutes, seconds } = useCountdown()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <section className="section" id="countdown" ref={ref}>
      <div className="section-content">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <h2 className="section-title">THE COUNTDOWN</h2>
          <p className="section-subtitle">Every second counts. Don't miss it.</p>
        </motion.div>
        <motion.div className="countdown-grid" initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
          {[{ v: days, l: 'Days' }, { v: hours, l: 'Hours' }, { v: minutes, l: 'Minutes' }, { v: seconds, l: 'Seconds' }].map((item, i) => (
            <div className="countdown-box" key={i}>
              <div className="countdown-number">{String(item.v).padStart(2, '0')}</div>
              <div className="countdown-label">{item.l}</div>
            </div>
          ))}
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }} style={{ color: 'var(--party-yellow)', fontWeight: 600, marginTop: '1.5rem', fontSize: '1.1rem' }}>
          📅 Mark your calendar — 1st May 2026 | 4:30 PM IST
        </motion.p>
      </div>
    </section>
  )
}

/* ── DETAILS ── */
function DetailsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const cards = [
    { icon: '📅', title: 'Date & Time', text: '1st May 2026\n4:30 PM – 10:30 PM', color: 'var(--party-purple)' },
    { icon: '📍', title: 'Venue', text: 'Drive-In Cinema\nBhopal, MP', color: 'var(--party-pink)' },
    { icon: '🎤', title: 'Artist', text: 'Arpit Bala\nThe gen-z sensation', color: 'var(--party-cyan)' },
    { icon: '✨', title: 'Experience', text: 'One night. One city.\nUncountable memories.', color: 'var(--party-yellow)' },
  ]
  return (
    <section className="section" id="details" ref={ref}>
      <div className="section-content">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <h2 className="section-title">EVENT DETAILS</h2>
          <p className="section-subtitle">Everything you need to know</p>
        </motion.div>
        <div className="details-grid">
          {cards.map((c, i) => (
            <motion.div className="detail-card" key={i} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.15 }}>
              <div className="detail-icon">{c.icon}</div>
              <div className="detail-title" style={{ color: c.color }}>{c.title}</div>
              <div className="detail-text" style={{ whiteSpace: 'pre-line' }}>{c.text}</div>
            </motion.div>
          ))}
        </div>
        {/* Poster — full width */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.8 }} style={{ marginTop: '2.5rem' }}>
          <img src={posterImg} alt="Arpit Bala - Keychain Laalu India Tour" style={{
            width: '100%', maxWidth: '1100px', borderRadius: '16px',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            boxShadow: '0 20px 60px rgba(139, 92, 246, 0.15)',
          }} />
        </motion.div>
      </div>
    </section>
  )
}

/* ── MUSIC ── */
function MusicSection({ activeSongId, setActiveSongId }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <section className="section" id="music" ref={ref} style={{ minHeight: 'auto', padding: '5rem 0' }}>
      <div className="section-content">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <h2 className="section-title">HIS MUSIC 🎵</h2>
          <p className="section-subtitle">Hit tracks by Arpit Bala — The gen-z sensation</p>
        </motion.div>
        <div className="songs-list-container" style={{ position: 'relative', overflow: 'hidden', border: '1px solid rgba(139, 92, 246, 0.4)', borderRadius: '16px', padding: '0', margin: '2rem auto', width: '100%', maxWidth: '800px', boxShadow: '0 10px 40px rgba(0,0,0,0.5)' }}>
          <iframe
            src="https://www.youtube.com/embed/_xidSWTb9Q4?autoplay=1&mute=1&loop=1&playlist=_xidSWTb9Q4&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&start=2&vq=hd1080"
            title="Arpit Bala Concert Vertical Background"
            style={{ position: 'absolute', top: '50%', left: '50%', width: '100vw', height: '150vh', transform: 'translate(-50%, -50%) scale(1.5)', pointerEvents: 'none', zIndex: 0, opacity: 0.8, filter: 'contrast(1.1) brightness(1.05) saturate(1.1)' }}
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, rgba(15,10,30,0.4), rgba(15,10,30,0.7))', zIndex: 1 }} />
          <div className="songs-list" style={{ position: 'relative', zIndex: 2 }}>
            {SONGS.map((song, i) => {
              const isActive = song.ytId === activeSongId;
              return (
                <motion.div
                  className={`song-list-item ${isActive ? 'active-song' : ''}`}
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  onClick={() => setActiveSongId(isActive ? null : song.ytId)}
                  style={{ 
                    cursor: 'pointer', 
                    background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent', 
                    borderBottom: i === SONGS.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.05)',
                    padding: '1.2rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                  }}
                >
                  <div className="song-list-number" style={{ color: 'rgba(255,255,255,0.3)', fontWeight: 600, minWidth: '30px' }}>{String(i + 1).padStart(2, '0')}</div>
                  <div className="song-list-icon" style={{ color: isActive ? '#fff' : song.color, fontSize: '1.2rem', textShadow: isActive ? `0 0 10px ${song.color}` : 'none' }}>
                    {isActive ? '🔊' : '♪'}
                  </div>
                  <div className="song-list-details" style={{ flex: 1 }}>
                    <div className="song-list-name" style={{ color: isActive ? '#fff' : song.color, fontWeight: isActive ? 800 : 700, textShadow: isActive ? `0 0 10px ${song.color}` : 'none' }}>{song.name}</div>
                    <div className="song-list-album" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>{song.album} • {song.year}</div>
                  </div>
                  <div className="song-list-play" title={`Play ${song.name}`} style={{ color: isActive ? 'var(--party-cyan)' : 'rgba(255,255,255,0.5)', fontWeight: 800, fontSize: '0.9rem', padding: '0.5rem 1.2rem', borderRadius: '50px', background: isActive ? 'rgba(6,182,212,0.1)' : 'transparent', border: isActive ? '1px solid var(--party-cyan)' : '1px solid transparent', letterSpacing: '0.05em' }}>
                    {isActive ? 'PAUSE ⏸' : 'PLAY ▶'}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 1 }} style={{ marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          🎧 Click any track to play instantly
        </motion.p>
      </div>
    </section>
  )
}

/* ── VENUE ── */
function VenueSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <section className="section" id="venue" ref={ref}>
      <div className="section-content">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <h2 className="section-title">VENUE LAYOUT</h2>
          <p className="section-subtitle">Drive-In Cinema, Bhopal — Interactive Map</p>
        </motion.div>
        <motion.div className="venue-container" initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
          <div className="venue-map">
            {/* Stage */}
            <div className="venue-zone" style={{
              top: '4%', left: '10%', right: '10%', height: '13%',
              background: 'linear-gradient(180deg, rgba(139,92,246,0.5), rgba(139,92,246,0.15))',
              border: '2px solid var(--party-purple)', borderRadius: '10px 10px 50% 50%',
              boxShadow: '0 0 30px rgba(139,92,246,0.3)',
            }}>
              <span className="venue-zone-name" style={{ color: 'var(--party-yellow)' }}>🎤 STAGE</span>
            </div>
            {/* VVIP */}
            <div className="venue-zone" style={{
              top: '22%', left: '3%', width: '16%', height: '20%',
              background: 'rgba(251,191,36,0.1)', border: '2px solid var(--party-yellow)',
              boxShadow: '0 0 15px rgba(251,191,36,0.12)',
            }}>
              <span className="venue-zone-name" style={{ color: 'var(--party-yellow)' }}>👑 VVIP</span>
            </div>
            {/* VIP */}
            <div className="venue-zone" style={{
              top: '22%', left: '22%', width: '50%', height: '20%',
              background: 'rgba(236,72,153,0.12)', border: '2px solid var(--party-pink)',
              boxShadow: '0 0 15px rgba(236,72,153,0.15)',
            }}>
              <span className="venue-zone-name" style={{ color: 'var(--party-pink)' }}>⭐ VIP</span>
            </div>
            {/* ENTRANCE — right side with two paths */}
            <div style={{
              position: 'absolute', top: '20%', right: '0%', width: '16%', height: '72%',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start',
              gap: '0',
            }}>
              {/* Entrance label */}
              <div style={{
                background: 'rgba(236,72,153,0.2)', border: '2px solid var(--party-pink)',
                borderRadius: '10px', padding: '6px 14px', fontWeight: 700, fontSize: '0.75rem',
                color: 'var(--party-pink)', marginBottom: '8px', letterSpacing: '0.08em',
              }}>🚪 ENTRANCE</div>
              {/* Two entry paths */}
              <div style={{ display: 'flex', gap: '6px', width: '100%', flex: 1 }}>
                {/* VIP Entry */}
                <div style={{
                  flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
                  background: 'rgba(236,72,153,0.06)', border: '1px dashed var(--party-pink)',
                  borderRadius: '8px', padding: '6px 2px', justifyContent: 'space-between',
                }}>
                  <div style={{ fontSize: '0.55rem', color: 'var(--party-pink)', fontWeight: 700, textAlign: 'center' }}>VIP<br/>ENTRY</div>
                  <div style={{ fontSize: '1.2rem', color: 'var(--party-pink)' }}>←</div>
                  <div style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.5)', textAlign: 'center' }}>to VIP</div>
                </div>
                {/* Standard Entry */}
                <div style={{
                  flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
                  background: 'rgba(6,182,212,0.06)', border: '1px dashed var(--party-cyan)',
                  borderRadius: '8px', padding: '6px 2px', justifyContent: 'space-between',
                }}>
                  <div style={{ fontSize: '0.55rem', color: 'var(--party-cyan)', fontWeight: 700, textAlign: 'center' }}>STD<br/>ENTRY</div>
                  <div style={{ fontSize: '1.2rem', color: 'var(--party-cyan)' }}>↙</div>
                  <div style={{ fontSize: '0.5rem', color: 'rgba(255,255,255,0.5)', textAlign: 'center' }}>to Standard</div>
                </div>
              </div>
            </div>
            {/* Standard */}
            <div className="venue-zone" style={{
              top: '48%', left: '3%', right: '18%', height: '46%',
              background: 'rgba(6,182,212,0.08)', border: '2px solid var(--party-cyan)',
              boxShadow: '0 0 10px rgba(6,182,212,0.1)',
            }}>
              <span className="venue-zone-name" style={{ color: 'var(--party-cyan)' }}>🧍 STANDARD</span>
              <span className="venue-zone-price" style={{ color: 'rgba(255,255,255,0.6)' }}>Standing</span>
              {/* Food stalls */}
              {[
                { pos: { top: '8px', left: '8px' }, label: '🍕 Food' },
                { pos: { top: '8px', right: '8px' }, label: '🥤 Drinks' },
                { pos: { bottom: '8px', left: '8px' }, label: '🍔 Snacks' },
                { pos: { bottom: '8px', right: '8px' }, label: '🧃 Stall' },
              ].map((s, i) => (
                <div key={i} style={{
                  position: 'absolute', ...s.pos,
                  padding: '3px 10px', background: 'rgba(16,185,129,0.2)',
                  border: '1px solid rgba(16,185,129,0.5)', borderRadius: '6px',
                  fontSize: '0.65rem', color: 'var(--party-green)', fontWeight: 600,
                }}>{s.label}</div>
              ))}
            </div>
          </div>
          <div className="venue-legend">
            {[
              { c: 'var(--party-yellow)', l: 'VVIP' },
              { c: 'var(--party-pink)', l: 'VIP' },
              { c: 'var(--party-cyan)', l: 'Standard' },
              { c: 'var(--party-green)', l: 'Food Stalls' },
            ].map((item, i) => (
              <div className="legend-item" key={i}>
                <div className="legend-dot" style={{ background: item.c }} /> {item.l}
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '1rem' }}>2,500 seats available</p>
        </motion.div>
      </div>
    </section>
  )
}

/* ── TICKETS ── */
const TICKET_PHASES = [
  {
    targetDate: '2026-04-15T23:59:59+05:30',
    title: 'Early Bird',
    tickets: [
      { name: 'General Student', qty: 462, price: '₹949' },
      { name: 'General', qty: 463, price: '₹999' },
      { name: 'VIP Student', qty: 125, price: '₹2239' },
      { name: 'VIP', qty: 125, price: '₹2419' },
      { name: 'VVIP', qty: 20, price: '₹8259' },
    ]
  },
  {
    targetDate: '2026-05-01T16:30:00+05:30',
    title: 'Phase 1',
    tickets: [
      { name: 'General Student', qty: 462, price: '₹1059' },
      { name: 'General', qty: 463, price: '₹1179' },
      { name: 'VIP Student', qty: 125, price: '₹2539' },
      { name: 'VIP', qty: 125, price: '₹2889' },
      { name: 'VVIP', qty: 20, price: '₹9439' },
    ]
  }
]

function PhaseTimer({ targetDateStr }) {
  const timeLeft = useCountdown(targetDateStr)
  if (timeLeft.total <= 0) return <div className="phase-timer-inline">Ended</div>
  return (
    <div className="phase-timer-inline">
      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginRight: '0.2rem' }}>Ends in</span>
      <div className="phase-timer-unit">{timeLeft.days}d</div>:
      <div className="phase-timer-unit">{timeLeft.hours}h</div>:
      <div className="phase-timer-unit">{timeLeft.minutes}m</div>:
      <div className="phase-timer-unit">{timeLeft.seconds}s</div>
    </div>
  )
}

function TicketsSection({ onBuy }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <section className="section" id="tickets" ref={ref}>
      <div className="section-content">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <h2 className="section-title">GET YOUR TICKETS</h2>
          <p className="section-subtitle">Reserve your spot. Limited allocations available.</p>
        </motion.div>
        
        <div className="ticket-phases">
          {TICKET_PHASES.map((phase, i) => (
            <motion.div className="ticket-phase" key={i} initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.2 }}>
              <div className="ticket-phase-header">
                <div className="ticket-phase-title">{phase.title}</div>
                <PhaseTimer targetDateStr={phase.targetDate} />
              </div>
              <div className="ticket-list">
                <div className="ticket-list-header">
                  <div>Ticket Name</div>
                  <div>Price</div>
                  <div></div>
                </div>
                {phase.tickets.map((t, j) => (
                  <div className="ticket-list-row" key={j}>
                    <div className="ticket-row-name" style={{ color: t.name.includes('VVIP') ? 'var(--party-yellow)' : t.name.includes('VIP') ? 'var(--party-pink)' : 'var(--party-cyan)' }}>
                      {t.name}
                    </div>
                    <div className="ticket-row-price">{t.price}</div>
                    <button className="ticket-row-buy" onClick={() => onBuy(t)}>
                      🎟️ Buy Now
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

/* ── CONTACT ── */
function ContactSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="section-content">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <h2 className="section-title">GET IN TOUCH</h2>
          <p className="section-subtitle">Have questions? We'd love to hear from you.</p>
        </motion.div>
        <motion.div className="contact-grid" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}>
          <form className="contact-form" action="https://formsubmit.co/dasnirmalya486@gmail.com" method="POST">
            <input type="hidden" name="_subject" value="New Contact Form Submission - LiveHouse Events" />
            <input type="hidden" name="_captcha" value="true" />
            <input type="text" name="Name" placeholder="Your Name" required />
            <input type="email" name="Email" placeholder="Email Address" required />
            <textarea name="Message" placeholder="Your Message" rows={4} required />
            <button type="submit">Send Message ✨</button>
          </form>
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon" style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)' }}>📧</div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: '2px' }}>Email</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>hello@livehouse.events</div>
              </div>
            </div>

            <a className="contact-item" href="https://wa.me/917008494849" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="contact-icon" style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', cursor: 'pointer' }}>💬</div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: '2px' }}>WhatsApp</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>+91 70084 94849</div>
              </div>
            </a>

            <a className="contact-item" href="https://www.instagram.com/livehouse_events?igsh=d3BobXloM3BjYnI5" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="contact-icon" style={{ background: 'rgba(236,72,153,0.15)', border: '1px solid rgba(236,72,153,0.3)', cursor: 'pointer' }}>📸</div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: '2px' }}>Instagram</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>@livehouse_events</div>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
