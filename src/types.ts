export interface Project {
  title: string;
  description: string;
  skills: string[];
}

export interface GitHubActivity {
  username: string;
  commits: number;
  repos: number;
  stars: number;
  activityScore: number; // 0-100
}

export interface LinkedInActivity {
  postsCount: number;
  engagements: number;
  lastUpdated: string;
  activityScore: number; // 0-100
}

export interface CompletedCourse {
  title: string;
  platform: string;
  date: string;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  title: string;
  skills: string[];
  experience: number; // years
  education: string;
  projects: Project[];
  certifications: string[];
  github_activity: GitHubActivity;
  linkedin_activity: LinkedInActivity;
  courses_completed: CompletedCourse[];
  isOfflineFallback?: boolean;
  isSimulated?: boolean;
}

export interface CandidateAnalysis {
  candidateId: string;
  semanticMatchScore: number; // 0-100
  skillMatchScore: number; // 0-100
  experienceMatchScore: number; // 0-100
  educationMatchScore: number; // 0-100
  behavioralScore: number; // 0-100
  projectRelevanceScore: number; // 0-100 (for 10% Project Relevance in Screen 9)
  finalScore: number; // 0-100 (weighted)
  aiExplanation: {
    strengths: string[];
    weaknesses: string[];
    summary: string;
  };
  missingSkills: string[];
  matchedSkills: string[];
}

export interface PipelineStage {
  id: string;
  name: string;
  status: 'idle' | 'running' | 'completed' | 'failed';
  message: string;
  duration?: number; // ms
}

export interface AnalyzeRequest {
  jobDescription: string;
  candidates?: Candidate[]; // Optional, will fallback to server defaults if not provided
}

export interface ParseResult {
  role: string;
  domain: string; // e.g. "Machine Learning"
  roleCategory: string; // e.g. "AI Engineer"
  requiredSkills: string[];
  preferredSkills: string[];
  minExperience: number;
  education: string;
}

export interface AnalyzeResponse {
  parsedJob: ParseResult;
  results: CandidateAnalysis[];
  pipelineLogs: { stageId: string; log: string }[];
  isFallbackMode?: boolean;
}

