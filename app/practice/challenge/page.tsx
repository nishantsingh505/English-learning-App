import Quiz from '@/components/Quiz';
import styles from './Challenge.module.css';

export default function ChallengePage() {
    return (
        <main className={styles.container}>
            <div className={styles.header}>
                <span className={styles.icon}>👑</span>
                <h1 className={styles.title}>
                    Challenge <span className="text-gradient">Mode</span>
                </h1>
                <p className={styles.subtitle}>
                    Only for the bravest Queens! 💅 These questions are tough, but so are you.
                </p>
            </div>

            <Quiz difficulty="Expert" showExplanation={true} />
        </main>
    );
}
