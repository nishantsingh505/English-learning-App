'use client';
import { useState, useEffect } from 'react';

export default function QuestionsPage() {
    const [questions, setQuestions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [filterDifficulty, setFilterDifficulty] = useState('All');

    const [newQuestion, setNewQuestion] = useState({
        question: '',
        options: ['', '', '', ''],
        correct: 0,
        difficulty: 'Beginner',
        category: 'Grammar',
        explanation: ''
    });

    useEffect(() => {
        fetchQuestions();
    }, []);

    const fetchQuestions = async () => {
        const res = await fetch('/api/questions');
        const data = await res.json();
        setQuestions(data);
        setLoading(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch('/api/questions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newQuestion),
        });

        if (res.ok) {
            setNewQuestion({
                question: '',
                options: ['', '', '', ''],
                correct: 0,
                difficulty: 'Beginner',
                category: 'Grammar',
                explanation: ''
            });
            fetchQuestions();
        }
    };

    const filteredQuestions = filterDifficulty === 'All'
        ? questions
        : questions.filter(q => q.difficulty === filterDifficulty);

    if (loading) return <div style={{ padding: '2rem' }}>Loading questions...</div>;

    return (
        <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem', fontWeight: 700 }}>Question Manager</h1>

            {/* Add New Question Form */}
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', marginBottom: '2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                <h3 style={{ marginBottom: '1rem', color: '#db2777' }}>Add New Question</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '1rem' }}>
                        <input
                            type="text"
                            placeholder="Question Text"
                            value={newQuestion.question}
                            onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                            required
                        />
                        <select
                            value={newQuestion.difficulty}
                            onChange={(e) => setNewQuestion({ ...newQuestion, difficulty: e.target.value })}
                            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                        >
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Expert">Expert</option>
                        </select>
                        <select
                            value={newQuestion.category}
                            onChange={(e) => setNewQuestion({ ...newQuestion, category: e.target.value })}
                            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                        >
                            <option value="Grammar">Grammar</option>
                            <option value="Vocabulary">Vocabulary</option>
                            <option value="Nuance">Nuance</option>
                            <option value="Idioms">Idioms</option>
                        </select>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        {newQuestion.options.map((opt, idx) => (
                            <input
                                key={idx}
                                type="text"
                                placeholder={`Option ${idx + 1}`}
                                value={opt}
                                onChange={(e) => {
                                    const newOptions = [...newQuestion.options];
                                    newOptions[idx] = e.target.value;
                                    setNewQuestion({ ...newQuestion, options: newOptions });
                                }}
                                style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                                required
                            />
                        ))}
                    </div>

                    <textarea
                        placeholder="Explanation (Why is the answer correct?)"
                        value={newQuestion.explanation}
                        onChange={(e) => setNewQuestion({ ...newQuestion, explanation: e.target.value })}
                        style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0', minHeight: '80px' }}
                    />

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <label style={{ fontSize: '0.9rem', color: '#64748b' }}>Correct Option:</label>
                            <select
                                value={newQuestion.correct + 1}
                                onChange={(e) => setNewQuestion({ ...newQuestion, correct: parseInt(e.target.value) - 1 })}
                                style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                            >
                                {[1, 2, 3, 4].map(n => <option key={n} value={n}>Option {n}</option>)}
                            </select>
                        </div>

                        <button type="submit" className="btn-primary" style={{ marginTop: '0' }}>
                            Add Question
                        </button>
                    </div>
                </form>
            </div>

            {/* Filter */}
            <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span>Filter by Difficulty:</span>
                <select
                    value={filterDifficulty}
                    onChange={(e) => setFilterDifficulty(e.target.value)}
                    style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                >
                    <option value="All">All</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Expert">Expert</option>
                </select>
            </div>

            {/* Questions List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredQuestions.map((q) => (
                    <div key={q.id} style={{ background: 'white', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', borderLeft: `4px solid ${getDifficultyColor(q.difficulty)}` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: 600 }}>{q.question}</span>
                            <span style={{ fontSize: '0.8rem', padding: '0.2rem 0.6rem', background: '#f1f5f9', borderRadius: '99px' }}>{q.difficulty} • {q.category}</span>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                            {q.options.map((opt: string, idx: number) => (
                                <span key={idx} style={{
                                    color: idx === q.correct ? '#16a34a' : 'inherit',
                                    fontWeight: idx === q.correct ? 600 : 400,
                                    borderBottom: idx === q.correct ? '2px solid #16a34a' : 'none'
                                }}>
                                    {opt}
                                </span>
                            ))}
                        </div>
                        {q.explanation && (
                            <div style={{ fontSize: '0.85rem', color: '#94a3b8', fontStyle: 'italic', background: '#f8fafc', padding: '0.5rem', borderRadius: '4px' }}>
                                💡 {q.explanation}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

function getDifficultyColor(diff: string) {
    switch (diff) {
        case 'Beginner': return '#22c55e';
        case 'Intermediate': return '#eab308';
        case 'Expert': return '#ef4444';
        default: return '#94a3b8';
    }
}
