'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { practiceSchedule, PracticeDay } from '../../data/practicePlan';
import { practiceQuizzes } from '../../data/practiceQuizzes';
import Quiz from '@/components/Quiz';

export default function PracticePlanPage() {
    const [selectedDay, setSelectedDay] = useState<PracticeDay | null>(null);

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 50%, #fbcfe8 100%)',
            padding: '2rem',
            fontFamily: '"Outfit", sans-serif'
        }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <Link href="/" style={{ textDecoration: 'none', color: '#db2777', fontWeight: 'bold' }}>
                    &larr; Back to Dashboard
                </Link>
                <h1 style={{
                    fontSize: '3.5rem',
                    background: 'linear-gradient(to right, #be185d, #db2777)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '0.5rem',
                    marginTop: '1rem'
                }}>
                    15-Day Practice Challenge 📅
                </h1>
                <p style={{ color: '#831843', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                    Your daily roadmap to English mastery. One card, one step, one victory at a time!
                </p>
            </div>

            {/* Grid Container */}
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '2rem'
            }}>
                {practiceSchedule.map((day, index) => (
                    <div
                        key={day.day}
                        onClick={() => setSelectedDay(selectedDay?.day === day.day ? null : day)}
                        style={{
                            background: 'rgba(255, 255, 255, 0.65)',
                            backdropFilter: 'blur(12px)',
                            border: selectedDay?.day === day.day ? '2px solid #db2777' : '1px solid rgba(255,255,255,0.6)',
                            borderRadius: '24px',
                            padding: '2rem',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                            transform: selectedDay?.day === day.day ? 'scale(1.03) translateY(-5px)' : 'scale(1)',
                            boxShadow: selectedDay?.day === day.day ? '0 20px 40px -10px rgba(219, 39, 119, 0.4)' : '0 10px 20px -5px rgba(0,0,0,0.05)',
                            position: 'relative',
                            overflow: 'hidden',
                            height: selectedDay?.day === day.day ? 'auto' : '380px' // Initial height constraint for uniform grid
                        }}
                    >
                        {/* Decorative Background Blob */}
                        <div style={{
                            position: 'absolute',
                            top: '-60px',
                            right: '-60px',
                            width: '140px',
                            height: '140px',
                            background: index % 2 === 0 ? 'rgba(251, 207, 232, 0.5)' : 'rgba(233, 213, 255, 0.5)',
                            borderRadius: '50%',
                            filter: 'blur(20px)',
                            zIndex: 0,
                            pointerEvents: 'none'
                        }} />

                        {/* Day Badge */}
                        <div style={{
                            position: 'relative',
                            zIndex: 1,
                            background: index % 2 === 0 ? 'linear-gradient(135deg, #db2777 0%, #be185d 100%)' : 'linear-gradient(135deg, #9333ea 0%, #7e22ce 100%)',
                            color: 'white',
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '1.5rem',
                            boxShadow: '0 8px 15px rgba(0,0,0,0.2)',
                            border: '4px solid rgba(255,255,255,0.4)'
                        }}>
                            <span style={{ fontSize: '0.75rem', opacity: 0.9, textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>Day</span>
                            <span style={{ fontSize: '2rem', fontWeight: 'bold', lineHeight: '1' }}>{day.day}</span>
                        </div>

                        {/* Content */}
                        <div style={{ width: '100%', position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1 }}>
                            <h3 style={{ margin: '0 0 0.8rem 0', color: '#1f2937', fontSize: '1.5rem', fontWeight: '800' }}>{day.title}</h3>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <span style={{
                                    display: 'inline-block',
                                    fontSize: '0.85rem',
                                    padding: '0.4rem 1.2rem',
                                    borderRadius: '20px',
                                    background: index % 2 === 0 ? '#fce7f3' : '#f3e8ff',
                                    color: index % 2 === 0 ? '#db2777' : '#9333ea',
                                    fontWeight: '700',
                                    border: index % 2 === 0 ? '1px solid #fbcfe8' : '1px solid #e9d5ff'
                                }}>
                                    {day.topic}
                                </span>
                            </div>

                            <p style={{ margin: 0, color: '#4b5563', fontSize: '1rem', lineHeight: '1.6', flex: 1 }}>{day.description}</p>

                            {/* Expanded Content */}
                            {selectedDay?.day === day.day && (
                                <div style={{ marginTop: '2rem', borderTop: '1px dashed rgba(0,0,0,0.1)', paddingTop: '1.5rem', animation: 'fadeIn 0.6s ease' }}>
                                    <strong style={{ color: '#1f2937', display: 'block', marginBottom: '1rem', fontSize: '1.1rem' }}>Today's Mission:</strong>
                                    <ul style={{ margin: 0, padding: 0, listStyle: 'none', color: '#4b5563', lineHeight: '1.6', textAlign: 'left' }}>
                                        {day.activities.map((activity, i) => (
                                            <li key={i} style={{ marginBottom: '0.8rem', display: 'flex', alignItems: 'start', gap: '0.8rem', background: 'rgba(255,255,255,0.5)', padding: '0.8rem', borderRadius: '12px' }}>
                                                <span style={{ color: index % 2 === 0 ? '#db2777' : '#9333ea', fontSize: '1.2rem' }}>•</span>
                                                {activity}
                                            </li>
                                        ))}
                                    </ul>

                                    {day.link && (
                                        <div style={{ marginTop: '1.5rem' }}>
                                            <Link href={day.link} style={{
                                                display: 'block',
                                                width: '100%',
                                                background: index % 2 === 0 ? '#db2777' : '#9333ea',
                                                color: 'white',
                                                textDecoration: 'none',
                                                padding: '1rem',
                                                borderRadius: '12px',
                                                fontSize: '1.1rem',
                                                fontWeight: 'bold',
                                                transition: 'transform 0.2s, box-shadow 0.2s',
                                                boxShadow: '0 10px 20px -5px rgba(0,0,0,0.2)'
                                            }}>
                                                Start Lesson &rarr;
                                            </Link>
                                        </div>
                                    )}

                                    {/* Quiz Section */}
                                    {practiceQuizzes[day.day] && (
                                        <div style={{ marginTop: '2rem' }}>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    // Toggle quiz mode logic here if needed, or just show it inline
                                                }}
                                                style={{
                                                    background: 'white',
                                                    color: '#db2777',
                                                    border: '2px solid #db2777',
                                                    padding: '0.8rem',
                                                    borderRadius: '12px',
                                                    width: '100%',
                                                    fontWeight: 'bold',
                                                    cursor: 'default' // Just a header for now
                                                }}
                                            >
                                                ✨ Daily Practice Check
                                            </button>

                                            <div style={{ marginTop: '1rem', textAlign: 'left' }} onClick={(e) => e.stopPropagation()}>
                                                <Quiz
                                                    initialQuestions={practiceQuizzes[day.day]}
                                                    showExplanation={true}
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Toggle Icon */}
                        {!selectedDay || selectedDay.day !== day.day ? (
                            <div style={{ marginTop: 'auto', paddingTop: '1.5rem', color: '#9ca3af', fontSize: '1.2rem', transition: 'transform 0.3s' }}>
                                <span style={{ fontSize: '0.9rem', marginRight: '0.5rem', verticalAlign: 'middle', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600' }}>View Tasks</span>
                                ↓
                            </div>
                        ) : null}

                    </div>
                ))}
            </div>

            {/* Footer Note */}
            <div style={{ textAlign: 'center', marginTop: '4rem', color: '#831843', padding: '2rem', background: 'rgba(255,255,255,0.4)', borderRadius: '20px', maxWidth: '600px', margin: '4rem auto 0 auto' }}>
                <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>💡 Pro Tip: Consistency is key! Complete one card everyday to build your streak.</p>
            </div>

            {/* Add Keyframes for Animation */}
            <style jsx global>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}
