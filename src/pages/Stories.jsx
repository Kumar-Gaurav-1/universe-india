import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import './Stories.css';

const STORIES = [
    {
        id: 1,
        student: {
            name: 'Priya Sharma',
            avatar: 'P',
            batch: '2024',
            degree: 'B.Tech CSE',
            university: 'IIT Delhi',
            universityId: 'iit-delhi',
            currentRole: 'Software Engineer @ Google',
            verified: true
        },
        title: 'From small-town dreams to Google: My IIT Delhi journey',
        excerpt: 'Coming from a tier-3 city with limited resources, I never imagined I would end up at Google. Here\'s everything they don\'t tell you about IIT Delhi...',
        content: `
      <p>When I got my JEE Advanced rank, I was overjoyed but terrified. A small-town girl from Jharkhand heading to Delhi felt like a different universe.</p>
      
      <h3>The Real Talk on Costs</h3>
      <p>The official fees were ₹2.2L/year, but nobody mentioned the hidden costs. Coaching for extra certifications, laptop, books, and Delhi\'s expensive food added another ₹80K annually. Pro tip: Apply for merit-cum-means scholarship early – I got ₹1.2L waived over 4 years.</p>
      
      <h3>Placements: Behind the Numbers</h3>
      <p>Yes, the median CTC is ₹24L, but here\'s what matters: only 60% of placed students get those marquee packages. The rest settle for ₹10-15L roles. Focus on your coding skills and start leetcode from 2nd year.</p>
      
      <h3>What I Wish I Knew</h3>
      <ul>
        <li>Join at least 2 technical clubs – they matter more than CGPA for placements</li>
        <li>The mental health resources are there if you ask, but you have to ask</li>
        <li>Off-campus startups near Hauzkhas hire IIT students for internships – don\'t limit yourself to on-campus recruiters</li>
      </ul>
    `,
        date: '2025-12-15',
        readTime: 6,
        likes: 342,
        tags: ['placements', 'costs', 'honest-review'],
        ratings: {
            academics: 4.5,
            placements: 5,
            campusLife: 4,
            valueForMoney: 4
        }
    },
    {
        id: 2,
        student: {
            name: 'Rahul Verma',
            avatar: 'R',
            batch: '2023',
            degree: 'B.E. Mech',
            university: 'BITS Pilani',
            universityId: 'bits-pilani',
            currentRole: 'Product Manager @ Flipkart',
            verified: true
        },
        title: 'BITS Pilani: Worth the ₹20L investment? My honest take',
        excerpt: 'I chose BITS over an older NIT despite the 4x higher fees. Here\'s whether I would make the same choice again...',
        content: `
      <p>BITS was my dream, but paying ₹5L/year when my parents made ₹8L annually was a huge decision. Here\'s my brutally honest review.</p>
      
      <h3>The BITS Advantage</h3>
      <p>Practice School is genuinely game-changing. I did PS-1 at Goldman Sachs and PS-2 at a Bangalore startup. These 10 months of industry exposure are worth more than any classroom learning.</p>
      
      <h3>The Hidden Costs Nobody Mentions</h3>
      <p>Pilani is in the middle of nowhere. Weekend trips, ordering from Jaipur, and flying home adds up. Budget an extra ₹1-1.5L/year for "living normally."</p>
      
      <h3>Would I Do It Again?</h3>
      <p>Yes, but with a caveat: only if you can get a scholarship or loan at <9% interest. The ROI works out, but some NITs offer 80% of the experience at 25% of the cost.</p>
    `,
        date: '2025-11-28',
        readTime: 5,
        likes: 287,
        tags: ['costs', 'roi', 'practice-school'],
        ratings: {
            academics: 4,
            placements: 4.5,
            campusLife: 5,
            valueForMoney: 3.5
        }
    },
    {
        id: 3,
        student: {
            name: 'Ananya Krishnan',
            avatar: 'A',
            batch: '2024',
            degree: 'B.Tech ECE',
            university: 'NIT Trichy',
            universityId: 'nit-trichy',
            currentRole: 'Chip Design Engineer @ Intel',
            verified: true
        },
        title: 'NIT Trichy ECE: The best ROI in Indian engineering',
        excerpt: 'At ₹5.5L total for 4 years, NIT Trichy gave me skills that landed a ₹28L package. Here\'s the full breakdown...',
        content: `
      <p>I chose NIT Trichy ECE over VIT CSE despite everyone saying "CSE is the only way." Here\'s why that was the best decision of my life.</p>
      
      <h3>Why ECE at a Top NIT > CSE at Private</h3>
      <p>Core ECE roles pay nearly as well as software roles, with better work-life balance. Intel, Qualcomm, and Texas Instruments specifically recruit from NITT ECE.</p>
      
      <h3>The Numbers That Mattered</h3>
      <ul>
        <li>Total 4-year cost: ₹5.5L (with scholarship: ₹3.8L)</li>
        <li>My package: ₹28L (Intel Bangalore)</li>
        <li>Payback period: 7 months (if you count savings)</li>
      </ul>
      
      <h3>The Catch</h3>
      <p>South Indian heat in May is brutal. Food took 6 months to adjust. And you NEED to clear GATE for M.Tech if core is your focus.</p>
    `,
        date: '2025-10-20',
        readTime: 4,
        likes: 456,
        tags: ['core-engineering', 'roi', 'scholarships'],
        ratings: {
            academics: 5,
            placements: 4,
            campusLife: 4,
            valueForMoney: 5
        }
    },
    {
        id: 4,
        student: {
            name: 'Vikram Patel',
            avatar: 'V',
            batch: '2022',
            degree: 'BTech CSE',
            university: 'VIT Vellore',
            universityId: 'vit-vellore',
            currentRole: 'SDE-2 @ Amazon',
            verified: true
        },
        title: 'VIT: The uncomfortable truth about private university placements',
        excerpt: 'VIT says 90% placement but the real story is more nuanced. Here\'s what the brochure doesn\'t show you...',
        content: `
      <p>I\'ll be honest: VIT has a marketing problem. The numbers they advertise are technically true but deeply misleading.</p>
      
      <h3>The Placement Reality</h3>
      <p>Of 8500 students, about 70% get placed. But the "₹44L highest package" everyone talks about? That\'s 1 student. The median is closer to ₹6-8L, and many jobs are mass-recruiters like TCS paying ₹3.5L.</p>
      
      <h3>How I Beat the Odds</h3>
      <p>Started competitive programming in 1st year. Did 3 internships (all off-campus). Built 5 significant projects. The college provides infrastructure, but you need to outwork the system.</p>
      
      <h3>Would I Recommend VIT?</h3>
      <p>Only if: (1) You didn\'t get a top NIT, (2) You\'re self-motivated, and (3) You\'re okay with the ₹14L total cost possibly not paying off for everyone.</p>
    `,
        date: '2025-09-15',
        readTime: 5,
        likes: 623,
        tags: ['honest-review', 'placements', 'reality-check'],
        ratings: {
            academics: 3,
            placements: 3,
            campusLife: 4,
            valueForMoney: 2.5
        }
    },
    {
        id: 5,
        student: {
            name: 'Sneha Reddy',
            avatar: 'S',
            batch: '2024',
            degree: 'B.Tech CSD',
            university: 'IIIT Hyderabad',
            universityId: 'iiit-hyderabad',
            currentRole: 'Research Engineer @ DeepMind',
            verified: true
        },
        title: 'IIIT Hyderabad: Where research replaces rote learning',
        excerpt: 'If you want to code 16 hours a day and work on cutting-edge AI, IIIT-H is heaven. If not, it\'s survival mode...',
        content: `
      <p>IIIT Hyderabad isn't for everyone. It's a research university first, and the expectations are brutal but rewarding.</p>
      
      <h3>The Research Culture</h3>
      <p>By 2nd year, I was publishing papers. The faculty are actual researchers who treat you like colleagues, not students. KCIS and LTRC labs are world-class for NLP and ML.</p>
      
      <h3>The Pressure</h3>
      <p>Grade deflation is real. A 7 CGPA here is like an 8.5 elsewhere. Be prepared for all-nighters and a competitive environment where everyone is brilliant.</p>
      
      <h3>ROI Breakdown</h3>
      <ul>
        <li>Total cost: ₹14L (no scholarships available)</li>
        <li>My package: ₹62L (DeepMind London)</li>
        <li>Classmates' median: ₹28L (still excellent)</li>
      </ul>
      
      <h3>Is It Worth It?</h3>
      <p>If research excites you more than packages, absolutely yes. If you just want a high-paying job, an IIT or top NIT is a safer bet with more balance.</p>
    `,
        date: '2025-08-22',
        readTime: 5,
        likes: 389,
        tags: ['research', 'ai-ml', 'honest-review'],
        ratings: {
            academics: 5,
            placements: 5,
            campusLife: 3,
            valueForMoney: 4
        }
    },
    {
        id: 6,
        student: {
            name: 'Arjun Mehta',
            avatar: 'A',
            batch: '2023',
            degree: 'B.Tech CSE',
            university: 'NIT Warangal',
            universityId: 'nit-warangal',
            currentRole: 'Backend Engineer @ Uber',
            verified: true
        },
        title: 'NIT Warangal: A tier-2 city kid\'s guide to making it big',
        excerpt: 'I came from a town where NIT Warangal was "THE destination." Here\'s my 4-year survival guide...',
        content: `
      <p>When I joined NIT Warangal, I had never used a laptop. Four years later, I'm at Uber Bangalore earning more than my entire family combined.</p>
      
      <h3>The Culture Shock</h3>
      <p>Coming from a Hindi-medium school, the first semester was hell. English discussions, coding assignments, and seniors speaking in DSA lingo I didn't understand.</p>
      
      <h3>How I Caught Up</h3>
      <ul>
        <li>Joined a study group with seniors from day 1</li>
        <li>Used YouTube (Striver, Abdul Bari) more than college lectures</li>
        <li>Applied to every coding contest, even when I knew I'd fail</li>
      </ul>
      
      <h3>The Placement Story</h3>
      <p>NITW CSE placements are 95%+. But here's the reality: 60% go to mass recruiters at ₹6-10L. The top 40% get ₹15-40L packages. You need to be in that 40%.</p>
      
      <h3>My Advice</h3>
      <p>Don't compare yourself to IIT students. Compare yourself to who you were yesterday. NIT Warangal gives you the platform; you build the rocket.</p>
    `,
        date: '2025-07-10',
        readTime: 6,
        likes: 512,
        tags: ['tier-2', 'placements', 'honest-review'],
        ratings: {
            academics: 4,
            placements: 4.5,
            campusLife: 4,
            valueForMoney: 5
        }
    },
    {
        id: 7,
        student: {
            name: 'Kavya Iyer',
            avatar: 'K',
            batch: '2024',
            degree: 'B.S. Physics',
            university: 'IISc Bangalore',
            universityId: 'iisc-bangalore',
            currentRole: 'PhD Student @ MIT',
            verified: true
        },
        title: 'IISc: India\'s best-kept secret for science lovers',
        excerpt: 'Forget the IIT hype. If you love pure science and research, IISc is where you belong...',
        content: `
      <p>I chose IISc over IIT Bombay CSE. Yes, you read that right. Here's why I have zero regrets.</p>
      
      <h3>The Research Culture</h3>
      <p>By second year, I was working on actual research papers with faculty. The professor-to-student ratio is insane (1:6). You're treated like a colleague, not a student.</p>
      
      <h3>The Cost Factor</h3>
      <ul>
        <li>Total 4-year cost: ₹2.5L (virtually free for SC/ST)</li>
        <li>Stipend in final year: ₹12K/month</li>
        <li>Beautiful Bangalore campus worth crores</li>
      </ul>
      
      <h3>Career Paths</h3>
      <p>80% go for higher studies (US/Europe PhDs). The remaining get ₹20-40L packages at research labs. Not for everyone, but if you love science, there's no better place.</p>
    `,
        date: '2025-06-15',
        readTime: 5,
        likes: 278,
        tags: ['research', 'science', 'phd'],
        ratings: {
            academics: 5,
            placements: 4,
            campusLife: 4.5,
            valueForMoney: 5
        }
    },
    {
        id: 8,
        student: {
            name: 'Rohan Gupta',
            avatar: 'R',
            batch: '2023',
            degree: 'MBA',
            university: 'IIM Ahmedabad',
            universityId: 'iim-ahmedabad',
            currentRole: 'Consultant @ McKinsey',
            verified: true
        },
        title: 'IIM Ahmedabad: Is it worth ₹25L?',
        excerpt: 'The fees are insane, the workload is brutal, but the ROI is real. Here\'s my honest breakdown...',
        content: `
      <p>Two years at IIMA changed my life trajectory completely. From a ₹6L/year job to McKinsey paying ₹38L. Worth it? Let me break it down.</p>
      
      <h3>The Brutal Truth About Workload</h3>
      <p>Sleep? Optional. Case studies at 3 AM? Normal. The pressure cooker environment is real, but it prepares you for consulting life.</p>
      
      <h3>The Real Cost</h3>
      <ul>
        <li>Fees: ₹25L total</li>
        <li>Opportunity cost (2 years salary): ₹12L</li>
        <li>Total investment: ₹37L</li>
        <li>First year CTC: ₹38L</li>
        <li>Payback period: 1.5 years</li>
      </ul>
      
      <h3>Not For Everyone</h3>
      <p>If you want work-life balance, IIMA is not for you. If you want to fast-track your career into top consulting/finance, nothing beats it.</p>
    `,
        date: '2025-05-20',
        readTime: 6,
        likes: 445,
        tags: ['mba', 'consulting', 'roi'],
        ratings: {
            academics: 5,
            placements: 5,
            campusLife: 3.5,
            valueForMoney: 4.5
        }
    },
    {
        id: 9,
        student: {
            name: 'Dr. Meera Singh',
            avatar: 'M',
            batch: '2022',
            degree: 'MBBS',
            university: 'AIIMS Delhi',
            universityId: 'aiims-delhi',
            currentRole: 'Resident Doctor @ AIIMS',
            verified: true
        },
        title: 'AIIMS Delhi: The reality behind India\'s top medical college',
        excerpt: 'Free education, world-class training, but at what cost to your mental health? My 5.5-year journey...',
        content: `
      <p>Getting into AIIMS is tough. Surviving it is tougher. But the doctor you become? Unmatched.</p>
      
      <h3>The Numbers That Matter</h3>
      <ul>
        <li>Total fees for 5.5 years: ₹7,500 (yes, you read that right)</li>
        <li>AIIMS rank cutoff: Top 50 in India</li>
        <li>Starting salary: ₹80K-1.2L/month as resident</li>
        <li>Post-specialization: ₹2-5L/month</li>
      </ul>
      
      <h3>The Reality Check</h3>
      <p>48-hour shifts are normal. You'll see things that change you forever. Mental health resources exist but are underutilized. Build a support system.</p>
      
      <h3>Worth It?</h3>
      <p>If medicine is your calling (not your parents' dream), AIIMS gives you the best foundation in India. The clinical exposure is unmatched. You treat patients from day 1.</p>
    `,
        date: '2025-04-10',
        readTime: 7,
        likes: 634,
        tags: ['medical', 'aiims', 'honest-review'],
        ratings: {
            academics: 5,
            placements: 5,
            campusLife: 3,
            valueForMoney: 5
        }
    }
];

const FILTERS = ['All', 'IIT', 'NIT', 'IIIT', 'Private', 'Placements', 'Costs', 'Honest Reviews'];

export default function Stories() {
    const [selectedFilter, setSelectedFilter] = useState('All');
    const [expandedStory, setExpandedStory] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Story submission state
    const [showSubmitModal, setShowSubmitModal] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [storyForm, setStoryForm] = useState({
        name: '',
        university: '',
        degree: '',
        batch: '',
        title: '',
        content: ''
    });

    // Handle story submission
    const handleStorySubmit = (e) => {
        e.preventDefault();

        // Save to localStorage
        const submittedStories = JSON.parse(localStorage.getItem('universe_submitted_stories') || '[]');
        const newStory = {
            ...storyForm,
            id: Date.now(),
            submittedAt: new Date().toISOString(),
            status: 'pending'
        };
        submittedStories.push(newStory);
        localStorage.setItem('universe_submitted_stories', JSON.stringify(submittedStories));

        // Reset and show success
        setStoryForm({ name: '', university: '', degree: '', batch: '', title: '', content: '' });
        setSubmitSuccess(true);
    };

    const filteredStories = STORIES.filter(story => {
        // Search filter
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            const matchesSearch =
                story.title.toLowerCase().includes(query) ||
                story.student.name.toLowerCase().includes(query) ||
                story.student.university.toLowerCase().includes(query) ||
                story.excerpt.toLowerCase().includes(query) ||
                story.tags.some(tag => tag.toLowerCase().includes(query));
            if (!matchesSearch) return false;
        }

        // Category filter
        if (selectedFilter === 'All') return true;
        if (selectedFilter === 'IIT') return story.student.university.includes('IIT');
        if (selectedFilter === 'NIT') return story.student.university.includes('NIT');
        if (selectedFilter === 'IIIT') return story.student.university.includes('IIIT');
        if (selectedFilter === 'Private') return ['BITS', 'VIT', 'SRM', 'Manipal'].some(p => story.student.university.includes(p));
        if (selectedFilter === 'Placements') return story.tags.includes('placements');
        if (selectedFilter === 'Costs') return story.tags.includes('costs') || story.tags.includes('roi');
        if (selectedFilter === 'Honest Reviews') return story.tags.includes('honest-review') || story.tags.includes('reality-check');
        return true;
    });

    const renderStars = (rating) => {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5;
        const empty = 5 - full - (half ? 1 : 0);
        return (
            <span className="stars">
                {Array.from({ length: full }).map((_, i) => (
                    <Icon key={`full-${i}`} name="star" size={14} className="star-filled" />
                ))}
                {half && <Icon key="half" name="star" size={14} className="star-half" />}
                {Array.from({ length: empty }).map((_, i) => (
                    <Icon key={`empty-${i}`} name="starOutline" size={14} className="star-empty" />
                ))}
            </span>
        );
    };

    return (
        <div className="stories-page">
            <div className="container">
                <header className="stories-header">
                    <h1 className="text-display-2">Real Student Stories</h1>
                    <p className="text-body-large text-secondary-color">
                        Verified experiences from students who've been there. No PR, just truth.
                    </p>
                </header>

                {/* Trust Banner */}
                <div className="trust-banner">
                    <div className="trust-item">
                        <span className="trust-icon"><Icon name="check" size={14} /></span>
                        <span>Identity Verified</span>
                    </div>
                    <div className="trust-item">
                        <span className="trust-icon"><Icon name="clipboardList" size={14} /></span>
                        <span>Enrollment Confirmed</span>
                    </div>
                    <div className="trust-item">
                        <span className="trust-icon"><Icon name="scholarship" size={14} /></span>
                        <span>Graduation Verified</span>
                    </div>
                </div>

                {/* Search */}
                <div className="search-wrapper" style={{ marginBottom: 'var(--space-5)' }}>
                    <span className="search-icon"><Icon name="search" size={16} /></span>
                    <input
                        type="text"
                        className="input search-input"
                        placeholder="Search stories by title, student, university, or topic..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        aria-label="Search stories"
                    />
                </div>

                {/* Filters */}
                <div className="story-filters">
                    {FILTERS.map(filter => (
                        <button
                            key={filter}
                            className={`filter-btn ${selectedFilter === filter ? 'active' : ''}`}
                            onClick={() => setSelectedFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Stories Grid */}
                <div className="stories-grid">
                    {filteredStories.map(story => (
                        <article key={story.id} className="story-card">
                            <div className="story-header">
                                <div className="author-info">
                                    <div className="author-avatar">
                                        {story.student.avatar}
                                        {story.student.verified && (
                                            <span className="verified-badge" title="Verified Student"><Icon name="check" size={10} /></span>
                                        )}
                                    </div>
                                    <div className="author-details">
                                        <span className="author-name">{story.student.name}</span>
                                        <span className="author-meta">
                                            {story.student.degree} • {story.student.batch}
                                        </span>
                                    </div>
                                </div>
                                <Link
                                    to={`/university/${story.student.universityId}`}
                                    className="university-tag"
                                >
                                    {story.student.university}
                                </Link>
                            </div>

                            <div className="story-current-role">
                                Currently: {story.student.currentRole}
                            </div>

                            <h2 className="story-title">{story.title}</h2>
                            <p className="story-excerpt">{story.excerpt}</p>

                            {/* Ratings */}
                            <div className="story-ratings">
                                <div className="rating-item">
                                    <span className="rating-label">Academics</span>
                                    {renderStars(story.ratings.academics)}
                                </div>
                                <div className="rating-item">
                                    <span className="rating-label">Placements</span>
                                    {renderStars(story.ratings.placements)}
                                </div>
                                <div className="rating-item">
                                    <span className="rating-label">Campus Life</span>
                                    {renderStars(story.ratings.campusLife)}
                                </div>
                                <div className="rating-item">
                                    <span className="rating-label">Value</span>
                                    {renderStars(story.ratings.valueForMoney)}
                                </div>
                            </div>

                            {/* Expanded Content */}
                            {expandedStory === story.id && (
                                <div
                                    className="story-content"
                                    dangerouslySetInnerHTML={{ __html: story.content }}
                                />
                            )}

                            <div className="story-footer">
                                <div className="story-meta">
                                    <span className="story-read-time">{story.readTime} min read</span>
                                    <span className="story-likes"><Icon name="sparkles" size={14} /> {story.likes}</span>
                                </div>
                                <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => setExpandedStory(expandedStory === story.id ? null : story.id)}
                                >
                                    {expandedStory === story.id ? 'Show Less' : 'Read Full Story'}
                                </button>
                            </div>

                            <div className="story-tags">
                                {story.tags.map(tag => (
                                    <span key={tag} className="tag">#{tag}</span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>

                {/* CTA */}
                <div className="share-cta">
                    <h3>Share Your Story</h3>
                    <p>Help future students make informed decisions. Your experience matters.</p>
                    <button
                        className="btn btn-primary btn-lg"
                        onClick={() => setShowSubmitModal(true)}
                    >
                        <Icon name="edit" size={16} /> Write Your Story
                    </button>
                </div>

                {/* Story Submission Modal */}
                {showSubmitModal && (
                    <div className="modal-overlay" onClick={() => setShowSubmitModal(false)}>
                        <div className="modal-content story-modal" onClick={e => e.stopPropagation()}>
                            <h3>Submit Your Story</h3>
                            <p className="modal-subtitle">Share your honest experience to help other students</p>

                            {submitSuccess ? (
                                <div className="submit-success">
                                    <div className="success-icon"><Icon name="checkCircle" size={32} /></div>
                                    <h4>Story Submitted!</h4>
                                    <p>Thank you for sharing. Your story will be reviewed and published soon.</p>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => {
                                            setShowSubmitModal(false);
                                            setSubmitSuccess(false);
                                        }}
                                    >
                                        Done
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleStorySubmit}>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Your Name</label>
                                            <input
                                                type="text"
                                                value={storyForm.name}
                                                onChange={e => setStoryForm(f => ({ ...f, name: e.target.value }))}
                                                required
                                                placeholder="e.g., Priya S."
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>University</label>
                                            <input
                                                type="text"
                                                value={storyForm.university}
                                                onChange={e => setStoryForm(f => ({ ...f, university: e.target.value }))}
                                                required
                                                placeholder="e.g., IIT Delhi"
                                            />
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Degree/Program</label>
                                            <input
                                                type="text"
                                                value={storyForm.degree}
                                                onChange={e => setStoryForm(f => ({ ...f, degree: e.target.value }))}
                                                required
                                                placeholder="e.g., B.Tech CSE"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Batch Year</label>
                                            <input
                                                type="text"
                                                value={storyForm.batch}
                                                onChange={e => setStoryForm(f => ({ ...f, batch: e.target.value }))}
                                                required
                                                placeholder="e.g., 2024"
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label>Story Title</label>
                                        <input
                                            type="text"
                                            value={storyForm.title}
                                            onChange={e => setStoryForm(f => ({ ...f, title: e.target.value }))}
                                            required
                                            placeholder="e.g., My honest experience at..."
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Your Story</label>
                                        <textarea
                                            value={storyForm.content}
                                            onChange={e => setStoryForm(f => ({ ...f, content: e.target.value }))}
                                            required
                                            rows={6}
                                            placeholder="Share your experience: costs, placements, campus life, what you wish you knew..."
                                        />
                                    </div>
                                    <div className="modal-actions">
                                        <button type="button" className="btn btn-secondary" onClick={() => setShowSubmitModal(false)}>
                                            Cancel
                                        </button>
                                        <button type="submit" className="btn btn-primary">
                                            Submit Story
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
