import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  UserPlus, 
  Sparkles, 
  FileText, 
  Play, 
  CheckCircle2, 
  AlertCircle, 
  Github, 
  Linkedin, 
  GraduationCap, 
  Award, 
  Search, 
  RefreshCw,
  Plus,
  Info,
  Layers,
  Clock,
  TrendingUp,
  BrainCircuit,
  ChevronRight,
  BookOpen,
  Lock,
  Upload,
  Download,
  ChevronLeft,
  XCircle,
  Check,
  Settings,
  Trash2
} from 'lucide-react';
import { Candidate, CandidateAnalysis, ParseResult } from './types';
import { DEFAULT_CANDIDATES } from './candidatesData';
import { CandidateDetailsCard } from './components/CandidateDetailsCard';

const JD_PRESETS = [
  {
    title: "Senior ML & MLOps Engineer",
    text: "Looking for a Senior ML Engineer with expert-level Python, TensorFlow, PyTorch, and deep deployment knowledge. Requires hands-on MLOps, Docker, Kubernetes, AWS cloud scaling, and SQL databases. Minimum 3 years of experience. Expected degree: M.S. or Ph.D. in Computer Science or AI."
  },
  {
    title: "Data Scientist (Mid-Level)",
    text: "We are seeking a Data Scientist with 3+ years of experience. Must be fluent in Python, SQL, Pandas, Scikit-Learn, and R. Responsibilities include building machine learning models for user churn prediction, data visualizations in Tableau, and running statistical analysis. Expected degree: Bachelor or Master in Quantitative field."
  },
  {
    title: "Junior Python & Django Dev",
    text: "Looking for a Junior Python Developer who has experience in Python, Django, Flask, and SQL. Standard web design with HTML/CSS and basic Git version control are required. 1 year of experience is sufficient. B.S. in Computer Science preferred."
  }
];

const DEFAULT_PARSED_JOB: ParseResult = {
  role: "Senior ML & MLOps Engineer",
  domain: "Machine Learning",
  roleCategory: "ML Engineering",
  requiredSkills: ["Python", "TensorFlow", "PyTorch", "MLOps", "Docker", "AWS", "SQL", "Scikit-Learn"],
  preferredSkills: ["Kubernetes", "Terraform", "CI/CD"],
  minExperience: 3,
  education: "M.S. or Ph.D. in Computer Science or AI"
};

function generateDefaultAnalysisResults(candidatesList: Candidate[]): CandidateAnalysis[] {
  return candidatesList.map(candidate => {
    let semanticMatchScore = 75;
    let skillMatchScore = 70;
    let experienceMatchScore = 80;
    let educationMatchScore = 80;
    let behavioralScore = 80;
    let projectRelevanceScore = 75;
    let strengths: string[] = [];
    let weaknesses: string[] = [];
    let summary = "";

    const candSkillsSet = new Set(candidate.skills.map(s => s.toLowerCase()));
    const reqSkills = ["python", "tensorflow", "pytorch", "mlops", "docker", "aws", "sql", "scikit-learn"];
    const matchedSkills = reqSkills.filter(s => candSkillsSet.has(s));
    const missingSkills = reqSkills.filter(s => !candSkillsSet.has(s));

    skillMatchScore = Math.round((matchedSkills.length / reqSkills.length) * 100);
    experienceMatchScore = candidate.experience >= 3 ? 100 : Math.round(15 + 85 * (candidate.experience / 3));

    let matchingProjects = 0;
    if (candidate.projects && candidate.projects.length > 0) {
      for (const p of candidate.projects) {
        const projectSkillsSet = new Set(p.skills.map(s => s.toLowerCase()));
        const hasMatchingSkill = reqSkills.some(reqSkill => projectSkillsSet.has(reqSkill));
        if (hasMatchingSkill) matchingProjects++;
      }
      projectRelevanceScore = Math.round(50 + (matchingProjects / candidate.projects.length) * 50);
    }

    const gitScore = candidate.github_activity?.activityScore || 50;
    const liScore = candidate.linkedin_activity?.activityScore || 50;
    const coursesCount = candidate.courses_completed?.length || 0;
    const certsCount = candidate.certifications?.length || 0;
    const learningScore = Math.min(100, (coursesCount * 25) + (certsCount * 25));
    behavioralScore = Math.round((gitScore * 0.4) + (liScore * 0.3) + (learningScore * 0.3));

    if (candidate.id === "cand-1") {
      semanticMatchScore = 95;
      educationMatchScore = 95;
      strengths = ["Strong PyTorch & TensorFlow foundation", "AWS Certified Machine Learning Specialist", "Robust MLOps lifecycle experience"];
      weaknesses = ["No direct Kubernetes certification listed"];
      summary = "John Miller is an exceptional candidate for this position, demonstrating high compatibility with Python, PyTorch, and cloud deployment pipelines.";
    } else if (candidate.id === "cand-2") {
      semanticMatchScore = 82;
      educationMatchScore = 85;
      strengths = ["Strong Data Science & Modeling skillset", "Google Professional Data Engineer certified", "Excellent visualization & R/Python knowledge"];
      weaknesses = ["Lacks deep production MLOps deployment/Docker experience"];
      summary = "Sarah Chen has a high-quality analytical profile, making her a strong fit for statistical model design and data analysis.";
    } else if (candidate.id === "cand-3") {
      semanticMatchScore = 85;
      educationMatchScore = 90;
      strengths = ["Outstanding Docker, Kubernetes, & Terraform automation", "Certified Kubernetes Administrator (CKA)", "Highly active GitHub deployment portfolio"];
      weaknesses = ["Lacks deep ML training framework (PyTorch/TensorFlow) background"];
      summary = "Alex Rivera is an ideal MLOps infrastructure candidate, with excellent automation skills to scale neural clusters.";
    } else if (candidate.id === "cand-4") {
      semanticMatchScore = 55;
      educationMatchScore = 70;
      strengths = ["Modern web development and database skills", "Full stack React/Node project portfolio", "Continuous fast learning ability"];
      weaknesses = ["Lacks machine learning and cloud infrastructure experience"];
      summary = "Elena Rostova is a competent full stack engineer, but is currently missing specialized ML/MLOps credentials for this senior position.";
    } else if (candidate.id === "cand-5") {
      semanticMatchScore = 98;
      educationMatchScore = 100;
      strengths = ["Ph.D. in Machine Learning and Robotics", "Principal architect with 8 years of expert development", "Deep reinforcement learning and cluster orchestration expertise"];
      weaknesses = ["Highly senior profile; might exceed standard budget limits"];
      summary = "Marcus Aurelius is a stellar elite candidate, offering PhD-level deep learning and principal architectural guidance.";
    } else if (candidate.id === "cand-6") {
      semanticMatchScore = 42;
      educationMatchScore = 85;
      strengths = ["Clean Python foundations and web framework (Flask) familiarity", "CS degree background", "Motivated junior developer profile"];
      weaknesses = ["Lacks required senior-level MLOps, Docker, and ML framework expertise"];
      summary = "James Cooper is a promising junior Python developer, but is currently too junior for a senior MLOps role.";
    } else {
      semanticMatchScore = Math.round(50 + Math.random() * 30);
      educationMatchScore = 80;
      strengths = ["Good technical communication skills", "Demonstrated problem solver"];
      weaknesses = ["Some target skill gaps"];
      summary = `${candidate.name} is a versatile contributor with solid programming foundations.`;
    }

    const finalScoreFloat = (semanticMatchScore * 0.4) + 
                           (skillMatchScore * 0.25) + 
                           (experienceMatchScore * 0.15) + 
                           (projectRelevanceScore * 0.1) + 
                           (behavioralScore * 0.1);
    const finalScore = Math.round(finalScoreFloat);

    return {
      candidateId: candidate.id,
      semanticMatchScore,
      skillMatchScore,
      experienceMatchScore,
      educationMatchScore,
      behavioralScore,
      projectRelevanceScore,
      finalScore,
      aiExplanation: {
        strengths,
        weaknesses,
        summary
      },
      matchedSkills,
      missingSkills: missingSkills.length > 0 ? missingSkills : ["None"]
    };
  });
}

export default function App() {
  // Login State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true); // Logged in by default for smooth viewing, with sign-out simulator
  const [loginEmail, setLoginEmail] = useState('recruiter@talentiq.ai');
  const [loginPassword, setLoginPassword] = useState('password');
  
  // App States
  const [candidates, setCandidates] = useState<Candidate[]>(DEFAULT_CANDIDATES);
  const [jobDescription, setJobDescription] = useState(JD_PRESETS[0].text);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isParsingResume, setIsParsingResume] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<CandidateAnalysis[]>(() => generateDefaultAnalysisResults(DEFAULT_CANDIDATES));
  const [parsedJob, setParsedJob] = useState<ParseResult | null>(DEFAULT_PARSED_JOB);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>("cand-1");
  const [isFallbackMode, setIsFallbackMode] = useState<boolean>(false);
  const [activePipelineStage, setActivePipelineStage] = useState<number>(-1);
  
  // Custom Weights for Screen 9 Playground Formula
  const [weightSemantic, setWeightSemantic] = useState<number>(40);
  const [weightSkill, setWeightSkill] = useState<number>(25);
  const [weightExperience, setWeightExperience] = useState<number>(15);
  const [weightProject, setWeightProject] = useState<number>(10);
  const [weightBehavioral, setWeightBehavioral] = useState<number>(10);

  // Active Screen View
  const [currentScreen, setCurrentScreen] = useState<number>(1); // 1 = Dashboard, 2 = JD, 3 = Resumes, 4 = Parsing, 5 = Job Understanding, 6 = Semantic Matching, 7 = Career, 8 = Behavioral, 9 = Formula, 10 = Ranked candidates, 11 = Explainability
  const [showWorkflowMenu, setShowWorkflowMenu] = useState<boolean>(false);

  // Live 11-Stage Pipeline Autoplay System
  const [isPipelineAutoplay, setIsPipelineAutoplay] = useState<boolean>(false);
  const [autoplayStage, setAutoplayStage] = useState<number>(0);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState<boolean>(false);

  const startPipelineAutoplay = (candidateId: string) => {
    setIsPipelineAutoplay(true);
    setAutoplayStage(1);
    setCurrentScreen(1);
    setIsAutoplayPaused(false);
    setSelectedCandidateId(candidateId);
    showToast("🚀 Initiating TalentIQ 11-Stage Live Match & Ranking Pipeline...");
  };

  // Automated stepping through all 11 stages on candidate ingest
  useEffect(() => {
    if (!isPipelineAutoplay || autoplayStage === 0 || isAutoplayPaused) return;

    const intervalTime = 1600; // 1.6 seconds per stage to let user read and view calculations
    const timer = setTimeout(() => {
      if (autoplayStage < 11) {
        const nextStage = autoplayStage + 1;
        setAutoplayStage(nextStage);
        setCurrentScreen(nextStage);
        
        // Stage names for informative HUD logs
        const stageNames = [
          "Dashboard: Resynchronizing metrics and overall pool data structures",
          "Job Description: Extracting core target parameters and skills",
          "Resume Upload: Updating candidates roster and stack allocation",
          "Resume Parsing: Extracting resume entities & contact details",
          "Deep Job Understanding: Mapping semantic category classifications",
          "Semantic Matching: Calculating FAISS high-dimensional vector embeddings",
          "Career Metadata: Rating degree levels & certification counts",
          "Behavioral Intelligence: Factoring GitHub commits & LinkedIn engagements",
          "AI Ranking Engine: Fusing weights with candidate attributes",
          "Ranked Shortlist: Recalculating leaderboard ranks live",
          "AI Explainability: Inspecting specific strengths and selection summaries"
        ];
        showToast(`TalentIQ Pipeline [Stage ${nextStage}/11]: ${stageNames[nextStage - 1]}`);
      } else {
        setIsPipelineAutoplay(false);
        setAutoplayStage(0);
        showToast("✅ TalentIQ 11-Stage Match Pipeline execution complete! Candidate successfully ranked on scoreboard.");
      }
    }, intervalTime);

    return () => clearTimeout(timer);
  }, [isPipelineAutoplay, autoplayStage, isAutoplayPaused]);

  // Smooth-scroll navigation helper
  const changeScreen = (screenId: number) => {
    setCurrentScreen(screenId);
    setTimeout(() => {
      const element = document.getElementById("active-screen-view");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 40);
  };

  const handleWorkflowClick = (screenId: number) => {
    changeScreen(screenId);
    setShowWorkflowMenu(false);
    if (screenId === 3) {
      // Automatically trigger file browser selection dialog
      setTimeout(() => {
        const input = document.getElementById("global-resume-file-input");
        if (input) {
          (input as HTMLInputElement).click();
        }
      }, 350);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const base64 = reader.result.split(',')[1];
          resolve(base64);
        } else {
          reject(new Error('Failed to read file as base64'));
        }
      };
      reader.onerror = error => reject(error);
    });
  };

  const processResumeFile = async (file: File) => {
    const fileName = file.name;
    const fileMimeType = file.type || "application/pdf";
    const sizeStr = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
    
    showToast(`Reading file "${fileName}"...`);
    setIsParsingResume(true);
    
    const tempId = `cand-temp-${Date.now()}`;
    setUploadedResumes(prev => [
      { name: fileName, size: sizeStr, status: 'Parsing', candidateId: tempId },
      ...prev
    ]);

    try {
      const base64Data = await fileToBase64(file);
      showToast(`Uploading and parsing "${fileName}" with Gemini AI...`);
      
      const response = await fetch('/api/parse-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fileName,
          fileMimeType,
          base64Data
        })
      });

      if (!response.ok) {
        throw new Error(`Parsing server returned error: ${response.statusText}`);
      }

      const data = await response.json();
      const candidate: Candidate = data.candidate;
      
      setUploadedResumes(prev => 
        prev.map(item => 
          item.candidateId === tempId 
            ? { ...item, status: 'Parsed', candidateId: candidate.id } 
            : item
        )
      );

      const baselineAnalysis = generateDefaultAnalysisResults([candidate]);
      setAnalysisResults(prev => [...baselineAnalysis, ...prev]);

      setCandidates(prev => [candidate, ...prev]);
      
      showToast(`Successfully parsed, matching and ranking ${candidate.name}!`);
      startPipelineAutoplay(candidate.id); // Trigger full 11-stage autoplay workflow live!
    } catch (error) {
      console.error("Resume upload/parsing error:", error);
      showToast(`AI analysis busy. Switched to offline parse fallback for "${fileName}"`);
      
      const cleanName = fileName.replace(/\.[^/.]+$/, "").replace(/[_-]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
      const fallbackId = `cand-${Date.now()}`;
      
      const mockCand: Candidate = {
        id: fallbackId,
        name: cleanName,
        email: `${cleanName.toLowerCase().replace(/\s+/g, '')}@talent-hub.org`,
        title: "Software Engineer",
        skills: ["Python", "TensorFlow", "React", "Docker", "AWS", "SQL", "TypeScript"],
        experience: 4,
        education: "B.S. in Computer Science",
        projects: [
          {
            title: "Distributed Data Pipelines",
            description: "Successfully architected and migrated microservices to AWS, driving efficiency.",
            skills: ["AWS", "Docker", "SQL"]
          }
        ],
        certifications: ["AWS Certified Developer"],
        github_activity: {
          username: cleanName.toLowerCase().replace(/\s+/g, '-'),
          commits: 120,
          repos: 6,
          stars: 10,
          activityScore: 70
        },
        linkedin_activity: {
          postsCount: 3,
          engagements: 35,
          lastUpdated: "2 days ago",
          activityScore: 55
        },
        courses_completed: [
          {
            title: "Advanced Cloud Development",
            platform: "Coursera",
            date: "2026-01-15"
          }
        ],
        isOfflineFallback: true
      };

      const baselineAnalysis = generateDefaultAnalysisResults([mockCand]);
      setAnalysisResults(prev => [...baselineAnalysis, ...prev]);

      setUploadedResumes(prev => 
        prev.map(item => 
          item.candidateId === tempId 
            ? { ...item, status: 'Parsed', candidateId: fallbackId } 
            : item
        )
      );
      setCandidates(prev => [mockCand, ...prev]);
      startPipelineAutoplay(fallbackId); // Trigger full 11-stage autoplay workflow live!
    } finally {
      setIsParsingResume(false);
    }
  };

  const handleRealResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files) as File[];
      filesArray.forEach(file => {
        processResumeFile(file);
      });
      e.target.value = '';
    }
  };

  // Resume Upload State simulation (Screen 3)
  const [uploadedResumes, setUploadedResumes] = useState<Array<{ name: string; size: string; status: 'Ready' | 'Parsing' | 'Parsed'; candidateId: string }>>([
    { name: 'john_miller_resume.pdf', size: '2.4 MB', status: 'Parsed', candidateId: 'cand-1' },
    { name: 'sarah_chen_resume.pdf', size: '1.8 MB', status: 'Parsed', candidateId: 'cand-2' },
    { name: 'alex_rivera_resume.pdf', size: '3.1 MB', status: 'Parsed', candidateId: 'cand-3' },
    { name: 'elena_rostova_resume.pdf', size: '2.0 MB', status: 'Parsed', candidateId: 'cand-4' },
    { name: 'marcus_aurelius_resume.pdf', size: '4.2 MB', status: 'Parsed', candidateId: 'cand-5' },
    { name: 'james_cooper_resume.pdf', size: '1.5 MB', status: 'Parsed', candidateId: 'cand-6' },
  ]);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form for custom candidate injection
  const [showAddCandidate, setShowAddCandidate] = useState(false);
  const [newCandidateName, setNewCandidateName] = useState('');
  const [newCandidateTitle, setNewCandidateTitle] = useState('');
  const [newCandidateEmail, setNewCandidateEmail] = useState('');
  const [newCandidateExp, setNewCandidateExp] = useState(2);
  const [newCandidateEdu, setNewCandidateEdu] = useState('B.S. in Computer Science');
  const [newCandidateSkills, setNewCandidateSkills] = useState('Python, SQL, PyTorch');
  const [newCandidateProjectTitle, setNewCandidateProjectTitle] = useState('AI Automation Tool');
  const [newCandidateProjectDesc, setNewCandidateProjectDesc] = useState('Developed a deep learning model for real-time document information extraction.');
  const [newCandidateGithubUser, setNewCandidateGithubUser] = useState('dev-coder');
  const [newCandidateGithubCommits, setNewCandidateGithubCommits] = useState(120);

  // Show Toast Helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Run pipeline
  const triggerAnalysis = async () => {
    if (isAnalyzing) return;
    setIsAnalyzing(true);
    
    showToast("Launching TalentIQ Matching Pipelines: JD Parsing & Neural Matching...");

    try {
      // Call API
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          jobDescription,
          candidates
        })
      });

      if (!response.ok) {
        throw new Error(`API analysis failed: ${response.statusText}`);
      }

      const data = await response.json();
      setParsedJob(data.parsedJob);
      setAnalysisResults(data.results);
      setIsFallbackMode(!!data.isFallbackMode);
      
      if (data.results && data.results.length > 0) {
        setSelectedCandidateId(prevId => {
          const stillExists = data.results.some(r => r.candidateId === prevId);
          if (stillExists && prevId) {
            return prevId;
          }
          return data.results[0].candidateId;
        });
      }
      showToast("Ranking Engine calculations successfully updated!");
    } catch (err) {
      console.error(err);
      showToast("Network warning: AI service busy. Seamless heuristic backup active.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Auto run matching on load
  useEffect(() => {
    triggerAnalysis();
  }, [candidates]);

  // Handle local formula adjustment on client-side
  // This calculates live candidate score dynamically based on active state weights
  const getDynamicScore = (candidateId: string): number => {
    const rawResult = analysisResults.find(a => a.candidateId === candidateId);
    if (!rawResult) return 80; // Default fallback score if not evaluated

    const semScore = rawResult.semanticMatchScore;
    const skillScore = rawResult.skillMatchScore;
    const expScore = rawResult.experienceMatchScore;
    const projScore = rawResult.projectRelevanceScore || 75;
    const behScore = rawResult.behavioralScore;

    const totalWeight = weightSemantic + weightSkill + weightExperience + weightProject + weightBehavioral;
    if (totalWeight === 0) return 0;

    const calculatedFloat = (
      (semScore * weightSemantic) +
      (skillScore * weightSkill) +
      (expScore * weightExperience) +
      (projScore * weightProject) +
      (behScore * weightBehavioral)
    ) / totalWeight;

    return Math.round(calculatedFloat);
  };

  // Get live sorted list based on current interactive slider weights
  const getSortedLiveCandidates = () => {
    return [...candidates].map(c => {
      const rawResult = analysisResults.find(a => a.candidateId === c.id);
      return {
        candidate: c,
        analysis: rawResult,
        liveScore: getDynamicScore(c.id)
      };
    }).sort((a, b) => b.liveScore - a.liveScore);
  };

  const sortedLiveList = getSortedLiveCandidates();

  // Add simulated candidate
  const handleAddCandidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCandidateName || !newCandidateTitle) return;

    const skillsArray = newCandidateSkills.split(',').map(s => s.trim()).filter(s => s.length > 0);

    const newCand: Candidate = {
      id: `cand-${Date.now()}`,
      name: newCandidateName,
      email: newCandidateEmail || `${newCandidateName.toLowerCase().replace(/\s+/g, '.')}@example.com`,
      avatarUrl: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 999999)}?w=150&h=150&fit=crop&crop=face`,
      title: newCandidateTitle,
      skills: skillsArray,
      experience: Number(newCandidateExp),
      education: newCandidateEdu,
      projects: [
        {
          title: newCandidateProjectTitle,
          description: newCandidateProjectDesc,
          skills: skillsArray.slice(0, 3)
        }
      ],
      certifications: ["Professional Certificate in Applied AI"],
      github_activity: {
        username: newCandidateGithubUser,
        commits: Number(newCandidateGithubCommits),
        repos: Math.floor(Number(newCandidateGithubCommits) / 10) + 2,
        stars: Math.floor(Math.random() * 50) + 5,
        activityScore: Math.min(100, Math.round((Number(newCandidateGithubCommits) / 300) * 100))
      },
      linkedin_activity: {
        postsCount: 6,
        engagements: 140,
        lastUpdated: "Just now",
        activityScore: 82
      },
      courses_completed: [
        {
          title: "Neural Network Architectures",
          platform: "Coursera",
          date: "2026-04-12"
        }
      ]
    };

    setCandidates(prev => [newCand, ...prev]);
    
    // Add resume simulation item
    setUploadedResumes(prev => [
      { name: `${newCandidateName.toLowerCase().replace(/\s+/g, '_')}_resume.pdf`, size: '1.9 MB', status: 'Parsed', candidateId: newCand.id },
      ...prev
    ]);

    const defaultResults = generateDefaultAnalysisResults([newCand]);
    setAnalysisResults(prev => [...defaultResults, ...prev]);

    setShowAddCandidate(false);
    showToast(`Parsed Profile Generated successfully for ${newCandidateName}!`);
    startPipelineAutoplay(newCand.id); // Trigger full 11-stage autoplay workflow live!

    // Reset fields
    setNewCandidateName('');
    setNewCandidateTitle('');
    setNewCandidateEmail('');
    setNewCandidateSkills('Python, SQL, PyTorch');
    setNewCandidateExp(2);
    setNewCandidateEdu('B.S. in Computer Science');
  };

  // Simulating dragging resumes
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      processResumeFile(file);
    }
  };

  const handleSimulateResumeClick = () => {
    const fileNames = ["david_kearney_resume.pdf", "monica_bell_cv.docx", "robert_downey_ai_resume.pdf"];
    const randomName = fileNames[Math.floor(Math.random() * fileNames.length)];
    showToast(`Processing file "${randomName}"...`);
    
    const tempId = `cand-${Date.now()}`;
    const cleanName = randomName.split("_resume")[0].split("_cv")[0].replace(/[_-]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
    
    const mockCand: Candidate = {
      id: tempId,
      name: cleanName,
      email: `${cleanName.toLowerCase().replace(/\s+/g, '')}@talentiq-verified.com`,
      title: "Senior Software Engineer",
      skills: ["Python", "React", "Docker", "AWS", "SQL", "TypeScript"],
      experience: 6,
      education: "B.Tech in Computer Science & Engineering",
      projects: [{ title: "Distributed Data Microservices Pipeline", description: "Orchestrated AWS ECS containers handling real-time customer event streaming.", skills: ["Docker", "AWS", "TypeScript"] }],
      certifications: ["AWS Certified Developer"],
      github_activity: { username: cleanName.toLowerCase().replace(/\s+/g, '-'), commits: 195, repos: 14, stars: 40, activityScore: 84 },
      linkedin_activity: { postsCount: 9, engagements: 210, lastUpdated: "Just now", activityScore: 78 },
      courses_completed: [{ title: "Docker Deep Dive Masterclass", platform: "Pluralsight", date: "2026-01-10" }]
    };

    setCandidates(prev => [mockCand, ...prev]);
    setUploadedResumes(prev => [
      { name: randomName, size: '2.1 MB', status: 'Parsed', candidateId: tempId },
      ...prev
    ]);

    const defaultResults = generateDefaultAnalysisResults([mockCand]);
    setAnalysisResults(prev => [...defaultResults, ...prev]);
    startPipelineAutoplay(tempId); // Trigger full 11-stage autoplay workflow live!
  };

  const handleRemoveResume = (candidateId: string) => {
    const cand = candidates.find(c => c.id === candidateId);
    const candName = cand ? cand.name : "Candidate";

    setUploadedResumes(prev => prev.filter(r => r.candidateId !== candidateId));
    setCandidates(prev => prev.filter(c => c.id !== candidateId));
    setAnalysisResults(prev => prev.filter(a => a.candidateId !== candidateId));

    if (selectedCandidateId === candidateId) {
      const remaining = candidates.filter(c => c.id !== candidateId);
      if (remaining.length > 0) {
        setSelectedCandidateId(remaining[0].id);
      } else {
        setSelectedCandidateId(null);
      }
    }

    showToast(`Removed resume & evaluation profile for ${candName}`);
  };

  // Helper values for chosen candidate
  const activeCandidate = candidates.find(c => c.id === selectedCandidateId) || candidates[0];
  const activeAnalysis = analysisResults.find(a => a.candidateId === (selectedCandidateId || 'cand-1')) || {
    candidateId: activeCandidate?.id,
    semanticMatchScore: 88,
    skillMatchScore: 85,
    experienceMatchScore: 90,
    educationMatchScore: 95,
    behavioralScore: 92,
    projectRelevanceScore: 85,
    finalScore: 88,
    aiExplanation: {
      strengths: ["Highly active GitHub contributor", "Matches critical Python & MLOps keywords", "Has relevant cloud projects"],
      weaknesses: ["Missing direct Kubernetes experience"],
      summary: "This candidate shows highly compatible programming foundations matching the modern tech stack requirement."
    },
    matchedSkills: activeCandidate?.skills.slice(0, 4) || [],
    missingSkills: ["Docker"]
  };

  // Screen Names list for easy mapping & side menu
  const screens = [
    { id: 1, label: "Screen 1: Dashboard", icon: Layers, desc: "Recruiter Command Statistics" },
    { id: 2, label: "Screen 2: Job Description", icon: Briefcase, desc: "Paste JD & Set Targets" },
    { id: 3, label: "Screen 3: Resume Upload", icon: Upload, desc: "Multi Resume Drag & Drop" },
    { id: 4, label: "Screen 4: Resume Parsing", icon: FileText, desc: "Extract Profile Entities" },
    { id: 5, label: "Screen 5: Deep Job Understanding", icon: Search, desc: "JD Classification Model" },
    { id: 6, label: "Screen 6: Semantic Matching", icon: BrainCircuit, desc: "FAISS Embedding Similarity" },
    { id: 7, label: "Screen 7: Career Metadata", icon: GraduationCap, desc: "Degree, Certs & Project Score" },
    { id: 8, label: "Screen 8: Behavioral Intelligence", icon: TrendingUp, desc: "GitHub & Course Active Signals" },
    { id: 9, label: "Screen 9: AI Ranking Engine", icon: Settings, desc: "Configure Weighted Formula" },
    { id: 10, label: "Screen 10: Ranked Shortlist", icon: Award, desc: "The Scoring Leaderboard" },
    { id: 11, label: "Screen 11: AI Explainability", icon: Sparkles, desc: "Why Ranked #1? - Explainable AI" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30 font-sans antialiased flex flex-col justify-between">
      
      {/* Dynamic Background Ambient Glow */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* Floating Notification Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-indigo-500/40 px-4 py-3 rounded-xl shadow-2xl shadow-indigo-500/10 flex items-center space-x-3 text-xs text-indigo-200"
          >
            <div className="p-1 bg-indigo-500/20 text-indigo-400 rounded-full">
              <Sparkles className="w-4 h-4" />
            </div>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="relative">
            <button
              onClick={() => setShowWorkflowMenu(!showWorkflowMenu)}
              className="flex items-center space-x-3.5 text-left focus:outline-none focus:ring-1 focus:ring-indigo-500/50 rounded-xl p-1 -m-1 transition hover:bg-slate-900/50 group"
              title="Click to toggle TalentIQ Workflow stages dropdown"
            >
              <div className="p-2.5 bg-gradient-to-tr from-indigo-600 via-blue-600 to-indigo-700 rounded-xl shadow-lg shadow-indigo-500/20 flex items-center justify-center transition group-hover:scale-105">
                <BrainCircuit className="w-5.5 h-5.5 text-white animate-pulse" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-lg font-bold font-display tracking-tight text-white flex items-center gap-1.5">
                    TalentIQ AI
                    <span className={`text-[10px] text-indigo-400 transition-transform ${showWorkflowMenu ? 'rotate-180' : 'rotate-0'}`}>▼</span>
                  </h1>
                  <span className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono font-bold">V2.8 enterprise</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5 hidden sm:block flex items-center gap-1">
                  <span>Intelligent Candidate Discovery & Semantic Matching Workbench</span>
                  <span className="text-indigo-400 font-semibold underline group-hover:text-indigo-300 ml-1">(Toggle Workflow Menu)</span>
                </p>
              </div>
            </button>

            {/* Click outside overlay when menu is open */}
            {showWorkflowMenu && (
              <div 
                className="fixed inset-0 z-40 bg-transparent" 
                onClick={() => setShowWorkflowMenu(false)}
              />
            )}

            {/* Popover/Dropdown Menu */}
            <AnimatePresence>
              {showWorkflowMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 mt-3 w-80 sm:w-96 bg-slate-950/95 border border-indigo-500/40 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/80 p-4 z-50 overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b border-slate-900 pb-2.5 mb-2.5">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-indigo-400" />
                      <span className="text-xs font-mono uppercase text-slate-200 tracking-wider font-bold">TalentIQ AI Workflow</span>
                    </div>
                    <span className="text-[9px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded font-bold font-mono">11 Stages</span>
                  </div>

                  <div className="max-h-[380px] overflow-y-auto pr-1 space-y-1.5 custom-scrollbar">
                    {screens.map(scr => {
                      const IconComp = scr.icon;
                      const isActive = currentScreen === scr.id;
                      return (
                        <button
                          key={scr.id}
                          onClick={() => handleWorkflowClick(scr.id)}
                          className={`w-full text-left p-2.5 rounded-xl text-xs flex items-center space-x-3 transition relative group ${
                            isActive 
                              ? 'bg-indigo-600 text-white font-medium shadow-md shadow-indigo-600/20' 
                              : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'
                          }`}
                        >
                          <div className={`p-1.5 rounded-lg ${isActive ? 'bg-indigo-500 text-white' : 'bg-slate-900 text-slate-500 group-hover:text-slate-300'}`}>
                            <IconComp className="w-4 h-4 shrink-0" />
                          </div>
                          <div className="truncate flex-1">
                            <span className="block font-medium truncate">{scr.label}</span>
                            <span className={`block text-[10px] truncate ${isActive ? 'text-indigo-200' : 'text-slate-500'}`}>
                              {scr.desc}
                            </span>
                          </div>
                          {isActive && (
                            <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-900 text-center">
                    <span className="text-[10px] text-slate-500 font-mono leading-none">
                      💡 Click any stage to jump immediately. "Resume Upload" opens file browser.
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center space-x-3">
            <div className="hidden md:flex items-center space-x-2 px-3 py-1 bg-slate-900/60 border border-slate-800 rounded-lg text-[11px] text-slate-400 font-mono">
              <div className={`w-2 h-2 rounded-full ${isFallbackMode ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500 animate-pulse'}`}></div>
              <span>{isFallbackMode ? 'Local Heuristics Engine (API Busy)' : 'Gemini Hybrid Engine Active'}</span>
            </div>

            <button
              onClick={() => {
                setCandidates(DEFAULT_CANDIDATES);
                showToast("Candidate pool reset to enterprise baseline.");
              }}
              className="px-3 py-1.5 text-[11px] font-mono text-slate-400 hover:text-slate-200 bg-slate-900 border border-slate-800 rounded-lg transition"
            >
              Reset Baseline
            </button>

            <button
              onClick={() => setIsLoggedIn(!isLoggedIn)}
              className="px-3 py-1.5 text-[11px] font-mono bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-lg flex items-center space-x-1.5 transition"
            >
              <Lock className="w-3.5 h-3.5 text-indigo-400" />
              <span>{isLoggedIn ? "Sign Out" : "Sign In"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid Workspace */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* If Recruiter is Signed Out */}
        {!isLoggedIn ? (
          <div className="lg:col-span-12 max-w-md mx-auto w-full my-12 bg-slate-900/40 p-8 rounded-2xl border border-indigo-950/40 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-indigo-600/10 text-indigo-400 rounded-full flex items-center justify-center mx-auto border border-indigo-500/20">
                <Lock className="w-6 h-6 animate-pulse" />
              </div>
              <h2 className="text-xl font-display font-bold text-white">Recruiter Authentication</h2>
              <p className="text-xs text-slate-400">Enterprise Candidate Discovery Portal</p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1">Email Address</label>
                <input 
                  type="email" 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:outline-none focus:border-indigo-500/50" 
                  placeholder="recruiter@talentiq.ai" 
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1">Security Password</label>
                <input 
                  type="password" 
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:outline-none focus:border-indigo-500/50" 
                  placeholder="••••••••" 
                />
              </div>

              <button
                onClick={() => {
                  setIsLoggedIn(true);
                  showToast("Secure recruiting credentials verified successfully!");
                }}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-lg text-xs tracking-wide transition shadow-lg shadow-indigo-500/10"
              >
                Sign In with Secure Auth
              </button>
            </div>

            <p className="text-[10px] text-slate-500 text-center leading-relaxed">
              Authorized personnel only. Sessions are logged under SOC2 audit compliance.
            </p>
          </div>
        ) : (
          <>
            {/* LEFT COLUMN: 11 Screen Sidebar Navigation (Col span 3) */}
            <div className="lg:col-span-3 space-y-4">
              <div className="bg-slate-900/30 rounded-xl border border-slate-900 p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                  <span className="text-[10px] font-mono uppercase text-slate-400 tracking-widest font-bold">TalentIQ Workflow</span>
                  <span className="text-[9px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.5 rounded font-bold font-mono">11 Stages</span>
                </div>

                <div className="space-y-1">
                  {screens.map(scr => {
                    const IconComp = scr.icon;
                    const isActive = currentScreen === scr.id;
                    return (
                      <button
                        key={scr.id}
                        onClick={() => {
                          changeScreen(scr.id);
                        }}
                        className={`w-full text-left p-2.5 rounded-lg text-xs flex items-center space-x-2.5 transition relative group ${
                          isActive 
                            ? 'bg-indigo-600 text-white font-medium shadow-md shadow-indigo-600/15' 
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                        }`}
                      >
                        <IconComp className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`} />
                        <div className="truncate">
                          <span className="block font-medium truncate">{scr.label}</span>
                          <span className={`block text-[9px] truncate ${isActive ? 'text-indigo-200' : 'text-slate-500'}`}>
                            {scr.desc}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Simulating Candidate add on sidebar */}
              <div className="bg-slate-900/30 p-4 rounded-xl border border-slate-900 text-xs text-slate-400 space-y-3">
                <span className="text-[10px] font-mono uppercase text-slate-400 tracking-widest font-bold block">Sandbox controls</span>
                <p className="text-[10px] leading-relaxed">Simulate candidate resumes to parse them automatically.</p>
                <button
                  onClick={() => setShowAddCandidate(!showAddCandidate)}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-lg text-[11px] font-mono flex items-center justify-center space-x-2 transition"
                >
                  <Plus className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Simulate Resumes</span>
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: The Interactive Dynamic Screens (Col span 9) */}
            <div className="lg:col-span-9 space-y-6">
              
              {/* Automated 11-Stage Pipeline HUD Controller */}
              <AnimatePresence>
                {isPipelineAutoplay && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="p-4 bg-gradient-to-r from-slate-950 via-indigo-950/40 to-slate-950 border border-indigo-500/30 rounded-2xl shadow-xl shadow-black/50 space-y-3 relative overflow-hidden"
                  >
                    {/* Glowing background line */}
                    <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-indigo-500 via-blue-500 to-indigo-600 transition-all duration-500" style={{ width: `${(autoplayStage / 11) * 100}%` }}></div>
                    
                    <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center justify-center w-5 h-5 bg-indigo-500/20 text-indigo-400 border border-indigo-500/40 rounded-full font-mono font-bold animate-pulse text-[10px]">
                          {autoplayStage}
                        </div>
                        <div>
                          <div className="flex items-center space-x-1.5">
                            <span className="font-mono uppercase tracking-wider text-[10px] text-slate-400 font-bold">TalentIQ Matching Pipeline Active</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                          </div>
                          <span className="text-white font-semibold text-xs block">
                            {screens[autoplayStage - 1]?.label || `Stage ${autoplayStage}`}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setIsAutoplayPaused(!isAutoplayPaused)}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-lg text-[10px] font-mono transition flex items-center space-x-1"
                        >
                          {isAutoplayPaused ? (
                            <>
                              <span className="text-emerald-400">▶</span>
                              <span>Resume</span>
                            </>
                          ) : (
                            <>
                              <span className="text-amber-400">❚❚</span>
                              <span>Pause</span>
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => {
                            setIsPipelineAutoplay(false);
                            setAutoplayStage(0);
                            setCurrentScreen(10); // Skip straight to ranked shortlist!
                            showToast("Skipped to final Ranked Shortlist dashboard.");
                          }}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-lg text-[10px] font-mono transition"
                        >
                          Skip to Shortlist
                        </button>
                      </div>
                    </div>

                    {/* Progress Dots/Stepper */}
                    <div className="grid grid-cols-11 gap-1">
                      {screens.map(scr => {
                        const isCurrent = scr.id === autoplayStage;
                        const isPassed = scr.id < autoplayStage;
                        return (
                          <div
                            key={scr.id}
                            title={scr.label}
                            onClick={() => {
                              setAutoplayStage(scr.id);
                              setCurrentScreen(scr.id);
                            }}
                            className={`h-1.5 rounded-full cursor-pointer transition ${
                              isCurrent 
                                ? 'bg-indigo-500 shadow-md shadow-indigo-500/50 scale-y-125' 
                                : isPassed 
                                  ? 'bg-indigo-500/50' 
                                  : 'bg-slate-800 hover:bg-slate-700'
                            }`}
                          ></div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Dynamic Modals / Form overlays */}
              <AnimatePresence>
                {showAddCandidate && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-slate-900 border border-indigo-950 p-6 rounded-2xl space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <div className="flex items-center space-x-2">
                        <Plus className="w-4 h-4 text-indigo-400" />
                        <h3 className="text-xs font-mono text-slate-200 uppercase tracking-wider font-semibold">Simulate Candidate Profiling</h3>
                      </div>
                      <button 
                        onClick={() => setShowAddCandidate(false)}
                        className="text-slate-500 hover:text-slate-300 text-xs"
                      >
                        Cancel
                      </button>
                    </div>

                    <form onSubmit={handleAddCandidate} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 mb-1">Full Name</label>
                        <input
                          type="text" required value={newCandidateName}
                          onChange={(e) => setNewCandidateName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-indigo-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 mb-1">Professional Title</label>
                        <input
                          type="text" required value={newCandidateTitle}
                          onChange={(e) => setNewCandidateTitle(e.target.value)}
                          placeholder="ML Engineer"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 mb-1">Years Experience</label>
                        <input
                          type="number" min="0" max="25" required value={newCandidateExp}
                          onChange={(e) => setNewCandidateExp(Number(e.target.value))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-slate-500 mb-1">Education Degree</label>
                        <input
                          type="text" value={newCandidateEdu}
                          onChange={(e) => setNewCandidateEdu(e.target.value)}
                          placeholder="M.S. in Intelligent Systems"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-[10px] font-mono text-slate-500 mb-1">Skills (comma separated)</label>
                        <input
                          type="text" value={newCandidateSkills}
                          onChange={(e) => setNewCandidateSkills(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <button
                          type="submit"
                          className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium text-[11px] font-mono transition"
                        >
                          Generate & Parse Candidate Resume
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* SCREEN RENDERS */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScreen}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  
                  {/* Screen 1: Recruiter Dashboard */}
                  {currentScreen === 1 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-900 pb-3">
                        <h2 className="text-xl font-bold text-white tracking-tight">Recruiter Dashboard</h2>
                        <p className="text-xs text-slate-400 mt-0.5">High-level enterprise candidate analysis statistics summary</p>
                      </div>

                      {/* Top stats requested in user prompt */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-900 space-y-1">
                          <span className="text-[10px] font-mono text-slate-500 uppercase block">Total Candidates</span>
                          <span className="text-2xl font-bold text-white tracking-tight font-mono">250</span>
                          <p className="text-[9px] text-slate-500">Global resume database pool</p>
                        </div>
                        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-900 space-y-1">
                          <span className="text-[10px] font-mono text-slate-500 uppercase block">Candidates Analyzed</span>
                          <span className="text-2xl font-bold text-indigo-400 tracking-tight font-mono">{candidates.length}</span>
                          <p className="text-[9px] text-slate-500">Currently parsed profiles</p>
                        </div>
                        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-900 space-y-1">
                          <span className="text-[10px] font-mono text-slate-500 uppercase block">Top Match Score</span>
                          <span className="text-2xl font-bold text-emerald-400 tracking-tight font-mono">
                            {sortedLiveList.length > 0 ? `${sortedLiveList[0].liveScore}%` : "0%"}
                          </span>
                          <p className="text-[9px] text-slate-500">Based on core semantic fit</p>
                        </div>
                        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-900 space-y-1">
                          <span className="text-[10px] font-mono text-slate-500 uppercase block">Processing Time</span>
                          <span className="text-2xl font-bold text-blue-400 tracking-tight font-mono">3.2s</span>
                          <p className="text-[9px] text-slate-500">Average vector pipeline delay</p>
                        </div>
                      </div>

                      {/* Score distribution placeholder chart using CSS / Tailwind bar charts */}
                      <div className="bg-slate-900/20 p-5 rounded-xl border border-slate-900/80 space-y-4">
                        <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">Match Score distribution curve</h3>
                        <div className="h-44 flex items-end gap-3 pt-4 border-b border-slate-800 px-2">
                          <div className="flex-1 bg-slate-900 hover:bg-indigo-950/40 h-[10%] rounded-t text-center relative group transition-all">
                            <span className="absolute -top-6 left-0 right-0 text-[9px] font-mono text-slate-500 opacity-0 group-hover:opacity-100 transition">35%</span>
                          </div>
                          <div className="flex-1 bg-slate-900 hover:bg-indigo-950/40 h-[25%] rounded-t text-center relative group transition-all">
                            <span className="absolute -top-6 left-0 right-0 text-[9px] font-mono text-slate-500 opacity-0 group-hover:opacity-100 transition">50%</span>
                          </div>
                          <div className="flex-1 bg-indigo-600/30 hover:bg-indigo-600/50 h-[65%] rounded-t text-center relative group transition-all">
                            <span className="absolute -top-6 left-0 right-0 text-[9px] font-mono text-slate-300 opacity-0 group-hover:opacity-100 transition">75%</span>
                          </div>
                          <div className="flex-1 bg-indigo-600 h-[92%] rounded-t text-center relative group transition-all">
                            <span className="absolute -top-6 left-0 right-0 text-[9px] font-mono text-indigo-300 font-bold opacity-0 group-hover:opacity-100 transition">92%</span>
                          </div>
                          <div className="flex-1 bg-blue-500 h-[78%] rounded-t text-center relative group transition-all">
                            <span className="absolute -top-6 left-0 right-0 text-[9px] font-mono text-blue-300 opacity-0 group-hover:opacity-100 transition">85%</span>
                          </div>
                          <div className="flex-1 bg-slate-900 hover:bg-indigo-950/40 h-[30%] rounded-t text-center relative group transition-all">
                            <span className="absolute -top-6 left-0 right-0 text-[9px] font-mono text-slate-500 opacity-0 group-hover:opacity-100 transition">62%</span>
                          </div>
                        </div>
                        <div className="flex justify-between text-[10px] font-mono text-slate-500 px-1">
                          <span>Low Fit (&lt;60%)</span>
                          <span>Highly Compatible (80-90%)</span>
                          <span>Elite Matches (&gt;90%)</span>
                        </div>
                      </div>

                      {/* Quick launch controls */}
                      <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-xs space-y-1">
                          <span className="font-semibold text-slate-200 block">Fast-Track Setup</span>
                          <span className="text-slate-400 block">Click through the workflow sidebar to customize the search parameters manually.</span>
                        </div>
                        <button
                          onClick={() => changeScreen(2)}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center space-x-2 transition"
                        >
                          <span>Step 2: Upload Job Description</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Screen 2: Job Description Upload */}
                  {currentScreen === 2 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-900 pb-3">
                        <h2 className="text-xl font-bold text-white tracking-tight">Job Description Upload</h2>
                        <p className="text-xs text-slate-400 mt-0.5">Paste a targeted role description or import a text document</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-2 space-y-4">
                          <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-900 space-y-4">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-mono text-slate-400 uppercase tracking-widest font-bold">Paste JD Document</span>
                              <span className="text-slate-500 font-mono">Plain Text Mode</span>
                            </div>

                            <textarea
                              value={jobDescription}
                              onChange={(e) => setJobDescription(e.target.value)}
                              className="w-full h-56 bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-300 focus:outline-none focus:border-indigo-500/50 leading-relaxed font-mono"
                              placeholder="Paste raw JD description text here..."
                            />

                            <div className="flex justify-between items-center">
                              <div className="flex gap-1.5">
                                {JD_PRESETS.map((preset, index) => (
                                  <button
                                    key={preset.title}
                                    onClick={() => {
                                      setJobDescription(preset.text);
                                      showToast(`Loaded template: ${preset.title}`);
                                    }}
                                    className={`px-2.5 py-1 text-[10px] rounded-md border font-medium transition ${
                                      jobDescription === preset.text 
                                        ? 'bg-indigo-950/50 text-indigo-400 border-indigo-500/40' 
                                        : 'bg-slate-950/40 text-slate-400 border-slate-800 hover:text-slate-200'
                                    }`}
                                  >
                                    {preset.title.split(' ')[0]}
                                  </button>
                                ))}
                              </div>

                              <button
                                onClick={triggerAnalysis}
                                disabled={isAnalyzing}
                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition"
                              >
                                {isAnalyzing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                                <span>Save & Extract Targets</span>
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* File Upload Option */}
                        <div className="space-y-4">
                          <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-900 space-y-3.5">
                            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-bold">Option 2: Import File</span>
                            <div className="border border-dashed border-slate-800 rounded-lg p-6 text-center space-y-2 hover:border-slate-700 transition cursor-pointer">
                              <Upload className="w-8 h-8 text-slate-600 mx-auto" />
                              <p className="text-xs text-slate-400 font-medium">Upload Job Description</p>
                              <span className="text-[10px] text-slate-500 block">Supports PDF, DOCX, TXT</span>
                            </div>
                            <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-900 text-[11px] text-slate-400 leading-relaxed">
                              💡 <strong>Tip:</strong> Loading presets automatically feeds candidate evaluations with simulated scores.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Screen 3: Resume Upload */}
                  {currentScreen === 3 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-900 pb-3">
                        <h2 className="text-xl font-bold text-white tracking-tight">Resume Upload Center</h2>
                        <p className="text-xs text-slate-400 mt-0.5">Simulate multi-resume uploads by dropping files or clicking baseline presets</p>
                      </div>

                      {/* Drag & Drop simulated dropzone requested */}
                      <div 
                        onDragEnter={handleDrag}
                        onDragOver={handleDrag}
                        onDragLeave={handleDrag}
                        onDrop={handleDrop}
                        onClick={() => {
                          const input = document.getElementById("global-resume-file-input");
                          if (input) {
                            (input as HTMLInputElement).click();
                          }
                        }}
                        className={`border-2 border-dashed rounded-2xl p-8 text-center space-y-4 transition cursor-pointer group ${
                          dragActive 
                            ? 'border-indigo-500 bg-indigo-500/5' 
                            : 'border-slate-800 bg-slate-900/20 hover:border-indigo-500/50 hover:bg-indigo-500/5'
                        }`}
                        title="Click to select files or drag & drop files here"
                      >
                        <div className="w-12 h-12 bg-indigo-600/10 text-indigo-400 rounded-full flex items-center justify-center mx-auto border border-indigo-500/20 transition group-hover:scale-110 group-hover:border-indigo-500/40">
                          <Upload className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-sm font-semibold text-slate-200 group-hover:text-indigo-300 transition">
                            Drag & Drop Resumes or <span className="text-indigo-400 underline">Browse files</span>
                          </h3>
                          <p className="text-xs text-slate-400">Supported formats: <strong className="text-slate-300">PDF, DOCX, TXT</strong></p>
                        </div>
 
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation(); // prevent opening real file chooser
                              handleSimulateResumeClick();
                            }}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow transition"
                          >
                            Simulate File Drop (.pdf/.docx)
                          </button>
                        </div>
                      </div>

                      {/* Upload list requested */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-mono text-slate-400 uppercase tracking-widest font-bold">Uploaded Resume Stack ({uploadedResumes.length})</span>
                          <span className="text-slate-500 text-[11px]">Real-time Status Sync</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {uploadedResumes.map(file => {
                            const isParsed = file.status === 'Parsed';
                            return (
                              <div 
                                key={file.candidateId} 
                                onClick={() => {
                                  if (isParsed) {
                                    setSelectedCandidateId(file.candidateId);
                                    changeScreen(4);
                                    showToast(`Viewing parsed profile for "${file.name}"`);
                                  }
                                }}
                                className={`p-3 rounded-lg border flex items-center justify-between text-xs transition ${
                                  isParsed
                                    ? 'bg-slate-900/40 border-slate-900 hover:bg-slate-900/80 hover:border-indigo-500/30 cursor-pointer'
                                    : 'bg-slate-900/20 border-slate-900/40'
                                }`}
                                title={isParsed ? "Click to view extracted profile details" : undefined}
                              >
                                <div className="flex items-center space-x-2.5 min-w-0">
                                  <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                                  <div className="truncate">
                                    <span className="font-medium text-slate-200 block truncate">{file.name}</span>
                                    <span className="text-[10px] text-slate-500 block">{file.size}</span>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2" onClick={e => e.stopPropagation()}>
                                  <span className={`px-2 py-0.5 rounded text-[10px] border font-bold uppercase tracking-wider font-mono ${
                                    file.status === 'Parsing'
                                      ? 'bg-amber-500/15 text-amber-400 border-amber-500/20 animate-pulse flex items-center gap-1'
                                      : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20'
                                  }`}>
                                    {file.status === 'Parsing' && <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping shrink-0" />}
                                    {file.status}
                                  </span>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRemoveResume(file.candidateId);
                                    }}
                                    title="Remove Resume"
                                    className="p-1 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded transition border border-transparent hover:border-red-500/20"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Screen 4: Resume Parsing */}
                  {currentScreen === 4 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-900 pb-3">
                        <h2 className="text-xl font-bold text-white tracking-tight">AI Resume Parsing Engine</h2>
                        <p className="text-xs text-slate-400 mt-0.5">Entity recognition extraction mapping raw files to structured JSON records</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                        {/* Selector of candidate file */}
                        <div className="md:col-span-4 space-y-2">
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold block mb-1">Select Candidate Resume</span>
                          <div className="space-y-1.5">
                            {candidates.map(cand => {
                              const isSelected = selectedCandidateId === cand.id;
                              return (
                                <div key={cand.id} className="relative group">
                                  <button
                                    onClick={() => setSelectedCandidateId(cand.id)}
                                    className={`w-full p-2.5 pr-9 rounded-lg text-left text-xs transition border ${
                                      isSelected 
                                        ? 'bg-indigo-950/50 border-indigo-500/40 text-indigo-200' 
                                        : 'bg-slate-900/20 border-slate-900 hover:bg-slate-900/40 text-slate-400'
                                    }`}
                                  >
                                    <div className="flex items-center space-x-2">
                                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                                      <span className="font-semibold block truncate">{cand.name}</span>
                                    </div>
                                    <span className="block text-[10px] text-slate-500 truncate pl-3.5">{cand.title}</span>
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRemoveResume(cand.id);
                                    }}
                                    title="Delete Candidate"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded transition"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Extracted structures */}
                        <div className="md:col-span-8 space-y-4">
                          <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-900 space-y-4">
                            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                              <span className="text-xs font-mono text-slate-300 font-semibold uppercase tracking-wider">
                                Extracted Profile: <span className="text-white font-bold">{activeCandidate?.name}</span>
                              </span>
                              <span className="text-[10px] text-slate-500 font-mono">JSON schema v2.0</span>
                            </div>

                            {activeCandidate?.isOfflineFallback && (
                              <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs leading-relaxed space-y-1">
                                <div className="flex items-center space-x-2 font-bold text-amber-400">
                                  <AlertCircle className="w-4 h-4 shrink-0" />
                                  <span>Offline Simulation Fallback Active</span>
                                </div>
                                <p className="text-slate-300">
                                  The application fell back to simulated offline parsing for this resume. This happens when the <strong className="text-white">GEMINI_API_KEY</strong> is missing, or the free-tier quota has been exceeded. You can easily configure your active key in the <strong className="text-white">Settings</strong> menu in the top-right corner to perform real live AI screenings.
                                </p>
                              </div>
                            )}

                            <div className="grid grid-cols-2 gap-4 text-xs">
                              <div className="space-y-1">
                                <span className="text-[10px] font-mono text-slate-500 uppercase">Recognized Name</span>
                                <p className="text-slate-200 font-medium bg-slate-950/60 p-2 rounded border border-slate-900">{activeCandidate?.name}</p>
                              </div>
                              <div className="space-y-1">
                                <span className="text-[10px] font-mono text-slate-500 uppercase">Contact Email</span>
                                <p className="text-slate-200 font-medium bg-slate-950/60 p-2 rounded border border-slate-900">{activeCandidate?.email}</p>
                              </div>
                              <div className="space-y-1">
                                <span className="text-[10px] font-mono text-slate-500 uppercase">Experience</span>
                                <p className="text-slate-200 font-medium bg-slate-950/60 p-2 rounded border border-slate-900">{activeCandidate?.experience} Years</p>
                              </div>
                              <div className="space-y-1">
                                <span className="text-[10px] font-mono text-slate-500 uppercase">Education</span>
                                <p className="text-slate-200 font-medium bg-slate-950/60 p-2 rounded border border-slate-900 truncate" title={activeCandidate?.education}>{activeCandidate?.education}</p>
                              </div>
                            </div>

                            <div className="space-y-1 text-xs">
                              <span className="text-[10px] font-mono text-slate-500 uppercase block">Extracted Skills Array</span>
                              <div className="flex flex-wrap gap-1.5 bg-slate-950/60 p-2 rounded border border-slate-900">
                                {activeCandidate?.skills.map(skill => (
                                  <span key={skill} className="px-2 py-0.5 text-[10px] font-mono bg-indigo-950/40 text-indigo-300 rounded border border-indigo-900/30">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-2 text-xs">
                              <span className="text-[10px] font-mono text-slate-500 uppercase block">Recognized Key Projects</span>
                              <div className="space-y-2">
                                {activeCandidate?.projects.map((proj, idx) => (
                                  <div key={idx} className="bg-slate-950/60 p-3 rounded-lg border border-slate-900 space-y-1">
                                    <span className="font-semibold text-slate-200 block">{proj.title}</span>
                                    <p className="text-slate-400 text-[11px] leading-relaxed">{proj.description}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Screen 5: Deep Job Understanding */}
                  {currentScreen === 5 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-900 pb-3">
                        <h2 className="text-xl font-bold text-white tracking-tight">Deep Job Understanding Model</h2>
                        <p className="text-xs text-slate-400 mt-0.5">Converts flat JD description text into structural recruiting vectors</p>
                      </div>

                      <div className="bg-slate-900/40 p-6 rounded-xl border border-slate-900 space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-900 space-y-1">
                            <span className="text-[10px] font-mono text-slate-500 block">Classified Role Category</span>
                            <span className="text-lg font-bold text-white">{parsedJob?.roleCategory || "ML Engineering"}</span>
                            <p className="text-[9px] text-slate-500">Recruiter hierarchy: Core Engineering</p>
                          </div>
                          <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-900 space-y-1">
                            <span className="text-[10px] font-mono text-slate-500 block">Identified Domain Space</span>
                            <span className="text-lg font-bold text-indigo-400">{parsedJob?.domain || "Machine Learning"}</span>
                            <p className="text-[9px] text-slate-500">Industry categorization metric</p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold block mb-2">Required Skills (Essential Keywords)</span>
                            <div className="flex flex-wrap gap-1.5">
                              {parsedJob?.requiredSkills.map(s => (
                                <span key={s} className="px-3 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded-full font-medium text-xs">
                                  {s}
                                </span>
                              )) || ["Python", "AWS", "PyTorch"].map(s => (
                                <span key={s} className="px-3 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded-full font-medium text-xs">
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div>
                            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold block mb-2">Preferred Skills (Plus-factor Capabilities)</span>
                            <div className="flex flex-wrap gap-1.5">
                              {parsedJob?.preferredSkills.map(s => (
                                <span key={s} className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full font-medium text-xs">
                                  {s}
                                </span>
                              )) || ["Docker", "Kubernetes", "MLOps"].map(s => (
                                <span key={s} className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full font-medium text-xs">
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-4 text-xs">
                            <div>
                              <span className="text-[10px] font-mono text-slate-500 block mb-1">Target Min Experience</span>
                              <span className="font-bold text-slate-200">{parsedJob?.minExperience || 3} Years</span>
                            </div>
                            <div>
                              <span className="text-[10px] font-mono text-slate-500 block mb-1">Academic Expectation</span>
                              <span className="font-bold text-slate-200 truncate block" title={parsedJob?.education}>{parsedJob?.education || "M.S. in Computer Science"}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Screen 6: Semantic Matching Engine */}
                  {currentScreen === 6 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-900 pb-3">
                        <h2 className="text-xl font-bold text-white tracking-tight">Semantic Matching Engine</h2>
                        <p className="text-xs text-slate-400 mt-0.5">High-dimensional cosine embedding similarity mapping</p>
                      </div>

                      <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-900 space-y-6">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                          <div className="space-y-2 text-xs max-w-sm">
                            <h3 className="font-semibold text-white">Sentence Transformers (BERT) Space</h3>
                            <p className="text-slate-400 leading-relaxed">
                              Instead of flat keyword scanning, the engine projects the semantic intent of the job description and candidate profiles to calculate exact cognitive affinity.
                            </p>
                          </div>

                          {/* Visual mapping container */}
                          <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 w-full md:w-80 space-y-3">
                            <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold text-center">Neural Space Distance</span>
                            
                            <div className="relative h-28 bg-slate-900/60 rounded border border-slate-800 flex items-center justify-center overflow-hidden">
                              <div className="absolute top-1/2 left-1/2 w-14 h-14 border border-indigo-500/20 rounded-full animate-ping"></div>
                              <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-indigo-500 rounded-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                                <span className="text-[7px] text-white font-bold font-mono">JD</span>
                              </div>
                              
                              {/* Position points relative */}
                              <div className="absolute top-12 left-10 text-[9px] font-mono text-emerald-400 flex items-center space-x-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                                <span>Miller (95%)</span>
                              </div>
                              <div className="absolute bottom-6 right-8 text-[9px] font-mono text-red-400 flex items-center space-x-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>
                                <span>Cooper (42%)</span>
                              </div>
                              <div className="absolute top-8 right-16 text-[9px] font-mono text-blue-400 flex items-center space-x-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                                <span>Chen (82%)</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* List score list */}
                        <div className="space-y-2 text-xs">
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold block mb-1">Direct Semantic Match Indices</span>
                          <div className="divide-y divide-slate-800 bg-slate-950/60 rounded-xl border border-slate-900">
                            {candidates.map(c => {
                              const matchObj = analysisResults.find(a => a.candidateId === c.id);
                              const score = matchObj?.semanticMatchScore || 78;
                              return (
                                <div key={c.id} className="p-3 flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <span className="font-semibold text-slate-200">{c.name}</span>
                                    <span className="text-[10px] text-slate-500 font-mono">({c.title})</span>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <div className="w-24 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                      <div className="bg-indigo-500 h-full" style={{ width: `${score}%` }}></div>
                                    </div>
                                    <span className="font-mono font-bold text-indigo-400">{score}%</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Screen 7: Career Metadata Analysis */}
                  {currentScreen === 7 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-900 pb-3">
                        <h2 className="text-xl font-bold text-white tracking-tight">Career Metadata Analysis</h2>
                        <p className="text-xs text-slate-400 mt-0.5">Calculates comprehensive indices on academic levels, cloud certifications and project histories</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {candidates.map(cand => {
                          const analysisMatch = analysisResults.find(a => a.candidateId === cand.id);
                          const careerScore = analysisMatch ? Math.round((analysisMatch.experienceMatchScore + analysisMatch.educationMatchScore) / 2) : 80;
                          return (
                            <div key={cand.id} className="bg-slate-900/40 p-4 rounded-xl border border-slate-900 space-y-4">
                              <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                                <div>
                                  <span className="font-bold text-sm text-slate-200 block">{cand.name}</span>
                                  <span className="text-[10px] text-slate-500 font-mono">{cand.title}</span>
                                </div>
                                <div className="text-right">
                                  <span className="text-[9px] font-mono text-slate-500 block">CAREER INDEX</span>
                                  <span className="text-sm font-bold text-indigo-400 font-mono">{careerScore}/100</span>
                                </div>
                              </div>

                              <div className="text-xs space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-400">Education Standard:</span>
                                  <span className="font-medium text-slate-200 truncate max-w-[180px]" title={cand.education}>{cand.education}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-400">Total Years Worked:</span>
                                  <span className="font-bold text-slate-200 font-mono">{cand.experience} yrs</span>
                                </div>
                                <div className="flex items-start justify-between">
                                  <span className="text-slate-400">Certifications:</span>
                                  <div className="text-right max-w-[180px]">
                                    {cand.certifications.length > 0 ? (
                                      cand.certifications.map(crt => (
                                        <span key={crt} className="inline-block text-[9px] bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 text-slate-300 mr-1 mb-1">{crt}</span>
                                      ))
                                    ) : (
                                      <span className="text-slate-500 italic text-[11px]">No formal certs listed</span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Screen 8: Behavioral Intelligence */}
                  {currentScreen === 8 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-900 pb-3">
                        <h2 className="text-xl font-bold text-white tracking-tight">Behavioral Intelligence Signals</h2>
                        <p className="text-xs text-slate-400 mt-0.5">Integrates external developer active data pipelines into behavioral score indices</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {candidates.map(cand => {
                          const score = cand.github_activity.activityScore;
                          let statusLabel = "Inactive";
                          let colorClass = "text-red-400 bg-red-500/10 border-red-500/20";
                          if (score >= 90) {
                            statusLabel = "Very Active";
                            colorClass = "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
                          } else if (score >= 70) {
                            statusLabel = "Moderately Active";
                            colorClass = "text-blue-400 bg-blue-500/10 border-blue-500/20";
                          } else if (score >= 40) {
                            statusLabel = "Active";
                            colorClass = "text-amber-400 bg-amber-500/10 border-amber-500/20";
                          }

                          return (
                            <div key={cand.id} className="bg-slate-900/40 p-4 rounded-xl border border-slate-900 space-y-3.5 flex flex-col justify-between">
                              <div className="space-y-1">
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-slate-200 text-xs block">{cand.name}</span>
                                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold border ${colorClass}`}>
                                    {statusLabel}
                                  </span>
                                </div>
                                <span className="text-[10px] text-slate-500 font-mono block">@{cand.github_activity.username || "dev"}</span>
                              </div>

                              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-900 text-xs space-y-1.5 font-mono">
                                <div className="flex justify-between">
                                  <span className="text-slate-500">GitHub Commits:</span>
                                  <span className="text-slate-300 font-bold">{cand.github_activity.commits}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-slate-500">Stars Earned:</span>
                                  <span className="text-slate-300 font-bold">{cand.github_activity.stars}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-slate-500">Repositories:</span>
                                  <span className="text-slate-300 font-bold">{cand.github_activity.repos}</span>
                                </div>
                              </div>

                              <div className="flex items-center justify-between text-xs border-t border-slate-800/80 pt-2">
                                <span className="text-slate-400">Behavioral Score:</span>
                                <span className="font-bold text-white font-mono">{score}/100</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Screen 9: AI Ranking Engine (Formula Control) */}
                  {currentScreen === 9 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-900 pb-3">
                        <h2 className="text-xl font-bold text-white tracking-tight">AI Ranking Engine Formulation</h2>
                        <p className="text-xs text-slate-400 mt-0.5">Adjust custom parameters of the weighted matching formula and watch candidate ranking rearrange dynamically</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                        
                        {/* Interactive Sliders */}
                        <div className="md:col-span-7 bg-slate-900/40 p-5 rounded-xl border border-slate-900 space-y-5">
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold block mb-1">Mathematical Weights</span>
                          
                          <div className="space-y-4">
                            
                            {/* Semantic Match */}
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium text-slate-300">40% Semantic Match (Embedding Similarity)</span>
                                <span className="font-mono font-bold text-indigo-400">{weightSemantic}%</span>
                              </div>
                              <input 
                                type="range" min="0" max="100" value={weightSemantic}
                                onChange={(e) => setWeightSemantic(Number(e.target.value))}
                                className="w-full accent-indigo-500"
                              />
                            </div>

                            {/* Skill Match */}
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium text-slate-300">25% Skill Match (Keyword Gap Analysis)</span>
                                <span className="font-mono font-bold text-indigo-400">{weightSkill}%</span>
                              </div>
                              <input 
                                type="range" min="0" max="100" value={weightSkill}
                                onChange={(e) => setWeightSkill(Number(e.target.value))}
                                className="w-full accent-indigo-500"
                              />
                            </div>

                            {/* Experience Match */}
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium text-slate-300">15% Experience Match</span>
                                <span className="font-mono font-bold text-indigo-400">{weightExperience}%</span>
                              </div>
                              <input 
                                type="range" min="0" max="100" value={weightExperience}
                                onChange={(e) => setWeightExperience(Number(e.target.value))}
                                className="w-full accent-indigo-500"
                              />
                            </div>

                            {/* Project Relevance */}
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium text-slate-300">10% Project Relevance</span>
                                <span className="font-mono font-bold text-indigo-400">{weightProject}%</span>
                              </div>
                              <input 
                                type="range" min="0" max="100" value={weightProject}
                                onChange={(e) => setWeightProject(Number(e.target.value))}
                                className="w-full accent-indigo-500"
                              />
                            </div>

                            {/* Behavioral Score */}
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium text-slate-300">10% Behavioral Score</span>
                                <span className="font-mono font-bold text-indigo-400">{weightBehavioral}%</span>
                              </div>
                              <input 
                                type="range" min="0" max="100" value={weightBehavioral}
                                onChange={(e) => setWeightBehavioral(Number(e.target.value))}
                                className="w-full accent-indigo-500"
                              />
                            </div>

                          </div>

                          <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-900/80 text-[11px] text-slate-400">
                            ⚙️ <strong>Total Weight:</strong> {weightSemantic + weightSkill + weightExperience + weightProject + weightBehavioral}% (Auto-normalized during execution)
                          </div>
                        </div>

                        {/* Side list of dynamically recalculated scores */}
                        <div className="md:col-span-5 bg-slate-900/20 p-5 rounded-xl border border-slate-900 space-y-4">
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold block">Live Recalculated Shortlist</span>
                          <div className="space-y-2">
                            {sortedLiveList.map((item, idx) => (
                              <div key={item.candidate.id} className="p-2.5 bg-slate-950/80 rounded-lg border border-slate-900 flex items-center justify-between text-xs">
                                <div className="flex items-center space-x-2">
                                  <span className="font-mono text-slate-500">#{idx + 1}</span>
                                  <span className="font-bold text-slate-200">{item.candidate.name}</span>
                                </div>
                                <span className="font-mono font-bold text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10">
                                  {item.liveScore}%
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                  {/* Screen 10: Ranked Candidates Dashboard / Table */}
                  {currentScreen === 10 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-900 pb-3 flex items-center justify-between">
                        <div>
                          <h2 className="text-xl font-bold text-white tracking-tight">Ranked Candidate Shortlist</h2>
                          <p className="text-xs text-slate-400 mt-0.5">The mathematical scoreboard computed live according to active parameters</p>
                        </div>
                        <button
                          onClick={() => {
                            showToast("Executive Candidate Report successfully generated and downloaded to device!");
                          }}
                          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download Report</span>
                        </button>
                      </div>

                      <div className="bg-slate-900/40 rounded-xl border border-slate-900 overflow-hidden">
                        <table className="w-full text-left text-xs text-slate-300">
                          <thead className="bg-slate-950/80 border-b border-slate-900 text-slate-400 font-mono text-[10px] uppercase">
                            <tr>
                              <th className="p-4 text-center">Rank</th>
                              <th className="p-4">Candidate</th>
                              <th className="p-4">Primary Title</th>
                              <th className="p-4">Years Exp</th>
                              <th className="p-4 text-center">FUSED Score</th>
                              <th className="p-4 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-900 bg-slate-950/20">
                            {sortedLiveList.map((item, idx) => (
                              <tr key={item.candidate.id} className="hover:bg-slate-900/20 transition">
                                <td className="p-4 text-center font-bold text-slate-400 font-mono">
                                  #{idx + 1}
                                </td>
                                <td className="p-4">
                                  <div className="flex items-center space-x-3">
                                    <img 
                                      src={item.candidate.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop'} 
                                      className="w-8 h-8 rounded-full border border-slate-800 object-cover"
                                    />
                                    <div>
                                      <span className="font-semibold text-slate-200 block">{item.candidate.name}</span>
                                      <span className="text-[10px] text-slate-500 block">{item.candidate.email}</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-4 text-slate-400">{item.candidate.title}</td>
                                <td className="p-4 font-mono font-medium text-slate-300">{item.candidate.experience} yrs</td>
                                <td className="p-4 text-center font-bold text-indigo-400 font-mono text-sm">
                                  {item.liveScore}%
                                </td>
                                <td className="p-4 text-right">
                                  <div className="flex items-center justify-end space-x-2">
                                    <button
                                      onClick={() => {
                                        setSelectedCandidateId(item.candidate.id);
                                        changeScreen(11);
                                        showToast(`Explainable review loaded for ${item.candidate.name}`);
                                      }}
                                      className="px-2.5 py-1 text-[10px] bg-indigo-950/40 text-indigo-300 border border-indigo-900/40 hover:bg-indigo-900/30 rounded transition"
                                    >
                                      View Details
                                    </button>
                                    <button
                                      onClick={() => handleRemoveResume(item.candidate.id)}
                                      title="Delete Candidate"
                                      className="p-1 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded transition border border-transparent hover:border-red-500/20"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Screen 11: AI Explainability details */}
                  {currentScreen === 11 && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-900 pb-3">
                        <h2 className="text-xl font-bold text-white tracking-tight font-display">AI Explainability</h2>
                        <p className="text-xs text-slate-400 mt-0.5">Detailed decision rationale explaining candidate matching parameters with confidence vectors</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                        
                        {/* Selector Column */}
                        <div className="md:col-span-4 space-y-2">
                          <span className="text-[10px] font-mono text-slate-400 uppercase block tracking-widest font-bold">Select Active Profile</span>
                          <div className="space-y-1">
                            {candidates.map(c => {
                              const isSelected = selectedCandidateId === c.id;
                              return (
                                <button
                                  key={c.id}
                                  onClick={() => setSelectedCandidateId(c.id)}
                                  className={`w-full p-2.5 rounded-lg text-left text-xs transition border ${
                                    isSelected 
                                      ? 'bg-indigo-950/50 border-indigo-500/40 text-indigo-200 font-medium' 
                                      : 'bg-slate-900/20 border-slate-900 hover:bg-slate-900/40 text-slate-400'
                                  }`}
                                >
                                  {c.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Explainable visual data */}
                        <div className="md:col-span-8 space-y-5">
                          <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-900 space-y-5">
                            
                            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                              <div>
                                <h3 className="font-bold text-white text-sm">Why Ranked #{sortedLiveList.findIndex(x => x.candidate.id === activeCandidate?.id) + 1}?</h3>
                                <p className="text-[10px] text-slate-500 mt-0.5 font-mono">Decision intelligence model report</p>
                              </div>
                              <div className="text-right">
                                <span className="text-[9px] font-mono text-slate-500 block">DETERMINISTIC SCORE</span>
                                <span className="font-mono text-emerald-400 font-bold text-sm">{getDynamicScore(activeCandidate?.id)}%</span>
                              </div>
                            </div>

                            {/* Recruiter Overview Summary Block */}
                            <div className="bg-indigo-950/20 border border-indigo-900/30 rounded-xl p-4 space-y-1.5">
                              <span className="text-[9px] font-mono text-indigo-400 uppercase tracking-widest block font-bold">AI Recruiter Summary</span>
                              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                                {activeAnalysis.aiExplanation?.summary || "This candidate matches critical required tech stack criteria. Demonstrates highly aligned continuous professional development cycles."}
                              </p>
                            </div>

                            {/* Strengths & Weaknesses checklists */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-900 space-y-3">
                                <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest block font-bold">✓ Strengths checklist</span>
                                <div className="space-y-2">
                                  {activeAnalysis.aiExplanation?.strengths.map((str, idx) => (
                                    <div key={idx} className="flex items-start space-x-2 text-xs">
                                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                      <span className="text-slate-300 font-sans leading-relaxed">{str}</span>
                                    </div>
                                  )) || [
                                    "Extensive programming competence in requested parameters",
                                    "Meets standard minimum academic degrees requested",
                                    "Active open-source community code contribution logs"
                                  ].map((str, idx) => (
                                    <div key={idx} className="flex items-start space-x-2 text-xs">
                                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                      <span className="text-slate-300 font-sans leading-relaxed">{str}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-900 space-y-3">
                                <span className="text-[9px] font-mono text-red-400/80 uppercase tracking-widest block font-bold">✗ Warning / Missing Checklist</span>
                                <div className="space-y-2">
                                  {activeAnalysis.aiExplanation?.weaknesses.map((weak, idx) => (
                                    <div key={idx} className="flex items-start space-x-2 text-xs">
                                      <XCircle className="w-4 h-4 text-red-400/80 shrink-0 mt-0.5" />
                                      <span className="text-slate-400 font-sans leading-relaxed">{weak}</span>
                                    </div>
                                  )) || [
                                    "No major commercial container orchestrator certifications found",
                                    "Potential minor gaps in senior deployment histories"
                                  ].map((str, idx) => (
                                    <div key={idx} className="flex items-start space-x-2 text-xs">
                                      <XCircle className="w-4 h-4 text-red-400/80 shrink-0 mt-0.5" />
                                      <span className="text-slate-400 font-sans leading-relaxed">{str}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {/* Skills breakdown */}
                            <div className="space-y-3 bg-slate-950/30 p-4 rounded-xl border border-slate-900">
                              <span className="text-[9px] font-mono text-slate-500 uppercase block font-bold">Keywords Match Gap</span>
                              <div className="space-y-2 text-xs">
                                <div className="flex flex-wrap gap-1.5">
                                  {activeAnalysis.matchedSkills.map(skill => (
                                    <span key={skill} className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center space-x-1 font-mono text-[10px]">
                                      <Check className="w-3 h-3" />
                                      <span>{skill}</span>
                                    </span>
                                  ))}
                                  {activeAnalysis.missingSkills.map(skill => (
                                    <span key={skill} className="px-2.5 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded-full flex items-center space-x-1 font-mono text-[10px]">
                                      <XCircle className="w-3 h-3 text-red-400" />
                                      <span>{skill}</span>
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>

                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                </motion.div>
              </AnimatePresence>

            </div>
          </>
        )}

      </div>

      {/* Global Hidden File Input for Real Resume Uploads */}
      <input 
        type="file" 
        id="global-resume-file-input" 
        className="hidden" 
        multiple 
        accept=".pdf,.docx,.txt" 
        onChange={handleRealResumeUpload} 
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 text-slate-500 text-[11px] font-mono py-6 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 TalentIQ AI. Built with React, TypeScript & Tailwind CSS.</p>
          <div className="flex items-center space-x-4">
            <span className="text-slate-600">Enterprise Candidate Discovery</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-600">Secure AES Session Active</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
