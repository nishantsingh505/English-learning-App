import LessonCard from '@/components/LessonCard';

const lessons = [
    {
        title: 'Mastering Articles',
        description: 'A, An, The: When to use them and when to leave them out.',
        level: 'Beginner',
        duration: '15 min',
        slug: 'articles-mastery',
    },
    {
        title: 'Perfect Prepositions',
        description: 'In, On, At: Demystifying time and place rules once and for all.',
        level: 'Intermediate',
        duration: '20 min',
        slug: 'prepositions-guide',
    },
    {
        title: 'Tenses Masterclass',
        description: 'The ultimate timeline guide to Present, Past, and Future tenses.',
        level: 'Advanced',
        duration: '45 min',
        slug: 'tenses-masterclass',
    },
    {
        title: 'Active vs Passive Voice',
        description: 'Learn how to shift focus in your sentences effectively.',
        level: 'Intermediate',
        duration: '25 min',
        slug: 'active-passive',
    },
    {
        title: 'Modals Magic',
        description: 'Can, Could, Should, Must: Expressing ability, obligation, and certainty.',
        level: 'Intermediate',
        duration: '30 min',
        slug: 'modals-magic',
    },
];

export default function LessonsPage() {
    return (
        <main style={{ paddingTop: '6rem', minHeight: '100vh', paddingBottom: '4rem' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>
                    Grammar <span className="text-gradient">Masterclass</span> 🎓
                </h1>
                <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '3rem', fontSize: '1.2rem', maxWidth: '600px' }}>
                    A curated path to perfection. Follow these 5 lessons to transform your English skills.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                    {lessons.map((lesson, index) => (
                        <div key={lesson.slug} style={{ position: 'relative' }}>
                            <div style={{
                                position: 'absolute',
                                top: '-10px',
                                left: '-10px',
                                background: '#be185d',
                                color: 'white',
                                width: '30px',
                                height: '30px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 'bold',
                                zIndex: 10,
                                boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                            }}>
                                {index + 1}
                            </div>
                            <LessonCard {...lesson} />
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
