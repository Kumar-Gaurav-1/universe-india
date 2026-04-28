import { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Icon } from '../components/Icon';
import './Scholarships.css';

const SCHOLARSHIPS = [
    {
        id: 'nsp-central',
        name: 'National Scholarship Portal (Post-Matric)',
        provider: 'Ministry of Social Justice',
        type: 'central_govt',
        award: { min: 50000, max: 200000, type: 'annual' },
        eligibility: { income: 250000, categories: ['SC', 'ST', 'OBC'], minPercentage: 50 },
        deadline: '2026-01-31',
        link: 'https://scholarships.gov.in',
        description: 'For SC/ST/OBC students pursuing post-matric education',
        documents: ['Income Certificate', 'Caste Certificate', 'Domicile Certificate', '10th & 12th Marksheets', 'Bank Account (Aadhaar linked)', 'Fee Receipt', 'Aadhaar Card', 'Passport Photo']
    },
    {
        id: 'pm-scholarship',
        name: 'Prime Minister Scholarship Scheme',
        provider: 'WARB, Ministry of Home Affairs',
        type: 'central_govt',
        award: { min: 36000, max: 36000, type: 'annual' },
        eligibility: { wardOf: 'Ex-servicemen/Para Military', minPercentage: 60 },
        deadline: '2026-03-15',
        link: 'https://scholarships.gov.in',
        description: 'For wards of ex-servicemen and para-military personnel'
    },
    {
        id: 'inspire',
        name: 'INSPIRE Scholarship',
        provider: 'DST, Govt. of India',
        type: 'central_govt',
        award: { min: 80000, max: 80000, type: 'annual' },
        eligibility: { topPercentile: 1, streams: ['Science'] },
        deadline: '2026-02-28',
        link: 'https://online-inspire.gov.in',
        description: 'For top 1% of class 12 students pursuing science'
    },
    {
        id: 'kvpy',
        name: 'Kishore Vaigyanik Protsahan Yojana',
        provider: 'IISc Bangalore',
        type: 'central_govt',
        award: { min: 60000, max: 80000, type: 'annual' },
        eligibility: { streams: ['Science', 'Engineering'], aptitudeTest: true },
        deadline: '2026-02-15',
        link: 'http://kvpy.iisc.ernet.in',
        description: 'Fellowship for students with research aptitude in science'
    },
    {
        id: 'aicte-pragati',
        name: 'AICTE Pragati Scholarship',
        provider: 'AICTE',
        type: 'central_govt',
        award: { min: 50000, max: 50000, type: 'annual' },
        eligibility: { gender: 'Female', income: 800000, streams: ['Engineering'] },
        deadline: '2026-01-15',
        link: 'https://www.aicte-india.org/schemes/students-development-schemes',
        description: 'For girl students in technical education',
        documents: ['Income Certificate', 'Aadhaar Card', '10th & 12th Marksheets', 'College Admission Letter', 'Bank Account', 'Passport Photo', 'Anti-Ragging Affidavit']
    },
    {
        id: 'ishan-uday',
        name: 'Ishan Uday Scholarship',
        provider: 'UGC',
        type: 'central_govt',
        award: { min: 54000, max: 54000, type: 'annual' },
        eligibility: { domicile: ['NE States'], income: 450000 },
        deadline: '2026-02-28',
        link: 'https://scholarships.gov.in',
        description: 'For students from North-Eastern states'
    },
    {
        id: 'tata-trust',
        name: 'Tata Education Trust Scholarship',
        provider: 'Tata Trusts',
        type: 'private',
        award: { min: 50000, max: 300000, type: 'annual' },
        eligibility: { income: 400000, minPercentage: 60 },
        deadline: '2026-03-31',
        link: 'https://www.tatatrusts.org',
        description: 'Merit-cum-means scholarship for undergraduate students',
        documents: ['Income Certificate', 'Bank Statement', 'Academic Transcripts', 'Admission Letter', 'ID Proof', 'Passport Photo', 'Recommendation Letter']
    },
    {
        id: 'reliance-foundation',
        name: 'Reliance Foundation Scholarship',
        provider: 'Reliance Foundation',
        type: 'private',
        award: { min: 200000, max: 400000, type: 'annual' },
        eligibility: { income: 500000, minPercentage: 60, streams: ['Engineering', 'Science'] },
        deadline: '2026-04-15',
        link: 'https://reliancefoundation.org',
        description: 'For meritorious students from underprivileged backgrounds'
    },
    {
        id: 'kind-foundation',
        name: 'Kind India Scholarship',
        provider: 'Kind India Foundation',
        type: 'private',
        award: { min: 75000, max: 150000, type: 'one_time' },
        eligibility: { income: 600000, firstGen: true },
        deadline: '2026-03-01',
        link: 'https://www.kind.org',
        description: 'For first-generation college students'
    },
    {
        id: 'sitaram-jindal',
        name: 'Sitaram Jindal Foundation Scholarship',
        provider: 'Sitaram Jindal Foundation',
        type: 'private',
        award: { min: 20000, max: 100000, type: 'annual' },
        eligibility: { income: 200000, minPercentage: 55 },
        deadline: 'Rolling',
        link: 'https://sjf.org.in',
        description: 'For students from economically weaker sections'
    },
    // State-specific scholarships - All 28 states + UTs
    {
        id: 'maha-ebc',
        name: 'Maharashtra EBC Scholarship',
        provider: 'Govt. of Maharashtra',
        type: 'state_govt',
        award: { min: 25000, max: 100000, type: 'annual' },
        eligibility: { income: 800000, domicile: ['Maharashtra'], categories: ['General', 'EWS'] },
        deadline: '2026-02-15',
        link: 'https://mahadbt.maharashtra.gov.in',
        description: 'For economically backward students from Maharashtra'
    },
    {
        id: 'ap-jntu',
        name: 'AP Jagananna Vidya Deevena',
        provider: 'Govt. of Andhra Pradesh',
        type: 'state_govt',
        award: { min: 35000, max: 35000, type: 'annual' },
        eligibility: { income: 250000, domicile: ['Andhra Pradesh'] },
        deadline: '2026-03-01',
        link: 'https://jnanabhumi.ap.gov.in',
        description: 'Fee reimbursement for AP students in higher education'
    },
    {
        id: 'ts-epass',
        name: 'Telangana ePass Scholarship',
        provider: 'Govt. of Telangana',
        type: 'state_govt',
        award: { min: 20000, max: 50000, type: 'annual' },
        eligibility: { income: 200000, domicile: ['Telangana'], categories: ['SC', 'ST', 'OBC'] },
        deadline: '2026-02-28',
        link: 'https://telanganaepass.cgg.gov.in',
        description: 'Post-matric scholarship for TS backward class students'
    },
    {
        id: 'karnataka-vidyasiri',
        name: 'Karnataka Vidyasiri Scholarship',
        provider: 'Govt. of Karnataka',
        type: 'state_govt',
        award: { min: 15000, max: 25000, type: 'annual' },
        eligibility: { income: 150000, domicile: ['Karnataka'], categories: ['SC', 'ST'] },
        deadline: '2026-01-31',
        link: 'https://sw.kar.nic.in',
        description: 'For SC/ST students from Karnataka'
    },
    {
        id: 'gujarat-digital',
        name: 'Gujarat Digital Gujarat Scholarship',
        provider: 'Govt. of Gujarat',
        type: 'state_govt',
        award: { min: 10000, max: 30000, type: 'annual' },
        eligibility: { income: 600000, domicile: ['Gujarat'] },
        deadline: '2026-02-28',
        link: 'https://digitalgujarat.gov.in',
        description: 'Post-matric scholarship for Gujarat domiciled students'
    },
    {
        id: 'rajasthan-devnarayan',
        name: 'Rajasthan Devnarayan Scholarship',
        provider: 'Govt. of Rajasthan',
        type: 'state_govt',
        award: { min: 10000, max: 25000, type: 'annual' },
        eligibility: { income: 200000, domicile: ['Rajasthan'], categories: ['OBC', 'SC', 'ST'] },
        deadline: '2026-03-15',
        link: 'https://sje.rajasthan.gov.in',
        description: 'For backward class students from Rajasthan'
    },
    {
        id: 'tn-bc-mbc',
        name: 'Tamil Nadu BC/MBC Scholarship',
        provider: 'Govt. of Tamil Nadu',
        type: 'state_govt',
        award: { min: 15000, max: 40000, type: 'annual' },
        eligibility: { income: 250000, domicile: ['Tamil Nadu'], categories: ['OBC', 'SC', 'ST'] },
        deadline: '2026-02-15',
        link: 'https://tnwelfare.tn.gov.in',
        description: 'For BC/MBC students pursuing higher education in TN'
    },
    {
        id: 'up-samaj-kalyan',
        name: 'UP Samaj Kalyan Scholarship',
        provider: 'Govt. of Uttar Pradesh',
        type: 'state_govt',
        award: { min: 12000, max: 35000, type: 'annual' },
        eligibility: { income: 300000, domicile: ['Uttar Pradesh'], categories: ['SC', 'ST', 'OBC'] },
        deadline: '2026-03-01',
        link: 'https://scholarship.up.gov.in',
        description: 'Post-matric scholarship for UP backward class students'
    },
    {
        id: 'bihar-post-matric',
        name: 'Bihar Post-Matric Scholarship',
        provider: 'Govt. of Bihar',
        type: 'state_govt',
        award: { min: 10000, max: 25000, type: 'annual' },
        eligibility: { income: 200000, domicile: ['Bihar'], categories: ['SC', 'ST', 'OBC'] },
        deadline: '2026-02-20',
        link: 'https://bcecebbihar.org.in',
        description: 'For Bihar students from reserved categories'
    },
    {
        id: 'punjab-iklavya',
        name: 'Punjab Iklavya Scholarship',
        provider: 'Govt. of Punjab',
        type: 'state_govt',
        award: { min: 15000, max: 30000, type: 'annual' },
        eligibility: { income: 250000, domicile: ['Punjab'], categories: ['SC', 'ST'] },
        deadline: '2026-03-15',
        link: 'https://punjabscholarships.gov.in',
        description: 'For meritorious SC/ST students from Punjab'
    },
    {
        id: 'kerala-ebc',
        name: 'Kerala EBC Scholarship',
        provider: 'Govt. of Kerala',
        type: 'state_govt',
        award: { min: 8000, max: 20000, type: 'annual' },
        eligibility: { income: 200000, domicile: ['Kerala'], categories: ['General', 'EWS'] },
        deadline: '2026-02-28',
        link: 'https://dcescholarship.kerala.gov.in',
        description: 'For economically backward students from Kerala'
    },
    {
        id: 'mp-vikramaditya',
        name: 'MP Vikramaditya Scholarship',
        provider: 'Govt. of Madhya Pradesh',
        type: 'state_govt',
        award: { min: 25000, max: 50000, type: 'annual' },
        eligibility: { income: 540000, domicile: ['Madhya Pradesh'], categories: ['General', 'EWS', 'OBC'] },
        deadline: '2026-02-15',
        link: 'https://scholarshipportal.mp.nic.in',
        description: 'Merit scholarship for MP students pursuing graduation'
    },
    {
        id: 'odisha-prerana',
        name: 'Odisha Prerana Scholarship',
        provider: 'Govt. of Odisha',
        type: 'state_govt',
        award: { min: 10000, max: 20000, type: 'annual' },
        eligibility: { income: 250000, domicile: ['Odisha'], categories: ['SC', 'ST', 'OBC'] },
        deadline: '2026-03-01',
        link: 'https://scholarship.odisha.gov.in',
        description: 'For backward class students from Odisha'
    },
    {
        id: 'wb-oasis',
        name: 'West Bengal OASIS Scholarship',
        provider: 'Govt. of West Bengal',
        type: 'state_govt',
        award: { min: 12000, max: 30000, type: 'annual' },
        eligibility: { income: 250000, domicile: ['West Bengal'], categories: ['SC', 'ST', 'OBC'] },
        deadline: '2026-02-28',
        link: 'https://oasis.gov.in',
        description: 'Online application for scholarship in West Bengal'
    },
    {
        id: 'haryana-ambedkar',
        name: 'Haryana Dr. Ambedkar Scholarship',
        provider: 'Govt. of Haryana',
        type: 'state_govt',
        award: { min: 8000, max: 25000, type: 'annual' },
        eligibility: { income: 400000, domicile: ['Haryana'], categories: ['SC'] },
        deadline: '2026-02-15',
        link: 'https://haryanascbc.gov.in',
        description: 'For SC students from Haryana'
    },
    {
        id: 'jharkhand-ekalvaya',
        name: 'Jharkhand E-Kalyan Scholarship',
        provider: 'Govt. of Jharkhand',
        type: 'state_govt',
        award: { min: 10000, max: 25000, type: 'annual' },
        eligibility: { income: 200000, domicile: ['Jharkhand'], categories: ['SC', 'ST', 'OBC'] },
        deadline: '2026-03-01',
        link: 'https://ekalyan.cgg.gov.in',
        description: 'Post-matric scholarship for Jharkhand students'
    },
    {
        id: 'chhattisgarh-post-matric',
        name: 'Chhattisgarh Post-Matric Scholarship',
        provider: 'Govt. of Chhattisgarh',
        type: 'state_govt',
        award: { min: 8000, max: 20000, type: 'annual' },
        eligibility: { income: 250000, domicile: ['Chhattisgarh'], categories: ['SC', 'ST', 'OBC'] },
        deadline: '2026-02-28',
        link: 'https://scholarships.cg.nic.in',
        description: 'For backward class students from Chhattisgarh'
    },
    {
        id: 'uttarakhand-scholarship',
        name: 'Uttarakhand Merit Scholarship',
        provider: 'Govt. of Uttarakhand',
        type: 'state_govt',
        award: { min: 15000, max: 30000, type: 'annual' },
        eligibility: { income: 300000, domicile: ['Uttarakhand'], minPercentage: 60 },
        deadline: '2026-02-15',
        link: 'https://escholarship.uk.gov.in',
        description: 'For meritorious students from Uttarakhand'
    },
    {
        id: 'hp-irdp',
        name: 'HP IRDP Scholarship',
        provider: 'Govt. of Himachal Pradesh',
        type: 'state_govt',
        award: { min: 8000, max: 18000, type: 'annual' },
        eligibility: { income: 200000, domicile: ['Himachal Pradesh'], categories: ['SC', 'ST', 'OBC'] },
        deadline: '2026-02-20',
        link: 'https://hpepass.cgg.gov.in',
        description: 'For IRDP beneficiary students from HP'
    },
    {
        id: 'jk-scholarship',
        name: 'J&K Special Scholarship',
        provider: 'Govt. of Jammu & Kashmir',
        type: 'state_govt',
        award: { min: 30000, max: 100000, type: 'annual' },
        eligibility: { income: 800000, domicile: ['Jammu & Kashmir'] },
        deadline: '2026-03-15',
        link: 'https://jkstudentsportal.in',
        description: 'For J&K domiciled students in professional courses'
    },
    {
        id: 'goa-scholarship',
        name: 'Goa Scholarship Scheme',
        provider: 'Govt. of Goa',
        type: 'state_govt',
        award: { min: 10000, max: 25000, type: 'annual' },
        eligibility: { income: 500000, domicile: ['Goa'], categories: ['SC', 'ST', 'OBC'] },
        deadline: '2026-02-28',
        link: 'https://scholarship.goa.gov.in',
        description: 'Post-matric scholarship for Goan students'
    },
    {
        id: 'assam-pragyan',
        name: 'Assam Pragyan Bharati Scholarship',
        provider: 'Govt. of Assam',
        type: 'state_govt',
        award: { min: 10000, max: 30000, type: 'annual' },
        eligibility: { income: 200000, domicile: ['Assam'], categories: ['SC', 'ST', 'OBC'] },
        deadline: '2026-02-15',
        link: 'https://directorateofhighereducation.assam.gov.in',
        description: 'For meritorious students from Assam'
    },
    {
        id: 'manipur-scholarship',
        name: 'Manipur State Scholarship',
        provider: 'Govt. of Manipur',
        type: 'state_govt',
        award: { min: 8000, max: 18000, type: 'annual' },
        eligibility: { income: 200000, domicile: ['Manipur'], categories: ['SC', 'ST', 'OBC'] },
        deadline: '2026-02-28',
        link: 'https://manipureducation.gov.in',
        description: 'For students from Manipur pursuing higher education'
    },
    {
        id: 'meghalaya-scholarship',
        name: 'Meghalaya Umbrella Scholarship',
        provider: 'Govt. of Meghalaya',
        type: 'state_govt',
        award: { min: 10000, max: 25000, type: 'annual' },
        eligibility: { income: 250000, domicile: ['Meghalaya'], categories: ['ST'] },
        deadline: '2026-03-01',
        link: 'https://meghalaya.gov.in/schemes',
        description: 'For tribal students from Meghalaya'
    },
    {
        id: 'tripura-scholarship',
        name: 'Tripura Post-Matric Scholarship',
        provider: 'Govt. of Tripura',
        type: 'state_govt',
        award: { min: 8000, max: 20000, type: 'annual' },
        eligibility: { income: 200000, domicile: ['Tripura'], categories: ['SC', 'ST', 'OBC'] },
        deadline: '2026-02-28',
        link: 'https://scholarships.tripura.gov.in',
        description: 'For backward class students from Tripura'
    },
    {
        id: 'sikkim-scholarship',
        name: 'Sikkim Chief Minister Scholarship',
        provider: 'Govt. of Sikkim',
        type: 'state_govt',
        award: { min: 15000, max: 40000, type: 'annual' },
        eligibility: { income: 300000, domicile: ['Sikkim'] },
        deadline: '2026-03-15',
        link: 'https://sikkim.gov.in/depts/hrdd',
        description: 'For Sikkim students in professional courses'
    },
    {
        id: 'mizoram-scholarship',
        name: 'Mizoram State Scholarship',
        provider: 'Govt. of Mizoram',
        type: 'state_govt',
        award: { min: 10000, max: 25000, type: 'annual' },
        eligibility: { income: 250000, domicile: ['Mizoram'], categories: ['ST'] },
        deadline: '2026-02-28',
        link: 'https://socialwelfare.mizoram.gov.in',
        description: 'For tribal students from Mizoram'
    },
    {
        id: 'nagaland-scholarship',
        name: 'Nagaland State Scholarship',
        provider: 'Govt. of Nagaland',
        type: 'state_govt',
        award: { min: 10000, max: 25000, type: 'annual' },
        eligibility: { income: 200000, domicile: ['Nagaland'], categories: ['ST'] },
        deadline: '2026-03-01',
        link: 'https://nagaland.gov.in',
        description: 'For Naga tribal students in higher education'
    },
    {
        id: 'arunachal-scholarship',
        name: 'Arunachal Pradesh Stipend Scheme',
        provider: 'Govt. of Arunachal Pradesh',
        type: 'state_govt',
        award: { min: 12000, max: 30000, type: 'annual' },
        eligibility: { income: 250000, domicile: ['Arunachal Pradesh'], categories: ['ST'] },
        deadline: '2026-02-15',
        link: 'https://arunachalpradesh.gov.in',
        description: 'For students from Arunachal pursuing higher education'
    },
    // University-specific scholarships
    {
        id: 'iit-fee-waiver',
        name: 'IIT Fee Waiver Scheme',
        provider: 'IITs (All)',
        type: 'institution',
        award: { min: 200000, max: 200000, type: 'annual' },
        eligibility: { income: 100000, streams: ['Engineering'] },
        deadline: 'JoSAA',
        link: 'https://josaa.nic.in',
        description: 'Full tuition waiver for families with income below ₹1L'
    },
    {
        id: 'iit-partial-waiver',
        name: 'IIT Partial Fee Waiver',
        provider: 'IITs (All)',
        type: 'institution',
        award: { min: 66000, max: 133000, type: 'annual' },
        eligibility: { income: 500000, streams: ['Engineering'] },
        deadline: 'JoSAA',
        link: 'https://josaa.nic.in',
        description: '33-66% tuition waiver for families with income ₹1L-5L'
    },
    {
        id: 'nit-mcm',
        name: 'NIT Merit Cum Means Scholarship',
        provider: 'NITs (All)',
        type: 'institution',
        award: { min: 32000, max: 32000, type: 'annual' },
        eligibility: { income: 450000, minPercentage: 60, streams: ['Engineering'] },
        deadline: 'During Admission',
        link: 'https://nitcouncil.org.in',
        description: 'For top 25% performers with family income below ₹4.5L'
    },
    {
        id: 'bits-mcn',
        name: 'BITS Merit Cum Need Scholarship',
        provider: 'BITS Pilani',
        type: 'institution',
        award: { min: 80000, max: 350000, type: 'annual' },
        eligibility: { income: 800000, minPercentage: 65, streams: ['Engineering'] },
        deadline: '2026-09-15',
        link: 'https://www.bitsadmission.com',
        description: 'Need-based scholarship covering up to 100% tuition at BITS'
    },
    // Private/CSR scholarships
    {
        id: 'oppo-inspiration',
        name: 'OPPO Inspiration Scholarship',
        provider: 'OPPO India',
        type: 'private',
        award: { min: 50000, max: 100000, type: 'one_time' },
        eligibility: { minPercentage: 60, gender: 'Female', streams: ['Engineering'] },
        deadline: '2026-04-30',
        link: 'https://www.buddy4study.com/scholarship/oppo-scholarship',
        description: 'For women in STEM education'
    },
    {
        id: 'kotak-kanya',
        name: 'Kotak Kanya Scholarship',
        provider: 'Kotak Education Foundation',
        type: 'private',
        award: { min: 150000, max: 150000, type: 'annual' },
        eligibility: { income: 350000, gender: 'Female', minPercentage: 85 },
        deadline: '2026-03-31',
        link: 'https://www.buddy4study.com/scholarship/kotak-kanya',
        description: 'For meritorious girl students pursuing higher education'
    },
    {
        id: 'airtel-thanks',
        name: 'Airtel India Scholarship',
        provider: 'Bharti Foundation',
        type: 'private',
        award: { min: 75000, max: 100000, type: 'annual' },
        eligibility: { income: 400000, minPercentage: 60 },
        deadline: '2026-04-15',
        link: 'https://www.buddy4study.com/scholarship/airtel',
        description: 'For students from low-income families across India'
    },
    {
        id: 'hdfc-badhte-kadam',
        name: 'HDFC Bank Parivartan ECS Scholarship',
        provider: 'HDFC Bank',
        type: 'private',
        award: { min: 35000, max: 75000, type: 'annual' },
        eligibility: { income: 250000, minPercentage: 55 },
        deadline: '2026-03-15',
        link: 'https://www.buddy4study.com/scholarship/hdfc',
        description: 'For students facing financial constraints'
    }
];

const formatCurrency = (amount) => {
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
    return `₹${(amount / 1000).toFixed(0)}K`;
};

const getDaysUntil = (dateStr) => {
    if (dateStr === 'Rolling') return Infinity;
    const deadline = new Date(dateStr);
    const today = new Date();
    const diff = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
    return diff;
};

export default function Scholarships() {
    const { user, isAuthenticated } = useAuth();

    const [filters, setFilters] = useState({
        type: 'all',
        income: 1000000,
        category: 'all'
    });
    const [profile, setProfile] = useState({
        income: 400000,
        category: 'General',
        percentage: 75,
        gender: 'Male',
        stream: 'Engineering',
        state: 'Delhi'
    });
    const [showProfile, setShowProfile] = useState(false);

    // Pre-fill profile from user data when logged in
    useEffect(() => {
        if (isAuthenticated && user?.profile) {
            setProfile(prev => ({
                ...prev,
                category: user.profile.category || prev.category,
                percentage: user.profile.class12Percentage || prev.percentage,
                stream: user.profile.stream || prev.stream,
                state: user.profile.homeState || prev.state
            }));
        }
    }, [isAuthenticated, user]);

    const filteredScholarships = useMemo(() => {
        const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format
        return SCHOLARSHIPS
            .filter(s => {
                // Filter out expired scholarships (deadline has passed)
                if (s.deadline && s.deadline < today) return false;
                if (filters.type !== 'all' && s.type !== filters.type) return false;
                return true;
            })
            .map(s => {
                // Calculate eligibility match
                let matches = [];
                let misses = [];

                if (s.eligibility.income && profile.income <= s.eligibility.income) {
                    matches.push('Income criteria met');
                } else if (s.eligibility.income && profile.income > s.eligibility.income) {
                    misses.push(`Income must be below ${formatCurrency(s.eligibility.income)}`);
                }

                if (s.eligibility.categories && s.eligibility.categories.includes(profile.category)) {
                    matches.push('Category eligible');
                } else if (s.eligibility.categories) {
                    misses.push(`Only for ${s.eligibility.categories.join('/')}`);
                }

                if (s.eligibility.minPercentage && profile.percentage >= s.eligibility.minPercentage) {
                    matches.push('Academic criteria met');
                } else if (s.eligibility.minPercentage) {
                    misses.push(`Requires ${s.eligibility.minPercentage}%+ marks`);
                }

                if (s.eligibility.gender && s.eligibility.gender === profile.gender) {
                    matches.push('Gender criteria met');
                } else if (s.eligibility.gender) {
                    misses.push(`Only for ${s.eligibility.gender} candidates`);
                }

                if (s.eligibility.streams && s.eligibility.streams.includes(profile.stream)) {
                    matches.push('Stream eligible');
                } else if (s.eligibility.streams) {
                    misses.push(`Only for ${s.eligibility.streams.join('/')}`);
                }

                // Domicile/State matching
                if (s.eligibility.domicile) {
                    const userState = profile.state;
                    const domicileMatch = s.eligibility.domicile.some(d =>
                        d === userState ||
                        (d === 'NE States' && ['Assam', 'Arunachal Pradesh', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Sikkim', 'Tripura'].includes(userState))
                    );
                    if (domicileMatch) {
                        matches.push(`${userState} domicile eligible`);
                    } else {
                        misses.push(`Only for ${s.eligibility.domicile.join('/')} domicile`);
                    }
                }

                const eligibilityScore = matches.length / (matches.length + misses.length) || 0;

                return { ...s, matches, misses, eligibilityScore };
            })
            .sort((a, b) => {
                // Sort by eligibility score, then by deadline
                if (b.eligibilityScore !== a.eligibilityScore) {
                    return b.eligibilityScore - a.eligibilityScore;
                }
                return getDaysUntil(a.deadline) - getDaysUntil(b.deadline);
            });
    }, [filters, profile]);

    return (
        <div className="scholarships-page">
            <div className="container">
                <header className="scholarships-header">
                    <h1 className="text-display-2">Scholarship Finder</h1>
                    <p className="text-body-large text-secondary-color">
                        Discover scholarships you qualify for. Never miss a deadline.
                    </p>
                </header>

                {/* Profile Banner */}
                <div className="profile-banner">
                    <div className="profile-summary">
                        <span className="profile-icon"><Icon name="userGroup" size={18} /></span>
                        <div className="profile-info">
                            <span className="profile-label">Your Profile</span>
                            <span className="profile-values">
                                {profile.category} • {profile.stream} • {formatCurrency(profile.income)} income • {profile.percentage}%
                            </span>
                        </div>
                    </div>
                    <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setShowProfile(!showProfile)}
                    >
                        {showProfile ? 'Hide' : 'Edit Profile'}
                    </button>
                </div>

                {/* Profile Editor */}
                {showProfile && (
                    <div className="profile-editor animate-slide-up">
                        <div className="profile-grid">
                            <div className="profile-field">
                                <label>Annual Family Income</label>
                                <input
                                    type="range"
                                    min="100000"
                                    max="2000000"
                                    step="50000"
                                    value={profile.income}
                                    onChange={(e) => setProfile(p => ({ ...p, income: parseInt(e.target.value) }))}
                                />
                                <span className="field-value">{formatCurrency(profile.income)}</span>
                            </div>

                            <div className="profile-field">
                                <label>Category</label>
                                <select
                                    value={profile.category}
                                    onChange={(e) => setProfile(p => ({ ...p, category: e.target.value }))}
                                >
                                    <option value="General">General</option>
                                    <option value="OBC">OBC</option>
                                    <option value="SC">SC</option>
                                    <option value="ST">ST</option>
                                    <option value="EWS">EWS</option>
                                </select>
                            </div>

                            <div className="profile-field">
                                <label>Class 12 Percentage</label>
                                <input
                                    type="number"
                                    min="40"
                                    max="100"
                                    value={profile.percentage}
                                    onChange={(e) => setProfile(p => ({ ...p, percentage: parseInt(e.target.value) }))}
                                />
                            </div>

                            <div className="profile-field">
                                <label>Gender</label>
                                <select
                                    value={profile.gender}
                                    onChange={(e) => setProfile(p => ({ ...p, gender: e.target.value }))}
                                >
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="profile-field">
                                <label>Stream</label>
                                <select
                                    value={profile.stream}
                                    onChange={(e) => setProfile(p => ({ ...p, stream: e.target.value }))}
                                >
                                    <option value="Engineering">Engineering</option>
                                    <option value="Science">Science</option>
                                    <option value="Medical">Medical</option>
                                    <option value="Arts">Arts</option>
                                    <option value="Commerce">Commerce</option>
                                </select>
                            </div>

                            <div className="profile-field">
                                <label>Home State</label>
                                <select
                                    value={profile.state}
                                    onChange={(e) => setProfile(p => ({ ...p, state: e.target.value }))}
                                >
                                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                                    <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                                    <option value="Assam">Assam</option>
                                    <option value="Bihar">Bihar</option>
                                    <option value="Chhattisgarh">Chhattisgarh</option>
                                    <option value="Delhi">Delhi</option>
                                    <option value="Goa">Goa</option>
                                    <option value="Gujarat">Gujarat</option>
                                    <option value="Haryana">Haryana</option>
                                    <option value="Himachal Pradesh">Himachal Pradesh</option>
                                    <option value="Jharkhand">Jharkhand</option>
                                    <option value="Karnataka">Karnataka</option>
                                    <option value="Kerala">Kerala</option>
                                    <option value="Madhya Pradesh">Madhya Pradesh</option>
                                    <option value="Maharashtra">Maharashtra</option>
                                    <option value="Manipur">Manipur</option>
                                    <option value="Meghalaya">Meghalaya</option>
                                    <option value="Mizoram">Mizoram</option>
                                    <option value="Nagaland">Nagaland</option>
                                    <option value="Odisha">Odisha</option>
                                    <option value="Punjab">Punjab</option>
                                    <option value="Rajasthan">Rajasthan</option>
                                    <option value="Sikkim">Sikkim</option>
                                    <option value="Tamil Nadu">Tamil Nadu</option>
                                    <option value="Telangana">Telangana</option>
                                    <option value="Tripura">Tripura</option>
                                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                                    <option value="Uttarakhand">Uttarakhand</option>
                                    <option value="West Bengal">West Bengal</option>
                                </select>
                            </div>
                        </div>
                    </div>
                )}

                {/* Filters */}
                <div className="scholarship-filters">
                    <div className="filter-pills">
                        <button
                            className={`pill ${filters.type === 'all' ? 'active' : ''}`}
                            onClick={() => setFilters(f => ({ ...f, type: 'all' }))}
                        >
                            All
                        </button>
                        <button
                            className={`pill ${filters.type === 'central_govt' ? 'active' : ''}`}
                            onClick={() => setFilters(f => ({ ...f, type: 'central_govt' }))}
                        >
                            <Icon name="building" size={14} /> Central Govt
                        </button>
                        <button
                            className={`pill ${filters.type === 'state_govt' ? 'active' : ''}`}
                            onClick={() => setFilters(f => ({ ...f, type: 'state_govt' }))}
                        >
                            <Icon name="pin" size={14} /> State Govt
                        </button>
                        <button
                            className={`pill ${filters.type === 'institution' ? 'active' : ''}`}
                            onClick={() => setFilters(f => ({ ...f, type: 'institution' }))}
                        >
                            <Icon name="scholarship" size={14} /> University
                        </button>
                        <button
                            className={`pill ${filters.type === 'private' ? 'active' : ''}`}
                            onClick={() => setFilters(f => ({ ...f, type: 'private' }))}
                        >
                            <Icon name="building" size={14} /> Private/CSR
                        </button>
                    </div>

                    <div className="results-count">
                        <strong>{filteredScholarships.length}</strong> scholarships found
                    </div>
                </div>

                {/* Scholarships List */}
                <div className="scholarships-list">
                    {filteredScholarships.map(scholarship => {
                        const daysLeft = getDaysUntil(scholarship.deadline);
                        const isUrgent = daysLeft <= 14 && daysLeft > 0;
                        const isExpired = daysLeft < 0;

                        return (
                            <div
                                key={scholarship.id}
                                className={`scholarship-card ${scholarship.eligibilityScore >= 0.7 ? 'high-match' : ''} ${isExpired ? 'expired' : ''}`}
                            >
                                <div className="scholarship-main">
                                    <div className="scholarship-header">
                                        <div className="scholarship-type">
                                            {scholarship.type === 'central_govt' && <><Icon name="building" size={12} /> Central Govt</>}
                                            {scholarship.type === 'state_govt' && <><Icon name="pin" size={12} /> State Govt</>}
                                            {scholarship.type === 'institution' && <><Icon name="scholarship" size={12} /> University</>}
                                            {scholarship.type === 'private' && <><Icon name="building" size={12} /> Private/CSR</>}
                                        </div>
                                        {scholarship.eligibilityScore >= 0.7 && (
                                            <span className="match-badge">
                                                <Icon name="check" size={12} /> {Math.round(scholarship.eligibilityScore * 100)}% Match
                                            </span>
                                        )}
                                    </div>

                                    <h3 className="scholarship-name">{scholarship.name}</h3>
                                    <p className="scholarship-provider">{scholarship.provider}</p>
                                    <p className="scholarship-desc">{scholarship.description}</p>

                                    <div className="scholarship-details">
                                        <div className="detail-item">
                                            <span className="detail-label">Award Amount</span>
                                            <span className="detail-value award">
                                                {scholarship.award.min === scholarship.award.max
                                                    ? formatCurrency(scholarship.award.min)
                                                    : `${formatCurrency(scholarship.award.min)} - ${formatCurrency(scholarship.award.max)}`
                                                }
                                                <span className="award-type">/{scholarship.award.type === 'annual' ? 'year' : 'one-time'}</span>
                                            </span>
                                        </div>

                                        <div className="detail-item">
                                            <span className="detail-label">Deadline</span>
                                            <span className={`detail-value deadline ${isUrgent ? 'urgent' : ''}`}>
                                                {scholarship.deadline === 'Rolling' ? 'Rolling Basis' : scholarship.deadline}
                                                {isUrgent && <span className="urgent-badge"><Icon name="bell" size={12} /> {daysLeft} days left</span>}
                                                {isExpired && <span className="expired-badge">Expired</span>}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Eligibility Breakdown */}
                                    <div className="eligibility-breakdown">
                                        {scholarship.matches.length > 0 && (
                                            <div className="eligibility-group matches">
                                                {scholarship.matches.map((m, i) => (
                                                    <span key={i} className="eligibility-tag match"><Icon name="check" size={10} /> {m}</span>
                                                ))}
                                            </div>
                                        )}
                                        {scholarship.misses.length > 0 && (
                                            <div className="eligibility-group misses">
                                                {scholarship.misses.map((m, i) => (
                                                    <span key={i} className="eligibility-tag miss"><Icon name="xMark" size={10} /> {m}</span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Document Checklist */}
                                    {scholarship.documents && scholarship.documents.length > 0 && (
                                        <details className="documents-section">
                                            <summary className="documents-toggle">
                                                <Icon name="clipboardList" size={14} /> Required Documents ({scholarship.documents.length})
                                            </summary>
                                            <ul className="documents-list">
                                                {scholarship.documents.map((doc, i) => (
                                                    <li key={i}><Icon name="document" size={12} /> {doc}</li>
                                                ))}
                                            </ul>
                                        </details>
                                    )}
                                </div>

                                <div className="scholarship-actions">
                                    <a
                                        href={scholarship.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary btn-sm"
                                    >
                                        Apply Now →
                                    </a>
                                    <button className="btn btn-secondary btn-sm" disabled title="Coming Soon">
                                        <Icon name="calendar" size={14} /> Reminder (Coming Soon)
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Help Section */}
                <div className="help-section">
                    <h3><Icon name="innovation" size={18} /> Tips for Scholarship Applications</h3>
                    <ul>
                        <li>Start early — many scholarships have limited slots</li>
                        <li>Keep all documents ready: income certificate, caste certificate, marksheets</li>
                        <li>Apply to multiple scholarships to maximize your chances</li>
                        <li>Check official portals (NSP, state portals) regularly for new schemes</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
