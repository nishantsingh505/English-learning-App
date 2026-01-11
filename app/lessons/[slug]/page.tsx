import { lessonContent } from '@/data/lessons';
import Link from 'next/link';
import Confetti from 'canvas-confetti';

export default async function LessonDetail({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const content = lessonContent[slug];

    return (
        <main style={{ paddingTop: '8rem', minHeight: '100vh', paddingLeft: '2rem', paddingRight: '2rem', paddingBottom: '4rem' }}>

            {/* Back Button */}
            <Link href="/lessons" style={{ textDecoration: 'none', color: '#be185d', fontWeight: 600, display: 'inline-flex', alignItems: 'center', marginBottom: '2rem', marginLeft: 'max(0px, calc(50% - 400px))' }}>
                ← Back to Courses
            </Link>

            {content ? (
                <>
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                            {content.title}
                        </h1>
                        <div style={{ height: '4px', width: '100px', background: 'linear-gradient(90deg, #ff9a9e 0%, #ff69b4 100%)', margin: '0 auto', borderRadius: '2px' }}></div>
                    </div>

                    <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem', textAlign: 'left', lineHeight: '1.8', fontSize: '1.1rem', color: '#4a044e' }}>
                        {content.content}

                        <div style={{ marginTop: '3rem', borderTop: '2px solid rgba(255,192,203,0.5)', paddingTop: '2rem', textAlign: 'center' }}>
                            <form action={async () => {
                                'use server';
                                // Server action placeholder
                            }}>
                                <button className="btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
                                    Mark Lesson Complete ✅
                                </button>
                            </form>
                        </div>
                    </div>
                </>
            ) : (
                <div style={{ textAlign: 'center', paddingTop: '4rem' }}>
                    <h1 style={{ fontSize: '2rem', color: '#be185d' }}>Lesson Not Found 😢</h1>
                    <p>We couldn&apos;t find content for this lesson.</p>
                </div>
            )}
        </main>
    );
}
