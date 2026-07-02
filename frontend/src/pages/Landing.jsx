import { useNavigate } from 'react-router-dom'

const features = [
  { icon: "🎯", title: "Personalised Job Matches", desc: "AI finds roles that actually fit your skills and goals" },
  { icon: "🧠", title: "Interview Prep", desc: "Practice with real questions tailored to your target role" },
  { icon: "📄", title: "CV Builder", desc: "Build a professional CV with AI feedback in minutes" },
  { icon: "🏆", title: "Gamified Learning", desc: "Earn XP, badges and level up as you upskill" },
  { icon: "📊", title: "Job Market Stats", desc: "See real salary data and hiring trends by industry" },
  { icon: "💬", title: "Career AI Chat", desc: "Get instant career advice powered by Claude AI" },
]

const stats = [
  { value: "10,000+", label: "Job Listings" },
  { value: "500+", label: "Learning Modules" },
  { value: "95%", label: "User Satisfaction" },
  { value: "3x", label: "Faster Job Placement" },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', background: '#0f0f1a', color: '#fff', minHeight: '100vh' }}>

      {/* Navbar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 60px', borderBottom: '1px solid #ffffff15' }}>
        <div style={{ fontSize: '24px', fontWeight: '800', background: 'linear-gradient(90deg, #a855f7, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          OrbitJobs
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => navigate('/dashboard')}
            style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid #a855f7', background: 'transparent', color: '#a855f7', cursor: 'pointer', fontWeight: '600' }}>
            Log In
          </button>
          <button onClick={() => navigate('/dashboard')}
            style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', background: 'linear-gradient(90deg, #a855f7, #f97316)', color: '#fff', cursor: 'pointer', fontWeight: '600' }}>
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '100px 60px 60px' }}>
        <div style={{ display: 'inline-block', background: '#ffffff10', border: '1px solid #ffffff20', borderRadius: '999px', padding: '6px 16px', fontSize: '13px', marginBottom: '24px', color: '#a855f7' }}>
          🚀 AI-Powered Career Platform for Gen Z
        </div>
        <h1 style={{ fontSize: '64px', fontWeight: '900', lineHeight: '1.1', marginBottom: '24px' }}>
          Level up your career,<br />
          <span style={{ background: 'linear-gradient(90deg, #a855f7, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            one skill at a time.
          </span>
        </h1>
        <p style={{ fontSize: '20px', color: '#94a3b8', maxWidth: '600px', margin: '0 auto 40px', lineHeight: '1.6' }}>
          OrbitJobs combines job matching, gamified learning, and AI career coaching — built for fresh grads and young professionals ready to grow.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button onClick={() => navigate('/dashboard')}
            style={{ padding: '16px 36px', borderRadius: '12px', border: 'none', background: 'linear-gradient(90deg, #a855f7, #f97316)', color: '#fff', fontSize: '16px', fontWeight: '700', cursor: 'pointer' }}>
            Start for Free →
          </button>
          <button onClick={() => navigate('/learn')}
            style={{ padding: '16px 36px', borderRadius: '12px', border: '1px solid #ffffff30', background: 'transparent', color: '#fff', fontSize: '16px', fontWeight: '600', cursor: 'pointer' }}>
            Explore Courses
          </button>
        </div>
      </section>

      {/* Stats */}
      <section style={{ display: 'flex', justifyContent: 'center', gap: '60px', padding: '60px', borderTop: '1px solid #ffffff10', borderBottom: '1px solid #ffffff10' }}>
        {stats.map((s, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '40px', fontWeight: '900', background: 'linear-gradient(90deg, #a855f7, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.value}</div>
            <div style={{ color: '#94a3b8', fontSize: '14px', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section style={{ padding: '80px 60px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '40px', fontWeight: '800', marginBottom: '12px' }}>Everything you need to launch your career</h2>
        <p style={{ color: '#94a3b8', marginBottom: '48px', fontSize: '16px' }}>All the tools. None of the confusion.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', maxWidth: '1000px', margin: '0 auto' }}>
          {features.map((f, i) => (
            <div key={i} style={{ background: '#ffffff08', border: '1px solid #ffffff15', borderRadius: '16px', padding: '32px 24px', textAlign: 'left' }}>
              <div style={{ fontSize: '36px', marginBottom: '16px' }}>{f.icon}</div>
              <div style={{ fontWeight: '700', fontSize: '18px', marginBottom: '8px' }}>{f.title}</div>
              <div style={{ color: '#94a3b8', fontSize: '14px', lineHeight: '1.6' }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ textAlign: 'center', padding: '80px 60px', background: '#ffffff05', borderTop: '1px solid #ffffff10' }}>
        <h2 style={{ fontSize: '40px', fontWeight: '800', marginBottom: '16px' }}>Ready to launch your career?</h2>
        <p style={{ color: '#94a3b8', marginBottom: '32px', fontSize: '16px' }}>Join thousands of young professionals already levelling up with OrbitJobs.</p>
        <button onClick={() => navigate('/dashboard')}
          style={{ padding: '16px 48px', borderRadius: '12px', border: 'none', background: 'linear-gradient(90deg, #a855f7, #f97316)', color: '#fff', fontSize: '18px', fontWeight: '700', cursor: 'pointer' }}>
          Get Started Free →
        </button>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '32px', borderTop: '1px solid #ffffff10', color: '#475569', fontSize: '13px' }}>
        © 2026 OrbitJobs. Built for the next generation of professionals.
      </footer>
    </div>
  )
}