import React from 'react';

export const lessonContent: Record<string, any> = {
    'articles-mastery': {
        title: "Extreme Guide to Articles (A, An, The)",
        content: (
            <>
                <h3>The Golden Rule 🌟</h3>
                <p>Articles are the "handshakes" of English nouns. They introduce nouns to your listener.</p>

                <div style={{ margin: '2rem 0', display: 'grid', gap: '2rem' }}>

                    {/* Section 1: A vs An (Sound Rule) */}
                    <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #db2777' }}>
                        <h4 style={{ color: '#be185d', marginBottom: '0.5rem', fontSize: '1.4rem' }}>1. The Sound Rule (A vs An) 🔊</h4>
                        <p>Never look at the letter! Close your eyes and <b>listen</b> to the first sound.</p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                            <div style={{ background: 'rgba(255,255,255,0.5)', padding: '1rem', borderRadius: '8px' }}>
                                <strong style={{ color: '#be185d' }}>Use 'A' (Consonant Sound)</strong>
                                <ul style={{ marginTop: '0.5rem', fontSize: '0.95rem' }}>
                                    <li>A dog</li>
                                    <li>A yellow car</li>
                                    <li>A <b>u</b>niversity ("Y" sound!)</li>
                                    <li>A <b>o</b>ne-eyed pirate ("W" sound!)</li>
                                    <li>A <b>Eu</b>ropean trip ("Y" sound!)</li>
                                </ul>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.5)', padding: '1rem', borderRadius: '8px' }}>
                                <strong style={{ color: '#be185d' }}>Use 'An' (Vowel Sound)</strong>
                                <ul style={{ marginTop: '0.5rem', fontSize: '0.95rem' }}>
                                    <li>An apple</li>
                                    <li>An elephant</li>
                                    <li>An <b>h</b>our (Silent H!)</li>
                                    <li>An <b>h</b>onest mistake</li>
                                    <li>An <b>M</b>BA degree ("Em" sound!)</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: The Storytelling Rule */}
                    <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #8b5cf6' }}>
                        <h4 style={{ color: '#7c3aed', marginBottom: '0.5rem', fontSize: '1.4rem' }}>2. The Storytelling Rule 📖</h4>
                        <p style={{ marginBottom: '1rem' }}>
                            <b>First time</b> you mention something &rarr; <b>A / An</b> (Listener doesn't know which one).<br />
                            <b>Second time</b> you mention it &rarr; <b>The</b> (Now they know!).
                        </p>
                        <div style={{ background: '#f5f3ff', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #7c3aed' }}>
                            <p><i>"I saw <b>a</b> bird in the tree. <b>The</b> bird was singing a song. <b>The</b> song was beautiful."</i></p>
                        </div>
                    </div>

                    {/* Section 3: Unique & Specifics */}
                    <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #2563eb' }}>
                        <h4 style={{ color: '#1d4ed8', marginBottom: '0.5rem', fontSize: '1.4rem' }}>3. The "Only One" Rule 🌍</h4>
                        <p>If there is only one of it in the context, use <b>The</b>.</p>
                        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem', marginTop: '0.5rem' }}>
                            <li>✅ The Sun / The Moon</li>
                            <li>✅ The Sky / The World</li>
                            <li>✅ The Internet</li>
                            <li>✅ The CEO (of this company)</li>
                            <li>✅ The President</li>
                            <li>✅ The kitchen (in our house)</li>
                        </ul>
                    </div>

                    {/* Section 4: Geography Masterclass */}
                    <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #059669' }}>
                        <h4 style={{ color: '#047857', marginBottom: '0.5rem', fontSize: '1.4rem' }}>4. Geography Masterclass 🗺️</h4>
                        <p>This is where most people get stuck! Here is the cheat sheet.</p>

                        <table style={{ width: '100%', marginTop: '1rem', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #059669' }}>
                                    <th style={{ textAlign: 'left', padding: '0.5rem' }}>Use "THE" ✅</th>
                                    <th style={{ textAlign: 'left', padding: '0.5rem' }}>NO Article ❌</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #ddd' }}><b>Rivers / Oceans / Seas</b><br />The Nile, The Pacific</td>
                                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #ddd' }}><b>Lakes (Singular)</b><br />Lake Superior, Lake Victoria</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #ddd' }}><b>Something Plural / Groups</b><br />The Philippines, The USA, The Andes</td>
                                    <td style={{ padding: '0.5rem', borderBottom: '1px solid #ddd' }}><b>Singular Countries / Mountains</b><br />India, Japan, Mount Everest</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '0.5rem' }}><b>Deserts</b><br />The Sahara</td>
                                    <td style={{ padding: '0.5rem' }}><b>Continents / Cities</b><br />Asia, Paris, London</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Section 5: Zero Article Nuances */}
                    <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #d97706' }}>
                        <h4 style={{ color: '#b45309', marginBottom: '0.5rem', fontSize: '1.4rem' }}>5. The "Purpose" Rule (Zero Article) 🏫</h4>
                        <p>Are you going for the building's <b>purpose</b>? Or just to visit the building?</p>

                        <div style={{ marginTop: '1rem' }}>
                            <p style={{ marginBottom: '0.5rem' }}><b>❌ No "The" (Primary Purpose):</b></p>
                            <ul style={{ marginBottom: '1rem' }}>
                                <li>"I go to <b>school</b>." (To study)</li>
                                <li>"He works in <b>jail</b>." (Guard or prisoner)</li>
                                <li>"I am going to <b>bed</b>." (To sleep)</li>
                            </ul>

                            <p style={{ marginBottom: '0.5rem' }}><b>✅ Use "The" (Visiting):</b></p>
                            <ul>
                                <li>"I went to <b>the</b> school to pick up my son." (Visiting)</li>
                                <li>"I went to <b>the</b> prison to fix the lights." (Visiting)</li>
                                <li>"Don't sit on <b>the</b> bed." (Furniture)</li>
                            </ul>
                        </div>
                    </div>

                </div>
            </>
        )
    },
    'prepositions-guide': {
        title: "Extreme Guide to Prepositions (In, On, At)",
        content: (
            <>
                <h3>The Funnel Method 🔻</h3>
                <p>Imagine a funnel. The top is wide (General), the middle is smaller (Specific), and the bottom is a point (Very Specific).</p>

                <div style={{ margin: '2rem 0', display: 'grid', gap: '2rem' }}>

                    {/* Section 1: IN (General) */}
                    <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #db2777' }}>
                        <h4 style={{ color: '#be185d', marginBottom: '0.5rem', fontSize: '1.4rem' }}>1. IN (The Top - Big & General) 🟢</h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <strong style={{ color: '#be185d' }}>TIME (Long Periods)</strong>
                                <ul style={{ marginTop: '0.5rem' }}>
                                    <li><b>Centuries</b>: In the 21st century</li>
                                    <li><b>Years</b>: In 2024</li>
                                    <li><b>Seasons</b>: In Summer</li>
                                    <li><b>Months</b>: In July</li>
                                    <li><b>Parts of Day</b>: In the morning / afternoon / evening</li>
                                </ul>
                            </div>
                            <div>
                                <strong style={{ color: '#be185d' }}>PLACE (Large Areas)</strong>
                                <ul style={{ marginTop: '0.5rem' }}>
                                    <li><b>Countries</b>: In India</li>
                                    <li><b>Cities</b>: In Delhi</li>
                                    <li><b>Enclosed Spaces</b>: In a room, In a box</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: ON (Specific) */}
                    <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #8b5cf6' }}>
                        <h4 style={{ color: '#7c3aed', marginBottom: '0.5rem', fontSize: '1.4rem' }}>2. ON (The Middle - Specific) 🟡</h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <strong style={{ color: '#7c3aed' }}>TIME (Days & Dates)</strong>
                                <ul style={{ marginTop: '0.5rem' }}>
                                    <li><b>Days</b>: On Monday, On my birthday</li>
                                    <li><b>Dates</b>: On July 15th</li>
                                    <li><b>Special Days</b>: On Christmas Day</li>
                                    <li><b>Weekend (US)</b>: On the weekend</li>
                                </ul>
                            </div>
                            <div>
                                <strong style={{ color: '#7c3aed' }}>PLACE (Surfaces & Lines)</strong>
                                <ul style={{ marginTop: '0.5rem' }}>
                                    <li><b>Surfaces</b>: On the table, On the floor</li>
                                    <li><b>Roads/Rivers</b>: On Main Street, On the Nile</li>
                                    <li><b>Floors</b>: On the 1st floor</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Section 3: AT (Very Specific) */}
                    <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #059669' }}>
                        <h4 style={{ color: '#059669', marginBottom: '0.5rem', fontSize: '1.4rem' }}>3. AT (The Bottom - Precise Points) 🔴</h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <strong style={{ color: '#059669' }}>TIME (Exact Clock Time)</strong>
                                <ul style={{ marginTop: '0.5rem' }}>
                                    <li><b>Clock</b>: At 5:00 PM, At 9:30</li>
                                    <li><b>Certain Times</b>: At noon, At midnight, At night</li>
                                    <li><b>Weekend (UK)</b>: At the weekend</li>
                                </ul>
                            </div>
                            <div>
                                <strong style={{ color: '#059669' }}>PLACE (Specific Points)</strong>
                                <ul style={{ marginTop: '0.5rem' }}>
                                    <li><b>Addresses</b>: At 123 Oxford Street</li>
                                    <li><b>Events</b>: At the party, At the concert</li>
                                    <li><b>Stops</b>: At the bus stop, At the door</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Section 4: The Transportation Rule */}
                    <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #2563eb' }}>
                        <h4 style={{ color: '#1d4ed8', marginBottom: '0.5rem', fontSize: '1.4rem' }}>4. The Transportation Rule 🚌</h4>
                        <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>Ask yourself: <b>Can I WALK inside it?</b></p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div style={{ background: '#dbeafe', padding: '1rem', borderRadius: '8px' }}>
                                <b>YES, I can walk involved! &rarr; ON</b>
                                <ul>
                                    <li>On a bus</li>
                                    <li>On a train</li>
                                    <li>On a plane</li>
                                    <li>On a ship</li>
                                    <li>On a bike (You sit ON top)</li>
                                </ul>
                            </div>
                            <div style={{ background: '#dbeafe', padding: '1rem', borderRadius: '8px' }}>
                                <b>NO, I must sit down! &rarr; IN</b>
                                <ul>
                                    <li>In a car</li>
                                    <li>In a taxi</li>
                                    <li>In a helicopter</li>
                                    <li>In a truck</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Section 5: The Media Rule */}
                    <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #d97706' }}>
                        <h4 style={{ color: '#b45309', marginBottom: '0.5rem', fontSize: '1.4rem' }}>5. The Media Rule 📱</h4>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                            <div>
                                <b>Electronic / Screen &rarr; ON</b>
                                <ul>
                                    <li>On the phone</li>
                                    <li>On TV</li>
                                    <li>On the Internet</li>
                                    <li>On Instagram / Facebook</li>
                                </ul>
                            </div>
                            <div>
                                <b>Physical / Paper &rarr; IN</b>
                                <ul>
                                    <li>In a book</li>
                                    <li>In the newspaper</li>
                                    <li>In a magazine</li>
                                    <li>In a letter</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                </div>
            </>
        )
    },
    'tenses-masterclass': {
        title: "The Ultimate 12-Tense Masterclass ⏳",
        content: (
            <>
                <p>Time is divided into three parts. Select a time zone to explore its 4 aspects.</p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '2rem' }}>

                    {/* Present Group Link */}
                    <a href="/lessons/tense-group-present" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '2rem', borderLeft: '6px solid #be185d', textAlign: 'center', transition: 'transform 0.2s', cursor: 'pointer' }}>
                            <h3 style={{ color: '#be185d', margin: 0, fontSize: '1.8rem' }}>Present 🎁</h3>
                            <p style={{ fontSize: '1rem', color: '#666', marginTop: '0.5rem' }}>Now & Current Habits</p>
                        </div>
                    </a>

                    {/* Past Group Link */}
                    <a href="/lessons/tense-group-past" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '2rem', borderLeft: '6px solid #7c3aed', textAlign: 'center', transition: 'transform 0.2s', cursor: 'pointer' }}>
                            <h3 style={{ color: '#7c3aed', margin: 0, fontSize: '1.8rem' }}>Past 🕰️</h3>
                            <p style={{ fontSize: '1rem', color: '#666', marginTop: '0.5rem' }}>History & Memories</p>
                        </div>
                    </a>

                    {/* Future Group Link */}
                    <a href="/lessons/tense-group-future" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '2rem', borderLeft: '6px solid #059669', textAlign: 'center', transition: 'transform 0.2s', cursor: 'pointer' }}>
                            <h3 style={{ color: '#059669', margin: 0, fontSize: '1.8rem' }}>Future 🔮</h3>
                            <p style={{ fontSize: '1rem', color: '#666', marginTop: '0.5rem' }}>Predictions & Plans</p>
                        </div>
                    </a>
                </div>
            </>
        )
    },
    'tense-group-present': {
        title: "The Present Tenses 🎁",
        content: (
            <>
                <p>Everything happening <b>NOW</b>. Choose an aspect:</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                    <a href="/lessons/tense-simple-present" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #be185d' }}>
                            <h4 style={{ color: '#be185d', margin: 0 }}>1. Indefinite (Simple)</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Permanent Habits</p>
                        </div>
                    </a>
                    <a href="/lessons/tense-present-continuous" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #be185d' }}>
                            <h4 style={{ color: '#be185d', margin: 0 }}>2. Continuous</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Temporary Action</p>
                        </div>
                    </a>
                    <a href="/lessons/tense-present-perfect" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #be185d' }}>
                            <h4 style={{ color: '#be185d', margin: 0 }}>3. Perfect</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Completed Recently</p>
                        </div>
                    </a>
                    <a href="/lessons/tense-present-perfect-continuous" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #be185d' }}>
                            <h4 style={{ color: '#be185d', margin: 0 }}>4. Perfect Continuous</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Started & Still Going</p>
                        </div>
                    </a>
                </div>
            </>
        )
    },
    'tense-group-past': {
        title: "The Past Tenses 🕰️",
        content: (
            <>
                <p>Everything that is <b>FINISHED</b>. Choose an aspect:</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                    <a href="/lessons/tense-simple-past" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #7c3aed' }}>
                            <h4 style={{ color: '#7c3aed', margin: 0 }}>1. Indefinite (Simple)</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Finished Action</p>
                        </div>
                    </a>
                    <a href="/lessons/tense-past-continuous" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #7c3aed' }}>
                            <h4 style={{ color: '#7c3aed', margin: 0 }}>2. Continuous</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Was Happening</p>
                        </div>
                    </a>
                    <a href="/lessons/tense-past-perfect" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #7c3aed' }}>
                            <h4 style={{ color: '#7c3aed', margin: 0 }}>3. Perfect</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Past of the Past</p>
                        </div>
                    </a>
                    <a href="/lessons/tense-past-perfect-continuous" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #7c3aed' }}>
                            <h4 style={{ color: '#7c3aed', margin: 0 }}>4. Perfect Continuous</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Long Action in Past</p>
                        </div>
                    </a>
                </div>
            </>
        )
    },
    'tense-group-future': {
        title: "The Future Tenses 🔮",
        content: (
            <>
                <p>Everything that <b>WILL HAPPEN</b>. Choose an aspect:</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                    <a href="/lessons/tense-simple-future" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #059669' }}>
                            <h4 style={{ color: '#059669', margin: 0 }}>1. Indefinite (Simple)</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Prediction/Promise</p>
                        </div>
                    </a>
                    <a href="/lessons/tense-future-continuous" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #059669' }}>
                            <h4 style={{ color: '#059669', margin: 0 }}>2. Continuous</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Will be Happening</p>
                        </div>
                    </a>
                    <a href="/lessons/tense-future-perfect" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #059669' }}>
                            <h4 style={{ color: '#059669', margin: 0 }}>3. Perfect</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Will Have Done</p>
                        </div>
                    </a>
                    <a href="/lessons/tense-future-perfect-continuous" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #059669' }}>
                            <h4 style={{ color: '#059669', margin: 0 }}>4. Perfect Continuous</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Long Action in Future</p>
                        </div>
                    </a>
                </div>
            </>
        )
    },
    'tense-simple-present': {
        title: "Simple Present Tense 🌱",
        content: (
            <>
                <p><b>Usage:</b> Used for <b>permanent</b> situations, habits, general truths, and fixed schedules.</p>

                <div style={{ background: '#fce7f3', padding: '1rem', borderRadius: '8px', margin: '1rem 0' }}>
                    <p><b>🔑 Signal Words:</b> Always, Usually, Often, Sometimes, Every day, On Mondays.</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #be185d', margin: '1.5rem 0' }}>
                    <h4 style={{ color: '#be185d', marginTop: 0 }}>The Formula 🧪</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>✅ Positive</td>
                                <td style={{ padding: '0.5rem' }}>Sub + V1 (s/es) + Obj</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❌ Negative</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Do/Does + Not + V1 + Obj</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❓ Interrogative</td>
                                <td style={{ padding: '0.5rem' }}>Do/Does + Sub + V1 + Obj?</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>⁉️ Int + Neg</td>
                                <td style={{ padding: '0.5rem' }}>Do/Does + Sub + Not + V1 + Obj?</td>
                            </tr>
                        </tbody>
                    </table>
                    <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '1rem' }}>
                        *Use <b>Does</b> with He/She/It (Singular). Use <b>Do</b> with I/You/We/They (Plural).
                    </p>
                </div>

                <h4 style={{ color: '#be185d' }}>Examples 📝</h4>
                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px', marginTop: '0.5rem' }}>
                    <p><b>1. Habit (Singular Subject)</b></p>
                    <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
                        <li>(+) She <b>drinks</b> coffee every morning.</li>
                        <li>(-) She <b>does not drink</b> coffee.</li>
                        <li>(?) <b>Does</b> she <b>drink</b> coffee?</li>
                        <li>(?-) <b>Does</b> she <b>not drink</b> coffee?</li>
                    </ul>

                    <p><b>2. Fact (Plural Subject)</b></p>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) They <b>play</b> football.</li>
                        <li>(-) They <b>do not play</b> football.</li>
                        <li>(?) <b>Do</b> they <b>play</b> football?</li>
                        <li>(?-) <b>Do</b> they <b>not play</b> football?</li>
                    </ul>
                </div>
            </>
        )
    },
    'tense-present-continuous': {
        title: "Present Continuous Tense 🏃‍♀️",
        content: (
            <>
                <p><b>Usage:</b> Used for actions happening <b>right now</b> or temporary situations.</p>

                <div style={{ background: '#fce7f3', padding: '1rem', borderRadius: '8px', margin: '1rem 0' }}>
                    <p><b>🔑 Signal Words:</b> Now, Right now, At the moment, Look!, Listen!, Currently.</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #be185d', margin: '1.5rem 0' }}>
                    <h4 style={{ color: '#be185d', marginTop: 0 }}>The Formula 🧪</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>✅ Positive</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Is/Am/Are + V1-ing + Obj</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❌ Negative</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Is/Am/Are + Not + V1-ing + Obj</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❓ Interrogative</td>
                                <td style={{ padding: '0.5rem' }}>Is/Am/Are + Sub + V1-ing + Obj?</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>⁉️ Int + Neg</td>
                                <td style={{ padding: '0.5rem' }}>Is/Am/Are + Sub + Not + V1-ing + Obj?</td>
                            </tr>
                        </tbody>
                    </table>
                    <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '1rem' }}>
                        *Use <b>Is</b> (He/She/It), <b>Am</b> (I), <b>Are</b> (You/We/They).
                    </p>
                </div>

                <h4 style={{ color: '#be185d' }}>Examples 📝</h4>
                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px', marginTop: '0.5rem' }}>
                    <p><b>1. Action Now (I)</b></p>
                    <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
                        <li>(+) I <b>am reading</b> a book.</li>
                        <li>(-) I <b>am not reading</b> a book.</li>
                        <li>(?) <b>Am</b> I <b>reading</b> a book?</li>
                    </ul>

                    <p><b>2. Temporary (It)</b></p>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) It <b>is raining</b> outside.</li>
                        <li>(-) It <b>is not raining</b> outside.</li>
                        <li>(?) <b>Is</b> it <b>raining</b>?</li>
                    </ul>
                </div>
            </>
        )
    },
    'tense-present-perfect': {
        title: "Present Perfect Tense 🏆",
        content: (
            <>
                <p><b>Usage:</b> Actions completed in the past but usually have a <b>result</b> or connection to the present (Experience).</p>

                <div style={{ background: '#fce7f3', padding: '1rem', borderRadius: '8px', margin: '1rem 0' }}>
                    <p><b>🔑 Signal Words:</b> Just, Already, Yet, Ever, Never, So far, Recently.</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #be185d', margin: '1.5rem 0' }}>
                    <h4 style={{ color: '#be185d', marginTop: 0 }}>The Formula 🧪</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>✅ Positive</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Has/Have + V3 + Obj</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❌ Negative</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Has/Have + Not + V3 + Obj</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❓ Interrogative</td>
                                <td style={{ padding: '0.5rem' }}>Has/Have + Sub + V3 + Obj?</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>⁉️ Int + Neg</td>
                                <td style={{ padding: '0.5rem' }}>Has/Have + Sub + Not + V3 + Obj?</td>
                            </tr>
                        </tbody>
                    </table>
                    <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '1rem' }}>
                        *Use <b>Has</b> (He/She/It), <b>Have</b> (I/You/We/They). V3 = Past Participle (e.g., Gone, Done, Written).
                    </p>
                </div>

                <h4 style={{ color: '#be185d' }}>Examples 📝</h4>
                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px', marginTop: '0.5rem' }}>
                    <p><b>1. Experience (She)</b></p>
                    <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem' }}>
                        <li>(+) She <b>has finished</b> her homework.</li>
                        <li>(-) She <b>has not finished</b> her homework (yet).</li>
                        <li>(?) <b>Has</b> she <b>finished</b> her homework?</li>
                    </ul>

                    <p><b>2. Result (We)</b></p>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) We <b>have bought</b> a new car.</li>
                        <li>(-) We <b>have not bought</b> a new car.</li>
                        <li>(?) <b>Have</b> we <b>bought</b> a new car?</li>
                    </ul>
                </div>
            </>
        )
    },
    'tense-present-perfect-continuous': {
        title: "Present Perfect Continuous ⏱️",
        content: (
            <>
                <p><b>Usage:</b> Actions that started in the past and are <b>still continuing</b> now.</p>

                <div style={{ background: '#fce7f3', padding: '1rem', borderRadius: '8px', margin: '1rem 0' }}>
                    <p><b>🔑 Signal Words:</b> For (duration), Since (start point), Lately.</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #be185d', margin: '1.5rem 0' }}>
                    <h4 style={{ color: '#be185d', marginTop: 0 }}>The Formula 🧪</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>✅ Positive</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Has/Have + Been + V1-ing</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❌ Negative</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Has/Have + Not + Been + V1-ing</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❓ Interrogative</td>
                                <td style={{ padding: '0.5rem' }}>Has/Have + Sub + Been + V1-ing?</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h4 style={{ color: '#be185d' }}>Examples 📝</h4>
                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px', marginTop: '0.5rem' }}>
                    <p><b>1. Duration (He)</b></p>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) He <b>has been sleeping</b> for 10 hours.</li>
                        <li>(-) He <b>has not been sleeping</b> well.</li>
                        <li>(?) <b>Has</b> he <b>been sleeping</b>?</li>
                    </ul>
                    <p><b>2. Start Point (They)</b></p>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) They <b>have been living</b> here since 2010.</li>
                        <li>(?) <b>Have</b> they <b>been living</b> here long?</li>
                    </ul>
                </div>
            </>
        )
    },
    'tense-simple-past': {
        title: "Simple Past Tense 🕰️",
        content: (
            <>
                <p><b>Usage:</b> Actions finished at a specific time in the past.</p>

                <div style={{ background: '#ede9fe', padding: '1rem', borderRadius: '8px', margin: '1rem 0' }}>
                    <p><b>🔑 Signal Words:</b> Yesterday, Last night, A week ago, In 1990.</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #7c3aed', margin: '1.5rem 0' }}>
                    <h4 style={{ color: '#7c3aed', marginTop: 0 }}>The Formula 🧪</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>✅ Positive</td>
                                <td style={{ padding: '0.5rem' }}>Sub + V2 (Past Form) + Obj</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❌ Negative</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Did + Not + V1 + Obj</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❓ Interrogative</td>
                                <td style={{ padding: '0.5rem' }}>Did + Sub + V1 + Obj?</td>
                            </tr>
                        </tbody>
                    </table>
                    <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '1rem' }}>
                        *Note: In Negative and Question forms, we go back to <b>V1</b> because "Did" is already past!
                    </p>
                </div>

                <h4 style={{ color: '#7c3aed' }}>Examples 📝</h4>
                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px', marginTop: '0.5rem' }}>
                    <p><b>1. Finished Event (I)</b></p>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) I <b>watched</b> a movie yesterday.</li>
                        <li>(-) I <b>did not watch</b> a movie. (Not "watched")</li>
                        <li>(?) <b>Did</b> you <b>watch</b> a movie?</li>
                    </ul>
                    <p><b>2. Past State (She)</b></p>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) She <b>visited</b> London last year.</li>
                        <li>(?) <b>Did</b> she <b>visit</b> London?</li>
                    </ul>
                </div>
            </>
        )
    },
    'tense-past-continuous': {
        title: "Past Continuous Tense 📽️",
        content: (
            <>
                <p><b>Usage:</b> Actions that were in progress at a certain time in the past.</p>

                <div style={{ background: '#ede9fe', padding: '1rem', borderRadius: '8px', margin: '1rem 0' }}>
                    <p><b>🔑 Signal Words:</b> While, When, At 8 PM last night.</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #7c3aed', margin: '1.5rem 0' }}>
                    <h4 style={{ color: '#7c3aed', marginTop: 0 }}>The Formula 🧪</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>✅ Positive</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Was/Were + V1-ing</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❌ Negative</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Was/Were + Not + V1-ing</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❓ Interrogative</td>
                                <td style={{ padding: '0.5rem' }}>Was/Were + Sub + V1-ing?</td>
                            </tr>
                        </tbody>
                    </table>
                    <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '1rem' }}>
                        *Use <b>Was</b> (I/He/She/It), <b>Were</b> (You/We/They).
                    </p>
                </div>

                <h4 style={{ color: '#7c3aed' }}>Examples 📝</h4>
                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px', marginTop: '0.5rem' }}>
                    <p><b>1. Specific Time (He)</b></p>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) He <b>was studying</b> at 10 PM.</li>
                        <li>(-) He <b>was not sleeping</b>.</li>
                        <li>(?) <b>Was</b> he <b>studying</b>?</li>
                    </ul>
                    <p><b>2. Temporary Past (We)</b></p>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) We <b>were playing</b> games.</li>
                        <li>(?) <b>Were</b> we <b>playing</b> games?</li>
                    </ul>
                </div>
            </>
        )
    },
    'tense-past-perfect': {
        title: "Past Perfect Tense ⏮️",
        content: (
            <>
                <p><b>Usage:</b> Describes an action finished <b>before</b> another past action.</p>

                <div style={{ background: '#ede9fe', padding: '1rem', borderRadius: '8px', margin: '1rem 0' }}>
                    <p><b>🔑 Signal Words:</b> Before, After, By the time, Already.</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #7c3aed', margin: '1.5rem 0' }}>
                    <h4 style={{ color: '#7c3aed', marginTop: 0 }}>The Formula 🧪</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>✅ Positive</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Had + V3</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❌ Negative</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Had + Not + V3</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❓ Interrogative</td>
                                <td style={{ padding: '0.5rem' }}>Had + Sub + V3?</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h4 style={{ color: '#7c3aed' }}>Examples 📝</h4>
                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px', marginTop: '0.5rem' }}>
                    <p><b>1. Sequence of Events</b></p>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) The train <b>had left</b> before I arrived.</li>
                        <li>(-) The train <b>had not left</b>.</li>
                        <li>(?) <b>Had</b> the train <b>left</b>?</li>
                    </ul>
                </div>
            </>
        )
    },
    'tense-past-perfect-continuous': {
        title: "Past Perfect Continuous ⏳",
        content: (
            <>
                <p><b>Usage:</b> An action continuing up to a certain point in the past.</p>

                <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #7c3aed', margin: '1.5rem 0' }}>
                    <h4 style={{ color: '#7c3aed', marginTop: 0 }}>The Formula 🧪</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>✅ All Forms</td>
                                <td style={{ padding: '0.5rem' }}>Had + Been + V1-ing</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px', marginTop: '0.5rem' }}>
                    <ul>
                        <li>(+) He <b>had been trying</b> to call her for hours.</li>
                        <li>(-) He <b>had not been trying</b>.</li>
                    </ul>
                </div>
            </>
        )
    },
    'tense-simple-future': {
        title: "Simple Future Tense 🔮",
        content: (
            <>
                <p><b>Usage:</b> Predictions, quick decisions, or promises.</p>

                <div style={{ background: '#d1fae5', padding: '1rem', borderRadius: '8px', margin: '1rem 0' }}>
                    <p><b>🔑 Signal Words:</b> Tomorrow, Soon, Next year, Probably.</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #059669', margin: '1.5rem 0' }}>
                    <h4 style={{ color: '#059669', marginTop: 0 }}>The Formula 🧪</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>✅ Positive</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Will + V1</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❌ Negative</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Will + Not + V1</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❓ Interrogative</td>
                                <td style={{ padding: '0.5rem' }}>Will + Sub + V1?</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h4 style={{ color: '#059669' }}>Examples 📝</h4>
                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px', marginTop: '0.5rem' }}>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) I <b>will help</b> you. (Promise)</li>
                        <li>(+) It <b>will rain</b> tomorrow. (Prediction)</li>
                        <li>(-) I <b>will not (won&apos;t) go</b>.</li>
                        <li>(?) <b>Will</b> you <b>come</b>?</li>
                    </ul>
                </div>
            </>
        )
    },
    'tense-future-continuous': {
        title: "Future Continuous Tense 🗓️",
        content: (
            <>
                <p><b>Usage:</b> Actions that will be in progress at a specific time in the future.</p>

                <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #059669', margin: '1.5rem 0' }}>
                    <h4 style={{ color: '#059669', marginTop: 0 }}>The Formula 🧪</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>✅ Positive</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Will + Be + V1-ing</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>❌ Negative</td>
                                <td style={{ padding: '0.5rem' }}>Sub + Will + Not + Be + V1-ing</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px', marginTop: '0.5rem' }}>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) At 8 PM, I <b>will be eating</b> dinner.</li>
                        <li>(-) I <b>will not be working</b> tomorrow.</li>
                        <li>(?) <b>Will</b> you <b>be waiting</b> for me?</li>
                    </ul>
                </div>
            </>
        )
    },
    'tense-future-perfect': {
        title: "Future Perfect Tense 🏁",
        content: (
            <>
                <p><b>Usage:</b> Action that will be <b>finished</b> by a certain time in the future.</p>

                <div style={{ background: '#d1fae5', padding: '1rem', borderRadius: '8px', margin: '1rem 0' }}>
                    <p><b>🔑 Signal Words:</b> By tomorrow, By 2025.</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #059669', margin: '1.5rem 0' }}>
                    <h4 style={{ color: '#059669', marginTop: 0 }}>The Formula 🧪</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>✅ All Forms</td>
                                <td style={{ padding: '0.5rem' }}>Will + Have + V3</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px', marginTop: '0.5rem' }}>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) By next year, I <b>will have graduated</b>.</li>
                        <li>(-) She <b>will not have finished</b> by 5 PM.</li>
                    </ul>
                </div>
            </>
        )
    },
    'tense-future-perfect-continuous': {
        title: "Future Perfect Continuous 🔁",
        content: (
            <>
                <p><b>Usage:</b> Action continuing up to a time in the future.</p>

                <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #059669', margin: '1.5rem 0' }}>
                    <h4 style={{ color: '#059669', marginTop: 0 }}>The Formula 🧪</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>✅ All Forms</td>
                                <td style={{ padding: '0.5rem' }}>Will + Have + Been + V1-ing</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px', marginTop: '0.5rem' }}>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        <li>(+) By 2026, I <b>will have been living</b> here for 10 years.</li>
                    </ul>
                </div>
            </>
        )
    },
    'active-passive': {
        title: "Active vs. Passive Voice 🎭",
        content: (
            <>
                <h3>The Golden Switch 🔄</h3>
                <p>To change Active to Passive, you must perform <b>3 Steps</b>:</p>
                <div style={{ background: '#fdf2f8', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #be185d', margin: '1rem 0' }}>
                    <ol style={{ margin: 0, paddingLeft: '1.2rem' }}>
                        <li style={{ marginBottom: '0.5rem' }}><b>Object becomes Subject</b> (Move from back to front).</li>
                        <li style={{ marginBottom: '0.5rem' }}><b>Add "Be" Verb</b> (is/am/are/was/were/been/being).</li>
                        <li><b>Main Verb becomes V3</b> (Past Participle). Always V3!</li>
                    </ol>
                </div>

                <h3 style={{ marginTop: '2rem', color: '#be185d' }}>1. The Tense Transformer 📝</h3>
                <p>Where most people get stuck. Here is the exact formula for every tense.</p>

                <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem' }}>
                    <h4 style={{ color: '#be185d', marginTop: 0 }}>Present Tenses 🎁</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem', fontSize: '0.95rem' }}>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <th style={{ textAlign: 'left', padding: '0.5rem', color: '#666' }}>Tense</th>
                                <th style={{ textAlign: 'left', padding: '0.5rem', color: '#666' }}>Formula Change</th>
                                <th style={{ textAlign: 'left', padding: '0.5rem', color: '#666' }}>Example</th>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #fce7f3' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>Simple Present</td>
                                <td style={{ padding: '0.5rem' }}>is/am/are + V3</td>
                                <td style={{ padding: '0.5rem' }}>Write &rarr; <b>Is Written</b></td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #fce7f3' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>Present Cont.</td>
                                <td style={{ padding: '0.5rem' }}>is/am/are + <b>being</b> + V3</td>
                                <td style={{ padding: '0.5rem' }}>Is writing &rarr; Is <b>being</b> written</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>Present Perf.</td>
                                <td style={{ padding: '0.5rem' }}>has/have + <b>been</b> + V3</td>
                                <td style={{ padding: '0.5rem' }}>Has written &rarr; Has <b>been</b> written</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem', borderLeft: '4px solid #7c3aed' }}>
                    <h4 style={{ color: '#7c3aed', marginTop: 0 }}>Past Tenses 🕰️</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem', fontSize: '0.95rem' }}>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid #ede9fe' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>Simple Past</td>
                                <td style={{ padding: '0.5rem' }}>was/were + V3</td>
                                <td style={{ padding: '0.5rem' }}>Wrote &rarr; <b>Was Written</b></td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #ede9fe' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>Past Cont.</td>
                                <td style={{ padding: '0.5rem' }}>was/were + <b>being</b> + V3</td>
                                <td style={{ padding: '0.5rem' }}>Was writing &rarr; Was <b>being</b> written</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>Past Perf.</td>
                                <td style={{ padding: '0.5rem' }}>had + <b>been</b> + V3</td>
                                <td style={{ padding: '0.5rem' }}>Had written &rarr; Had <b>been</b> written</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem', borderLeft: '4px solid #059669' }}>
                    <h4 style={{ color: '#059669', marginTop: 0 }}>Future & Modals 🔮</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem', fontSize: '0.95rem' }}>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid #d1fae5' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>Simple Future</td>
                                <td style={{ padding: '0.5rem' }}>will + <b>be</b> + V3</td>
                                <td style={{ padding: '0.5rem' }}>Will write &rarr; Will <b>be</b> written</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #d1fae5' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>Modals (Can/Must)</td>
                                <td style={{ padding: '0.5rem' }}>Modal + <b>be</b> + V3</td>
                                <td style={{ padding: '0.5rem' }}>Can write &rarr; Can <b>be</b> written</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div style={{ marginTop: '2rem' }}>
                    <h3 style={{ color: '#be185d' }}>2. Advanced Rules 🧠</h3>

                    <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
                        <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px' }}>
                            <strong style={{ color: '#be185d' }}>A. Imperatives (Orders/Requests)</strong>
                            <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>Use <b>Let + Object + be + V3</b></p>
                            <ul>
                                <li>Active: "Shut the door."</li>
                                <li>Passive: "<b>Let</b> the door <b>be shut</b>."</li>
                            </ul>
                        </div>

                        <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px' }}>
                            <strong style={{ color: '#be185d' }}>B. Who? &rarr; By Whom?</strong>
                            <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>Questions starting with 'Who' change to 'By whom'.</p>
                            <ul>
                                <li>Active: "<b>Who</b> wrote this book?"</li>
                                <li>Passive: "<b>By whom</b> was this book written?"</li>
                            </ul>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.6)', padding: '1rem', borderRadius: '8px' }}>
                            <strong style={{ color: '#be185d' }}>C. Two Objects</strong>
                            <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>If a sentence has 2 objects, you can make 2 passive sentences.</p>
                            <ul>
                                <li>Active: "She gave <b>me</b> a <b>gift</b>."</li>
                                <li>Passive 1: "<b>I</b> was given a gift." (Preferred)</li>
                                <li>Passive 2: "A <b>gift</b> was given to me."</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </>
        )
    },
    'modals-magic': {
        title: "Modals Masterclass ✨",
        content: (
            <>
                <p>Modals are key to expressing "attitude" in English. Choose a function to master its nuance:</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>

                    <a href="/lessons/modal-ability" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #db2777' }}>
                            <h4 style={{ color: '#be185d', margin: 0 }}>1. Ability & Possibility 💪</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Can, Could, Be Able To</p>
                        </div>
                    </a>

                    <a href="/lessons/modal-permission" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #7c3aed' }}>
                            <h4 style={{ color: '#7c3aed', margin: 0 }}>2. Permission & Requests 🙏</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Can, Could, May, Would</p>
                        </div>
                    </a>

                    <a href="/lessons/modal-obligation" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #ef4444' }}>
                            <h4 style={{ color: '#b91c1c', margin: 0 }}>3. Obligation & Advice ⚠️</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Must vs Have to, Should</p>
                        </div>
                    </a>

                    <a href="/lessons/modal-probability" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #2563eb' }}>
                            <h4 style={{ color: '#1d4ed8', margin: 0 }}>4. Probability & Deduction 🕵️‍♂️</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Must be, Might, Can't be</p>
                        </div>
                    </a>

                    <a href="/lessons/modal-past" style={{ textDecoration: 'none' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid #d97706' }}>
                            <h4 style={{ color: '#b45309', margin: 0 }}>5. Past Modals (Regrets) 🕰️</h4>
                            <p style={{ fontSize: '0.9rem', color: '#666' }}>Could have, Should have</p>
                        </div>
                    </a>
                </div>
            </>
        )
    },
    'modal-ability': {
        title: "Modals of Ability 💪",
        content: (
            <>
                <h3>Can vs Could vs Be Able To</h3>

                <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem', borderTop: '4px solid #db2777' }}>
                    <h4 style={{ color: '#be185d', marginTop: 0 }}>1. General Ability</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>Can (Present)</td>
                                <td style={{ padding: '0.5rem' }}>"I <b>can</b> swim." (I know how to)</td>
                            </tr>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>Could (Past)</td>
                                <td style={{ padding: '0.5rem' }}>"I <b>could</b> run fast when I was young."</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>Be Able To (All Tenses)</td>
                                <td style={{ padding: '0.5rem' }}>"I <b>will be able to</b> drive soon." (Future!)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div style={{ background: '#fdf2f8', padding: '1rem', borderRadius: '8px', margin: '1rem 0', borderLeft: '4px solid #be185d' }}>
                    <p><b>⚠️ Important Rule:</b> <b>CAN</b> has no Future form. You CANNOT say "I will can". You MUST say "I <b>will be able to</b>".</p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem' }}>
                    <h4 style={{ color: '#be185d', marginTop: 0 }}>2. Specific Past Achievement (Was able to)</h4>
                    <p>If you did something difficult <b>one time</b> in the past, use "Was able to" (not Could).</p>
                    <ul style={{ marginTop: '0.5rem' }}>
                        <li>✅ "The fire was big, but I <b>was able to</b> escape." (Specific event)</li>
                        <li>❌ "The fire was big, but I could escape." (Sounds unnatural)</li>
                    </ul>
                </div>
            </>
        )
    },
    'modal-permission': {
        title: "Permission & Requests 🙏",
        content: (
            <>
                <h3>The Politeness Ladder</h3>
                <p>How polite do you want to be? Climb the ladder.</p>

                <div style={{ display: 'grid', gap: '1rem', marginTop: '1.5rem' }}>

                    <div style={{ background: '#ecfccb', padding: '1rem', borderRadius: '8px', borderLeft: '5px solid #65a30d' }}>
                        <h4 style={{ color: '#4d7c0f', margin: 0 }}>🟢 CAN (Friendly/Informal)</h4>
                        <p style={{ margin: '0.5rem 0' }}>Use with friends or family.</p>
                        <p><i>"<b>Can</b> I borrow your pen?"</i></p>
                    </div>

                    <div style={{ background: '#e0f2fe', padding: '1rem', borderRadius: '8px', borderLeft: '5px solid #0284c7' }}>
                        <h4 style={{ color: '#0369a1', margin: 0 }}>🔵 COULD (Polite/Standard)</h4>
                        <p style={{ margin: '0.5rem 0' }}>Use with strangers, teachers, or colleagues. Universal politeness.</p>
                        <p><i>"<b>Could</b> I please have a glass of water?"</i></p>
                    </div>

                    <div style={{ background: '#f3e8ff', padding: '1rem', borderRadius: '8px', borderLeft: '5px solid #7c3aed' }}>
                        <h4 style={{ color: '#6d28d9', margin: 0 }}>🟣 MAY (Formal/Official)</h4>
                        <p style={{ margin: '0.5rem 0' }}>Very formal. Mostly used for "giving" permission or strict settings.</p>
                        <p><i>"<b>May</b> I come in, Sir?"</i> (Asking permission)</p>
                        <p><i>"You <b>may</b> leave now."</i> (Giving permission)</p>
                    </div>

                </div>

                <div style={{ marginTop: '1.5rem' }}>
                    <h3>Requesting Action ("Would you...")</h3>
                    <p>When asking someone <b>to do</b> something for you:</p>
                    <ul>
                        <li><b>"Can you open the door?"</b> (Direct)</li>
                        <li><b>"Could you open the door?"</b> (Polite)</li>
                        <li><b>"Would you mind opening the door?"</b> (Very Polite - Note "opening")</li>
                    </ul>
                </div>
            </>
        )
    },
    'modal-obligation': {
        title: "Obligation & Advice ⚠️",
        content: (
            <>
                <h3>Rules vs Advice</h3>

                <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem', borderLeft: '4px solid #ef4444' }}>
                    <h4 style={{ color: '#b91c1c', marginTop: 0 }}>Must vs Have to (The "Force" Rule)</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                        <tbody>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '0.5rem', width: '30%' }}><b>Must</b> (Internal)</td>
                                <td style={{ padding: '0.5rem' }}><b>YOU</b> think it's necessary.<br /><i>"I <b>must</b> call my mom." (my feeling)</i></td>
                            </tr>
                            <tr>
                                <td style={{ padding: '0.5rem', width: '30%' }}><b>Have to</b> (External)</td>
                                <td style={{ padding: '0.5rem' }}><b>THE RULE</b> says so.<br /><i>"I <b>have to</b> wear a uniform." (school rule)</i></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div style={{ background: '#fef2f2', padding: '1rem', borderRadius: '8px', margin: '1rem 0' }}>
                    <p><b>⛔ MUST NOT vs DON'T HAVE TO</b> (Total Opposites!)</p>
                    <ul style={{ marginTop: '0.5rem' }}>
                        <li><b>Mustn't</b> = <b>PROHIBITED</b> 🛑. ("You mustn't smoke here.")</li>
                        <li><b>Don't have to</b> = <b>OPTIONAL</b> 🤷‍♂️. ("You don't have to come if you're busy.")</li>
                    </ul>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem', borderLeft: '4px solid #f59e0b' }}>
                    <h4 style={{ color: '#b45309', marginTop: 0 }}>Advice (Should vs Had Better)</h4>
                    <ul>
                        <li style={{ marginBottom: '0.5rem' }}><b>Should / Ought to</b>: Good idea. <i>"You <b>should</b> exercise."</i></li>
                        <li><b>Had Better</b>: WARNING! 💣. Means "Do it OR ELSE...". <br /><i>"You <b>had better</b> pay me back." (Or I will be angry)</i></li>
                    </ul>
                </div>
            </>
        )
    },
    'modal-probability': {
        title: "Probability & Deduction 🕵️‍♂️",
        content: (
            <>
                <h3>The Detective's Scale</h3>
                <p>Use modals to show how sure you are about a guess.</p>

                <div style={{ display: 'grid', gap: '1rem', marginTop: '1.5rem' }}>

                    <div style={{ background: '#dcfce7', padding: '1rem', borderRadius: '8px', borderLeft: '5px solid #16a34a' }}>
                        <h4 style={{ color: '#15803d', margin: 0 }}>100% - 90% Sure (Positive)</h4>
                        <p><b>MUST BE</b></p>
                        <p>Logical conclusion based on evidence.</p>
                        <p><i>"The lights are on. He <b>must be</b> home."</i></p>
                    </div>

                    <div style={{ background: '#fef3c7', padding: '1rem', borderRadius: '8px', borderLeft: '5px solid #d97706' }}>
                        <h4 style={{ color: '#b45309', margin: 0 }}>50% Sure (Possibility)</h4>
                        <p><b>MAY / MIGHT / COULD</b></p>
                        <p>Anything is possible.</p>
                        <p><i>"He <b>might</b> be in the garden. I'm not sure."</i></p>
                    </div>

                    <div style={{ background: '#fee2e2', padding: '1rem', borderRadius: '8px', borderLeft: '5px solid #dc2626' }}>
                        <h4 style={{ color: '#b91c1c', margin: 0 }}>90% - 100% Sure (Negative)</h4>
                        <p><b>CAN'T BE</b> (Not "Must not be")</p>
                        <p>Impossible.</p>
                        <p><i>"He <b>can't be</b> hungry. He just ate a pizza!"</i></p>
                    </div>

                </div>
            </>
        )
    },
    'modal-past': {
        title: "Past Modals (Lost Opportunities) 🕰️",
        content: (
            <>
                <h3>Modals + Have + V3</h3>
                <p>This is advanced grammar used to talk about the past differently.</p>

                <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem' }}>
                    <h4 style={{ color: '#be185d', marginTop: 0 }}>1. Should Have (Regret) 😿</h4>
                    <p style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>Formula: <b>Should + Have + V3</b></p>
                    <p>Usage: It was a good idea, but you <b>didn't</b> do it.</p>
                    <div style={{ background: '#fff1f2', padding: '0.8rem', borderRadius: '6px', marginTop: '0.5rem' }}>
                        <i>"I <b>should have studied</b> for the test." (But I didn't, and I failed).</i>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem' }}>
                    <h4 style={{ color: '#be185d', marginTop: 0 }}>2. Could Have (Possibility but didn't happen) 🤷‍♂️</h4>
                    <p style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>Formula: <b>Could + Have + V3</b></p>
                    <p>Usage: You had the ability/chance, but chose not to.</p>
                    <div style={{ background: '#fff1f2', padding: '0.8rem', borderRadius: '6px', marginTop: '0.5rem' }}>
                        <i>"I <b>could have stayed</b> up late, but I decided to sleep."</i>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem' }}>
                    <h4 style={{ color: '#be185d', marginTop: 0 }}>3. Must Have (Logical Past Deduction) 🕵️‍♂️</h4>
                    <p style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>Formula: <b>Must + Have + V3</b></p>
                    <p>Usage: You are sure it happened in the past.</p>
                    <div style={{ background: '#fff1f2', padding: '0.8rem', borderRadius: '6px', marginTop: '0.5rem' }}>
                        <i>"Her eyes are red. She <b>must have cried</b>."</i>
                    </div>
                </div>
            </>
        )
    }
};
