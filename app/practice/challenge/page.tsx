import Quiz from '@/components/Quiz';

export default function ChallengePage() {
    return (
        <main style={{
            paddingTop: '8rem',
            minHeight: '100vh',
            paddingBottom: '4rem',
            paddingLeft: '1rem',
            paddingRight: '1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            background: 'linear-gradient(180deg, #fff0f5 0%, #fbcfe8 100%)'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <span style={{ fontSize: '4rem', display: 'block', marginBottom: '0.5rem' }}>👑</span>
                <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '0.5rem', color: '#be185d', textShadow: '2px 2px 0px rgba(255,255,255,0.5)' }}>
                    Challenge <span className="text-gradient">Mode</span>
                </h1>
                <p style={{ color: '#831843', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
                    Only for the bravest Queens! 💅 These questions are tough, but so are you.
                </p>
            </div>

            <Quiz difficulty="Expert" showExplanation={true} />
        </main>
    );
}
