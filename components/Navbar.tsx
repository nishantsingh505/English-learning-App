import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={`${styles.navbar} glass-panel`} style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0 }}>
      {/* Use the script font for the logo */}
      <div className={`${styles.logo} text-gradient`} style={{ fontFamily: 'var(--font-script)', fontSize: '2rem' }}>
        Pooja&apos;s Linguist
      </div>
      <div className={styles.navLinks}>
        <Link href="/" className={styles.navLink}>Home</Link>
        <Link href="/lessons" className={styles.navLink}>My Lessons</Link>
        <Link href="/practice" className={styles.navLink}>Daily Quiz</Link>
        <Link href="/connect">
          <button className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
            Connect 💕
          </button>
        </Link>
      </div>
    </nav>
  );
}
