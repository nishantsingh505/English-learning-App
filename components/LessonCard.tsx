import Link from 'next/link';
import styles from './LessonCard.module.css';

interface LessonCardProps {
    title: string;
    description: string;
    level: string;
    duration: string;
    slug: string;
    image?: string;
}

export default function LessonCard({ title, description, level, duration, slug }: LessonCardProps) {
    return (
        <div className={`glass-panel ${styles.card}`}>
            <div className={styles.content}>
                <div className={styles.badges}>
                    <span className={styles.badge}>{level}</span>
                    <span className={styles.badge}>{duration}</span>
                </div>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>
                <Link href={`/lessons/${slug}`} className={styles.link}>
                    Start Lesson &rarr;
                </Link>
            </div>
        </div>
    );
}
