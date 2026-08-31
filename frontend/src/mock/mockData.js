// Comprehensive Mock Data matching Backend DTOs
// This file contains realistic demo data for all entities in SkillBid

export const MOCK_USERS = {
  // Admin Users
  admins: [
    {
      id: 'admin-1',
      email: 'admin@skillbid.com',
      password: 'password',
      role: 'admin',
      fullName: 'Admin User',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
      status: 'active',
      createdAt: '2024-01-01'
    },
    {
      id: 'admin-2',
      email: 'superadmin@skillbid.com',
      password: 'password',
      role: 'superadmin',
      fullName: 'Super Admin',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=superadmin',
      status: 'active',
      createdAt: '2024-01-01'
    }
  ],

  // Client Users
  clients: [
    {
      id: 'client-1',
      email: 'client1@skillbid.com',
      password: 'password',
      role: 'client',
      fullName: 'Sarah Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      bio: 'Tech startup founder building the next generation of tools',
      company: 'TechFlow Inc',
      companyLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=TF',
      website: 'https://techflow.io',
      status: 'active',
      createdAt: '2024-02-15',
      stats: {
        projectsPosted: 24,
        totalSpent: 85000,
        averageRating: 4.8,
        activeProjects: 5
      }
    },
    {
      id: 'client-2',
      email: 'client2@skillbid.com',
      password: 'password',
      role: 'client',
      fullName: 'Michael Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael',
      bio: 'Digital agency director specializing in web development',
      company: 'Creative Labs',
      companyLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=CL',
      website: 'https://creativelabs.io',
      status: 'active',
      createdAt: '2024-01-20',
      stats: {
        projectsPosted: 42,
        totalSpent: 156000,
        averageRating: 4.9,
        activeProjects: 8
      }
    },
    {
      id: 'client-3',
      email: 'client3@skillbid.com',
      password: 'password',
      role: 'client',
      fullName: 'Emma Williams',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
      bio: 'Fintech entrepreneur building innovative solutions',
      company: 'FinanceFlow',
      companyLogo: 'https://api.dicebear.com/7.x/initials/svg?seed=FF',
      website: 'https://financeflow.io',
      status: 'active',
      createdAt: '2024-03-10',
      stats: {
        projectsPosted: 18,
        totalSpent: 64000,
        averageRating: 4.7,
        activeProjects: 3
      }
    }
  ],

  // Freelancer Users
  freelancers: [
    {
      id: 'freelancer-1',
      email: 'freelancer1@skillbid.com',
      password: 'password',
      role: 'freelancer',
      fullName: 'Alex Rivera',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
      bio: 'Full-stack developer with 8+ years experience in React and Node.js',
      title: 'Senior Full-Stack Developer',
      skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
      hourlyRate: 85,
      status: 'active',
      createdAt: '2023-05-20',
      verified: true,
      stats: {
        projectsCompleted: 47,
        totalEarned: 198000,
        averageRating: 4.9,
        reviewsCount: 82,
        responseTime: '< 2 hours',
        completionRate: 98
      },
      experience: [
        {
          title: 'Senior Developer',
          company: 'TechCorp',
          duration: '2020 - Present',
          description: 'Led development of scalable web applications'
        }
      ],
      education: [
        {
          degree: 'Bachelor of Science',
          field: 'Computer Science',
          institution: 'MIT',
          year: 2016
        }
      ],
      certifications: [
        { name: 'AWS Solutions Architect', issuer: 'Amazon', date: '2023' },
        { name: 'Docker Certified Developer', issuer: 'Docker', date: '2022' }
      ]
    },
    {
      id: 'freelancer-2',
      email: 'freelancer2@skillbid.com',
      password: 'password',
      role: 'freelancer',
      fullName: 'Jamie Lee',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jamie',
      bio: 'UI/UX Designer passionate about creating beautiful, usable interfaces',
      title: 'Product Designer',
      skills: ['Figma', 'UI Design', 'UX Research', 'Prototyping', 'Web Design', 'Interaction Design'],
      hourlyRate: 65,
      status: 'active',
      createdAt: '2023-08-15',
      verified: true,
      stats: {
        projectsCompleted: 38,
        totalEarned: 125000,
        averageRating: 4.8,
        reviewsCount: 64,
        responseTime: '< 3 hours',
        completionRate: 97
      },
      experience: [
        {
          title: 'Senior Product Designer',
          company: 'DesignStudio',
          duration: '2019 - Present'
        }
      ],
      education: [
        {
          degree: 'Bachelor of Fine Arts',
          field: 'Graphic Design',
          institution: 'Rhode Island School of Design',
          year: 2018
        }
      ]
    },
    {
      id: 'freelancer-3',
      email: 'freelancer3@skillbid.com',
      password: 'password',
      role: 'freelancer',
      fullName: 'Priya Patel',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya',
      bio: 'Data scientist and ML engineer specializing in AI solutions',
      title: 'ML Engineer',
      skills: ['Python', 'TensorFlow', 'Machine Learning', 'Data Analysis', 'SQL', 'Deep Learning'],
      hourlyRate: 95,
      status: 'active',
      createdAt: '2023-06-01',
      verified: true,
      stats: {
        projectsCompleted: 22,
        totalEarned: 156000,
        averageRating: 4.9,
        reviewsCount: 41,
        responseTime: '< 1 hour',
        completionRate: 100
      }
    }
  ]
};

export const MOCK_PROJECTS = [
  {
    id: 'project-1',
    clientId: 'client-1',
    title: 'E-Commerce Platform Redesign',
    description: 'Complete redesign of our e-commerce platform with modern UI/UX, improved performance, and new features',
    category: 'Web Development',
    subcategory: 'Full-Stack Development',
    budget: { min: 15000, max: 25000 },
    currency: 'USD',
    status: 'open',
    requiredSkills: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    experience: 'Advanced',
    duration: '3 months',
    createdAt: '2024-03-20',
    deadline: '2024-06-20',
    bidsCount: 24,
    totalBudget: 20000,
    attachments: [],
    description_detailed: 'We need to completely redesign our e-commerce platform. The current system is outdated and needs modernization with new features like real-time notifications, advanced filtering, and improved checkout flow.',
    project_scope: 'Large Scale',
    visibility: 'public'
  },
  {
    id: 'project-2',
    clientId: 'client-2',
    title: 'Mobile App Development - iOS & Android',
    description: 'Build native mobile application for our fitness tracking platform',
    category: 'Mobile Development',
    subcategory: 'iOS/Android Development',
    budget: { min: 30000, max: 50000 },
    currency: 'USD',
    status: 'in_progress',
    requiredSkills: ['React Native', 'Mobile Development', 'Firebase'],
    experience: 'Expert',
    duration: '4 months',
    createdAt: '2024-02-10',
    deadline: '2024-06-10',
    bidsCount: 18,
    totalBudget: 40000,
    assignedTo: 'freelancer-1'
  },
  {
    id: 'project-3',
    clientId: 'client-3',
    title: 'Machine Learning Model Development',
    description: 'Develop ML models for customer churn prediction and recommendation engine',
    category: 'AI & Machine Learning',
    subcategory: 'Machine Learning',
    budget: { min: 25000, max: 40000 },
    currency: 'USD',
    status: 'open',
    requiredSkills: ['Python', 'Machine Learning', 'TensorFlow'],
    experience: 'Expert',
    duration: '2 months',
    createdAt: '2024-03-01',
    deadline: '2024-05-01',
    bidsCount: 12,
    totalBudget: 32000
  }
];

export const MOCK_BIDS = [
  {
    id: 'bid-1',
    projectId: 'project-1',
    freelancerId: 'freelancer-1',
    amount: 18000,
    currency: 'USD',
    proposal: 'I have 8+ years of full-stack development experience. I can deliver this project on time with high quality.',
    coverLetter: 'I am very interested in this project and believe I am the right fit for your team...',
    duration: '12 weeks',
    status: 'pending',
    createdAt: '2024-03-22',
    aiGenerated: false
  },
  {
    id: 'bid-2',
    projectId: 'project-1',
    freelancerId: 'freelancer-2',
    amount: 22000,
    currency: 'USD',
    proposal: 'I specialize in UI/UX design and can deliver a beautiful, user-friendly platform.',
    coverLetter: 'With my design expertise, I can create an exceptional user experience...',
    duration: '14 weeks',
    status: 'pending',
    createdAt: '2024-03-21'
  }
];

export const MOCK_PORTFOLIOS = [
  {
    id: 'portfolio-1',
    freelancerId: 'freelancer-1',
    items: [
      {
        id: 'item-1',
        title: 'TechFlow Dashboard',
        description: 'Real-time analytics dashboard for SaaS platform',
        image: 'https://api.dicebear.com/7.x/shapes/svg?seed=portfolio1',
        technologies: ['React', 'TypeScript', 'Chart.js'],
        link: 'https://techflow-dashboard.demo.com'
      },
      {
        id: 'item-2',
        title: 'E-Commerce Platform',
        description: 'Full-stack e-commerce solution with payment integration',
        image: 'https://api.dicebear.com/7.x/shapes/svg?seed=portfolio2',
        technologies: ['React', 'Node.js', 'Stripe'],
        link: 'https://ecommerce-platform.demo.com'
      }
    ]
  }
];

export const MOCK_PAYMENTS = [
  {
    id: 'payment-1',
    userId: 'freelancer-1',
    amount: 5000,
    currency: 'USD',
    method: 'stripe',
    status: 'completed',
    date: '2024-03-15'
  },
  {
    id: 'payment-2',
    userId: 'client-1',
    amount: 20000,
    currency: 'USD',
    method: 'wire_transfer',
    status: 'completed',
    date: '2024-03-10'
  }
];

export const MOCK_MESSAGES = [
  {
    id: 'msg-1',
    senderId: 'client-1',
    receiverId: 'freelancer-1',
    conversationId: 'conv-1',
    text: 'Hi! I loved your proposal for the e-commerce project. When can you start?',
    timestamp: '2024-03-22T10:30:00Z',
    read: true
  },
  {
    id: 'msg-2',
    senderId: 'freelancer-1',
    receiverId: 'client-1',
    conversationId: 'conv-1',
    text: 'Thank you! I can start immediately. Let me just review the requirements once more.',
    timestamp: '2024-03-22T10:45:00Z',
    read: true
  }
];

export const MOCK_REVIEWS = [
  {
    id: 'review-1',
    projectId: 'project-1',
    reviewerId: 'client-1',
    revieweeId: 'freelancer-1',
    rating: 5,
    title: 'Excellent work! Highly recommended',
    content: 'Alex delivered exactly what we needed. Professional, responsive, and high quality code.',
    createdAt: '2024-03-20'
  },
  {
    id: 'review-2',
    projectId: 'project-2',
    reviewerId: 'freelancer-1',
    revieweeId: 'client-2',
    rating: 4.5,
    title: 'Great client to work with',
    content: 'Very clear requirements and prompt communication. Would work with again.',
    createdAt: '2024-03-15'
  }
];

export const MOCK_NOTIFICATIONS = [
  {
    id: 'notif-1',
    userId: 'freelancer-1',
    type: 'new_bid',
    title: 'New Bid on Project',
    message: 'You received a new bid on "E-Commerce Platform Redesign"',
    link: '/freelancer/projects/project-1/bids',
    read: false,
    createdAt: '2024-03-22T14:00:00Z'
  },
  {
    id: 'notif-2',
    userId: 'client-1',
    type: 'bid_accepted',
    title: 'Bid Accepted',
    message: 'Your bid for "Mobile App Development" has been accepted!',
    link: '/client/projects/project-2',
    read: true,
    createdAt: '2024-03-21T10:00:00Z'
  }
];

export const MOCK_SKILLS = [
  { id: 'skill-1', name: 'React', category: 'Frontend' },
  { id: 'skill-2', name: 'Node.js', category: 'Backend' },
  { id: 'skill-3', name: 'Python', category: 'Backend' },
  { id: 'skill-4', name: 'TypeScript', category: 'Language' },
  { id: 'skill-5', name: 'PostgreSQL', category: 'Database' },
  { id: 'skill-6', name: 'AWS', category: 'Cloud' },
  { id: 'skill-7', name: 'Docker', category: 'DevOps' },
  { id: 'skill-8', name: 'Machine Learning', category: 'AI' },
  { id: 'skill-9', name: 'Figma', category: 'Design' },
  { id: 'skill-10', name: 'UI Design', category: 'Design' }
];

export const MOCK_CATEGORIES = [
  { id: 'cat-1', name: 'Web Development', subcategories: ['Frontend', 'Backend', 'Full-Stack'] },
  { id: 'cat-2', name: 'Mobile Development', subcategories: ['iOS', 'Android', 'Cross-Platform'] },
  { id: 'cat-3', name: 'UI/UX Design', subcategories: ['Web Design', 'Mobile Design', 'Interaction Design'] },
  { id: 'cat-4', name: 'AI & Machine Learning', subcategories: ['ML', 'NLP', 'Computer Vision'] },
  { id: 'cat-5', name: 'Cloud & DevOps', subcategories: ['AWS', 'Azure', 'GCP', 'Docker'] }
];

export const getAuthenticatedUser = (email, password) => {
  const allUsers = [
    ...MOCK_USERS.admins,
    ...MOCK_USERS.clients,
    ...MOCK_USERS.freelancers
  ];
  return allUsers.find(u => u.email === email && u.password === password) || null;
};
