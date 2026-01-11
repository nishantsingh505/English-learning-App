'use client';
import { useEffect, useState } from 'react';

export default function AdminDashboard() {
    const [stats, setStats] = useState<any>(null);

    useEffect(() => {
        fetch('/api/stats')
            .then(res => res.json())
            .then(data => setStats(data));
    }, []);

    if (!stats) return <div style={{ padding: '2rem' }}>Loading stats...</div>;

    return (
        <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem', fontWeight: 700 }}>Dashboard Overview</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                <StatCard title="Quizzes Taken" value={stats.quizzesTaken} icon="📝" />
                <StatCard title="Avg. Score" value={`${stats.averageScore}%`} icon="🎯" />
                <StatCard title="Day Streak" value={stats.streakDays} icon="🔥" />
            </div>
        </div>
    );
}

function StatCard({ title, value, icon }: { title: string, value: string | number, icon: string }) {
    return (
        <div style={{
            background: 'white',
            padding: '1.5rem',
            borderRadius: '16px',
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
        }}>
            <div style={{ fontSize: '2.5rem' }}>{icon}</div>
            <div>
                <div style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 500 }}>{title}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#334155' }}>{value}</div>
            </div>
        </div>
    );
}
