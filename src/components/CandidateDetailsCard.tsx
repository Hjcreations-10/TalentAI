import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  Briefcase, 
  GraduationCap, 
  Github, 
  Linkedin, 
  BookOpen, 
  Award, 
  BrainCircuit,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { Candidate, CandidateAnalysis } from '../types';

interface CandidateDetailsCardProps {
  candidate: Candidate;
  analysis: CandidateAnalysis;
  minExperienceRequired: number;
}

export const CandidateDetailsCard: React.FC<CandidateDetailsCardProps> = ({
  candidate,
  analysis,
  minExperienceRequired
}) => {
  // Experience score color & indicator
  const expMatch = candidate.experience >= minExperienceRequired;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="bg-slate-900/50 rounded-xl p-6 border border-slate-800/80 space-y-6 text-slate-300 font-sans mt-4"
    >
      {/* Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Semantic Score Card */}
        <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/50 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-full blur-xl group-hover:bg-blue-500/10 transition-all"></div>
          <BrainCircuit className="w-5 h-5 text-blue-400 mb-1" />
          <span className="text-xs text-slate-400 font-medium">Semantic Match</span>
          <span className="text-2xl font-bold font-display text-blue-400 mt-1">{analysis.semanticMatchScore}%</span>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-blue-500 h-full rounded-full" style={{ width: `${analysis.semanticMatchScore}%` }}></div>
          </div>
        </div>

        {/* Skill Gap Score Card */}
        <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/50 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/5 rounded-full blur-xl group-hover:bg-purple-500/10 transition-all"></div>
          <Sparkles className="w-5 h-5 text-purple-400 mb-1" />
          <span className="text-xs text-slate-400 font-medium">Skill Alignment</span>
          <span className="text-2xl font-bold font-display text-purple-400 mt-1">{analysis.skillMatchScore}%</span>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-purple-500 h-full rounded-full" style={{ width: `${analysis.skillMatchScore}%` }}></div>
          </div>
        </div>

        {/* Experience Score Card */}
        <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/50 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-full blur-xl group-hover:bg-emerald-500/10 transition-all"></div>
          <Briefcase className="w-5 h-5 text-emerald-400 mb-1" />
          <span className="text-xs text-slate-400 font-medium">Experience Fit</span>
          <span className="text-2xl font-bold font-display text-emerald-400 mt-1">{analysis.experienceMatchScore}%</span>
          <span className="text-[10px] text-slate-500 mt-1">
            {candidate.experience} yrs vs {minExperienceRequired} yrs req.
          </span>
        </div>

        {/* Behavioral Score Card */}
        <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/50 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-full blur-xl group-hover:bg-amber-500/10 transition-all"></div>
          <TrendingUp className="w-5 h-5 text-amber-400 mb-1" />
          <span className="text-xs text-slate-400 font-medium">Behavioral Index</span>
          <span className="text-2xl font-bold font-display text-amber-400 mt-1">{analysis.behavioralScore}%</span>
          <span className="text-[10px] text-slate-500 mt-1">GitHub + Courses + LinkedIn</span>
        </div>
      </div>

      {/* Two-Column Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Explainable AI Explanation */}
        <div className="bg-slate-950/40 p-5 rounded-xl border border-slate-800/60 space-y-4">
          <div className="flex items-center space-x-2 text-blue-400">
            <BrainCircuit className="w-5 h-5" />
            <h4 className="font-display font-medium text-slate-200">Explainable AI Recruiter Review</h4>
          </div>

          <div className="bg-blue-950/10 border border-blue-900/30 rounded-lg p-4">
            <span className="text-[10px] uppercase tracking-wider font-mono text-blue-400 font-semibold">Summary</span>
            <p className="text-sm text-slate-300 mt-1 leading-relaxed">
              {analysis.aiExplanation.summary}
            </p>
          </div>

          <div className="space-y-2.5">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-medium">Detailed Signals</span>
            <div className="space-y-2">
              {analysis.aiExplanation.strengths.map((str, idx) => (
                <div key={idx} className="flex items-start space-x-2.5 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-200">{str}</span>
                </div>
              ))}
              {analysis.aiExplanation.weaknesses.map((weak, idx) => (
                <div key={idx} className="flex items-start space-x-2.5 text-xs">
                  <XCircle className="w-4 h-4 text-red-400/80 shrink-0 mt-0.5" />
                  <span className="text-slate-400">{weak}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Skill Gap & Academic Match */}
        <div className="space-y-6">
          {/* Skill Gap Visualizer */}
          <div className="bg-slate-950/40 p-5 rounded-xl border border-slate-800/60 space-y-3">
            <h4 className="text-sm font-display font-medium text-slate-200 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Interactive Skill Alignment Gap</span>
            </h4>
            
            {/* Skills chip matching visualizer */}
            <div className="space-y-2.5 pt-1">
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1.5">Matched Required Skills ({analysis.matchedSkills.length})</span>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.matchedSkills.length > 0 ? (
                    analysis.matchedSkills.map(skill => (
                      <span key={skill} className="px-2.5 py-1 text-xs font-medium rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center space-x-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{skill}</span>
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500 italic">No exact matches</span>
                  )}
                </div>
              </div>

              {analysis.missingSkills.length > 0 && (
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1.5">Missing Required Skills ({analysis.missingSkills.length})</span>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.missingSkills.map(skill => (
                      <span key={skill} className="px-2.5 py-1 text-xs font-medium rounded-full bg-red-500/10 text-red-400 border border-red-500/20 flex items-center space-x-1">
                        <XCircle className="w-3 h-3 text-red-400" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Education & Academic Fit */}
          <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/60 flex items-start space-x-3">
            <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 shrink-0">
              <GraduationCap className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Candidate Education</h4>
              <p className="text-sm font-medium text-slate-200 mt-1">{candidate.education}</p>
              <div className="flex items-center space-x-2 mt-1.5">
                <span className="text-xs px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">
                  Match Index: {analysis.educationMatchScore}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Behavioral signals section (Phase 8) */}
      <div className="bg-slate-950/40 p-5 rounded-xl border border-slate-800/60 space-y-4">
        <h4 className="text-sm font-display font-medium text-slate-200 flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-amber-400" />
          <span>Phase 8: Active Behavioral Signal Integration</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* GitHub Signal */}
          <div className="bg-slate-900/40 p-3.5 rounded-lg border border-slate-800/50 space-y-2">
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
              <span className="font-medium text-slate-300 flex items-center space-x-1.5">
                <Github className="w-4 h-4 text-slate-400" />
                <span>GitHub Coding</span>
              </span>
              <span className="text-[10px] font-mono text-slate-500">@{candidate.github_activity.username}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center pt-1">
              <div>
                <span className="text-[10px] text-slate-500 block">Commits</span>
                <span className="text-sm font-bold text-slate-200">{candidate.github_activity.commits}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Repos</span>
                <span className="text-sm font-bold text-slate-200">{candidate.github_activity.repos}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Stars</span>
                <span className="text-sm font-bold text-slate-200">{candidate.github_activity.stars}</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
              <span>Coding Activity Index:</span>
              <span className="font-bold text-emerald-400">{candidate.github_activity.activityScore}/100</span>
            </div>
          </div>

          {/* LinkedIn Signal */}
          <div className="bg-slate-900/40 p-3.5 rounded-lg border border-slate-800/50 space-y-2">
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
              <span className="font-medium text-slate-300 flex items-center space-x-1.5">
                <Linkedin className="w-4 h-4 text-blue-400" />
                <span>LinkedIn Networking</span>
              </span>
              <span className="text-[10px] font-mono text-slate-500">Updated {candidate.linkedin_activity.lastUpdated}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-center pt-1">
              <div>
                <span className="text-[10px] text-slate-500 block">Engagement</span>
                <span className="text-sm font-bold text-slate-200">+{candidate.linkedin_activity.engagements}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Posts</span>
                <span className="text-sm font-bold text-slate-200">{candidate.linkedin_activity.postsCount}</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
              <span>Engagement Index:</span>
              <span className="font-bold text-emerald-400">{candidate.linkedin_activity.activityScore}/100</span>
            </div>
          </div>

          {/* Continuous Learning Signal */}
          <div className="bg-slate-900/40 p-3.5 rounded-lg border border-slate-800/50 space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
              <span className="font-medium text-slate-300 flex items-center space-x-1.5">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                <span>Continuous Learning</span>
              </span>
              <span className="text-[10px] text-slate-500 font-medium">Up-to-date</span>
            </div>
            
            <div className="space-y-1.5 max-h-[80px] overflow-y-auto pr-1">
              {candidate.courses_completed.map((course, i) => (
                <div key={i} className="flex items-start justify-between text-[10px] bg-slate-950/40 p-1 rounded">
                  <span className="text-slate-300 truncate max-w-[120px]">{course.title}</span>
                  <span className="text-indigo-400 font-mono text-[9px]">{course.platform}</span>
                </div>
              ))}
              {candidate.certifications.map((cert, i) => (
                <div key={i} className="flex items-start justify-between text-[10px] bg-slate-950/40 p-1 rounded border border-indigo-900/20">
                  <span className="text-amber-300 truncate max-w-[120px] flex items-center space-x-1">
                    <Award className="w-2.5 h-2.5 shrink-0" />
                    <span>{cert}</span>
                  </span>
                  <span className="text-slate-500 text-[8px]">Cert</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
