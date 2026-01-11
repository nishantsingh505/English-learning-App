import styles from './Hero.module.css';
import Link from 'next/link';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <h1 className={styles.title}>
                English for <span className="text-gradient">Pooja ✨</span>
            </h1>
            <p className={styles.subtitle}>
                Hey Queen! 👑 Ready to sparkle in every conversation? Let&apos;s make your English as perfect as you are!
            </p>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <Link href="/practice">
                    <button className="btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                        Start Shining 💖
                    </button>
                </Link>
                <Link href="/lessons">
                    <button className="glass-panel" style={{
                        color: 'var(--foreground)',
                        padding: '1rem 2rem',
                        borderRadius: '99px',
                        border: '2px solid rgba(255, 105, 180, 0.3)',
                        background: 'rgba(255, 255, 255, 0.5)',
                        cursor: 'pointer',
                        fontSize: '1.1rem',
                        fontWeight: 600
                    }}>
                        My Courses 🎀
                    </button>
                </Link>
            </div>

            {/* Decorative Elements */}
            <div className={`${styles.floatingCard} glass-panel`} style={{ top: '20%', left: '10%', animationDelay: '0s' }}>
                <span style={{ fontSize: '2.5rem' }}>👑</span>
            </div>
            <div className={`${styles.floatingCard} glass-panel`} style={{ bottom: '20%', right: '10%', animationDelay: '2s' }}>
                <span style={{ fontSize: '2.5rem' }}>💖</span>
            </div>
            <div className={`${styles.floatingCard} glass-panel`} style={{ top: '15%', right: '20%', animationDelay: '4s' }}>
                <span style={{ fontSize: '2.5rem' }}>✨</span>
            </div>
        </section>
    );
}
