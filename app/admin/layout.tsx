import Link from 'next/link';
import styles from './AdminLayout.module.css';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.logo}>
                    Pooja&apos;s Admin
                </div>
                <nav className={styles.nav}>
                    <Link href="/admin" className={styles.link}>📊 Dashboard</Link>
                    <Link href="/admin/questions" className={styles.link}>❓ Questions</Link>
                    <Link href="/" className={styles.link}>🏠 Back to App</Link>
                </nav>
            </aside>
            <main className={styles.main}>
                {children}
            </main>
        </div>
    );
}
