// Sample university data for UniVerse India
export const universities = [
  {
    id: 'iit-delhi',
    name: 'Indian Institute of Technology Delhi',
    shortName: 'IIT Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    established: 1961,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/f/ff/Indian_Institute_of_Technology_Delhi_Logo.svg',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
    rankings: {
      nirf: 3,
      qs: 150
    },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'M.Sc', 'MBA', 'PhD'],
    totalPrograms: 101,
    stats: {
      annualCost: {
        value: 240000,
        confidence: 'A',
        breakdown: {
          tuition: 220000,
          hostel: 15000,
          mess: 40000,
          other: 5000
        }
      },
      placementRate: {
        value: 95.2,
        confidence: 'A',
        sampleSize: 937,
        placed: 892
      },
      medianCTC: {
        value: 2400000,
        confidence: 'A',
        min: 800000,
        max: 6800000,
        percentile25: 1600000,
        percentile75: 3200000
      },
      facultyRatio: {
        value: '1:12',
        confidence: 'B'
      }
    },
    totalCost4Year: 1240000,
    highlights: ['Top 3 in India', 'Strong startup culture', 'Excellent placements'],
    topRecruiters: ['Google', 'Microsoft', 'Amazon', 'Goldman Sachs', 'McKinsey'],
    admissions: {
      exam: 'JEE Advanced',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 50, closing: 95 }, obc: { opening: 15, closing: 35 }, sc: { opening: 8, closing: 22 }, st: { opening: 3, closing: 12 } },
          'Electrical': { general: { opening: 180, closing: 350 }, obc: { opening: 55, closing: 120 }, sc: { opening: 28, closing: 65 }, st: { opening: 12, closing: 35 } },
          'Mechanical': { general: { opening: 650, closing: 980 }, obc: { opening: 200, closing: 350 }, sc: { opening: 85, closing: 150 }, st: { opening: 35, closing: 75 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Advanced 2026', date: '2026-06-08', status: 'upcoming' },
        { event: 'Counselling Starts', date: '2026-06-25', status: 'upcoming' }
      ]
    },
    about: 'IIT Delhi is one of the 23 IITs created to be Centres of Excellence for training, research and development in science, engineering and technology in India. Established in 1961, the institute was declared an Institution of National Importance under the Institutes of Technology Act.',
    curriculum: {
      semesters: 8,
      credits: 180,
      coreSubjects: ['Mathematics', 'Physics', 'Data Structures', 'Algorithms', 'Computer Architecture', 'Operating Systems', 'Database Systems', 'Networks'],
      electives: ['Machine Learning', 'Artificial Intelligence', 'Cloud Computing', 'Cybersecurity', 'Blockchain', 'Quantum Computing'],
      projects: 4,
      internshipCredits: 12,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Sports Complex', 'Medical Center', 'IT Services', 'Career Services', 'Student Activity Center', 'Innovation Hub'],
      clubs: ['Programming Club', 'Robotics Club', 'AI Club', 'Music Club', 'Drama Society', 'Debating Society', 'Entrepreneurship Cell'],
      festivals: ['Tryst (Tech Fest)', 'Rendezvous (Cultural Fest)', 'Engifest (Music Fest)'],
      hostelCapacity: 6000,
      canteens: 8,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://home.iitd.ac.in/',
    virtualTour: 'https://www.google.com/maps/@28.5453,77.1864,3a,75y,90t/data=!3m8!1e1!3m6!1sAF1QipN'
  },
  {
    id: 'bits-pilani',
    name: 'Birla Institute of Technology and Science, Pilani',
    shortName: 'BITS Pilani',
    city: 'Pilani',
    state: 'Rajasthan',
    established: 1964,
    type: 'Private',
    logo: 'https://upload.wikimedia.org/wikipedia/en/d/d3/BITS_Pilani-Logo.svg',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
    rankings: {
      nirf: 26,
      qs: 801
    },
    accreditation: ['NAAC A', 'NBA'],
    programs: ['B.E.', 'M.E.', 'M.Sc', 'MBA', 'PhD'],
    totalPrograms: 68,
    stats: {
      annualCost: {
        value: 480000,
        confidence: 'A',
        breakdown: {
          tuition: 420000,
          hostel: 35000,
          mess: 50000,
          other: 10000
        }
      },
      placementRate: {
        value: 92.0,
        confidence: 'A',
        sampleSize: 1245,
        placed: 1145
      },
      medianCTC: {
        value: 2100000,
        confidence: 'A',
        min: 600000,
        max: 5500000,
        percentile25: 1400000,
        percentile75: 2800000
      },
      facultyRatio: {
        value: '1:14',
        confidence: 'B'
      }
    },
    totalCost4Year: 2040000,
    highlights: ['Flexible curriculum', 'Practice School', 'Strong alumni network'],
    topRecruiters: ['Google', 'Microsoft', 'Oracle', 'Samsung', 'Adobe'],
    admissions: {
      exam: 'BITSAT',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 358, closing: 380 }, note: 'Score-based (max 390)' },
          'Electronics': { general: { opening: 335, closing: 355 }, note: 'Score-based' },
          'Mechanical': { general: { opening: 290, closing: 315 }, note: 'Score-based' }
        },
        confidence: 'A',
        note: 'BITSAT is score-based (max 390), not rank-based'
      },
      importantDates: [
        { event: 'BITSAT 2026', date: '2026-05-20', status: 'upcoming' },
        { event: 'Admission Counselling', date: '2026-06-25', status: 'upcoming' }
      ]
    },
    about: 'BITS Pilani is a private deemed university in Pilani, Rajasthan. It focuses on higher education in engineering and sciences and is known for its unique Practice School program and flexible academic structure.',
    curriculum: {
      semesters: 8,
      credits: 200,
      coreSubjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Programming', 'Thermodynamics', 'Electrical Sciences', 'Engineering Graphics', 'Workshop'],
      electives: ['Machine Learning', 'Data Science', 'Finance', 'Economics', 'Management', 'Humanities'],
      projects: 3,
      internshipCredits: 20,
      minorAvailable: true,
      note: 'Unique dual-degree and Practice School program'
    },
    campus: {
      facilities: ['Birla Museum', 'Library', 'Sports Complex', 'Gym', 'Medical Center', 'Food Court', 'Startup Incubator'],
      clubs: ['CSA (Computer Science)', 'EEE Society', 'ACM', 'Nirmaan', 'NSS', 'Dance Club', 'Music Club', 'Drama Club'],
      festivals: ['APOGEE (Tech Fest)', 'OASIS (Cultural Fest)', 'BOSM (Sports Fest)'],
      hostelCapacity: 5000,
      canteens: 8,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.bits-pilani.ac.in/'
  },
  {
    id: 'nit-trichy',
    name: 'National Institute of Technology Tiruchirappalli',
    shortName: 'NIT Trichy',
    city: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    established: 1964,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/8/8a/NIT_Trichy_logo.svg',
    image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&q=80',
    rankings: {
      nirf: 9,
      qs: 601
    },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'MCA', 'MBA', 'PhD'],
    totalPrograms: 52,
    stats: {
      annualCost: {
        value: 120000,
        confidence: 'A',
        breakdown: {
          tuition: 76000,
          hostel: 20000,
          mess: 35000,
          other: 8000
        }
      },
      placementRate: {
        value: 88.0,
        confidence: 'A',
        sampleSize: 856,
        placed: 753
      },
      medianCTC: {
        value: 1600000,
        confidence: 'A',
        min: 500000,
        max: 4500000,
        percentile25: 1000000,
        percentile75: 2200000
      },
      facultyRatio: {
        value: '1:15',
        confidence: 'B'
      }
    },
    totalCost4Year: 560000,
    highlights: ['Best value NIT', 'Strong core placements', 'Beautiful campus'],
    topRecruiters: ['TCS', 'Infosys', 'Microsoft', 'Amazon', 'Intel'],
    admissions: {
      exam: 'JEE Main',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 2450, closing: 4800 }, obc: { opening: 850, closing: 1650 }, sc: { opening: 420, closing: 950 }, st: { opening: 180, closing: 480 } },
          'Electronics': { general: { opening: 6500, closing: 9800 }, obc: { opening: 2200, closing: 3400 }, sc: { opening: 1100, closing: 1850 }, st: { opening: 450, closing: 920 } },
          'Mechanical': { general: { opening: 12000, closing: 18500 }, obc: { opening: 4100, closing: 6400 }, sc: { opening: 2100, closing: 3500 }, st: { opening: 850, closing: 1750 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Main 2026 Session 1', date: '2026-01-20', status: 'upcoming' },
        { event: 'JEE Main 2026 Session 2', date: '2026-04-06', status: 'upcoming' },
        { event: 'JoSAA Counselling', date: '2026-06-15', status: 'upcoming' }
      ]
    },
    about: 'NIT Tiruchirappalli is a public technical university and one of the premier engineering institutions in India. Known for its excellent academics and affordable education.',
    curriculum: {
      semesters: 8,
      credits: 170,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Digital Electronics', 'Microprocessors', 'Control Systems', 'Signals'],
      electives: ['Machine Learning', 'VLSI', 'Embedded Systems', 'Power Electronics', 'Robotics', 'IoT'],
      projects: 3,
      internshipCredits: 8,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Sports Complex', 'Swimming Pool', 'Hospital', 'Guest House', 'Auditorium', 'Research Labs'],
      clubs: ['Robotics Club', 'Coding Club', 'Electronics Club', 'Literary Club', 'Music Club', 'Dance Club', 'Photography Club'],
      festivals: ['Festember (Cultural Fest)', 'Pragyan (Tech Fest)', 'Sports Week'],
      hostelCapacity: 4500,
      canteens: 6,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.nitt.edu/'
  },
  {
    id: 'iiit-hyderabad',
    name: 'International Institute of Information Technology Hyderabad',
    shortName: 'IIIT Hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    established: 1998,
    type: 'Public-Private',
    logo: 'https://upload.wikimedia.org/wikipedia/en/b/b4/IIIT_Hyderabad_Logo.svg',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80',
    rankings: {
      nirf: 15,
      qs: 500
    },
    accreditation: ['NAAC A++'],
    programs: ['B.Tech', 'M.Tech', 'MS', 'PhD'],
    totalPrograms: 28,
    stats: {
      annualCost: {
        value: 340000,
        confidence: 'A',
        breakdown: {
          tuition: 280000,
          hostel: 25000,
          mess: 45000,
          other: 8000
        }
      },
      placementRate: {
        value: 94.5,
        confidence: 'A',
        sampleSize: 420,
        placed: 397
      },
      medianCTC: {
        value: 2300000,
        confidence: 'A',
        min: 800000,
        max: 6200000,
        percentile25: 1600000,
        percentile75: 3000000
      },
      facultyRatio: {
        value: '1:10',
        confidence: 'A'
      }
    },
    totalCost4Year: 1420000,
    highlights: ['Research-focused', 'Strong in AI/ML', 'Tech hub location'],
    topRecruiters: ['Google', 'Microsoft', 'Amazon', 'Facebook', 'Uber'],
    admissions: {
      exam: 'UGEE/JEE Main',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 95, closing: 98.5 }, note: 'Percentile-based' },
          'Electronics': { general: { opening: 92, closing: 96 }, note: 'Percentile-based' },
          'CSD (Dual)': { general: { opening: 97, closing: 99 }, note: 'Percentile-based' }
        },
        confidence: 'B',
        note: 'IIIT-H uses UGEE exam + JEE Main score'
      },
      importantDates: [
        { event: 'UGEE 2026', date: '2026-04-15', status: 'upcoming' },
        { event: 'Counselling', date: '2026-06-20', status: 'upcoming' }
      ]
    },
    about: 'IIIT Hyderabad is a research university focused on information technology. Known for its strong research output and excellent placement record in tech companies.',
    curriculum: {
      semesters: 8,
      credits: 160,
      coreSubjects: ['Discrete Mathematics', 'Data Structures', 'Algorithms', 'Computer Organization', 'Operating Systems', 'DBMS', 'Computer Networks', 'Compilers'],
      electives: ['Deep Learning', 'Computer Vision', 'NLP', 'Information Retrieval', 'Cryptography', 'Distributed Computing'],
      projects: 5,
      internshipCredits: 16,
      minorAvailable: true,
      note: 'Strong research component with mandatory thesis'
    },
    campus: {
      facilities: ['T-Hub', 'Research Labs', 'Library', 'Sports Complex', 'Health Center', 'Incubator', 'Cafeteria'],
      clubs: ['Programming Club', 'Electronics Club', 'Robotics Club', 'AI Club', 'Open Source Development', 'Literary Circle', 'Music Club'],
      festivals: ['Felicity (Tech + Cultural Fest)', 'R&D Showcase'],
      hostelCapacity: 2500,
      canteens: 4,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iiit.ac.in/'
  },
  {
    id: 'dtu',
    name: 'Delhi Technological University',
    shortName: 'DTU',
    city: 'New Delhi',
    state: 'Delhi',
    established: 1941,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/b/b4/DTU%2C_Delhi_official_logo.png',
    image: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&q=80',
    rankings: {
      nirf: 36,
      qs: 1001
    },
    accreditation: ['NAAC A+', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'MBA', 'PhD'],
    totalPrograms: 42,
    stats: {
      annualCost: {
        value: 180000,
        confidence: 'A',
        breakdown: {
          tuition: 148000,
          hostel: 12000,
          mess: 40000,
          other: 6000
        }
      },
      placementRate: {
        value: 82.0,
        confidence: 'B',
        sampleSize: 2100,
        placed: 1722
      },
      medianCTC: {
        value: 1400000,
        confidence: 'A',
        min: 400000,
        max: 4200000,
        percentile25: 800000,
        percentile75: 2000000
      },
      facultyRatio: {
        value: '1:18',
        confidence: 'B'
      }
    },
    totalCost4Year: 780000,
    highlights: ['Delhi location', 'Strong alumni', 'Affordable'],
    topRecruiters: ['Microsoft', 'Amazon', 'Samsung', 'Adobe', 'Goldman Sachs'],
    admissions: {
      exam: 'JEE Main',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 2800, closing: 5500 }, obc: { opening: 960, closing: 1900 }, sc: { opening: 470, closing: 1050 }, st: { opening: 200, closing: 520 } },
          'Software Engineering': { general: { opening: 3200, closing: 6200 }, obc: { opening: 1100, closing: 2150 }, sc: { opening: 540, closing: 1200 }, st: { opening: 225, closing: 600 } },
          'Electronics': { general: { opening: 5800, closing: 10500 }, obc: { opening: 2000, closing: 3650 }, sc: { opening: 980, closing: 2050 }, st: { opening: 410, closing: 1025 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JAC Delhi Counselling', date: '2026-06-20', status: 'upcoming' },
        { event: 'Seat Allotment', date: '2026-07-05', status: 'upcoming' }
      ]
    },
    about: 'DTU (formerly DCE) is a state university offering undergraduate and postgraduate programs in engineering. Located in Delhi, it provides excellent industry exposure.',
    curriculum: {
      semesters: 8,
      credits: 168,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Algorithms', 'Electronics', 'Digital Systems', 'Communication'],
      electives: ['Cloud Computing', 'AI/ML', 'Cybersecurity', 'IoT', 'Big Data', 'Blockchain'],
      projects: 3,
      internshipCredits: 8,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Sports Complex', 'Auditorium', 'Labs', 'Cafeteria', 'Medical Room', 'Placement Cell'],
      clubs: ['IEEE DTU', 'ACM DTU', 'Robotics Club', 'Coding Club', 'Music Society', 'Drama Club', 'E-Cell'],
      festivals: ['Engifest (Cultural Fest)', 'Invictus (Sports Fest)', 'Tech Week'],
      hostelCapacity: 2500,
      canteens: 5,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.dtu.ac.in/'
  },
  {
    id: 'iit-bombay',
    name: 'Indian Institute of Technology Bombay',
    shortName: 'IIT Bombay',
    city: 'Mumbai',
    state: 'Maharashtra',
    established: 1958,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/1/1d/IIT_Bombay_Logo.svg',
    image: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=800&q=80',
    rankings: {
      nirf: 2,
      qs: 118
    },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'M.Sc', 'MBA', 'PhD'],
    totalPrograms: 95,
    stats: {
      annualCost: {
        value: 250000,
        confidence: 'A',
        breakdown: {
          tuition: 225000,
          hostel: 18000,
          mess: 48000,
          other: 7000
        }
      },
      placementRate: {
        value: 96.5,
        confidence: 'A',
        sampleSize: 1420,
        placed: 1371
      },
      medianCTC: {
        value: 2700000,
        confidence: 'A',
        min: 900000,
        max: 7500000,
        percentile25: 1800000,
        percentile75: 3600000
      },
      facultyRatio: {
        value: '1:11',
        confidence: 'A'
      }
    },
    totalCost4Year: 1280000,
    highlights: ['#2 in India', 'E-Cell excellence', 'Mumbai location'],
    topRecruiters: ['Google', 'Microsoft', 'Apple', 'Jane Street', 'Tower Research'],
    admissions: {
      exam: 'JEE Advanced',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 1, closing: 65 }, obc: { opening: 1, closing: 25 }, sc: { opening: 1, closing: 15 }, st: { opening: 1, closing: 8 } },
          'Electrical': { general: { opening: 120, closing: 280 }, obc: { opening: 40, closing: 95 }, sc: { opening: 18, closing: 50 }, st: { opening: 8, closing: 28 } },
          'Mechanical': { general: { opening: 550, closing: 850 }, obc: { opening: 180, closing: 310 }, sc: { opening: 70, closing: 130 }, st: { opening: 30, closing: 65 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Advanced 2026', date: '2026-06-08', status: 'upcoming' },
        { event: 'Counselling Starts', date: '2026-06-25', status: 'upcoming' }
      ]
    },
    about: 'IIT Bombay is the second oldest IIT and consistently ranks among the top institutions globally. Known for its entrepreneurship culture and excellent placement record.',
    curriculum: {
      semesters: 8,
      credits: 176,
      coreSubjects: ['Linear Algebra', 'Calculus', 'Digital Logic', 'Data Structures', 'Algorithms', 'Computer Networks', 'Operating Systems', 'DBMS'],
      electives: ['Deep Learning', 'Computer Vision', 'Distributed Systems', 'Cryptography', 'VLSI Design', 'Robotics'],
      projects: 5,
      internshipCredits: 14,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Gymnasium', 'Olympic Pool', 'Hospital', 'Guest House', 'Lakeside Amphitheatre', 'Sports Complex'],
      clubs: ['E-Cell (Entrepreneurship)', 'Web & Coding Club', 'Electronics Club', 'Aeromodelling Club', 'Music Club', 'NSS', 'Mood Indigo Committee'],
      festivals: ['Techfest (Tech Fest)', 'Mood Indigo (Cultural Fest)', 'E-Summit'],
      hostelCapacity: 8500,
      canteens: 12,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iitb.ac.in/'
  },
  {
    id: 'vit-vellore',
    name: 'Vellore Institute of Technology',
    shortName: 'VIT Vellore',
    city: 'Vellore',
    state: 'Tamil Nadu',
    established: 1984,
    type: 'Private',
    logo: 'https://upload.wikimedia.org/wikipedia/en/6/6b/Vellore_Institute_of_Technology_Logo.png',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
    rankings: {
      nirf: 12,
      qs: 641
    },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'MCA', 'MBA', 'PhD'],
    totalPrograms: 78,
    stats: {
      annualCost: {
        value: 320000,
        confidence: 'A',
        breakdown: {
          tuition: 256000,
          hostel: 45000,
          mess: 55000,
          other: 10000
        }
      },
      placementRate: {
        value: 78.0,
        confidence: 'B',
        sampleSize: 8500,
        placed: 6630
      },
      medianCTC: {
        value: 850000,
        confidence: 'B',
        min: 350000,
        max: 3500000,
        percentile25: 500000,
        percentile75: 1200000
      },
      facultyRatio: {
        value: '1:20',
        confidence: 'B'
      }
    },
    totalCost4Year: 1360000,
    highlights: ['Large intake', 'Good infrastructure', 'International exposure'],
    topRecruiters: ['Cognizant', 'Infosys', 'TCS', 'Wipro', 'Capgemini'],
    admissions: {
      exam: 'VITEEE',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 1, closing: 12000 }, note: 'Rank-based' },
          'Electronics': { general: { opening: 8000, closing: 25000 }, note: 'Rank-based' },
          'Mechanical': { general: { opening: 20000, closing: 45000 }, note: 'Rank-based' }
        },
        confidence: 'B',
        note: 'VITEEE is rank-based, top ranks get CSE'
      },
      importantDates: [
        { event: 'VITEEE 2026', date: '2026-04-15', status: 'upcoming' },
        { event: 'Counselling', date: '2026-05-20', status: 'upcoming' }
      ]
    },
    about: 'VIT is a private university known for its large intake and modern infrastructure. It offers exposure to international collaborations and diverse student body.',
    curriculum: {
      semesters: 8,
      credits: 165,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'DBMS', 'Computer Networks', 'Operating Systems', 'Software Engineering'],
      electives: ['Cloud Computing', 'Big Data', 'AI/ML', 'Cybersecurity', 'Blockchain', 'IoT'],
      projects: 3,
      internshipCredits: 8,
      minorAvailable: true
    },
    campus: {
      facilities: ['Anna Auditorium', 'Technology Tower', 'Central Library', 'Sports Complex', 'Hospital', 'Food Court', 'Labs'],
      clubs: ['IEEE VIT', 'ACM VIT', 'GDSC VIT', 'MUN Society', 'Music Club', 'Dance Club', 'Drama Club'],
      festivals: ['Riviera (Cultural Fest)', 'GraVITas (Tech Fest)', 'Yantra'],
      hostelCapacity: 20000,
      canteens: 15,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://vit.ac.in/'
  },
  {
    id: 'iisc-bangalore',
    name: 'Indian Institute of Science',
    shortName: 'IISc Bangalore',
    city: 'Bangalore',
    state: 'Karnataka',
    established: 1909,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/9/93/Indian_Institute_of_Science_Logo.svg',
    image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80',
    rankings: {
      nirf: 1,
      qs: 155
    },
    accreditation: ['NAAC A++'],
    programs: ['B.S.', 'M.Tech', 'M.Sc', 'PhD'],
    totalPrograms: 45,
    stats: {
      annualCost: {
        value: 35000,
        confidence: 'A',
        breakdown: {
          tuition: 20000,
          hostel: 8000,
          mess: 30000,
          other: 5000
        }
      },
      placementRate: {
        value: 85.0,
        confidence: 'B',
        sampleSize: 120,
        placed: 102
      },
      medianCTC: {
        value: 2000000,
        confidence: 'B',
        min: 800000,
        max: 5000000,
        percentile25: 1400000,
        percentile75: 2800000
      },
      facultyRatio: {
        value: '1:6',
        confidence: 'A'
      }
    },
    totalCost4Year: 252000,
    highlights: ['#1 Research', 'Nobel connections', 'Minimal fees'],
    topRecruiters: ['Microsoft Research', 'Google', 'IBM Research', 'Intel', 'ISRO'],
    about: 'IISc is India\'s premier research institution, ranked #1 in NIRF. It focuses on research and offers the most affordable elite education in the country.',
    curriculum: {
      semesters: 8,
      credits: 160,
      coreSubjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Engineering Mechanics', 'Materials Science', 'Thermodynamics'],
      electives: ['Quantum Computing', 'Nanotechnology', 'Bioinformatics', 'Aerospace', 'Machine Learning', 'Neuroscience'],
      projects: 6,
      internshipCredits: 20,
      minorAvailable: true,
      note: 'Research-focused with mandatory thesis'
    },
    campus: {
      facilities: ['JRD Tata Memorial Library', 'Supercomputer Centre', 'National Centre for Biological Sciences', 'Gymkhana', 'Health Centre', 'Guest House'],
      clubs: ['Science Club', 'Astronomy Club', 'Robotics Club', 'Music Club', 'Literary Society', 'Photography Club'],
      festivals: ['Pravega (Science Fest)', 'Pravega Open Day', 'Alumni Meet'],
      hostelCapacity: 3500,
      canteens: 8,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iisc.ac.in/'
  },
  {
    id: 'iit-madras',
    name: 'Indian Institute of Technology Madras',
    shortName: 'IIT Madras',
    city: 'Chennai',
    state: 'Tamil Nadu',
    established: 1959,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/6/69/IIT_Madras_Logo.svg',
    image: 'https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?w=800&q=80',
    rankings: { nirf: 1, qs: 227 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'M.Sc', 'MBA', 'PhD'],
    totalPrograms: 92,
    stats: {
      annualCost: { value: 230000, confidence: 'A', breakdown: { tuition: 210000, hostel: 14000, mess: 42000, other: 6000 } },
      placementRate: { value: 97.2, confidence: 'A', sampleSize: 1180, placed: 1147 },
      medianCTC: { value: 2600000, confidence: 'A', min: 850000, max: 7200000, percentile25: 1700000, percentile75: 3400000 },
      facultyRatio: { value: '1:10', confidence: 'A' }
    },
    totalCost4Year: 1200000,
    highlights: ['#1 NIRF Engineering', 'Strong research parks', 'Industry connections'],
    topRecruiters: ['Google', 'Microsoft', 'Goldman Sachs', 'Qualcomm', 'Texas Instruments'],
    admissions: {
      exam: 'JEE Advanced',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 25, closing: 80 }, obc: { opening: 8, closing: 28 }, sc: { opening: 4, closing: 18 }, st: { opening: 2, closing: 10 } },
          'Electrical': { general: { opening: 150, closing: 320 }, obc: { opening: 48, closing: 108 }, sc: { opening: 22, closing: 55 }, st: { opening: 10, closing: 30 } },
          'Mechanical': { general: { opening: 580, closing: 920 }, obc: { opening: 190, closing: 330 }, sc: { opening: 78, closing: 140 }, st: { opening: 32, closing: 70 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Advanced 2026', date: '2026-06-08', status: 'upcoming' },
        { event: 'Counselling Starts', date: '2026-06-25', status: 'upcoming' }
      ]
    },
    about: 'IIT Madras is ranked #1 in NIRF Engineering consistently and has the largest research park in India with over 100 startups.',
    curriculum: {
      semesters: 8,
      credits: 182,
      coreSubjects: ['Engineering Mathematics', 'Physics', 'Data Structures', 'Algorithms', 'Theory of Computation', 'Computer Architecture', 'Compiler Design', 'Machine Learning'],
      electives: ['Natural Language Processing', 'Reinforcement Learning', 'Quantum Computing', 'IoT', 'Parallel Computing', 'Information Security'],
      projects: 4,
      internshipCredits: 12,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Research Park', 'Sports Complex', 'SAC', 'Health Center', 'Guest House', 'Deer Park'],
      clubs: ['CFI (Centre for Innovation)', 'Programming Club', 'Astronomy Club', 'Robotics Club', 'Music Club', 'Dramatics Club', 'E-Cell'],
      festivals: ['Shaastra (Tech Fest)', 'Saarang (Cultural Fest)', 'Sports Fest'],
      hostelCapacity: 7500,
      canteens: 10,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iitm.ac.in/'
  },
  {
    id: 'iit-kanpur',
    name: 'Indian Institute of Technology Kanpur',
    shortName: 'IIT Kanpur',
    city: 'Kanpur',
    state: 'Uttar Pradesh',
    established: 1959,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/a/a3/IIT_Kanpur_Logo.svg',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
    rankings: { nirf: 4, qs: 264 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'M.Sc', 'MBA', 'PhD'],
    totalPrograms: 88,
    stats: {
      annualCost: { value: 235000, confidence: 'A', breakdown: { tuition: 215000, hostel: 15000, mess: 40000, other: 5000 } },
      placementRate: { value: 93.8, confidence: 'A', sampleSize: 920, placed: 863 },
      medianCTC: { value: 2350000, confidence: 'A', min: 780000, max: 6500000, percentile25: 1550000, percentile75: 3100000 },
      facultyRatio: { value: '1:11', confidence: 'A' }
    },
    totalCost4Year: 1220000,
    highlights: ['Innovation hub', 'Strong aerospace', 'Computer science pioneer'],
    topRecruiters: ['Google', 'Microsoft', 'Amazon', 'Nvidia', 'AMD'],
    admissions: {
      exam: 'JEE Advanced',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 85, closing: 150 }, obc: { opening: 28, closing: 52 }, sc: { opening: 12, closing: 28 }, st: { opening: 5, closing: 15 } },
          'Electrical': { general: { opening: 280, closing: 450 }, obc: { opening: 92, closing: 155 }, sc: { opening: 42, closing: 78 }, st: { opening: 18, closing: 42 } },
          'Aerospace': { general: { opening: 350, closing: 520 }, obc: { opening: 115, closing: 180 }, sc: { opening: 52, closing: 92 }, st: { opening: 22, closing: 50 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Advanced 2026', date: '2026-06-08', status: 'upcoming' },
        { event: 'Counselling Starts', date: '2026-06-25', status: 'upcoming' }
      ]
    },
    about: 'IIT Kanpur pioneered computer science education in India and is known for its innovative research culture and strong industry connections.',
    curriculum: {
      semesters: 8,
      credits: 178,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Algorithms', 'Computer Architecture', 'Operating Systems', 'Compilers'],
      electives: ['Artificial Intelligence', 'Machine Learning', 'Parallel Computing', 'Network Security', 'VLSI Design', 'Quantum Computing'],
      projects: 4,
      internshipCredits: 12,
      minorAvailable: true
    },
    campus: {
      facilities: ['P.K. Kelkar Library', 'Sports Complex', 'Swimming Pool', 'Hospital', 'Airstrip', 'Golf Course', 'Guest Houses'],
      clubs: ['Programming Club', 'Electronics Club', 'Aeromodelling Club', 'Astronomy Club', 'Robotics Club', 'Music Club', 'Drama Club'],
      festivals: ['Antaragni (Cultural Fest)', 'Techkriti (Tech Fest)', 'Udghosh (Sports Fest)'],
      hostelCapacity: 6500,
      canteens: 10,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iitk.ac.in/'
  },
  {
    id: 'iit-kharagpur',
    name: 'Indian Institute of Technology Kharagpur',
    shortName: 'IIT Kharagpur',
    city: 'Kharagpur',
    state: 'West Bengal',
    established: 1951,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/1/1c/IIT_Kharagpur_Logo.svg',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
    rankings: { nirf: 5, qs: 271 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'MBBS', 'LLB', 'MBA', 'PhD'],
    totalPrograms: 126,
    stats: {
      annualCost: { value: 225000, confidence: 'A', breakdown: { tuition: 200000, hostel: 16000, mess: 38000, other: 6000 } },
      placementRate: { value: 91.5, confidence: 'A', sampleSize: 1850, placed: 1693 },
      medianCTC: { value: 2200000, confidence: 'A', min: 750000, max: 6000000, percentile25: 1450000, percentile75: 2900000 },
      facultyRatio: { value: '1:13', confidence: 'B' }
    },
    totalCost4Year: 1180000,
    highlights: ['Oldest IIT', 'Largest campus', 'Diverse programs'],
    topRecruiters: ['Google', 'Microsoft', 'JPMorgan', 'Schlumberger', 'ONGC'],
    admissions: {
      exam: 'JEE Advanced',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 95, closing: 165 }, obc: { opening: 32, closing: 58 }, sc: { opening: 15, closing: 32 }, st: { opening: 6, closing: 18 } },
          'Electrical': { general: { opening: 310, closing: 520 }, obc: { opening: 105, closing: 180 }, sc: { opening: 48, closing: 88 }, st: { opening: 20, closing: 48 } },
          'Architecture': { general: { opening: 180, closing: 350 }, obc: { opening: 58, closing: 120 }, sc: { opening: 28, closing: 62 }, st: { opening: 12, closing: 32 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Advanced 2026', date: '2026-06-08', status: 'upcoming' },
        { event: 'Counselling Starts', date: '2026-06-25', status: 'upcoming' }
      ]
    },
    about: 'IIT Kharagpur is the first and one of the oldest IITs. With the largest campus, it offers diverse programs including law and medicine.',
    curriculum: {
      semesters: 8,
      credits: 180,
      coreSubjects: ['Mathematics', 'Physics', 'Chemistry', 'Programming', 'Electrical Sciences', 'Mechanics', 'Thermodynamics', 'Materials Science'],
      electives: ['Machine Learning', 'Biotechnology', 'Ocean Engineering', 'Mining', 'Agricultural Engineering', 'Architecture'],
      projects: 4,
      internshipCredits: 10,
      minorAvailable: true
    },
    campus: {
      facilities: ['Vikramshila Library', 'Sports Complex', 'Hospital', 'Technology Market', 'Aquatics Center', 'Netaji Auditorium', 'Guest House'],
      clubs: ['Kshitij Committee', 'Spring Fest Committee', 'Robotics Club', 'Aerodynamics Club', 'Music Club', 'Literary Society', 'Entrepreneurship Cell'],
      festivals: ['Kshitij (Tech Fest)', 'Spring Fest (Cultural Fest)', 'Illumination'],
      hostelCapacity: 10000,
      canteens: 15,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iitkgp.ac.in/'
  },
  {
    id: 'nit-warangal',
    name: 'National Institute of Technology Warangal',
    shortName: 'NIT Warangal',
    city: 'Warangal',
    state: 'Telangana',
    established: 1959,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/8/8a/NIT_Trichy_logo.svg',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80',
    rankings: { nirf: 8, qs: 701 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'MCA', 'MBA', 'PhD'],
    totalPrograms: 48,
    stats: {
      annualCost: { value: 110000, confidence: 'A', breakdown: { tuition: 70000, hostel: 18000, mess: 32000, other: 6000 } },
      placementRate: { value: 86.0, confidence: 'A', sampleSize: 780, placed: 671 },
      medianCTC: { value: 1450000, confidence: 'A', min: 480000, max: 4200000, percentile25: 950000, percentile75: 2000000 },
      facultyRatio: { value: '1:14', confidence: 'B' }
    },
    totalCost4Year: 504000,
    highlights: ['Strong ECE branch', 'Affordable', 'Good placements'],
    topRecruiters: ['Microsoft', 'Amazon', 'Google', 'Qualcomm', 'Intel'],
    admissions: {
      exam: 'JEE Main',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 3200, closing: 5500 }, obc: { opening: 1100, closing: 1950 }, sc: { opening: 550, closing: 1100 }, st: { opening: 220, closing: 550 } },
          'Electronics': { general: { opening: 7200, closing: 10800 }, obc: { opening: 2500, closing: 3800 }, sc: { opening: 1250, closing: 2100 }, st: { opening: 520, closing: 1050 } },
          'Electrical': { general: { opening: 9500, closing: 14200 }, obc: { opening: 3300, closing: 5000 }, sc: { opening: 1650, closing: 2750 }, st: { opening: 680, closing: 1380 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Main 2026 Session 1', date: '2026-01-20', status: 'upcoming' },
        { event: 'JoSAA Counselling', date: '2026-06-15', status: 'upcoming' }
      ]
    },
    about: 'NIT Warangal is one of the top NITs known for its strong electronics and electrical engineering programs.',
    curriculum: {
      semesters: 8,
      credits: 170,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Digital Electronics', 'Signals', 'Control Systems', 'Power Systems'],
      electives: ['VLSI', 'Embedded Systems', 'Machine Learning', 'Power Electronics', 'Communication Systems', 'Antenna Design'],
      projects: 3,
      internshipCredits: 8,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Sports Complex', 'Hospital', 'Labs', 'Auditorium', 'Guest House', 'Incubation Center'],
      clubs: ['IEEE NITW', 'CSI NITW', 'Robotics Club', 'Electronics Club', 'Music Club', 'Dance Club', 'Photography Club'],
      festivals: ['Technozion (Tech Fest)', 'Spring Spree (Cultural Fest)', 'Sports Week'],
      hostelCapacity: 4000,
      canteens: 6,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.nitw.ac.in/'
  },
  {
    id: 'nsut',
    name: 'Netaji Subhas University of Technology',
    shortName: 'NSUT',
    city: 'New Delhi',
    state: 'Delhi',
    established: 1983,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/b/b4/DTU%2C_Delhi_official_logo.png',
    image: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&q=80',
    rankings: { nirf: 45, qs: null },
    accreditation: ['NAAC A+', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'MBA', 'PhD'],
    totalPrograms: 38,
    stats: {
      annualCost: { value: 165000, confidence: 'A', breakdown: { tuition: 135000, hostel: 10000, mess: 38000, other: 5000 } },
      placementRate: { value: 80.0, confidence: 'B', sampleSize: 1800, placed: 1440 },
      medianCTC: { value: 1300000, confidence: 'A', min: 380000, max: 3800000, percentile25: 750000, percentile75: 1800000 },
      facultyRatio: { value: '1:20', confidence: 'B' }
    },
    totalCost4Year: 720000,
    highlights: ['Delhi location', 'Affordable fees', 'Growing reputation'],
    topRecruiters: ['Amazon', 'Microsoft', 'Samsung', 'Paytm', 'Zomato'],
    about: 'NSUT (formerly NSIT) is a state university in Delhi known for affordable education and good placement opportunities.',
    curriculum: {
      semesters: 8,
      credits: 166,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Algorithms', 'Computer Networks', 'Operating Systems', 'DBMS'],
      electives: ['Machine Learning', 'Deep Learning', 'IoT', 'Cloud Computing', 'Information Security', 'Mobile Computing'],
      projects: 3,
      internshipCredits: 8,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Labs', 'Auditorium', 'Sports Complex', 'Cafeteria', 'Medical Room'],
      clubs: ['IEEE NSUT', 'IOSD', 'Algorithm Club', 'Robotics Club', 'Music Society', 'Drama Club'],
      festivals: ['Moksha (Cultural Fest)', 'Tech Week', 'Sports Week'],
      hostelCapacity: 1800,
      canteens: 4,
      wifi: true,
      gym: true
    },
    officialWebsite: 'http://nsut.ac.in/'
  },
  {
    id: 'jadavpur',
    name: 'Jadavpur University',
    shortName: 'Jadavpur University',
    city: 'Kolkata',
    state: 'West Bengal',
    established: 1955,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Jadavpur_University_Logo.svg/1200px-Jadavpur_University_Logo.svg.png',
    image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80',
    rankings: { nirf: 17, qs: 601 },
    accreditation: ['NAAC A', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'M.Sc', 'MBA', 'PhD'],
    totalPrograms: 62,
    stats: {
      annualCost: { value: 45000, confidence: 'A', breakdown: { tuition: 25000, hostel: 8000, mess: 25000, other: 4000 } },
      placementRate: { value: 75.0, confidence: 'B', sampleSize: 920, placed: 690 },
      medianCTC: { value: 1100000, confidence: 'B', min: 350000, max: 3200000, percentile25: 650000, percentile75: 1500000 },
      facultyRatio: { value: '1:16', confidence: 'B' }
    },
    totalCost4Year: 248000,
    highlights: ['Ultra affordable', 'Strong engineering', 'Research culture'],
    topRecruiters: ['TCS', 'Infosys', 'Cognizant', 'Amazon', 'Google'],
    about: 'Jadavpur University offers one of the most affordable quality engineering educations in India with strong research culture.',
    curriculum: {
      semesters: 8,
      credits: 168,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Electronics', 'Electrical Machines', 'Control Systems', 'Power Systems'],
      electives: ['Renewable Energy', 'VLSI', 'Machine Learning', 'Embedded Systems', 'Signal Processing', 'Power Electronics'],
      projects: 3,
      internshipCredits: 6,
      minorAvailable: false
    },
    campus: {
      facilities: ['Central Library', 'Labs', 'Sports Complex', 'Health Centre', 'Auditorium', 'Canteens'],
      clubs: ['Electronics Club', 'Mechanical Club', 'Literary Society', 'Music Club', 'Drama Club', 'Photography Club'],
      festivals: ['Carpe Diem (Tech Fest)', 'Cultural Fest', 'Sports Week'],
      hostelCapacity: 2000,
      canteens: 5,
      wifi: true,
      gym: false
    },
    officialWebsite: 'http://www.jaduniv.edu.in/'
  },
  {
    id: 'srm',
    name: 'SRM Institute of Science and Technology',
    shortName: 'SRM Chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    established: 1985,
    type: 'Private',
    logo: 'https://upload.wikimedia.org/wikipedia/en/6/6b/Vellore_Institute_of_Technology_Logo.png',
    image: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=800&q=80',
    rankings: { nirf: 19, qs: 801 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'MBBS', 'MBA', 'PhD'],
    totalPrograms: 85,
    stats: {
      annualCost: { value: 350000, confidence: 'A', breakdown: { tuition: 285000, hostel: 40000, mess: 50000, other: 12000 } },
      placementRate: { value: 76.0, confidence: 'B', sampleSize: 7200, placed: 5472 },
      medianCTC: { value: 780000, confidence: 'B', min: 320000, max: 3200000, percentile25: 480000, percentile75: 1100000 },
      facultyRatio: { value: '1:22', confidence: 'B' }
    },
    totalCost4Year: 1480000,
    highlights: ['International partnerships', 'Good infrastructure', 'Medical programs'],
    topRecruiters: ['TCS', 'Infosys', 'Wipro', 'Cognizant', 'HCL'],
    about: 'SRM is a large private university with international partnerships and diverse programs including medicine.',
    curriculum: {
      semesters: 8,
      credits: 164,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'DBMS', 'Computer Networks', 'Software Engineering', 'Web Technologies'],
      electives: ['AI/ML', 'Data Science', 'Cloud Computing', 'Cybersecurity', 'Mobile App Development', 'Game Development'],
      projects: 3,
      internshipCredits: 6,
      minorAvailable: true
    },
    campus: {
      facilities: ['TP Ganesan Auditorium', 'Central Library', 'Sports Complex', 'Hospital', 'Food Courts', 'Labs', 'Innovation Center'],
      clubs: ['IEEE SRM', 'ACM SRM', 'GDSC SRM', 'Next Tech Lab', 'Music Club', 'Dance Club'],
      festivals: ['Milan (Cultural Fest)', 'Tech Expo', 'Sports Fest'],
      hostelCapacity: 18000,
      canteens: 12,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.srmist.edu.in/'
  },
  {
    id: 'manipal',
    name: 'Manipal Institute of Technology',
    shortName: 'MIT Manipal',
    city: 'Manipal',
    state: 'Karnataka',
    established: 1957,
    type: 'Private',
    logo: 'https://upload.wikimedia.org/wikipedia/en/d/d3/BITS_Pilani-Logo.svg',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
    rankings: { nirf: 72, qs: 701 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'MCA', 'PhD'],
    totalPrograms: 52,
    stats: {
      annualCost: { value: 420000, confidence: 'A', breakdown: { tuition: 350000, hostel: 42000, mess: 52000, other: 12000 } },
      placementRate: { value: 82.0, confidence: 'B', sampleSize: 2400, placed: 1968 },
      medianCTC: { value: 950000, confidence: 'B', min: 380000, max: 2800000, percentile25: 580000, percentile75: 1350000 },
      facultyRatio: { value: '1:18', confidence: 'B' }
    },
    totalCost4Year: 1760000,
    highlights: ['Beautiful campus', 'Strong alumni', 'International exposure'],
    topRecruiters: ['Oracle', 'Samsung', 'Microsoft', 'Goldman Sachs', 'Cisco'],
    about: 'MIT Manipal is known for its beautiful campus, strong alumni network, and quality education with industry exposure.',
    curriculum: {
      semesters: 8,
      credits: 172,
      coreSubjects: ['Calculus', 'Physics', 'Chemistry', 'Programming', 'Data Structures', 'Electronics', 'Microprocessors', 'Control Systems'],
      electives: ['Machine Learning', 'VLSI Design', 'Robotics', 'Biotechnology', 'Mechatronics', 'Automobile Engineering'],
      projects: 4,
      internshipCredits: 10,
      minorAvailable: true
    },
    campus: {
      facilities: ['KMC Hospital', 'Innovation Centre', 'Central Library', 'Sports Complex', 'Swimming Pool', 'Food Courts', 'Marena'],
      clubs: ['IEEE Manipal', 'ACM Manipal', 'TechTatva Team', 'IECSE', 'Music Club', 'Dance Club', 'Astronomy Club'],
      festivals: ['TechTatva (Tech Fest)', 'Revels (Cultural Fest)', 'UTSAV'],
      hostelCapacity: 6000,
      canteens: 10,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.manipal.edu/mit.html'
  },
  {
    id: 'coep',
    name: 'College of Engineering Pune',
    shortName: 'COEP',
    city: 'Pune',
    state: 'Maharashtra',
    established: 1854,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/1/1d/IIT_Bombay_Logo.svg',
    image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80',
    rankings: { nirf: 62, qs: null },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'PhD'],
    totalPrograms: 28,
    stats: {
      annualCost: { value: 95000, confidence: 'A', breakdown: { tuition: 55000, hostel: 15000, mess: 35000, other: 5000 } },
      placementRate: { value: 85.0, confidence: 'A', sampleSize: 680, placed: 578 },
      medianCTC: { value: 1200000, confidence: 'A', min: 450000, max: 3500000, percentile25: 750000, percentile75: 1700000 },
      facultyRatio: { value: '1:15', confidence: 'B' }
    },
    totalCost4Year: 420000,
    highlights: ['Oldest engineering college', 'Pune IT hub', 'Strong alumni'],
    topRecruiters: ['Persistent', 'TCS', 'Infosys', 'Mercedes-Benz', 'Nvidia'],
    about: 'COEP is one of Asia\'s oldest engineering colleges, located in the IT hub of Pune with excellent industry connections.',
    curriculum: {
      semesters: 8,
      credits: 172,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Algorithms', 'Computer Networks', 'Operating Systems', 'DBMS'],
      electives: ['Machine Learning', 'Cloud Computing', 'Cybersecurity', 'IoT', 'Embedded Systems', 'Robotics'],
      projects: 4,
      internshipCredits: 8,
      minorAvailable: true
    },
    campus: {
      facilities: ['Heritage Building', 'Central Library', 'Labs', 'Sports Complex', 'Auditorium', 'Museum', 'Health Centre'],
      clubs: ['IEEE COEP', 'CESA', 'Robotics Club', 'Automotive Club', 'Music Club', 'Drama Club'],
      festivals: ['MindSpark (Tech Fest)', 'Zest (Cultural Fest)', 'Sports Week'],
      hostelCapacity: 1500,
      canteens: 4,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.coep.org.in/'
  },
  {
    id: 'rvce',
    name: 'RV College of Engineering',
    shortName: 'RVCE',
    city: 'Bangalore',
    state: 'Karnataka',
    established: 1963,
    type: 'Private',
    logo: 'https://upload.wikimedia.org/wikipedia/en/9/93/Indian_Institute_of_Science_Logo.svg',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80',
    rankings: { nirf: 79, qs: null },
    accreditation: ['NAAC A+', 'NBA'],
    programs: ['B.E.', 'M.Tech', 'MCA', 'PhD'],
    totalPrograms: 35,
    stats: {
      annualCost: { value: 280000, confidence: 'A', breakdown: { tuition: 220000, hostel: 30000, mess: 45000, other: 8000 } },
      placementRate: { value: 88.0, confidence: 'A', sampleSize: 1100, placed: 968 },
      medianCTC: { value: 1080000, confidence: 'A', min: 400000, max: 3000000, percentile25: 680000, percentile75: 1450000 },
      facultyRatio: { value: '1:17', confidence: 'B' }
    },
    totalCost4Year: 1180000,
    highlights: ['Bangalore location', 'Top VTU college', 'Good placements'],
    topRecruiters: ['Samsung', 'Oracle', 'Amazon', 'Cisco', 'VMware'],
    about: 'RVCE is one of the top VTU-affiliated colleges, located in Bangalore\'s tech hub with excellent placement opportunities.',
    curriculum: {
      semesters: 8,
      credits: 168,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Electronics', 'Computer Networks', 'DBMS', 'Operating Systems'],
      electives: ['Machine Learning', 'Cloud Computing', 'IoT', 'Cybersecurity', 'Mobile Computing', 'Big Data'],
      projects: 3,
      internshipCredits: 8,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Labs', 'Sports Complex', 'Auditorium', 'Cafeteria', 'Health Centre'],
      clubs: ['IEEE RVCE', 'CSI RVCE', 'Robotics Club', 'Coding Club', 'Music Club', 'Dance Club'],
      festivals: ['8th Mile (Tech + Cultural Fest)', 'Sports Day'],
      hostelCapacity: 1500,
      canteens: 4,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.rvce.edu.in/'
  },
  {
    id: 'pec',
    name: 'Punjab Engineering College',
    shortName: 'PEC Chandigarh',
    city: 'Chandigarh',
    state: 'Punjab',
    established: 1921,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/a/a3/IIT_Kanpur_Logo.svg',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
    rankings: { nirf: 48, qs: null },
    accreditation: ['NAAC A', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'PhD'],
    totalPrograms: 32,
    stats: {
      annualCost: { value: 130000, confidence: 'A', breakdown: { tuition: 85000, hostel: 18000, mess: 38000, other: 6000 } },
      placementRate: { value: 80.0, confidence: 'B', sampleSize: 620, placed: 496 },
      medianCTC: { value: 1150000, confidence: 'A', min: 420000, max: 3200000, percentile25: 700000, percentile75: 1600000 },
      facultyRatio: { value: '1:16', confidence: 'B' }
    },
    totalCost4Year: 580000,
    highlights: ['Deemed university', 'Beautiful city', 'Historic institution'],
    topRecruiters: ['Infosys', 'TCS', 'Wipro', 'Adobe', 'Microsoft'],
    about: 'PEC is a deemed university in the planned city of Chandigarh, offering quality engineering education at affordable rates.',
    curriculum: {
      semesters: 8,
      credits: 170,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Electronics', 'Electrical Machines', 'Control Systems', 'Power Systems', 'Signals'],
      electives: ['Renewable Energy', 'VLSI', 'Machine Learning', 'Power Electronics', 'Embedded Systems', 'IoT'],
      projects: 3,
      internshipCredits: 6,
      minorAvailable: false
    },
    campus: {
      facilities: ['Central Library', 'Labs', 'Sports Complex', 'Auditorium', 'Health Centre', 'Guest House'],
      clubs: ['IEEE PEC', 'ACM PEC', 'Robotics Club', 'Coding Club', 'Music Club', 'Drama Club'],
      festivals: ['Pecfest (Cultural Fest)', 'Tech Fest', 'Sports Week'],
      hostelCapacity: 2200,
      canteens: 5,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://pec.ac.in/'
  },
  {
    id: 'thapar',
    name: 'Thapar Institute of Engineering and Technology',
    shortName: 'Thapar University',
    city: 'Patiala',
    state: 'Punjab',
    established: 1956,
    type: 'Private',
    logo: 'https://upload.wikimedia.org/wikipedia/en/d/d3/BITS_Pilani-Logo.svg',
    image: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&q=80',
    rankings: { nirf: 32, qs: 551 },
    accreditation: ['NAAC A+', 'NBA'],
    programs: ['B.E.', 'M.E.', 'MBA', 'PhD'],
    totalPrograms: 42,
    stats: {
      annualCost: { value: 310000, confidence: 'A', breakdown: { tuition: 250000, hostel: 32000, mess: 48000, other: 8000 } },
      placementRate: { value: 85.0, confidence: 'A', sampleSize: 980, placed: 833 },
      medianCTC: { value: 1250000, confidence: 'A', min: 450000, max: 3500000, percentile25: 780000, percentile75: 1750000 },
      facultyRatio: { value: '1:14', confidence: 'B' }
    },
    totalCost4Year: 1300000,
    highlights: ['Strong industry ties', 'Good research', 'North India hub'],
    topRecruiters: ['Amazon', 'Microsoft', 'Samsung', 'TCS', 'Infosys'],
    about: 'Thapar is a premier private engineering institution in North India known for its industry connections and research.',
    curriculum: {
      semesters: 8,
      credits: 170,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Electronics', 'Computer Networks', 'DBMS', 'Operating Systems'],
      electives: ['Machine Learning', 'Cloud Computing', 'IoT', 'Cybersecurity', 'Big Data', 'Blockchain'],
      projects: 4,
      internshipCredits: 10,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Labs', 'Sports Complex', 'Auditorium', 'Health Centre', 'Guest House'],
      clubs: ['IEEE Thapar', 'ACM Thapar', 'Robotics Club', 'Coding Club', 'Music Society', 'Drama Club'],
      festivals: ['Persona (Cultural Fest)', 'Virtuoso (Tech Fest)', 'Sports Week'],
      hostelCapacity: 5000,
      canteens: 8,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.thapar.edu/'
  },
  {
    id: 'iit-roorkee',
    name: 'Indian Institute of Technology Roorkee',
    shortName: 'IIT Roorkee',
    city: 'Roorkee',
    state: 'Uttarakhand',
    established: 1847,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/a/a3/IIT_Kanpur_Logo.svg',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
    rankings: { nirf: 6, qs: 369 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'M.Arch', 'MBA', 'PhD'],
    totalPrograms: 82,
    stats: {
      annualCost: { value: 220000, confidence: 'A', breakdown: { tuition: 200000, hostel: 14000, mess: 40000, other: 6000 } },
      placementRate: { value: 90.5, confidence: 'A', sampleSize: 1150, placed: 1041 },
      medianCTC: { value: 2100000, confidence: 'A', min: 720000, max: 5800000, percentile25: 1400000, percentile75: 2800000 },
      facultyRatio: { value: '1:12', confidence: 'A' }
    },
    totalCost4Year: 1160000,
    highlights: ['Oldest technical institution (1847)', 'Strong civil engineering', 'Beautiful campus'],
    topRecruiters: ['Google', 'Microsoft', 'Goldman Sachs', 'L&T', 'ONGC'],
    admissions: {
      exam: 'JEE Advanced',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 105, closing: 180 }, obc: { opening: 35, closing: 62 }, sc: { opening: 16, closing: 35 }, st: { opening: 7, closing: 20 } },
          'Electrical': { general: { opening: 340, closing: 550 }, obc: { opening: 115, closing: 190 }, sc: { opening: 52, closing: 95 }, st: { opening: 22, closing: 52 } },
          'Civil': { general: { opening: 1200, closing: 1850 }, obc: { opening: 400, closing: 650 }, sc: { opening: 180, closing: 320 }, st: { opening: 75, closing: 160 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Advanced 2026', date: '2026-06-08', status: 'upcoming' },
        { event: 'Counselling Starts', date: '2026-06-25', status: 'upcoming' }
      ]
    },
    about: 'IIT Roorkee is the oldest technical institution in Asia, originally founded as Roorkee College in 1847. Known for civil and architectural engineering.',
    curriculum: {
      semesters: 8,
      credits: 175,
      coreSubjects: ['Mathematics', 'Physics', 'Engineering Drawing', 'Mechanics', 'Civil Engineering', 'Surveying', 'Structural Analysis', 'Geotechnics'],
      electives: ['Earthquake Engineering', 'Water Resources', 'Transportation', 'Environmental Engineering', 'Remote Sensing', 'Hydrology'],
      projects: 4,
      internshipCredits: 10,
      minorAvailable: true
    },
    campus: {
      facilities: ['Mahatma Gandhi Central Library', 'Sports Complex', 'Hospital', 'Guest House', 'Convocation Hall', 'TIDES Incubator', 'Innovation Hub'],
      clubs: ['Thomso Committee', 'Cognizance Committee', 'SDSLabs', 'IMG', 'Robotics Club', 'Music Club', 'Drama Club'],
      festivals: ['Thomso (Cultural Fest)', 'Cognizance (Tech Fest)', 'Sports Fest'],
      hostelCapacity: 6000,
      canteens: 8,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iitr.ac.in/'
  },
  {
    id: 'iit-guwahati',
    name: 'Indian Institute of Technology Guwahati',
    shortName: 'IIT Guwahati',
    city: 'Guwahati',
    state: 'Assam',
    established: 1994,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/a/a3/IIT_Kanpur_Logo.svg',
    image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80',
    rankings: { nirf: 7, qs: 384 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'M.Des', 'PhD'],
    totalPrograms: 58,
    stats: {
      annualCost: { value: 215000, confidence: 'A', breakdown: { tuition: 195000, hostel: 12000, mess: 38000, other: 5000 } },
      placementRate: { value: 89.2, confidence: 'A', sampleSize: 890, placed: 794 },
      medianCTC: { value: 1950000, confidence: 'A', min: 680000, max: 5200000, percentile25: 1300000, percentile75: 2650000 },
      facultyRatio: { value: '1:11', confidence: 'A' }
    },
    totalCost4Year: 1100000,
    highlights: ['Brahmaputra campus', 'Strong design program', 'Northeast hub'],
    topRecruiters: ['Microsoft', 'Google', 'Amazon', 'Flipkart', 'Oil India'],
    admissions: {
      exam: 'JEE Advanced',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 120, closing: 200 }, obc: { opening: 40, closing: 70 }, sc: { opening: 18, closing: 40 }, st: { opening: 8, closing: 22 } },
          'Electronics': { general: { opening: 380, closing: 620 }, obc: { opening: 128, closing: 215 }, sc: { opening: 58, closing: 108 }, st: { opening: 25, closing: 58 } },
          'Design': { general: { opening: 250, closing: 420 }, obc: { opening: 82, closing: 145 }, sc: { opening: 38, closing: 72 }, st: { opening: 16, closing: 38 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Advanced 2026', date: '2026-06-08', status: 'upcoming' },
        { event: 'Counselling Starts', date: '2026-06-25', status: 'upcoming' }
      ]
    },
    about: 'IIT Guwahati has a beautiful campus on the Brahmaputra river bank and is a hub for education in Northeast India.',
    curriculum: {
      semesters: 8,
      credits: 172,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Algorithms', 'Electronics', 'Design Thinking', 'Mechanics'],
      electives: ['Human Computer Interaction', 'Industrial Design', 'UX Research', 'Bioinformatics', 'Energy Systems', 'Rural Technology'],
      projects: 4,
      internshipCredits: 12,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Sports Complex', 'Lake', 'Hospital', 'Guest House', 'Brahmaputra Hostels', 'Design Center'],
      clubs: ['Alcheringa Committee', 'Techniche Committee', 'Coding Club', 'Design Club', 'Music Club', 'Dance Club', 'Adventure Club'],
      festivals: ['Alcheringa (Cultural Fest)', 'Techniche (Tech Fest)', 'Udgam (E-Summit)'],
      hostelCapacity: 5000,
      canteens: 8,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iitg.ac.in/'
  },
  {
    id: 'nit-surathkal',
    name: 'National Institute of Technology Karnataka',
    shortName: 'NIT Surathkal',
    city: 'Surathkal',
    state: 'Karnataka',
    established: 1960,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/8/8a/NIT_Trichy_logo.svg',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80',
    rankings: { nirf: 10, qs: 651 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'MCA', 'MBA', 'PhD'],
    totalPrograms: 46,
    stats: {
      annualCost: { value: 125000, confidence: 'A', breakdown: { tuition: 80000, hostel: 22000, mess: 36000, other: 7000 } },
      placementRate: { value: 92.0, confidence: 'A', sampleSize: 820, placed: 754 },
      medianCTC: { value: 1750000, confidence: 'A', min: 600000, max: 4800000, percentile25: 1150000, percentile75: 2400000 },
      facultyRatio: { value: '1:13', confidence: 'B' }
    },
    totalCost4Year: 580000,
    highlights: ['Beach campus', 'Top 3 NIT', 'Strong CS placements'],
    topRecruiters: ['Google', 'Microsoft', 'Amazon', 'Uber', 'Flipkart'],
    admissions: {
      exam: 'JEE Main',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 1800, closing: 3500 }, obc: { opening: 620, closing: 1200 }, sc: { opening: 310, closing: 700 }, st: { opening: 130, closing: 350 } },
          'Electronics': { general: { opening: 5200, closing: 8000 }, obc: { opening: 1800, closing: 2800 }, sc: { opening: 880, closing: 1500 }, st: { opening: 370, closing: 750 } },
          'Mechanical': { general: { opening: 10500, closing: 16000 }, obc: { opening: 3600, closing: 5600 }, sc: { opening: 1800, closing: 3000 }, st: { opening: 740, closing: 1500 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Main 2026 Session 1', date: '2026-01-20', status: 'upcoming' },
        { event: 'JoSAA Counselling', date: '2026-06-15', status: 'upcoming' }
      ]
    },
    about: 'NIT Karnataka (Surathkal) is consistently ranked among the top 3 NITs with excellent placements and a beautiful beachside campus.',
    curriculum: {
      semesters: 8,
      credits: 172,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Algorithms', 'Computer Networks', 'Operating Systems', 'DBMS'],
      electives: ['Machine Learning', 'Cloud Computing', 'Computer Vision', 'Information Security', 'Distributed Systems', 'High Performance Computing'],
      projects: 4,
      internshipCredits: 10,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Beach Access', 'Sports Complex', 'Swimming Pool', 'Hospital', 'Guest House', 'Innovation Center'],
      clubs: ['IEEE NITK', 'ACM NITK', 'Web Enthusiasts Club', 'IECSE', 'Music Club', 'Dance Club', 'Adventure Club'],
      festivals: ['Engineer (Tech + Cultural Fest)', 'Incident', 'Sports Week'],
      hostelCapacity: 4200,
      canteens: 6,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.nitk.ac.in/'
  },
  {
    id: 'nit-calicut',
    name: 'National Institute of Technology Calicut',
    shortName: 'NIT Calicut',
    city: 'Kozhikode',
    state: 'Kerala',
    established: 1961,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/8/8a/NIT_Trichy_logo.svg',
    image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&q=80',
    rankings: { nirf: 11, qs: 701 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'MCA', 'MBA', 'PhD'],
    totalPrograms: 44,
    stats: {
      annualCost: { value: 115000, confidence: 'A', breakdown: { tuition: 72000, hostel: 20000, mess: 34000, other: 6000 } },
      placementRate: { value: 87.5, confidence: 'A', sampleSize: 780, placed: 683 },
      medianCTC: { value: 1550000, confidence: 'A', min: 520000, max: 4400000, percentile25: 1000000, percentile75: 2150000 },
      facultyRatio: { value: '1:14', confidence: 'B' }
    },
    totalCost4Year: 520000,
    highlights: ['Kerala location', 'Serene campus', 'Strong architecture'],
    topRecruiters: ['TCS', 'Infosys', 'Oracle', 'Samsung', 'Qualcomm'],
    admissions: {
      exam: 'JEE Main',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 4200, closing: 7800 }, obc: { opening: 1450, closing: 2700 }, sc: { opening: 710, closing: 1520 }, st: { opening: 300, closing: 760 } },
          'Electronics': { general: { opening: 8500, closing: 14000 }, obc: { opening: 2950, closing: 4880 }, sc: { opening: 1440, closing: 2720 }, st: { opening: 605, closing: 1360 } },
          'Architecture': { general: { opening: 15000, closing: 25000 }, obc: { opening: 5230, closing: 8720 }, sc: { opening: 2550, closing: 4860 }, st: { opening: 1075, closing: 2430 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Main 2026 Session 1', date: '2026-01-20', status: 'upcoming' },
        { event: 'JoSAA Counselling', date: '2026-06-15', status: 'upcoming' }
      ]
    },
    about: 'NIT Calicut offers quality technical education in the serene environment of Kerala with excellent facilities and placement record.',
    curriculum: {
      semesters: 8,
      credits: 170,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Electronics', 'Signals', 'Control Systems', 'Architecture'],
      electives: ['Machine Learning', 'VLSI', 'Embedded Systems', 'Renewable Energy', 'Building Design', 'Urban Planning'],
      projects: 3,
      internshipCredits: 8,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Sports Complex', 'Swimming Pool', 'Health Centre', 'Auditorium', 'Guest House'],
      clubs: ['IEEE NITC', 'FOSS NITC', 'Electronics Club', 'Robotics Club', 'Music Club', 'Dance Club'],
      festivals: ['Ragam (Cultural Fest)', 'Tathva (Tech Fest)', 'Sports Week'],
      hostelCapacity: 3800,
      canteens: 5,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.nitc.ac.in/'
  },
  {
    id: 'iim-ahmedabad',
    name: 'Indian Institute of Management Ahmedabad',
    shortName: 'IIM Ahmedabad',
    city: 'Ahmedabad',
    state: 'Gujarat',
    established: 1961,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/9/93/Indian_Institute_of_Science_Logo.svg',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
    rankings: { nirf: 1, qs: 65 },
    accreditation: ['AACSB', 'EQUIS', 'AMBA'],
    programs: ['MBA', 'Executive MBA', 'PhD', 'FPM'],
    totalPrograms: 12,
    stats: {
      annualCost: { value: 2800000, confidence: 'A', breakdown: { tuition: 2500000, hostel: 120000, mess: 150000, other: 30000 } },
      placementRate: { value: 100, confidence: 'A', sampleSize: 400, placed: 400 },
      medianCTC: { value: 3200000, confidence: 'A', min: 1800000, max: 8500000, percentile25: 2600000, percentile75: 4200000 },
      facultyRatio: { value: '1:8', confidence: 'A' }
    },
    totalCost4Year: 5600000,
    highlights: ['#1 B-School', 'Louis Kahn architecture', '100% placements'],
    topRecruiters: ['McKinsey', 'BCG', 'Bain', 'Goldman Sachs', 'Amazon'],
    about: 'IIM Ahmedabad is India\'s premier business school, consistently ranked #1 with iconic Louis Kahn designed campus and 100% placements.',
    curriculum: {
      semesters: 4,
      credits: 120,
      coreSubjects: ['Financial Accounting', 'Managerial Economics', 'Marketing Management', 'Operations Management', 'Organizational Behavior', 'Corporate Finance', 'Strategy', 'Business Statistics'],
      electives: ['Investment Banking', 'Consulting', 'Entrepreneurship', 'Digital Marketing', 'Supply Chain', 'Private Equity'],
      projects: 2,
      internshipCredits: 8,
      minorAvailable: false,
      note: '2-year MBA program'
    },
    campus: {
      facilities: ['Vikram Sarabhai Library', 'Louis Kahn Plaza', 'Sports Complex', 'Health Centre', 'Guest House', 'CIIE Incubator'],
      clubs: ['Finance Club', 'Consulting Club', 'Marketing Club', 'Entrepreneurship Cell', 'Drama Club', 'Music Club'],
      festivals: ['Chaos (Cultural Fest)', 'Confluence', 'Sports Fest'],
      hostelCapacity: 1200,
      canteens: 5,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iima.ac.in/'
  },
  {
    id: 'iim-bangalore',
    name: 'Indian Institute of Management Bangalore',
    shortName: 'IIM Bangalore',
    city: 'Bangalore',
    state: 'Karnataka',
    established: 1973,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/9/93/Indian_Institute_of_Science_Logo.svg',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
    rankings: { nirf: 2, qs: 72 },
    accreditation: ['AACSB', 'EQUIS', 'AMBA'],
    programs: ['MBA', 'PGPEM', 'PhD', 'FPM'],
    totalPrograms: 14,
    stats: {
      annualCost: { value: 2650000, confidence: 'A', breakdown: { tuition: 2350000, hostel: 130000, mess: 140000, other: 30000 } },
      placementRate: { value: 100, confidence: 'A', sampleSize: 420, placed: 420 },
      medianCTC: { value: 3050000, confidence: 'A', min: 1700000, max: 8200000, percentile25: 2500000, percentile75: 4000000 },
      facultyRatio: { value: '1:9', confidence: 'A' }
    },
    totalCost4Year: 5300000,
    highlights: ['Tech city location', 'Strong consulting placement', 'Entrepreneurship focus'],
    topRecruiters: ['BCG', 'McKinsey', 'Accenture', 'Google', 'Microsoft'],
    about: 'IIM Bangalore is known for its location in India\'s tech capital and strong focus on entrepreneurship and consulting.',
    curriculum: {
      semesters: 4,
      credits: 118,
      coreSubjects: ['Financial Accounting', 'Economics', 'Marketing', 'Operations', 'Strategy', 'Finance', 'HR', 'Analytics'],
      electives: ['Product Management', 'Tech Entrepreneurship', 'Venture Capital', 'Digital Business', 'Consulting', 'Analytics'],
      projects: 3,
      internshipCredits: 10,
      minorAvailable: false,
      note: '2-year MBA with tech focus'
    },
    campus: {
      facilities: ['Library', 'Incubator', 'Sports Complex', 'Health Centre', 'N S Raghavan Centre'],
      clubs: ['Consult Club', 'Finance Club', 'Marketing Club', 'E-Cell', 'Drama Club', 'Sports Club'],
      festivals: ['Unmaad (Cultural Fest)', 'Vista', 'Sports Fest'],
      hostelCapacity: 1100,
      canteens: 4,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iimb.ac.in/'
  },
  {
    id: 'nlsiu-bangalore',
    name: 'National Law School of India University',
    shortName: 'NLSIU Bangalore',
    city: 'Bangalore',
    state: 'Karnataka',
    established: 1987,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/9/93/Indian_Institute_of_Science_Logo.svg',
    image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80',
    rankings: { nirf: 1, qs: null },
    accreditation: ['BCI'],
    programs: ['BA LLB', 'LLM', 'PhD'],
    totalPrograms: 8,
    stats: {
      annualCost: { value: 380000, confidence: 'A', breakdown: { tuition: 310000, hostel: 35000, mess: 48000, other: 12000 } },
      placementRate: { value: 98.0, confidence: 'A', sampleSize: 80, placed: 78 },
      medianCTC: { value: 2500000, confidence: 'A', min: 1200000, max: 5500000, percentile25: 1800000, percentile75: 3200000 },
      facultyRatio: { value: '1:12', confidence: 'A' }
    },
    totalCost4Year: 1900000,
    highlights: ['#1 Law School', 'Pioneer of NLUs', 'Top law firms recruit'],
    topRecruiters: ['AZB & Partners', 'Cyril Amarchand', 'S&R Associates', 'Khaitan & Co', 'Trilegal'],
    about: 'NLSIU is India\'s top law school, pioneering the 5-year integrated law program and producing top legal professionals.',
    curriculum: {
      semesters: 10,
      credits: 200,
      coreSubjects: ['Constitutional Law', 'Criminal Law', 'Contract Law', 'Property Law', 'Corporate Law', 'International Law', 'Legal Philosophy', 'Taxation Law'],
      electives: ['Intellectual Property', 'Competition Law', 'Environmental Law', 'Human Rights', 'Arbitration', 'Technology Law'],
      projects: 3,
      internshipCredits: 16,
      minorAvailable: false,
      note: '5-year BA LLB program'
    },
    campus: {
      facilities: ['Library', 'Moot Court Hall', 'Sports Complex', 'Auditorium', 'Legal Aid Clinic', 'Cafeteria'],
      clubs: ['Moot Court Society', 'ADR Board', 'Law Review', 'Debate Society', 'Cultural Committee', 'Sports Committee'],
      festivals: ['Spiritus (Cultural Fest)', 'Sports Fest'],
      hostelCapacity: 500,
      canteens: 2,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.nls.ac.in/'
  },
  {
    id: 'afmc-pune',
    name: 'Armed Forces Medical College',
    shortName: 'AFMC Pune',
    city: 'Pune',
    state: 'Maharashtra',
    established: 1948,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/1/1d/IIT_Bombay_Logo.svg',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',
    rankings: { nirf: 3, qs: null },
    accreditation: ['MCI', 'NAAC A++'],
    programs: ['MBBS', 'MD', 'MS', 'DM', 'PhD'],
    totalPrograms: 35,
    stats: {
      annualCost: { value: 85000, confidence: 'A', breakdown: { tuition: 56500, hostel: 0, mess: 42000, other: 5000 } },
      placementRate: { value: 100, confidence: 'A', sampleSize: 130, placed: 130 },
      medianCTC: { value: 1200000, confidence: 'B', min: 800000, max: 2500000, percentile25: 900000, percentile75: 1600000 },
      facultyRatio: { value: '1:4', confidence: 'A' }
    },
    totalCost4Year: 467500,
    highlights: ['Military bond service', 'Minimal fees', 'Holistic training'],
    topRecruiters: ['Indian Armed Forces', 'Government Hospitals', 'AIIMS', 'PGI'],
    about: 'AFMC is a premier military medical college offering MBBS at minimal cost with a 7-year bond to serve in the Armed Forces.',
    curriculum: {
      semesters: 9,
      credits: 240,
      coreSubjects: ['Anatomy', 'Physiology', 'Biochemistry', 'Pathology', 'Pharmacology', 'Microbiology', 'Medicine', 'Surgery'],
      electives: ['Military Medicine', 'Disaster Medicine', 'Trauma Surgery', 'Aerospace Medicine', 'Nuclear Medicine', 'Field Surgery'],
      projects: 2,
      internshipCredits: 24,
      minorAvailable: false,
      note: '5.5-year MBBS with 7-year military bond'
    },
    campus: {
      facilities: ['Armed Forces Hospital', 'Simulation Center', 'Anatomy Lab', 'Sports Complex', 'Swimming Pool', 'Library', 'Parade Ground'],
      clubs: ['Medical Society', 'Adventure Club', 'Sports Club', 'Cultural Club', 'Debate Society', 'Literary Club'],
      festivals: ['Pulse (Medical Fest)', 'Sports Fest', 'Cultural Fest'],
      hostelCapacity: 800,
      canteens: 4,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://afmc.nic.in/'
  },
  {
    id: 'aiims-delhi',
    name: 'All India Institute of Medical Sciences',
    shortName: 'AIIMS Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    established: 1956,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/f/ff/Indian_Institute_of_Technology_Delhi_Logo.svg',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',
    rankings: { nirf: 1, qs: 275 },
    accreditation: ['MCI', 'NAAC A++'],
    programs: ['MBBS', 'MD', 'MS', 'DM', 'MCh', 'PhD'],
    totalPrograms: 52,
    stats: {
      annualCost: { value: 7500, confidence: 'A', breakdown: { tuition: 1628, hostel: 250, mess: 36000, other: 1500 } },
      placementRate: { value: 100, confidence: 'A', sampleSize: 100, placed: 100 },
      medianCTC: { value: 1500000, confidence: 'B', min: 900000, max: 3500000, percentile25: 1100000, percentile75: 2200000 },
      facultyRatio: { value: '1:3', confidence: 'A' }
    },
    totalCost4Year: 157000,
    highlights: ['#1 Medical', 'Virtually free', 'Best clinical exposure'],
    topRecruiters: ['Government Hospitals', 'Private Hospitals', 'WHO', 'International Fellowships'],
    about: 'AIIMS Delhi is India\'s top medical institution offering world-class medical education at virtually no cost.',
    curriculum: {
      semesters: 9,
      credits: 250,
      coreSubjects: ['Anatomy', 'Physiology', 'Biochemistry', 'Pathology', 'Pharmacology', 'Microbiology', 'Forensic Medicine', 'Community Medicine'],
      electives: ['Cardiology', 'Neurology', 'Oncology', 'Transplant Surgery', 'Research Methodology', 'Medical Ethics'],
      projects: 3,
      internshipCredits: 30,
      minorAvailable: false,
      note: '5.5-year MBBS with research focus'
    },
    campus: {
      facilities: ['AIIMS Hospital', 'Trauma Center', 'Research Labs', 'Library', 'Sports Complex', 'Student Center', 'Cafeteria'],
      clubs: ['Medical Students Association', 'Research Club', 'Sports Club', 'Cultural Club', 'Photography Club', 'Dramatics Club'],
      festivals: ['Pulse (Medical Fest)', 'Research Symposium', 'Cultural Fest'],
      hostelCapacity: 1500,
      canteens: 6,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.aiims.edu/'
  },
  {
    id: 'iit-hyderabad',
    name: 'Indian Institute of Technology Hyderabad',
    shortName: 'IIT Hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    established: 2008,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/b/b4/IIIT_Hyderabad_Logo.svg',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80',
    rankings: { nirf: 8, qs: 591 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'M.Des', 'PhD'],
    totalPrograms: 42,
    stats: {
      annualCost: { value: 225000, confidence: 'A', breakdown: { tuition: 205000, hostel: 14000, mess: 42000, other: 6000 } },
      placementRate: { value: 88.5, confidence: 'A', sampleSize: 480, placed: 425 },
      medianCTC: { value: 1850000, confidence: 'A', min: 650000, max: 5000000, percentile25: 1200000, percentile75: 2500000 },
      facultyRatio: { value: '1:10', confidence: 'A' }
    },
    totalCost4Year: 1140000,
    highlights: ['Fastest growing IIT', 'Strong AI research', 'Industry partnership'],
    topRecruiters: ['Google', 'Microsoft', 'Amazon', 'Texas Instruments', 'Intel'],
    admissions: {
      exam: 'JEE Advanced',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 280, closing: 450 }, obc: { opening: 95, closing: 155 }, sc: { opening: 42, closing: 80 }, st: { opening: 18, closing: 42 } },
          'AI & Machine Learning': { general: { opening: 320, closing: 520 }, obc: { opening: 108, closing: 180 }, sc: { opening: 48, closing: 92 }, st: { opening: 20, closing: 48 } },
          'Electrical': { general: { opening: 520, closing: 850 }, obc: { opening: 175, closing: 295 }, sc: { opening: 78, closing: 150 }, st: { opening: 32, closing: 78 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Advanced 2026', date: '2026-06-08', status: 'upcoming' },
        { event: 'Counselling Starts', date: '2026-06-25', status: 'upcoming' }
      ]
    },
    about: 'IIT Hyderabad is one of the new IITs showing rapid growth with strong AI/ML research and industry connections.',
    curriculum: {
      semesters: 8,
      credits: 176,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Algorithms', 'Machine Learning', 'Deep Learning', 'Computer Vision'],
      electives: ['Natural Language Processing', 'Reinforcement Learning', 'Robotics', 'IoT', 'Cybersecurity', 'Quantum Computing'],
      projects: 5,
      internshipCredits: 14,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Innovation Hub', 'Sports Complex', 'Swimming Pool', 'Health Centre', 'Guest House', 'Incubator'],
      clubs: ['AI Club', 'Robotics Club', 'Coding Club', 'Electronics Club', 'Music Club', 'Dance Club', 'Drama Club'],
      festivals: ['Elan (Cultural Fest)', 'E-Summit', 'Sports Week'],
      hostelCapacity: 4000,
      canteens: 6,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iith.ac.in/'
  },
  {
    id: 'nit-rourkela',
    name: 'National Institute of Technology Rourkela',
    shortName: 'NIT Rourkela',
    city: 'Rourkela',
    state: 'Odisha',
    established: 1961,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/8/8a/NIT_Trichy_logo.svg',
    image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&q=80',
    rankings: { nirf: 14, qs: 801 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'MCA', 'MBA', 'PhD'],
    totalPrograms: 48,
    stats: {
      annualCost: { value: 118000, confidence: 'A', breakdown: { tuition: 75000, hostel: 20000, mess: 35000, other: 6000 } },
      placementRate: { value: 84.0, confidence: 'A', sampleSize: 950, placed: 798 },
      medianCTC: { value: 1380000, confidence: 'A', min: 480000, max: 4000000, percentile25: 880000, percentile75: 1950000 },
      facultyRatio: { value: '1:15', confidence: 'B' }
    },
    totalCost4Year: 532000,
    highlights: ['Steel city location', 'Strong metallurgy', 'Affordable NIT'],
    topRecruiters: ['Tata Steel', 'SAIL', 'Microsoft', 'Amazon', 'Oracle'],
    admissions: {
      exam: 'JEE Main',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 6500, closing: 12000 }, obc: { opening: 2250, closing: 4200 }, sc: { opening: 1100, closing: 2350 }, st: { opening: 460, closing: 1150 } },
          'Electronics': { general: { opening: 11500, closing: 18000 }, obc: { opening: 4000, closing: 6300 }, sc: { opening: 1950, closing: 3500 }, st: { opening: 820, closing: 1750 } },
          'Metallurgical': { general: { opening: 22000, closing: 35000 }, obc: { opening: 7700, closing: 12250 }, sc: { opening: 3750, closing: 6850 }, st: { opening: 1580, closing: 3420 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Main 2026 Session 1', date: '2026-01-20', status: 'upcoming' },
        { event: 'JoSAA Counselling', date: '2026-06-15', status: 'upcoming' }
      ]
    },
    about: 'NIT Rourkela is known for strong metallurgical and mining programs given its location in the steel city of Odisha.',
    curriculum: {
      semesters: 8,
      credits: 172,
      coreSubjects: ['Mathematics', 'Physics', 'Chemistry', 'Metallurgy', 'Mining', 'Mechanical', 'Electronics', 'Computer Science'],
      electives: ['Materials Science', 'Steel Technology', 'Mining Engineering', 'Renewable Energy', 'Automation', 'CAD/CAM'],
      projects: 4,
      internshipCredits: 8,
      minorAvailable: true
    },
    campus: {
      facilities: ['Biju Patnaik Central Library', 'Sports Complex', 'Swimming Pool', 'Hospital', 'Guest House', 'Incubator'],
      clubs: ['IEEE NITR', 'CSI NITR', 'Robotics Club', 'Aeromodelling Club', 'Music Club', 'Dance Club'],
      festivals: ['Innovision (Tech Fest)', 'Nitrutsav (Cultural Fest)', 'Sports Week'],
      hostelCapacity: 5500,
      canteens: 7,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.nitrkl.ac.in/'
  },
  {
    id: 'iit-bhu',
    name: 'Indian Institute of Technology (BHU) Varanasi',
    shortName: 'IIT BHU',
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    established: 1919,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/a/a3/IIT_Kanpur_Logo.svg',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
    rankings: { nirf: 11, qs: 421 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'M.Pharm', 'PhD'],
    totalPrograms: 65,
    stats: {
      annualCost: { value: 210000, confidence: 'A', breakdown: { tuition: 188000, hostel: 14000, mess: 38000, other: 5000 } },
      placementRate: { value: 86.5, confidence: 'A', sampleSize: 1050, placed: 908 },
      medianCTC: { value: 1780000, confidence: 'A', min: 620000, max: 4800000, percentile25: 1150000, percentile75: 2400000 },
      facultyRatio: { value: '1:12', confidence: 'A' }
    },
    totalCost4Year: 1060000,
    highlights: ['BHU campus heritage', 'Ceramic & pharma programs', 'Cultural city'],
    topRecruiters: ['Google', 'Microsoft', 'Samsung', 'ONGC', 'Schlumberger'],
    admissions: {
      exam: 'JEE Advanced',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 240, closing: 380 }, obc: { opening: 80, closing: 130 }, sc: { opening: 36, closing: 68 }, st: { opening: 15, closing: 36 } },
          'Electrical': { general: { opening: 480, closing: 780 }, obc: { opening: 162, closing: 270 }, sc: { opening: 72, closing: 138 }, st: { opening: 30, closing: 72 } },
          'Pharmaceutical': { general: { opening: 1500, closing: 2400 }, obc: { opening: 510, closing: 840 }, sc: { opening: 225, closing: 420 }, st: { opening: 95, closing: 220 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Advanced 2026', date: '2026-06-08', status: 'upcoming' },
        { event: 'Counselling Starts', date: '2026-06-25', status: 'upcoming' }
      ]
    },
    about: 'IIT BHU combines the heritage of Banaras Hindu University with IIT excellence, known for ceramics and pharmaceutical engineering.',
    curriculum: {
      semesters: 8,
      credits: 175,
      coreSubjects: ['Mathematics', 'Physics', 'Chemistry', 'Programming', 'Ceramics', 'Pharmaceuticals', 'Metallurgy', 'Mining'],
      electives: ['Nanomaterials', 'Drug Design', 'Biomedical', 'Renewable Energy', 'Advanced Materials', 'Process Engineering'],
      projects: 4,
      internshipCredits: 10,
      minorAvailable: true
    },
    campus: {
      facilities: ['Mahamana Malviya Central Library', 'BHU Hospital', 'Sports Complex', 'Ghats', 'Guest House', 'Labs'],
      clubs: ['Robotics Club', 'Pharmtech Club', 'Coding Club', 'Music Club', 'Drama Club', 'Literary Society'],
      festivals: ['Kashiyatra (Cultural Fest)', 'Technex (Tech Fest)', 'Spardha (Sports Fest)'],
      hostelCapacity: 6500,
      canteens: 12,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iitbhu.ac.in/'
  },
  {
    id: 'iit-indore',
    name: 'Indian Institute of Technology Indore',
    shortName: 'IIT Indore',
    city: 'Indore',
    state: 'Madhya Pradesh',
    established: 2009,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/a/a3/IIT_Kanpur_Logo.svg',
    image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80',
    rankings: { nirf: 13, qs: 651 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'M.Sc', 'PhD'],
    totalPrograms: 38,
    stats: {
      annualCost: { value: 230000, confidence: 'A', breakdown: { tuition: 210000, hostel: 13000, mess: 40000, other: 5000 } },
      placementRate: { value: 87.0, confidence: 'A', sampleSize: 380, placed: 331 },
      medianCTC: { value: 1720000, confidence: 'A', min: 600000, max: 4500000, percentile25: 1100000, percentile75: 2350000 },
      facultyRatio: { value: '1:10', confidence: 'A' }
    },
    totalCost4Year: 1160000,
    highlights: ['Fastest rising new IIT', 'Strong research', 'Central India'],
    topRecruiters: ['Microsoft', 'Google', 'Amazon', 'Intel', 'Qualcomm'],
    admissions: {
      exam: 'JEE Advanced',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 350, closing: 580 }, obc: { opening: 118, closing: 200 }, sc: { opening: 52, closing: 100 }, st: { opening: 22, closing: 52 } },
          'Electrical': { general: { opening: 620, closing: 1000 }, obc: { opening: 210, closing: 345 }, sc: { opening: 92, closing: 175 }, st: { opening: 38, closing: 92 } },
          'Mechanical': { general: { opening: 1100, closing: 1800 }, obc: { opening: 375, closing: 620 }, sc: { opening: 165, closing: 315 }, st: { opening: 68, closing: 165 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JEE Advanced 2026', date: '2026-06-08', status: 'upcoming' },
        { event: 'Counselling Starts', date: '2026-06-25', status: 'upcoming' }
      ]
    },
    about: 'IIT Indore is among the fastest-rising new IITs, known for excellent research output and strong faculty.',
    curriculum: {
      semesters: 8,
      credits: 170,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Algorithms', 'Electronics', 'Machine Learning', 'Control Systems'],
      electives: ['Quantum Computing', 'Bioinformatics', 'Renewable Energy', 'Robotics', 'Computer Vision', 'Photonics'],
      projects: 4,
      internshipCredits: 12,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Sports Complex', 'Health Centre', 'Guest House', 'Incubator', 'Labs'],
      clubs: ['Coding Club', 'Robotics Club', 'Music Club', 'Dance Club', 'Drama Club', 'Photography Club'],
      festivals: ['Fluxus (Tech + Cultural Fest)', 'Sports Fest'],
      hostelCapacity: 2500,
      canteens: 5,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iiti.ac.in/'
  },
  {
    id: 'iiit-delhi',
    name: 'Indraprastha Institute of Information Technology Delhi',
    shortName: 'IIIT Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    established: 2008,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/b/b4/IIIT_Hyderabad_Logo.svg',
    image: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&q=80',
    rankings: { nirf: 21, qs: null },
    accreditation: ['NAAC A+'],
    programs: ['B.Tech', 'M.Tech', 'PhD'],
    totalPrograms: 22,
    stats: {
      annualCost: { value: 420000, confidence: 'A', breakdown: { tuition: 360000, hostel: 25000, mess: 50000, other: 10000 } },
      placementRate: { value: 96.0, confidence: 'A', sampleSize: 320, placed: 307 },
      medianCTC: { value: 2450000, confidence: 'A', min: 900000, max: 6500000, percentile25: 1700000, percentile75: 3200000 },
      facultyRatio: { value: '1:9', confidence: 'A' }
    },
    totalCost4Year: 1760000,
    highlights: ['CS focused', 'Startup culture', 'Delhi location'],
    topRecruiters: ['Google', 'Microsoft', 'Amazon', 'Uber', 'Directi'],
    admissions: {
      exam: 'JEE Main',
      cutoffs: {
        year: 2025,
        branches: {
          'Computer Science': { general: { opening: 4500, closing: 8500 }, obc: { opening: 1550, closing: 2950 }, sc: { opening: 750, closing: 1650 }, st: { opening: 320, closing: 820 } },
          'CSAM': { general: { opening: 6200, closing: 11000 }, obc: { opening: 2150, closing: 3850 }, sc: { opening: 1050, closing: 2150 }, st: { opening: 440, closing: 1080 } },
          'ECE': { general: { opening: 8500, closing: 14000 }, obc: { opening: 2950, closing: 4900 }, sc: { opening: 1450, closing: 2750 }, st: { opening: 600, closing: 1380 } }
        },
        confidence: 'A'
      },
      importantDates: [
        { event: 'JAC Delhi Counselling', date: '2026-06-20', status: 'upcoming' },
        { event: 'Seat Allotment', date: '2026-07-05', status: 'upcoming' }
      ]
    },
    about: 'IIIT Delhi focuses on computer science and IT with excellent placement record and strong startup culture.',
    curriculum: {
      semesters: 8,
      credits: 168,
      coreSubjects: ['Mathematics', 'Data Structures', 'Algorithms', 'Computer Networks', 'Operating Systems', 'DBMS', 'Machine Learning', 'Computer Architecture'],
      electives: ['Deep Learning', 'NLP', 'Computer Vision', 'Cybersecurity', 'Blockchain', 'Mobile Computing'],
      projects: 5,
      internshipCredits: 14,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Incubator', 'Labs', 'Sports Complex', 'Auditorium', 'Cafeteria'],
      clubs: ['Cyborg', 'Byld', 'Epoch', 'Audio Bytes', 'Debating Society', 'Dramatics Club'],
      festivals: ['Esya (Tech Fest)', 'Odyssey (Cultural Fest)', 'Sports Day'],
      hostelCapacity: 1500,
      canteens: 3,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://iiitd.ac.in/'
  },
  {
    id: 'iit-mandi',
    name: 'Indian Institute of Technology Mandi',
    shortName: 'IIT Mandi',
    city: 'Mandi',
    state: 'Himachal Pradesh',
    established: 2009,
    type: 'Public',
    logo: 'https://upload.wikimedia.org/wikipedia/en/a/a3/IIT_Kanpur_Logo.svg',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
    rankings: { nirf: 16, qs: 801 },
    accreditation: ['NAAC A++', 'NBA'],
    programs: ['B.Tech', 'M.Tech', 'M.Sc', 'PhD'],
    totalPrograms: 32,
    stats: {
      annualCost: { value: 225000, confidence: 'A', breakdown: { tuition: 205000, hostel: 12000, mess: 38000, other: 5000 } },
      placementRate: { value: 82.0, confidence: 'A', sampleSize: 310, placed: 254 },
      medianCTC: { value: 1580000, confidence: 'A', min: 550000, max: 4200000, percentile25: 1000000, percentile75: 2200000 },
      facultyRatio: { value: '1:10', confidence: 'A' }
    },
    totalCost4Year: 1140000,
    highlights: ['Himalayan campus', 'Unique curriculum', 'Sustainable tech focus'],
    topRecruiters: ['Microsoft', 'Amazon', 'Flipkart', 'Samsung', 'Goldman Sachs'],
    about: 'IIT Mandi has a stunning Himalayan campus and offers a unique curriculum with focus on sustainable technology.',
    curriculum: {
      semesters: 8,
      credits: 168,
      coreSubjects: ['Mathematics', 'Physics', 'Programming', 'Data Structures', 'Algorithms', 'Design Thinking', 'Sustainability', 'Renewable Energy'],
      electives: ['Machine Learning', 'IoT', 'Solar Energy', 'Biomedical', 'Rural Technology', 'Climate Science'],
      projects: 5,
      internshipCredits: 12,
      minorAvailable: true
    },
    campus: {
      facilities: ['Central Library', 'Sports Complex', 'Health Centre', 'Adventure Sports', 'Guest House', 'Trekking Trails'],
      clubs: ['Coding Club', 'Robotics Club', 'Adventure Club', 'Music Club', 'Photography Club', 'Sustainability Club'],
      festivals: ['Exodia (Tech + Cultural Fest)', 'Sports Fest'],
      hostelCapacity: 2000,
      canteens: 4,
      wifi: true,
      gym: true
    },
    officialWebsite: 'https://www.iitmandi.ac.in/'
  }
];

// Categories for filtering (counts based on actual database - 35 universities)
export const categories = [
  { id: 'engineering', name: 'Engineering', count: 30, icon: 'gear' },
  { id: 'medical', name: 'Medical', count: 2, icon: 'hospital' },
  { id: 'law', name: 'Law', count: 1, icon: 'scale' },
  { id: 'management', name: 'Management', count: 2, icon: 'analytics' },
  { id: 'arts', name: 'Arts & Humanities', count: 0, icon: 'brush' },
  { id: 'science', name: 'Science', count: 0, icon: 'beaker' }
];

// States for filtering (expanded)
export const states = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Delhi', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan',
  'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

// Cities for filtering
export const cities = [
  'Ahmedabad', 'Bangalore', 'Bhopal', 'Bhubaneswar', 'Chandigarh', 'Chennai',
  'Delhi', 'Goa', 'Guwahati', 'Hyderabad', 'Indore', 'Jaipur', 'Kanpur',
  'Kharagpur', 'Kolkata', 'Lucknow', 'Mumbai', 'New Delhi', 'Patna', 'Pilani',
  'Pune', 'Roorkee', 'Surathkal', 'Tiruchirappalli', 'Varanasi', 'Vellore', 'Warangal'
];

// Format currency
export const formatCurrency = (amount) => {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(1)}Cr`;
  } else if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  } else if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(0)}K`;
  }
  return `₹${amount}`;
};

// Get confidence color
export const getConfidenceColor = (grade) => {
  const colors = {
    'A': '#30D158',
    'B': '#34C759',
    'C': '#FFD60A',
    'D': '#FF9F0A',
    'F': '#FF453A'
  };
  return colors[grade] || '#86868B';
};
