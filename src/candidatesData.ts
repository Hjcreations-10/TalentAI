import { Candidate } from './types';

export const DEFAULT_CANDIDATES: Candidate[] = [
  {
    id: "cand-1",
    name: "John Miller",
    email: "john.miller@techdev.io",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    title: "Senior ML Engineer",
    skills: ["Python", "TensorFlow", "PyTorch", "MLOps", "Docker", "AWS", "SQL", "Scikit-Learn"],
    experience: 5,
    education: "M.S. in Computer Science",
    projects: [
      {
        title: "Credit Fraud Detection System",
        description: "Built an end-to-end real-time fraud prevention engine processing 10k transactions per second with <50ms latency.",
        skills: ["Python", "TensorFlow", "Docker", "AWS", "Kafka"]
      },
      {
        title: "Large Language Model Pipeline",
        description: "Implemented fine-tuning and evaluation pipelines for specialized code-generation models.",
        skills: ["PyTorch", "HuggingFace", "Python", "Kubernetes"]
      }
    ],
    certifications: ["AWS Certified Machine Learning - Specialty", "TensorFlow Developer Certificate"],
    github_activity: {
      username: "jmiller-ml",
      commits: 245,
      repos: 18,
      stars: 112,
      activityScore: 92
    },
    linkedin_activity: {
      postsCount: 14,
      engagements: 450,
      lastUpdated: "2 days ago",
      activityScore: 85
    },
    courses_completed: [
      {
        title: "MLOps Specialization",
        platform: "Coursera / DeepLearning.AI",
        date: "2026-03-10"
      },
      {
        title: "Advanced PyTorch Architecture",
        platform: "Udacity",
        date: "2025-11-22"
      }
    ]
  },
  {
    id: "cand-2",
    name: "Sarah Chen",
    email: "sarah.chen@ai-lab.net",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    title: "Data Scientist",
    skills: ["Python", "R", "SQL", "ML", "Pandas", "Scikit-Learn", "Tableau", "Keras"],
    experience: 3,
    education: "B.Tech in Information Technology",
    projects: [
      {
        title: "Customer Churn Prediction",
        description: "Analyzed customer interaction logs to build neural net churn classifiers, reducing user churn by 18%.",
        skills: ["Python", "Keras", "SQL", "Pandas"]
      }
    ],
    certifications: ["Google Professional Data Engineer"],
    github_activity: {
      username: "sarahc-data",
      commits: 85,
      repos: 6,
      stars: 12,
      activityScore: 68
    },
    linkedin_activity: {
      postsCount: 5,
      engagements: 98,
      lastUpdated: "1 week ago",
      activityScore: 55
    },
    courses_completed: [
      {
        title: "Deep Learning Specialization",
        platform: "Coursera",
        date: "2026-01-15"
      }
    ]
  },
  {
    id: "cand-3",
    name: "Alex Rivera",
    email: "alex.rivera@cloudops.org",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    title: "DevOps & Cloud Engineer",
    skills: ["Docker", "Kubernetes", "AWS", "Terraform", "CI/CD", "Linux", "Python", "Bash"],
    experience: 4,
    education: "B.S. in Computer Engineering",
    projects: [
      {
        title: "Automated Multi-Region Cluster Setup",
        description: "Created Terraform templates to provision secure, auto-scaling Kubernetes clusters in 3 AWS availability zones.",
        skills: ["Terraform", "Kubernetes", "AWS"]
      }
    ],
    certifications: ["AWS Certified Solutions Architect", "Certified Kubernetes Administrator (CKA)"],
    github_activity: {
      username: "arivera-ops",
      commits: 412,
      repos: 24,
      stars: 84,
      activityScore: 96
    },
    linkedin_activity: {
      postsCount: 19,
      engagements: 620,
      lastUpdated: "Yesterday",
      activityScore: 90
    },
    courses_completed: [
      {
        title: "GitOps Continuous Delivery",
        platform: "Linux Foundation",
        date: "2026-04-05"
      }
    ]
  },
  {
    id: "cand-4",
    name: "Elena Rostova",
    email: "elena.rostova@devflow.com",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    title: "Full Stack Developer",
    skills: ["React", "TypeScript", "Node.js", "Express", "Tailwind CSS", "MongoDB", "SQL", "Docker"],
    experience: 2,
    education: "Self-taught / Bootcamp Graduate",
    projects: [
      {
        title: "Collaborative Project Board",
        description: "Developed a real-time Kanban board application supporting concurrent drag-and-drop actions for team tasks.",
        skills: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"]
      }
    ],
    certifications: [],
    github_activity: {
      username: "elena-dev",
      commits: 198,
      repos: 12,
      stars: 28,
      activityScore: 82
    },
    linkedin_activity: {
      postsCount: 8,
      engagements: 150,
      lastUpdated: "3 days ago",
      activityScore: 70
    },
    courses_completed: [
      {
        title: "Full-Stack Web Engineering",
        platform: "Scrimba",
        date: "2025-09-30"
      },
      {
        title: "Advanced TypeScript",
        platform: "Frontend Masters",
        date: "2026-02-18"
      }
    ]
  },
  {
    id: "cand-5",
    name: "Marcus Aurelius",
    email: "marcus.a@data-architects.io",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    title: "Principal AI Architect",
    skills: ["Python", "ML", "Deep Learning", "TensorFlow", "PyTorch", "Kubernetes", "AWS", "CI/CD", "Docker", "MLOps"],
    experience: 8,
    education: "Ph.D. in Machine Learning & Robotics",
    projects: [
      {
        title: "Distributed Autonomous Drone Fleet Navigation",
        description: "Designed multi-agent deep reinforcement learning models for complex terrain pathfinding and obstacle avoidance.",
        skills: ["Python", "PyTorch", "ROS", "AWS"]
      }
    ],
    certifications: ["NVIDIA Certified DLI Graduate", "AWS Certified Solutions Architect - Professional"],
    github_activity: {
      username: "marcus-ai",
      commits: 310,
      repos: 32,
      stars: 450,
      activityScore: 94
    },
    linkedin_activity: {
      postsCount: 35,
      engagements: 1980,
      lastUpdated: "4 hours ago",
      activityScore: 98
    },
    courses_completed: [
      {
        title: "Reinforcement Learning Specialization",
        platform: "Coursera / UofA",
        date: "2025-12-01"
      }
    ]
  },
  {
    id: "cand-6",
    name: "James Cooper",
    email: "james.cooper@codecraft.io",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face",
    title: "Junior Python Developer",
    skills: ["Python", "Django", "Flask", "SQL", "HTML", "CSS", "Git"],
    experience: 1,
    education: "B.S. in Computer Science",
    projects: [
      {
        title: "Personal Finance Budget Tracker",
        description: "Built a lightweight command-line and web application to categorize monthly credit expenses.",
        skills: ["Python", "Flask", "SQL"]
      }
    ],
    certifications: [],
    github_activity: {
      username: "jcooper-code",
      commits: 45,
      repos: 4,
      stars: 3,
      activityScore: 40
    },
    linkedin_activity: {
      postsCount: 2,
      engagements: 15,
      lastUpdated: "2 weeks ago",
      activityScore: 30
    },
    courses_completed: [
      {
        title: "Python Boot Camp",
        platform: "Udemy",
        date: "2025-08-10"
      }
    ]
  }
];
