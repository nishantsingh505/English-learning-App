'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { practiceSchedule } from '../../../data/practicePlan';
import { practiceQuizzes } from '../../../data/practiceQuizzes';
import Quiz from '@/components/Quiz';

export default function DedicatedPracticePage() {
    const params = useParams();
    const day = Number(params?.day);
    const dayData = practiceSchedule.find((d) => d.day === day);
    const questions = practiceQuizzes[day];

    if (!dayData) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: '#fdf2f8' }}>
                <h1>Day not found! 🙈</h1>
                <Link href="/practice-plan" style={{ color: '#db2777', textDecoration: 'underline', marginTop: '1rem' }}>Back to Roadmap</Link>
            </div>
        );
    }

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)',
            padding: '2rem',
            fontFamily: '"Outfit", sans-serif'
        }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Link href="/practice-plan" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: 'white',
                        padding: '0.8rem 1.5rem',
                        borderRadius: '12px',
                        textDecoration: 'none',
                        color: '#db2777',
                        fontWeight: 'bold',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
                    }}>
                        &larr; Back to Roadmap
                    </Link>
                    <div style={{ background: '#db2777', color: 'white', padding: '0.5rem 1rem', borderRadius: '20px', fontWeight: 'bold' }}>
                        Day {day}
                    </div>
                </div>

                {/* Title Card */}
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '3rem', color: '#831843', marginBottom: '0.5rem' }}>{dayData.title}</h1>
                    <p style={{ fontSize: '1.2rem', color: '#be185d' }}>{dayData.topic}</p>
                </div>

                {/* Quiz Container */}
                <div style={{ marginTop: '2rem' }}>
                    {questions ? (
                        <Quiz
                            initialQuestions={questions}
                            showExplanation={true}
                        />
                    ) : (
                        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: '#888' }}>
                            <p>🚧 Practice exercises for this day are coming soon! 🚧</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
