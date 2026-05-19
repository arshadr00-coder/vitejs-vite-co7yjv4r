import { useState, useEffect, useRef } from 'react';

// ─── DATA ───────────────────────────────────────────────────────────────────
const SCHOOL = {
  name: 'Subhash Memorial English School',
  short: 'SMES',
  motto: 'Light of Education',
  tagline: 'Illuminating Minds · Shaping Futures',
  founded: '1969',
  board: 'Karnataka State Board (KSEEB)',
  medium: 'English Medium',
  type: 'Co-Educational',
  levels: 'Play School · Primary · Upper Primary · High School',
  email: 'subhashschool@gmail.com',
  website: 'subhashmemorial.nextelement.org',
  whatsapp: '919845044454',
  whatsappMsg: 'Namaste! I want admission details for 2026-27',
};

const BRANCHES = [
  {
    id: 1,
    name: 'Chamundi Nagar (North Campus)',
    area: 'R.T. Nagar',
    address:
      'Venkatashamappa Layout, Chamundi Nagar, R.T. Nagar, Bengaluru – 560032',
    phone: '+91 70262 94445',
    mobile: '+91 98450 44454',
    landmark: 'Near R.T. Nagar Bus Stand',
    established: '1983',
    grades: 'Play School – Grade 10',
    timings: '8:30 AM – 4:30 PM',
    color: 'from-blue-600 to-blue-800',
    mapLink: 'https://maps.app.goo.gl/vfnKmVXMtP3L738Q8',
    photo:
      'https://scontent.fblr24-1.fna.fbcdn.net/v/t39.30808-6/480699117_1004954311685071_7727238490234785450_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=PBXDrdbinGoQ7kNvwHuY8pf&_nc_oc=AdqY_2dMcyLozHmrcoVBddCE4pKyDfwHlYj-i-9K7UOdSr8nNdLNsfxVjUPEWJrFrbVdH1y6rrH8x7MLsbzSnwfa&_nc_zt=23&_nc_ht=scontent.fblr24-1.fna&_nc_gid=nMwd9YZCcmG6CrH4i0CeKw&_nc_ss=7b289&oh=00_Af4tRVOc0DCwd8RStuK3J7_ClGBX2RlDbx2iAN1yveMEPg&oe=6A12431E',
    icon: '🏫',
  },
  {
    id: 2,
    name: 'DJ Halli Campus',
    area: 'Devara Jeevanahalli',
    address: '2nd Cross, Model Layout, D.J. Halli, Bengaluru – 560045',
    phone: '+91 70262 74445',
    mobile: '+91 98450 44454',
    landmark: 'Near DJ Halli Market',
    established: '1969',
    grades: 'Play School – Grade 10',
    timings: '8:30 AM – 4:30 PM',
    color: 'from-emerald-600 to-emerald-800',
    mapLink: 'https://maps.app.goo.gl/Z2hTtZ3w6m4Pp1U68',
    icon: '🎓',
  },
  {
    id: 3,
    name: 'Padarayanapura Campus',
    area: 'Padarayanapura',
    address: 'No. 3/3, 1st Cross, Padarayanapura, Bengaluru – 560026',
    phone: '+91 70262 74445',
    mobile: '+91 99002 17524',
    landmark: 'Near Padarayanapura Police Station',
    established: '1969',
    grades: 'Play School – Grade 10',
    timings: '10:00 AM – 4:30 PM',
    color: 'from-violet-600 to-violet-800',
    mapLink: 'https://maps.google.com/?q=Padarayanapura+Bangalore',
    icon: '📚',
  },
  {
    id: 5,
    name: 'RT Nagar (Shadabnagar) Campus',
    area: 'RT Nagar / Dinnur',
    address: 'Shadabnagar, R.T. Nagar, Bengaluru – 560032',
    phone: '+91 70261 24445',
    mobile: '+91 80234 10852',
    landmark: 'Near RT Nagar Main Road',
    established: '1969',
    grades: 'Play School – Grade 10',
    timings: '8:30 AM – 4:30 PM',
    color: 'from-teal-600 to-cyan-700',
    mapLink: 'https://maps.app.goo.gl/p35QebrssVD9hXgb8',
    icon: '✨',
  },
];

const FACILITIES = [
  {
    icon: '🖥️',
    title: 'Smart Classrooms',
    desc: 'Interactive digital boards in every classroom with modern AV systems',
  },
  {
    icon: '💻',
    title: 'Computer Lab',
    desc: 'State-of-the-art computer lab with latest hardware & software',
  },
  {
    icon: '🔬',
    title: 'Science Lab',
    desc: 'Fully equipped physics, chemistry & biology laboratories',
  },
  {
    icon: '📖',
    title: 'Library',
    desc: 'Rich library with 5000+ books, journals & digital resources',
  },
  {
    icon: '⚽',
    title: 'Sports Ground',
    desc: 'Cricket, basketball, volleyball, badminton & table tennis facilities',
  },
  {
    icon: '🎨',
    title: 'Art Studio',
    desc: 'Dedicated creative arts space for drawing, painting & crafts',
  },
  {
    icon: '🎵',
    title: 'Music Room',
    desc: 'Soundproofed music room with classical & modern instruments',
  },
  {
    icon: '🔒',
    title: 'CCTV Security',
    desc: '24/7 CCTV monitoring with parent app tracking system',
  },
  {
    icon: '🚌',
    title: 'Transport',
    desc: 'Safe school bus service across North & Central Bengaluru',
  },
  {
    icon: '🧮',
    title: 'Abacus Centre',
    desc: 'Advanced arithmetic program for mental agility & proficiency',
  },
  {
    icon: '🏆',
    title: 'Activity Hall',
    desc: 'Multipurpose hall for events, competitions & performances',
  },
  {
    icon: '🌿',
    title: 'Nature Museum',
    desc: 'Unique museum showcasing natural & scientific specimens',
  },
];

const PROGRAMS = [
  {
    icon: '👶',
    level: 'Play School',
    age: '2.5 – 4 yrs',
    desc: 'Nurturing environment for early childhood development',
  },
  {
    icon: '🌱',
    level: 'Primary (1–5)',
    age: '6 – 10 yrs',
    desc: 'Strong foundation in literacy, numeracy & values',
  },
  {
    icon: '📗',
    level: 'Upper Primary (6–8)',
    age: '11 – 13 yrs',
    desc: 'Comprehensive curriculum with activity-based learning',
  },
  {
    icon: '🎯',
    level: 'High School (9–10)',
    age: '14 – 15 yrs',
    desc: 'KSEEB board preparation with focused mentorship',
  },
];

const TESTIMONIALS = [
  {
    name: 'Salma Begum',
    role: 'Parent – DJ Halli Campus',
    rating: 5,
    text: 'The teachers are very dedicated and caring. My son has shown remarkable improvement in just one year. The CCTV tracking app gives me peace of mind.',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Parent – Sanjay Nagar Campus',
    rating: 5,
    text: 'Excellent school with great facilities. The abacus and personality development programs are wonderful additions. Highly recommend SMES!',
  },
  {
    name: 'Fathima Noor',
    role: 'Parent – Padarayanapura Campus',
    rating: 4,
    text: "More than 50 years of educational legacy! My children are thriving here. The school's values and humanistic approach are truly commendable.",
  },
  {
    name: 'Suresh Naidu',
    role: 'Alumni – Chamundi Nagar Campus',
    rating: 5,
    text: 'I studied here and now my children do too. SMES shaped my personality and career. Forever grateful to the school and its teachers.',
  },
];

const FAQS = [
  {
    q: 'What is the academic session start date?',
    a: 'The academic session begins in April/May. Admissions for 2026-27 are now open. Please contact the nearest campus for exact dates.',
  },
  {
    q: 'What curriculum does SMES follow?',
    a: 'SMES follows the Karnataka State Board (KSEEB) curriculum with English as the medium of instruction.',
  },
  {
    q: 'Is transport facility available?',
    a: 'Yes, school buses operate across North and Central Bengaluru. Please contact your nearest branch for route details.',
  },
  {
    q: 'What is the student-teacher ratio?',
    a: 'We maintain an excellent 26:1 student-teacher ratio ensuring personalised attention for every child.',
  },
  {
    q: 'Are there extra-curricular activities?',
    a: 'Yes! We offer sports, dance, singing, quiz, abacus, personality development workshops, newspaper reading programs and more.',
  },
  {
    q: 'How do I apply for admission?',
    a: 'You can visit any campus, call us, or click the WhatsApp button to get instant admission details. Admission forms are available at all branches.',
  },
];

const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Enquire',
    desc: 'Call, WhatsApp, or visit the nearest campus for information',
  },
  {
    step: '02',
    title: 'Visit Campus',
    desc: 'Schedule a campus tour and meet our academic team',
  },
  {
    step: '03',
    title: 'Fill Form',
    desc: 'Submit the admission form with required documents',
  },
  {
    step: '04',
    title: 'Assessment',
    desc: 'Age-appropriate interaction & readiness assessment',
  },
  {
    step: '05',
    title: 'Confirm Seat',
    desc: "Pay fees and confirm your child's admission",
  },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const openWhatsApp = () => {
  const link = `https://api.whatsapp.com/send?phone=${
    SCHOOL.whatsapp
  }&text=${encodeURIComponent(SCHOOL.whatsappMsg)}`;
  window.open(link, '_blank');
};

const StarRating = ({ rating }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <span
        key={i}
        style={{ color: i <= rating ? '#f59e0b' : '#d1d5db', fontSize: 14 }}
      >
        ★
      </span>
    ))}
  </div>
);

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['About', 'Branches', 'Facilities', 'Admissions', 'Contact'];

  const scrollTo = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        boxShadow: scrolled ? '0 1px 30px rgba(0,0,0,0.08)' : 'none',
        transition: 'all 0.4s ease',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : 'none',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 68,
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            cursor: 'pointer',
          }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #2563eb, #059669)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
              fontWeight: 800,
              color: 'white',
              boxShadow: '0 4px 12px rgba(37,99,235,0.35)',
            }}
          >
            S
          </div>
          <div>
            <div
              style={{
                fontSize: 15,
                fontWeight: 800,
                color: scrolled ? '#1e293b' : 'white',
                lineHeight: 1.1,
              }}
            >
              {SCHOOL.short}
            </div>
            <div
              style={{
                fontSize: 10,
                color: scrolled ? '#64748b' : 'rgba(255,255,255,0.8)',
                fontWeight: 500,
                letterSpacing: '0.05em',
              }}
            >
              {SCHOOL.motto.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Desktop Links */}
        <div
          style={{ display: 'flex', gap: 32, alignItems: 'center' }}
          className="desktop-nav"
        >
          {links.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: 600,
                color: scrolled ? '#334155' : 'rgba(255,255,255,0.9)',
                transition: 'color 0.2s',
              }}
            >
              {l}
            </button>
          ))}
          <button
            onClick={openWhatsApp}
            style={{
              background: 'linear-gradient(135deg, #25d366, #128c7e)',
              color: 'white',
              border: 'none',
              borderRadius: 100,
              padding: '8px 20px',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              boxShadow: '0 4px 12px rgba(37,211,102,0.4)',
            }}
          >
            <span>💬</span> WhatsApp
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 6,
            display: 'none',
          }}
          className="mobile-hamburger"
        >
          <div
            style={{
              width: 22,
              height: 2,
              background: scrolled ? '#1e293b' : 'white',
              marginBottom: 5,
              transition: 'all 0.3s',
              transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none',
            }}
          />
          <div
            style={{
              width: 22,
              height: 2,
              background: scrolled ? '#1e293b' : 'white',
              marginBottom: 5,
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <div
            style={{
              width: 22,
              height: 2,
              background: scrolled ? '#1e293b' : 'white',
              transition: 'all 0.3s',
              transform: menuOpen
                ? 'rotate(-45deg) translate(5px,-5px)'
                : 'none',
            }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: 'white',
            padding: '16px 24px 24px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
          }}
        >
          {links.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                background: 'none',
                border: 'none',
                padding: '12px 0',
                fontSize: 15,
                fontWeight: 600,
                color: '#1e293b',
                cursor: 'pointer',
                borderBottom: '1px solid #f1f5f9',
              }}
            >
              {l}
            </button>
          ))}
          <button
            onClick={openWhatsApp}
            style={{
              marginTop: 16,
              width: '100%',
              background: 'linear-gradient(135deg, #25d366, #128c7e)',
              color: 'white',
              border: 'none',
              borderRadius: 12,
              padding: '12px',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            💬 WhatsApp Us
          </button>
        </div>
      )}

      <style>{`
        @media(max-width:768px){.desktop-nav{display:none!important}.mobile-hamburger{display:block!important}}
      `}</style>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        background:
          'linear-gradient(135deg, #0f172a 0%, #1e3a5f 40%, #064e3b 100%)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Animated background blobs */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: 600,
            height: 600,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(37,99,235,0.25) 0%, transparent 70%)',
            top: -200,
            right: -100,
            animation: 'float1 8s ease-in-out infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(5,150,105,0.2) 0%, transparent 70%)',
            bottom: -100,
            left: -100,
            animation: 'float2 10s ease-in-out infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 300,
            height: 300,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
            top: '40%',
            left: '40%',
            animation: 'float3 12s ease-in-out infinite',
          }}
        />
        {/* Grid pattern */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div
        style={{
          position: 'relative',
          maxWidth: 1200,
          margin: '0 auto',
          padding: '100px 24px 60px',
          width: '100%',
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 100,
            padding: '6px 16px',
            marginBottom: 28,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#22c55e',
              animation: 'pulse 2s infinite',
              display: 'inline-block',
            }}
          />
          <span
            style={{
              color: 'rgba(255,255,255,0.9)',
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            🎓 Admissions Open 2026–27
          </span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: 900,
            color: 'white',
            lineHeight: 1.05,
            marginBottom: 12,
            letterSpacing: '-0.02em',
          }}
        >
          {SCHOOL.name}
        </h1>
        <div
          style={{
            fontSize: 'clamp(16px, 2.5vw, 22px)',
            color: '#34d399',
            fontWeight: 700,
            marginBottom: 16,
            letterSpacing: '0.08em',
          }}
        >
          ✦ {SCHOOL.motto.toUpperCase()} ✦
        </div>
        <p
          style={{
            fontSize: 'clamp(15px, 2vw, 19px)',
            color: 'rgba(255,255,255,0.75)',
            maxWidth: 580,
            lineHeight: 1.7,
            marginBottom: 40,
          }}
        >
          Bengaluru's trusted educational institution since{' '}
          <strong style={{ color: 'white' }}>{SCHOOL.founded}</strong> —
          nurturing excellence across{' '}
          <strong style={{ color: '#93c5fd' }}>5 campuses</strong> in North &
          Central Bengaluru with Karnataka State Board curriculum.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 14,
            marginBottom: 60,
          }}
        >
          <button
            onClick={openWhatsApp}
            style={{
              background: 'linear-gradient(135deg, #25d366, #128c7e)',
              color: 'white',
              border: 'none',
              borderRadius: 14,
              padding: '14px 28px',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 8px 24px rgba(37,211,102,0.4)',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={(e) =>
              (e.target.style.transform = 'translateY(-2px)')
            }
            onMouseLeave={(e) => (e.target.style.transform = 'none')}
          >
            💬 WhatsApp for Admission
          </button>
          <a
            href="tel:+919845044454"
            onClick={(e) => {
              e.preventDefault();
              window.location.href = 'tel:+919845044454';
            }}
            style={{
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 14,
              padding: '14px 28px',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              textDecoration: 'none',
            }}
          >
            📞 Call Now
          </a>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
          {[
            { n: '55+', l: 'Years of Excellence' },
            { n: '5', l: 'Campuses' },
            { n: '5000+', l: 'Students Enrolled' },
            { n: '4.5★', l: 'Parent Rating' },
          ].map((s) => (
            <div key={s.l} style={{ textAlign: 'center', minWidth: 100 }}>
              <div
                style={{
                  fontSize: 'clamp(24px, 4vw, 36px)',
                  fontWeight: 900,
                  color: '#34d399',
                  lineHeight: 1,
                }}
              >
                {s.n}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: 'rgba(255,255,255,0.6)',
                  fontWeight: 500,
                  marginTop: 4,
                }}
              >
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          animation: 'bounce 2s infinite',
        }}
      >
        <div
          style={{
            width: 28,
            height: 48,
            border: '2px solid rgba(255,255,255,0.3)',
            borderRadius: 20,
            display: 'flex',
            justifyContent: 'center',
            paddingTop: 8,
          }}
        >
          <div
            style={{
              width: 4,
              height: 8,
              background: 'white',
              borderRadius: 4,
              animation: 'scrollDot 2s infinite',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes float1{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-20px,20px) scale(1.05)}}
        @keyframes float2{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(20px,-15px) scale(1.08)}}
        @keyframes float3{0%,100%{transform:translate(0,0)}50%{transform:translate(-10px,10px)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
        @keyframes bounce{0%,100%{transform:translateX(-50%) translateY(0)}50%{transform:translateX(-50%) translateY(8px)}}
        @keyframes scrollDot{0%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(12px)}}
      `}</style>
    </section>
  );
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" style={{ padding: '96px 24px', background: '#f8fafc' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel label="About Us" />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
            gap: 40,
            alignItems: 'center',
          }}
        >
          <div>
            <h2
              style={{
                fontSize: 'clamp(28px,4vw,44px)',
                fontWeight: 900,
                color: '#0f172a',
                marginBottom: 20,
                lineHeight: 1.1,
              }}
            >
              55+ Years of
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg,#2563eb,#059669)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Educational Legacy
              </span>
            </h2>
            <p
              style={{
                color: '#475569',
                lineHeight: 1.8,
                fontSize: 16,
                marginBottom: 16,
              }}
            >
              Founded in <strong>1969</strong> by the visionary{' '}
              <strong>Sir M. Zaheer Ahmed Qadri</strong>, Subhash Memorial
              English School stands as a beacon of educational excellence in
              Bengaluru.
            </p>
            <p
              style={{
                color: '#475569',
                lineHeight: 1.8,
                fontSize: 16,
                marginBottom: 24,
              }}
            >
              With 5 thriving campuses across North and Central Bengaluru, SMES
              has nurtured thousands of young minds with a unique blend of
              academic rigour, humanistic values, and modern technology. Our
              motto — <em>"Light of Education"</em> — guides every classroom,
              every child, every day.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {[
                'Karnataka State Board',
                'English Medium',
                'Co-Educational',
                'Play–Grade 10',
              ].map((t) => (
                <span
                  key={t}
                  style={{
                    background: 'linear-gradient(135deg,#eff6ff,#ecfdf5)',
                    border: '1px solid #bfdbfe',
                    color: '#1d4ed8',
                    borderRadius: 100,
                    padding: '4px 14px',
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Bento stats */}
          <div
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
          >
            {[
              {
                n: '1969',
                l: 'Founded',
                bg: 'linear-gradient(135deg,#2563eb,#1d4ed8)',
                icon: '🏛️',
              },
              {
                n: '5',
                l: 'Campuses',
                bg: 'linear-gradient(135deg,#059669,#047857)',
                icon: '📍',
              },
              {
                n: '55+',
                l: 'Years Strong',
                bg: 'linear-gradient(135deg,#7c3aed,#5b21b6)',
                icon: '⭐',
              },
              {
                n: '4.5★',
                l: 'Avg Rating',
                bg: 'linear-gradient(135deg,#f59e0b,#d97706)',
                icon: '🏆',
              },
            ].map((s) => (
              <div
                key={s.l}
                style={{
                  background: s.bg,
                  borderRadius: 24,
                  padding: '28px 20px',
                  color: 'white',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 28, marginBottom: 4 }}>{s.icon}</div>
                <div style={{ fontSize: 28, fontWeight: 900, lineHeight: 1 }}>
                  {s.n}
                </div>
                <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PROGRAMS ────────────────────────────────────────────────────────────────
function Programs() {
  return (
    <section style={{ padding: '96px 24px', background: 'white' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel label="Academic Programs" />
        <h2
          style={{
            fontSize: 'clamp(26px,4vw,40px)',
            fontWeight: 900,
            color: '#0f172a',
            marginBottom: 48,
            textAlign: 'center',
          }}
        >
          Learning for Every Stage
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
            gap: 24,
          }}
        >
          {PROGRAMS.map((p, i) => (
            <div
              key={i}
              style={{
                border: '1px solid #e2e8f0',
                borderRadius: 24,
                padding: '32px 24px',
                textAlign: 'center',
                transition: 'all 0.3s',
                cursor: 'default',
                background: 'white',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
                e.currentTarget.style.borderColor = '#bfdbfe';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
                e.currentTarget.style.borderColor = '#e2e8f0';
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 12 }}>{p.icon}</div>
              <h3
                style={{
                  fontSize: 17,
                  fontWeight: 800,
                  color: '#0f172a',
                  marginBottom: 4,
                }}
              >
                {p.level}
              </h3>
              <div
                style={{
                  fontSize: 12,
                  color: '#64748b',
                  marginBottom: 10,
                  fontWeight: 600,
                }}
              >
                Ages: {p.age}
              </div>
              <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6 }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FACILITIES ───────────────────────────────────────────────────────────────
function Facilities() {
  return (
    <section
      id="facilities"
      style={{
        padding: '96px 24px',
        background: 'linear-gradient(135deg,#0f172a,#1e3a5f)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel label="World-Class Facilities" light />
        <h2
          style={{
            fontSize: 'clamp(26px,4vw,42px)',
            fontWeight: 900,
            color: 'white',
            marginBottom: 48,
            textAlign: 'center',
          }}
        >
          Everything Your Child Needs to{' '}
          <span style={{ color: '#34d399' }}>Thrive</span>
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))',
            gap: 20,
          }}
        >
          {FACILITIES.map((f, i) => (
            <div
              key={i}
              style={{
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 20,
                padding: '24px 20px',
                transition: 'all 0.3s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.transform = 'none';
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 10 }}>{f.icon}</div>
              <h3
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: 'white',
                  marginBottom: 6,
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.5,
                }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── BRANCHES ────────────────────────────────────────────────────────────────
function Branches() {
  return (
    <section
      id="branches"
      style={{ padding: '96px 24px', background: '#f8fafc' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel label="Our Campuses" />
        <h2
          style={{
            fontSize: 'clamp(26px,4vw,42px)',
            fontWeight: 900,
            color: '#0f172a',
            marginBottom: 16,
            textAlign: 'center',
          }}
        >
          5 Campuses Across Bengaluru
        </h2>
        <p
          style={{
            textAlign: 'center',
            color: '#64748b',
            marginBottom: 48,
            fontSize: 15,
          }}
        >
          Serving North & Central Bengaluru with excellence since 1969
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))',
            gap: 24,
          }}
        >
          {BRANCHES.map((b) => (
            <BranchCard key={b.id} b={b} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BranchCard({ b }) {
  return (
    <div
      style={{
        borderRadius: 28,
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        background: 'white',
        transition: 'all 0.3s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = '0 20px 48px rgba(0,0,0,0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'none';
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
      }}
    >
      <div style={{ position: 'relative', overflow: 'hidden', minHeight: 140 }}>
        {b.photo && (
          <img
            src={b.photo}
            alt={b.name}
            style={{
              width: '100%',
              height: 160,
              objectFit: 'cover',
              display: 'block',
            }}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        )}
        <div
          style={{
            background: `linear-gradient(135deg,${b.color
              .replace('from-', '')
              .replace(' to-', ',')
              .split(',')
              .map((c) => {
                const m = {
                  'blue-600': '#2563eb',
                  'blue-800': '#1e40af',
                  'emerald-600': '#059669',
                  'emerald-800': '#065f46',
                  'violet-600': '#7c3aed',
                  'violet-800': '#5b21b6',
                  'orange-500': '#f97316',
                  'red-600': '#dc2626',
                  'teal-600': '#0d9488',
                  'cyan-700': '#0e7490',
                };
                return m[c] || '#2563eb';
              })
              .join(',')},0.85)`,
            padding: '16px 24px',
            position: b.photo ? 'absolute' : 'relative',
            bottom: 0,
            left: 0,
            right: 0,
          }}
        >
          <div style={{ fontSize: 28, marginBottom: 4 }}>{b.icon}</div>
          <h3
            style={{
              fontSize: 17,
              fontWeight: 800,
              color: 'white',
              marginBottom: 2,
            }}
          >
            {b.name}
          </h3>
          <div
            style={{
              fontSize: 11,
              color: 'rgba(255,255,255,0.85)',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            {b.area}
          </div>
        </div>
      </div>
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
          <span style={{ fontSize: 16 }}>📍</span>
          <p
            style={{
              fontSize: 13,
              color: '#475569',
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            {b.address}
          </p>
        </div>
        <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>
          🏛️ Est. {b.established} &nbsp;|&nbsp; 🎓 {b.grades}
        </div>
        <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>
          ⏰ {b.timings}
        </div>
        <div style={{ fontSize: 12, color: '#64748b', marginBottom: 16 }}>
          📌 {b.landmark}
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <a
            href={`tel:${b.phone.replace(/\s/g, '')}`}
            style={{
              flex: 1,
              textAlign: 'center',
              background: '#eff6ff',
              color: '#2563eb',
              borderRadius: 10,
              padding: '8px 10px',
              fontSize: 12,
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            📞 {b.phone}
          </a>
          <button
            onClick={openWhatsApp}
            style={{
              flex: 1,
              background: '#dcfce7',
              color: '#15803d',
              border: 'none',
              borderRadius: 10,
              padding: '8px 10px',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            💬 WhatsApp
          </button>
        </div>
        <a
          href={b.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'block',
            marginTop: 8,
            textAlign: 'center',
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: 10,
            padding: '7px',
            fontSize: 12,
            fontWeight: 600,
            color: '#64748b',
            textDecoration: 'none',
          }}
        >
          🗺️ View on Google Maps
        </a>
      </div>
    </div>
  );
}

// ─── ADMISSION PROCESS ───────────────────────────────────────────────────────
function AdmissionProcess() {
  return (
    <section
      id="admissions"
      style={{ padding: '96px 24px', background: 'white' }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionLabel label="Admissions 2026–27" />
        <h2
          style={{
            fontSize: 'clamp(26px,4vw,42px)',
            fontWeight: 900,
            color: '#0f172a',
            marginBottom: 16,
            textAlign: 'center',
          }}
        >
          Simple 5-Step Admission Process
        </h2>
        <p
          style={{
            textAlign: 'center',
            color: '#64748b',
            marginBottom: 48,
            fontSize: 15,
          }}
        >
          Secure your child's future at SMES — admissions are now open!
        </p>

        {/* Admission CTA Banner */}
        <div
          style={{
            background: 'linear-gradient(135deg,#2563eb,#059669)',
            borderRadius: 28,
            padding: '36px 32px',
            marginBottom: 48,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div>
            <div
              style={{
                color: 'rgba(255,255,255,0.8)',
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 6,
              }}
            >
              🎓 ADMISSIONS OPEN
            </div>
            <div
              style={{
                fontSize: 'clamp(20px,3vw,28px)',
                fontWeight: 900,
                color: 'white',
              }}
            >
              Academic Year 2026–27
            </div>
            <div
              style={{
                color: 'rgba(255,255,255,0.8)',
                fontSize: 14,
                marginTop: 4,
              }}
            >
              Play School · Primary · Upper Primary · High School (Grades 1–10)
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button
              onClick={openWhatsApp}
              style={{
                background: 'white',
                color: '#2563eb',
                border: 'none',
                borderRadius: 12,
                padding: '12px 24px',
                fontSize: 14,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              💬 Enquire on WhatsApp
            </button>
            <a
              href="tel:+919845044454"
              style={{
                background: 'rgba(255,255,255,0.15)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: 12,
                padding: '12px 24px',
                fontSize: 14,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              📞 Call: 98450 44454
            </a>
          </div>
        </div>

        {/* Steps */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))',
            gap: 20,
          }}
        >
          {ADMISSION_STEPS.map((s, i) => (
            <div key={i} style={{ textAlign: 'center', position: 'relative' }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg,#2563eb,#059669)',
                  color: 'white',
                  fontSize: 20,
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                  boxShadow: '0 8px 20px rgba(37,99,235,0.3)',
                }}
              >
                {s.step}
              </div>
              <h3
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  color: '#0f172a',
                  marginBottom: 6,
                }}
              >
                {s.title}
              </h3>
              <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.5 }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────
function Testimonials() {
  return (
    <section style={{ padding: '96px 24px', background: '#f0fdf4' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel label="What Parents Say" />
        <h2
          style={{
            fontSize: 'clamp(26px,4vw,40px)',
            fontWeight: 900,
            color: '#0f172a',
            marginBottom: 48,
            textAlign: 'center',
          }}
        >
          Trusted by Thousands of Families
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))',
            gap: 24,
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              style={{
                background: 'white',
                borderRadius: 24,
                padding: '28px 24px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                border: '1px solid #e2e8f0',
                transition: 'transform 0.3s',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = 'translateY(-4px)')
              }
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'none')}
            >
              <StarRating rating={t.rating} />
              <p
                style={{
                  fontSize: 14,
                  color: '#475569',
                  lineHeight: 1.7,
                  margin: '12px 0 16px',
                  fontStyle: 'italic',
                }}
              >
                "{t.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg,#2563eb,#059669)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 800,
                    fontSize: 16,
                  }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <div
                    style={{ fontSize: 14, fontWeight: 700, color: '#0f172a' }}
                  >
                    {t.name}
                  </div>
                  <div style={{ fontSize: 12, color: '#64748b' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section style={{ padding: '96px 24px', background: 'white' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <SectionLabel label="FAQ" />
        <h2
          style={{
            fontSize: 'clamp(26px,4vw,40px)',
            fontWeight: 900,
            color: '#0f172a',
            marginBottom: 40,
            textAlign: 'center',
          }}
        >
          Frequently Asked Questions
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {FAQS.map((f, i) => (
            <div
              key={i}
              style={{
                border: '1px solid #e2e8f0',
                borderRadius: 16,
                overflow: 'hidden',
                background: open === i ? '#eff6ff' : 'white',
                transition: 'all 0.3s',
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  background: 'none',
                  border: 'none',
                  padding: '18px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  fontSize: 15,
                  fontWeight: 700,
                  color: '#0f172a',
                }}
              >
                <span>{f.q}</span>
                <span
                  style={{
                    fontSize: 20,
                    color: '#2563eb',
                    transform: open === i ? 'rotate(45deg)' : 'none',
                    transition: 'transform 0.3s',
                  }}
                >
                  +
                </span>
              </button>
              {open === i && (
                <div
                  style={{
                    padding: '0 20px 18px',
                    fontSize: 14,
                    color: '#475569',
                    lineHeight: 1.7,
                  }}
                >
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    branch: '',
    grade: '',
    msg: '',
  });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const text = `Namaste! Admission enquiry from ${form.name}. Phone: ${form.phone}. Grade: ${form.grade}. Branch preference: ${form.branch}. Message: ${form.msg}`;
    const link = `https://api.whatsapp.com/send?phone=${
      SCHOOL.whatsapp
    }&text=${encodeURIComponent(text)}`;
    window.open(link, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle = {
    width: '100%',
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 12,
    padding: '12px 14px',
    fontSize: 14,
    color: '#0f172a',
    outline: 'none',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
  };

  return (
    <section
      id="contact"
      style={{
        padding: '96px 24px',
        background: 'linear-gradient(135deg,#f8fafc,#eff6ff)',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionLabel label="Get in Touch" />
        <h2
          style={{
            fontSize: 'clamp(26px,4vw,42px)',
            fontWeight: 900,
            color: '#0f172a',
            marginBottom: 48,
            textAlign: 'center',
          }}
        >
          Contact Us
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
            gap: 40,
          }}
        >
          {/* Info */}
          <div>
            <div style={{ marginBottom: 24 }}>
              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: '#0f172a',
                  marginBottom: 16,
                }}
              >
                Quick Contact
              </h3>
              {[
                {
                  icon: '📞',
                  label: 'Main Line',
                  val: '+91 98450 44454',
                  href: 'tel:+919845044454',
                },
                {
                  icon: '📞',
                  label: 'Sanjay Nagar',
                  val: '080-23515934',
                  href: 'tel:08023515934',
                },
                {
                  icon: '📞',
                  label: 'Alternate',
                  val: '080-23410852',
                  href: 'tel:08023410852',
                },
                {
                  icon: '✉️',
                  label: 'Email',
                  val: SCHOOL.email,
                  href: `mailto:${SCHOOL.email}`,
                },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  style={{
                    display: 'flex',
                    gap: 12,
                    alignItems: 'center',
                    padding: '10px 0',
                    borderBottom: '1px solid #e2e8f0',
                    textDecoration: 'none',
                  }}
                >
                  <span style={{ fontSize: 20 }}>{c.icon}</span>
                  <div>
                    <div
                      style={{
                        fontSize: 11,
                        color: '#64748b',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                      }}
                    >
                      {c.label}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        color: '#1d4ed8',
                        fontWeight: 700,
                      }}
                    >
                      {c.val}
                    </div>
                  </div>
                </a>
              ))}
            </div>
            <button
              onClick={openWhatsApp}
              style={{
                width: '100%',
                background: 'linear-gradient(135deg,#25d366,#128c7e)',
                color: 'white',
                border: 'none',
                borderRadius: 14,
                padding: '14px',
                fontSize: 15,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              💬 Chat on WhatsApp
            </button>

            {/* Timings */}
            <div
              style={{
                marginTop: 24,
                background: 'white',
                borderRadius: 16,
                padding: '20px',
                border: '1px solid #e2e8f0',
              }}
            >
              <h4
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  color: '#0f172a',
                  marginBottom: 10,
                }}
              >
                ⏰ School Timings
              </h4>
              <div style={{ fontSize: 13, color: '#475569', lineHeight: 2 }}>
                <div>🟢 Mon – Fri: 8:30 AM – 4:30 PM</div>
                <div>🟡 Saturday: 8:30 AM – 1:00 PM</div>
                <div>🔴 Sunday: Closed</div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={submit}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 14,
                marginBottom: 14,
              }}
            >
              <input
                style={inputStyle}
                placeholder="Parent/Guardian Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                style={inputStyle}
                placeholder="Phone Number *"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
            </div>
            <input
              style={{ ...inputStyle, marginBottom: 14 }}
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 14,
                marginBottom: 14,
              }}
            >
              <select
                style={{ ...inputStyle }}
                value={form.branch}
                onChange={(e) => setForm({ ...form, branch: e.target.value })}
              >
                <option value="">Select Campus</option>
                {BRANCHES.map((b) => (
                  <option key={b.id} value={b.area}>
                    {b.area}
                  </option>
                ))}
              </select>
              <select
                style={{ ...inputStyle }}
                value={form.grade}
                onChange={(e) => setForm({ ...form, grade: e.target.value })}
              >
                <option value="">Grade Seeking</option>
                {[
                  'Play School',
                  'LKG',
                  'UKG',
                  '1',
                  '2',
                  '3',
                  '4',
                  '5',
                  '6',
                  '7',
                  '8',
                  '9',
                  '10',
                ].map((g) => (
                  <option key={g} value={g}>
                    Grade {g}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              style={{
                ...inputStyle,
                minHeight: 100,
                resize: 'vertical',
                marginBottom: 16,
              }}
              placeholder="Message (optional)"
              value={form.msg}
              onChange={(e) => setForm({ ...form, msg: e.target.value })}
            />
            <button
              type="submit"
              style={{
                width: '100%',
                background: 'linear-gradient(135deg,#2563eb,#059669)',
                color: 'white',
                border: 'none',
                borderRadius: 14,
                padding: '14px',
                fontSize: 15,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {sent
                ? '✅ Sent via WhatsApp!'
                : '📩 Submit Enquiry via WhatsApp'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer
      style={{
        background: '#0f172a',
        color: 'rgba(255,255,255,0.7)',
        padding: '60px 24px 30px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
            gap: 40,
            marginBottom: 40,
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: 'linear-gradient(135deg,#2563eb,#059669)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 900,
                  fontSize: 18,
                }}
              >
                S
              </div>
              <div>
                <div style={{ color: 'white', fontWeight: 800, fontSize: 15 }}>
                  {SCHOOL.short}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: '#34d399',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                  }}
                >
                  {SCHOOL.motto.toUpperCase()}
                </div>
              </div>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7, maxWidth: 240 }}>
              Illuminating minds and shaping futures across Bengaluru since
              1969. Karnataka State Board | English Medium | Co-Ed
            </p>
          </div>

          <div>
            <div
              style={{
                color: 'white',
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 14,
              }}
            >
              Our Campuses
            </div>
            {BRANCHES.map((b) => (
              <div key={b.id} style={{ fontSize: 13, marginBottom: 6 }}>
                📍 {b.name.split('(')[0].trim()}
              </div>
            ))}
          </div>

          <div>
            <div
              style={{
                color: 'white',
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 14,
              }}
            >
              Contact
            </div>
            <div style={{ fontSize: 13, marginBottom: 6 }}>
              📞 +91 98450 44454
            </div>
            <div style={{ fontSize: 13, marginBottom: 6 }}>📞 080-23515934</div>
            <div style={{ fontSize: 13, marginBottom: 6 }}>
              📞 +91 99002 17524
            </div>
            <div style={{ fontSize: 13, marginBottom: 6 }}>
              ✉️ {SCHOOL.email}
            </div>
            <div style={{ fontSize: 13 }}>⏰ Mon–Fri: 8:30 AM – 4:30 PM</div>
          </div>

          <div>
            <div
              style={{
                color: 'white',
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 14,
              }}
            >
              Quick Links
            </div>
            {['About', 'Branches', 'Facilities', 'Admissions', 'Contact'].map(
              (l) => (
                <button
                  key={l}
                  onClick={() =>
                    document
                      .getElementById(l.toLowerCase())
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  style={{
                    display: 'block',
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: 13,
                    padding: '3px 0',
                    cursor: 'pointer',
                    textAlign: 'left',
                    marginBottom: 4,
                  }}
                >
                  → {l}
                </button>
              )
            )}
            <button
              onClick={openWhatsApp}
              style={{
                marginTop: 12,
                background: '#25d366',
                color: 'white',
                border: 'none',
                borderRadius: 8,
                padding: '8px 16px',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              💬 WhatsApp Us
            </button>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: 20,
            textAlign: 'center',
            fontSize: 12,
          }}
        >
          © 2026 Subhash Memorial English School, Bengaluru, Karnataka. All
          rights reserved. | Karnataka State Board (KSEEB)
        </div>
      </div>
    </footer>
  );
}

// ─── FLOATING WHATSAPP ───────────────────────────────────────────────────────
function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    setTimeout(() => setShow(true), 2000);
  }, []);
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 28,
        right: 28,
        zIndex: 999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 10,
      }}
    >
      {show && (
        <div
          style={{
            background: 'white',
            borderRadius: 14,
            padding: '10px 16px',
            fontSize: 13,
            fontWeight: 600,
            color: '#0f172a',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            maxWidth: 200,
            textAlign: 'center',
            animation: 'fadeIn 0.4s ease',
          }}
        >
          🎓 Admissions Open!
          <br />
          <span style={{ fontSize: 11, color: '#64748b' }}>
            Chat with us for details
          </span>
        </div>
      )}
      <button
        onClick={openWhatsApp}
        style={{
          width: 60,
          height: 60,
          borderRadius: '50%',
          background: 'linear-gradient(135deg,#25d366,#128c7e)',
          color: 'white',
          border: 'none',
          fontSize: 26,
          cursor: 'pointer',
          boxShadow: '0 8px 24px rgba(37,211,102,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'waPulse 2.5s infinite',
        }}
        title="Chat on WhatsApp"
      >
        💬
      </button>
      <style>{`
        @keyframes waPulse{0%,100%{box-shadow:0 8px 24px rgba(37,211,102,0.5)}50%{box-shadow:0 8px 32px rgba(37,211,102,0.8),0 0 0 12px rgba(37,211,102,0.1)}}
        @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
      `}</style>
    </div>
  );
}

// ─── SECTION LABEL ───────────────────────────────────────────────────────────
function SectionLabel({ label, light }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 16 }}>
      <span
        style={{
          background: light
            ? 'rgba(255,255,255,0.12)'
            : 'linear-gradient(135deg,#eff6ff,#ecfdf5)',
          border: light
            ? '1px solid rgba(255,255,255,0.2)'
            : '1px solid #bfdbfe',
          color: light ? '#86efac' : '#1d4ed8',
          borderRadius: 100,
          padding: '5px 18px',
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div
      style={{
        fontFamily:
          "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",
        margin: 0,
        padding: 0,
        overflowX: 'hidden',
      }}
    >
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Facilities />
      <Branches />
      <AdmissionProcess />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
