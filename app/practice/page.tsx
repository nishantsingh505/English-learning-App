import Quiz from '@/components/Quiz';

export default function PracticePage() {
    return (
        <main style={{ paddingTop: '8rem', minHeight: '100vh', paddingBottom: '4rem', paddingLeft: '1rem', paddingRight: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem', textAlign: 'center' }}>
                Daily <span className="text-gradient">Challenge</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '3rem', fontSize: '1.2rem', textAlign: 'center', maxWidth: '600px' }}>
                Test your skills with our daily English quiz.
            </p>

            <Quiz />
        </main>
    );
}
