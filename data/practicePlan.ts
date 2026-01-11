export interface PracticeDay {
    day: number;
    title: string;
    topic: string;
    description: string;
    activities: string[];
    link?: string; // Link to internal lesson
}

export const practiceSchedule: PracticeDay[] = [
    {
        day: 1,
        title: "📸 The Paparazzi",
        topic: "Articles (A/An/The)",
        description: "You are a fashion blogger. Introduce your world.",
        activities: [
            "Find 3 distinct items in your room. Introduce them like a show host: 'This is A pen. THE pen is magical.'",
            "Selfie Time: Take a photo and list 5 things visible using 'A' or 'An'.",
            "Challenge: Explain to a dummy why we say 'An Hour' but 'A Horse' (The Sound Rule)."
        ],
        link: "/lessons/articles-mastery"
    },
    {
        day: 2,
        title: "🏷️ The Brand Owner",
        topic: "Nouns & Pronouns",
        description: "You own a shop. Manage your inventory.",
        activities: [
            "Create 3 imaginary products with 'Uncountable' names (e.g., 'Magic Dust', 'Liquid Gold').",
            "Write a short 'About Us' page for your brand using 'We', 'Our', and 'Us' correctly.",
            "Correct this bad review: 'Me bought the product but them didn't like it.'"
        ]
    },
    {
        day: 3,
        title: "🤳 The Influencer",
        topic: "Present Tenses",
        description: "Vlog your life. Habits vs Right Now.",
        activities: [
            "Morning Routine: List 3 things you do EVERY day (Simple Present).",
            "Live Stream: Describe 3 things happening around you EXACTLY right now (Present Continuous).",
            "The Hater Comment: Correct this sentence: 'She are going to the mall every day.'"
        ],
        link: "/lessons/tense-group-present"
    },
    {
        day: 4,
        title: "🕵️‍♀️ The Detective",
        topic: "Past Tenses",
        description: "Alibi Creation. Where were you?",
        activities: [
            "The Interrogation: Explain exactly what you were doing yesterday at 8:00 PM (Past Continuous).",
            "The Confession: List 3 things you DID yesterday (Simple Past).",
            "Story Time: Tell a short 2-sentence horror story using 'While I was sleeping...'."
        ],
        link: "/lessons/tense-group-past"
    },
    {
        day: 5,
        title: "🔮 The Fortune Teller",
        topic: "Future Tenses",
        description: "Predict the destiny of your friends.",
        activities: [
            "Crystal Ball: Predict 3 crazy things that WILL happen to your best friend by 2030.",
            "Weekend Plot: Plan a dream date for next Saturday using 'Going to'.",
            "The Promise: Make a solemn promise to yourself using 'I will'."
        ],
        link: "/lessons/tense-group-future"
    },
    {
        day: 6,
        title: "🛑 Reality Check",
        topic: "Review Quiz 1",
        description: "Pause the game. Check your stats.",
        activities: [
            "Speed Run: Recite all 12 Tense Formulas in under 2 minutes.",
            "The Mirror Test: Look in the mirror and introduce yourself using only perfect grammar.",
            "Fix it: Find an old text message you sent and correct the grammar."
        ]
    },
    {
        day: 7,
        title: "🎨 Interior Designer",
        topic: "Prepositions of Place",
        description: "Design your dream studio apartment.",
        activities: [
            "Blueprint: Draw a simple room. Label where the furniture is (IN the corner, ON the wall, AT the desk).",
            "The Cat: Imagine a cat is hiding. Describe 3 places it could be (Under, Behind, Beside).",
            "The Triangle Rule: Explain 'In vs On vs At' to a toddler."
        ],
        link: "/lessons/prepositions-guide"
    },
    {
        day: 8,
        title: "📅 Event Planner",
        topic: "Prepositions of Time",
        description: "Schedule the party of the century.",
        activities: [
            "The Invitation: Write invite details using IN (Month), ON (Day), and AT (Time).",
            "The Timeline: Create a schedule for the party (e.g., 'Music starts AT 9 PM').",
            "The Delay: Explain why the singer has been late FOR 2 hours / SINCE 8 PM."
        ]
    },
    {
        day: 9,
        title: "✍️ The Novelist",
        topic: "Adjectives & Adverbs",
        description: "Add drama and color to boring sentences.",
        activities: [
            "Make it Pop: Turn 'The man walked' into a dramatic sentence using 2 Adverbs (e.g., 'Slowly', 'Suspiciously').",
            "The Review: Describe your favorite movie using 3 powerful Adjectives (not 'Good' or 'Nice').",
            "Order of Operations: Describe a 'Small Red Italian Sports Car' correctly."
        ]
    },
    {
        day: 10,
        title: "👑 The Royal Decree",
        topic: "Modals (Ability/Permission)",
        description: "You are the Queen. Command your subjects.",
        activities: [
            "The Servant: Ask your sibling/friend for water using the 'Politeness Ladder' (Can -> Could -> May).",
            "The Skillset: Bragg about 3 things you CAN do better than anyone else.",
            "The Past: Lament 1 thing you COULD do as a baby but CAN'T do now."
        ],
        link: "/lessons/modals-magic"
    },
    {
        day: 11,
        title: "⚖️ The Lawmaker",
        topic: "Modals (Obligation)",
        description: "Create the rules for your own country.",
        activities: [
            "The Constitution: Write 3 strict laws using MUST (e.g., 'Citizens MUST wear pink').",
            "The Advice: Advise a tourist on what they SHOULD visit in your country.",
            "The Warning: Tell a criminal they 'HAD BETTER' behave."
        ]
    },
    {
        day: 12,
        title: "🛑 Mid-Game Save",
        topic: "Review Quiz 2",
        description: "Beat the Mini-Boss.",
        activities: [
            "Boss Battle: Write a paragraph using: 1 Preposition, 1 Adverb, and 1 Modal.",
            "Role Reversal: Teach a friend the difference between 'Must' and 'Have to'.",
            "Inventory Check: List 5 prepositions you find tricky."
        ]
    },
    {
        day: 13,
        title: "📰 The News Anchor",
        topic: "Active & Passive Voice",
        description: "Report the news without blaming anyone.",
        activities: [
            "Breaking News: Turn 'Someone stole the diamond' into a Passive headline ('The diamond was stolen').",
            "The Mystery: Write 3 sentences about a crime where you don't know the criminal (Passive).",
            "Golden Switch: Convert 5 Active sentences from a book into Passive."
        ],
        link: "/lessons/active-passive"
    },
    {
        day: 14,
        title: "💸 The Millionaire",
        topic: "Conditionals",
        description: "Dream big. What if...",
        activities: [
            "Lottery Winner: Complete this: 'If I won $10 Million, I would...'",
            "Superstition: Write 3 'Zero Conditional' facts (e.g., 'If you touch fire, it burns').",
            "Regret: Talk about a mistake: 'If I had studied harder, I would have...'"
        ]
    },
    {
        day: 15,
        title: "🏆 The Final Boss",
        topic: "Comprehensive Mission",
        description: "Prove you are the Master Linguist.",
        activities: [
            "The Speech: Write a short acceptance speech for an award using Past, Present, and Future tenses.",
            "The Letter: Write a dramatic letter to your future self using Modals and Conditionals.",
            "Victory Lap: Treat yourself to something nice. You finished the challenge! 💖"
        ]
    }
];
