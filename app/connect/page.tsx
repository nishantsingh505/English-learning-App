export default function ConnectPage() {
    return (
        <main style={{
            paddingTop: '8rem',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            background: 'linear-gradient(180deg, #fff0f5 0%, #ffe4e6 100%)',
            paddingLeft: '1rem',
            paddingRight: '1rem'
        }}>
            <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem', color: '#be185d', textAlign: 'center' }}>
                Let&apos;s Connect <span className="text-gradient">Queen!</span> 👑
            </h1>

            <p style={{ fontSize: '1.25rem', color: '#831843', marginBottom: '3rem', textAlign: 'center', maxWidth: '600px' }}>
                Have questions? Want to share your progress? Or just want to say hi? I&apos;m always here for you! 💖
            </p>

            <div className="glass-panel" style={{ maxWidth: '500px', width: '100%', padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#4a044e' }}>Your Name</label>
                    <input type="text" placeholder="Your Name" style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #fbcfe8', background: 'rgba(255,255,255,0.8)' }} />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#4a044e' }}>Message</label>
                    <textarea placeholder="Tell me something sparkly..." rows={5} style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #fbcfe8', background: 'rgba(255,255,255,0.8)' }}></textarea>
                </div>

                <button className="btn-primary" style={{ marginTop: '1rem' }}>
                    Send Love 💌
                </button>
            </div>

            <div style={{ marginTop: '3rem', display: 'flex', gap: '2rem' }}>
                <a href="#" style={{ fontSize: '2rem', transition: 'transform 0.2s' }}>📸</a>
                <a href="#" style={{ fontSize: '2rem', transition: 'transform 0.2s' }}>💼</a>
                <a href="#" style={{ fontSize: '2rem', transition: 'transform 0.2s' }}>🐦</a>
            </div>
        </main>
    );
}
