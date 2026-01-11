export const practiceQuizzes: Record<number, any[]> = {
    1: [
        {
            type: 'fill_blank',
            question: "I saw ___ elephant at the zoo.",
            answer: "an",
            explanation: "'Elephant' starts with a vowel sound (E), so we use 'an'."
        },
        {
            type: 'mcq',
            question: "___ moon is very bright tonight.",
            options: ["A", "An", "The", "None"],
            correct: 2,
            explanation: "There is only one moon in our sky, so we use 'The' (Unique thing)."
        },
        {
            type: 'fill_blank',
            question: "She is ___ honest woman.",
            answer: "an",
            explanation: "'Honest' starts with a silent 'H', so the first sound is a vowel (O). We say 'an honest'."
        },
        {
            type: 'mcq',
            question: "Can I have ___ apple?",
            options: ["a", "an", "the", "none"],
            correct: 1,
            explanation: "One of many apples. Starts with vowel 'A'."
        },
        {
            type: 'fill_blank',
            question: "He buys ___ umbrella.",
            answer: "an",
            explanation: "Umbrella starts with vowel 'U'. We say 'an umbrella'."
        },
        {
            type: 'mcq',
            question: "He _____ ever works as _____ as he should.",
            options: ["hard ... hard", "hard ... hardly", "hardly ... hard", "hardly ... hardly"],
            correct: 2,
            explanation: "'Hardly ever' means almost never. 'Work hard' implies effort. So: He hardly ever works as hard as he should."
        },
        {
            type: 'mcq',
            question: "I have ___ friends who live in ___ USA.",
            options: ["a ... the", "some ... the", "any ... a", "some ... -"],
            correct: 1,
            explanation: "'Some friends' (plural). 'The USA' (Countries with 'United' take 'The')."
        }
    ],
    2: [
        {
            question: "Please give the book to ___.",
            options: ["I", "my", "me", "mine"],
            correct: 2,
            explanation: "We need an Object Pronoun here. 'Me' receives the action."
        },
        {
            question: "These are ___ shoes.",
            options: ["they", "their", "there", "them"],
            correct: 1,
            explanation: "Possessive adjective: 'their' belongs to them."
        },
        {
            question: "How much ___ do we need?",
            options: ["rice", "rices", "a rice", "ricer"],
            correct: 0,
            explanation: "'Rice' is uncountable. It has no plural form."
        }
    ],
    3: [
        {
            question: "Look! It ___ raining.",
            options: ["is", "are", "was", "were"],
            correct: 0,
            explanation: "Present Continuous: happening right now. 'It is'."
        },
        {
            question: "She ___ to school every day.",
            options: ["go", "going", "goes", "is going"],
            correct: 2,
            explanation: "Simple Present habit. Third person singular 'She' takes 'goes'."
        },
        {
            question: "They ___ playing football now.",
            options: ["is", "am", "are", "be"],
            correct: 2,
            explanation: "Plural 'They' + 'are'."
        }
    ]
};
