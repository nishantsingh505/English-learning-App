'use client';
import { useState, useEffect } from 'react';
import styles from './Quiz.module.css';

interface QuizProps {
    difficulty?: string;
    showExplanation?: boolean;
    initialQuestions?: any[]; // Allow passing questions directly
}

export default function Quiz({ difficulty, showExplanation = false, initialQuestions }: QuizProps) {
    const [questions, setQuestions] = useState<any[]>([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);

    // State for MCQ
    const [selectedOption, setSelectedOption] = useState<number | null>(null);

    // State for Text Input
    const [textAnswer, setTextAnswer] = useState('');

    const [loading, setLoading] = useState(true);
    const [feedbackMode, setFeedbackMode] = useState(false); // If true, showing explanation before next

    useEffect(() => {
        if (initialQuestions && initialQuestions.length > 0) {
            setQuestions(initialQuestions);
            setLoading(false);
            return;
        }

        fetch('/api/questions')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    let filtered = data;
                    if (difficulty) {
                        filtered = data.filter(q => q.difficulty === difficulty);
                    }
                    setQuestions(filtered);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load questions", err);
                setLoading(false);
            });
    }, [difficulty, initialQuestions]);

    const handleOptionClick = (index: number) => {
        if (feedbackMode) return; // Prevent changing answer during feedback
        setSelectedOption(index);
    };

    const handleAction = async () => {
        const question = questions[currentQuestion];
        let correct = false;

        // Check correctness based on type
        if (question.type === 'fill_blank') {
            if (textAnswer.trim().toLowerCase() === question.answer.toLowerCase()) {
                correct = true;
            }
        } else {
            // MCQ fallback
            if (selectedOption === question.correct) {
                correct = true;
            }
        }

        // FEEDBACK PHASE
        // If explanations enabled and not yet in feedback mode, go to feedback
        if (showExplanation && !feedbackMode) {
            if (correct) {
                setScore(score + 1);
            }
            setFeedbackMode(true);
            return;
        }

        // NEXT QUESTION PHASE
        // Move to next question
        if (!showExplanation && !feedbackMode) {
            // Standard mode score update if we skipped feedback
            if (correct) {
                setScore(score + 1);
            }
        }

        if (currentQuestion + 1 < questions.length) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedOption(null);
            setTextAnswer(''); // Reset text answer
            setFeedbackMode(false);
        } else {
            setShowResult(true);
            // Save progress (mock)
            await fetch('/api/stats', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ score: showExplanation ? score : (correct ? score + 1 : score), total: questions.length })
            });
        }
    };

    if (loading) return <div className={`glass-panel ${styles.quizContainer}`} style={{ textAlign: 'center', color: 'var(--foreground)' }}>Loading Quiz...</div>;
    if (!questions || questions.length === 0) return <div className={`glass-panel ${styles.quizContainer}`} style={{ textAlign: 'center', color: 'var(--foreground)' }}>
        <h3 style={{ marginBottom: '1rem' }}>No questions found! 🌸</h3>
        {difficulty === 'Expert' && <p>Are you sure you added Expert questions in the Admin?</p>}
    </div>;

    if (showResult) {
        return (
            <div className={`glass-panel ${styles.quizContainer}`} style={{ textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#831843' }}>Quiz Completed! 🎉</h2>
                <p style={{ fontSize: '1.25rem', marginBottom: '2rem', color: '#4a044e' }}>
                    You scored <span className="text-gradient" style={{ fontWeight: 700 }}>{score}</span> out of {questions.length}
                </p>
                <button
                    className="btn-primary"
                    onClick={() => {
                        setCurrentQuestion(0);
                        setScore(0);
                        setShowResult(false);
                        setSelectedOption(null);
                        setTextAnswer('');
                        setFeedbackMode(false);
                    }}
                >
                    Try Again 💖
                </button>
            </div>
        );
    }

    const question = questions[currentQuestion];

    // Determine isCorrect for immediate UI feedback (like rendering the checkmark/cross)
    let isCorrect = false;
    if (question.type === 'fill_blank') {
        // In feedback mode, check against the real answer answer.
        if (textAnswer.trim().toLowerCase() === question.answer?.toLowerCase()) {
            isCorrect = true;
        }
    } else {
        if (selectedOption === question.correct) {
            isCorrect = true;
        }
    }

    return (
        <div style={{ background: 'white', borderRadius: '24px', padding: '2.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', maxWidth: '900px', margin: '0 auto' }}>
            {/* Exam Header */}
            <div style={{ marginBottom: '2rem', color: '#6b7280', fontSize: '1.rem', fontWeight: 500 }}>
                Question {currentQuestion + 1} of {questions.length}
            </div>

            {/* Question Text */}
            <h3 style={{
                fontSize: '1.4rem',
                color: '#1f2937',
                marginBottom: '2rem',
                lineHeight: '1.6',
                fontWeight: 600
            }}>
                {question.question}
            </h3>

            {/* Options List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {question.type === 'fill_blank' ? (
                    <div style={{ margin: '0.5rem 0' }}>
                        <input
                            type="text"
                            disabled={feedbackMode}
                            value={textAnswer}
                            placeholder="Type your answer here..."
                            style={{
                                width: '100%',
                                padding: '1.2rem',
                                fontSize: '1.1rem',
                                borderRadius: '12px',
                                border: feedbackMode
                                    ? (isCorrect ? '2px solid #16a34a' : '2px solid #ef4444')
                                    : '1px solid #d1d5db',
                                outline: 'none',
                                background: feedbackMode
                                    ? (isCorrect ? '#f0fdf4' : '#fef2f2')
                                    : '#f9fafb',
                                color: '#1f2937',
                                transition: 'all 0.2s',
                                boxShadow: 'inner 0 2px 4px rgba(0,0,0,0.05)'
                            }}
                            onChange={(e) => setTextAnswer(e.target.value)}
                        />
                    </div>
                ) : (
                    // MCQ Radio List
                    question.options.map((option: string, index: number) => {
                        const isSelected = selectedOption === index;
                        let borderColor = '#e5e7eb';
                        let bgColor = 'white';
                        let iconColor = '#d1d5db';

                        // Logic for styling during feedback
                        if (feedbackMode) {
                            if (index === question.correct) {
                                borderColor = '#16a34a'; // Green
                                bgColor = '#f0fdf4';
                                iconColor = '#16a34a';
                            } else if (isSelected) {
                                borderColor = '#ef4444'; // Red if wrong
                                bgColor = '#fef2f2';
                                iconColor = '#ef4444';
                            }
                        } else if (isSelected) {
                            borderColor = '#db2777'; // Pink selection
                            bgColor = '#fdf2f8'; // Light pink bg
                            iconColor = '#db2777';
                        }

                        return (
                            <div
                                key={index}
                                onClick={() => handleOptionClick(index)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: '1.2rem',
                                    borderRadius: '12px',
                                    border: `1px solid ${borderColor}`,
                                    background: bgColor,
                                    cursor: feedbackMode ? 'default' : 'pointer',
                                    transition: 'all 0.2s ease',
                                    boxShadow: isSelected ? '0 4px 12px rgba(219,39,119,0.1)' : 'none'
                                }}
                            >
                                {/* Radio Circle */}
                                <div style={{
                                    width: '24px',
                                    height: '24px',
                                    borderRadius: '50%',
                                    border: `2px solid ${iconColor}`,
                                    marginRight: '1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0
                                }}>
                                    {isSelected || (feedbackMode && index === question.correct) ? (
                                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: iconColor }} />
                                    ) : null}
                                </div>
                                <span style={{ fontSize: '1.1rem', color: '#374151', fontWeight: 500 }}>{option}</span>
                            </div>
                        )
                    })
                )}
            </div>

            {/* Feedback Box */}
            {feedbackMode && question.explanation && (
                <div style={{
                    marginTop: '2rem',
                    background: isCorrect ? '#f0fdf4' : '#fef2f2',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    border: isCorrect ? '1px solid #bbf7d0' : '1px solid #fecaca',
                    animation: 'fadeIn 0.3s ease'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem', color: isCorrect ? '#15803d' : '#b91c1c', fontWeight: 700, fontSize: '1.1rem' }}>
                        {isCorrect ? '✅ Correct' : '❌ Incorrect'}
                    </div>
                    {question.type === 'fill_blank' && !isCorrect && (
                        <div style={{ marginBottom: '0.8rem', color: '#1f2937' }}>Correct Answer: <b>{question.answer}</b></div>
                    )}
                    <p style={{ margin: 0, color: '#4b5563', lineHeight: '1.6' }}>
                        {question.explanation}
                    </p>
                </div>
            )}

            {/* Navigation Bar */}
            <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'flex-end', paddingTop: '2rem', borderTop: '1px solid #f3f4f6' }}>
                <button
                    className="btn-primary"
                    disabled={(question.type === 'fill_blank' && textAnswer.trim() === '') || (question.type !== 'fill_blank' && selectedOption === null) && !feedbackMode}
                    onClick={handleAction}
                    style={{
                        padding: '0.8rem 2.5rem',
                        fontSize: '1.1rem',
                        boxShadow: '0 10px 20px -5px rgba(219,39,119,0.3)',
                        borderRadius: '99px'
                    }}
                >
                    {feedbackMode
                        ? (currentQuestion === questions.length - 1 ? 'Finish Challenge 🏁' : 'Next Question →')
                        : (showExplanation ? 'Check Answer ✨' : (currentQuestion === questions.length - 1 ? 'Finish Challenge 🏁' : 'Next Question →'))
                    }
                </button>
            </div>

            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(5px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}
