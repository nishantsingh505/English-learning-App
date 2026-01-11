import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
    const { data, error } = await supabase
        .from('stats')
        .select('*')
        .single();

    if (error) {
        // If no stats exist, return default
        return NextResponse.json({ quizzes_taken: 0, average_score: 0, streak_days: 0 });
    }

    // Transform keys to match frontend expectation (camelCase)
    const stats = {
        quizzesTaken: data.quizzes_taken,
        averageScore: data.average_score,
        streakDays: data.streak_days
    };

    return NextResponse.json(stats);
}

export async function POST(request: Request) {
    const body = await request.json();
    const { score, total } = body;

    // Get current stats
    const { data: currentData, error: fetchError } = await supabase
        .from('stats')
        .select('*')
        .single();

    if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 is Row not found
        return NextResponse.json({ error: fetchError.message }, { status: 500 });
    }

    let newStats = {
        quizzes_taken: 1,
        average_score: Math.round((score / total) * 100),
        streak_days: 1
    };

    if (currentData) {
        const newTotalTaken = currentData.quizzes_taken + 1;
        const oldTotalScore = currentData.average_score * currentData.quizzes_taken;
        const currentQuizPercent = (score / total) * 100;
        const newAvg = Math.round((oldTotalScore + currentQuizPercent) / newTotalTaken);

        newStats = {
            quizzes_taken: newTotalTaken,
            average_score: newAvg,
            streak_days: currentData.streak_days + 1
        };

        // Update
        const { data, error } = await supabase
            .from('stats')
            .update(newStats)
            .eq('id', currentData.id)
            .select();

        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    } else {
        // Insert
        const { data, error } = await supabase
            .from('stats')
            .insert([newStats])
            .select();

        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Return properly formatted
    return NextResponse.json({
        quizzesTaken: newStats.quizzes_taken,
        averageScore: newStats.average_score,
        streakDays: newStats.streak_days
    });
}
