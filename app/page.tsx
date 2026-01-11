import Hero from '@/components/Hero';

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Featured Features Section */}
      <section style={{ padding: '6rem 2rem', maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', fontWeight: 700 }}>Why Learn with <span className="text-gradient">Linguist?</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            { title: 'Interactive Quizzes', icon: '🎯', desc: 'Test your knowledge with dynamic quizzes that adapt to your level.' },
            { title: '15-Day Challenge', icon: '📅', desc: 'A structured daily roadmap to master grammar in 2 weeks.', link: '/practice-plan' },
            { title: 'Vocabulary Builder', icon: '🧠', desc: 'Expand your word bank with spaced repetition and context-based learning.' },
            { title: 'Real-time Progress', icon: '📈', desc: 'Track your fluency journey with detailed analytics and insights.' }
          ].map((feature, i) => (
            <div key={i} className="glass-panel" style={{ padding: '2rem', textAlign: 'left', transition: 'transform 0.3s' }}>
              {feature.link ? (
                <a href={feature.link} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{feature.icon}</div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#831843', fontWeight: 'bold' }}>{feature.title}</h3>
                  <p style={{ color: '#4b5563', lineHeight: '1.6' }}>{feature.desc}</p>
                  <span style={{ display: 'inline-block', marginTop: '1rem', color: '#db2777', fontWeight: 'bold' }}>Start Now &rarr;</span>
                </a>
              ) : (
                <div>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{feature.icon}</div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#831843', fontWeight: 'bold' }}>{feature.title}</h3>
                  <p style={{ color: '#4b5563', lineHeight: '1.6' }}>{feature.desc}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
