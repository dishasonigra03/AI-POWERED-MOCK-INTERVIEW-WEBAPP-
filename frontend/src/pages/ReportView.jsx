import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, ArrowLeft, Download, Award, Target, Zap, MessageSquare } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const ReportView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await api.get(`/interviews/${id}/report`);
        setReport(res.data);
      } catch (err) {
        setError('Failed to load performance report or interview is not yet completed.');
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [id]);

  if (loading) return <div className="min-h-[calc(100vh-64px)] flex items-center justify-center text-slate-400">Analyzing your performance...</div>;
  if (error || !report) return <div className="min-h-[calc(100vh-64px)] flex items-center justify-center text-red-400">{error}</div>;

  const data = [
    { subject: 'Technical', A: report.technicalScore, fullMark: 100 },
    { subject: 'Communication', A: report.communicationScore, fullMark: 100 },
    { subject: 'Confidence', A: report.confidenceScore, fullMark: 100 },
    { subject: 'Clarity', A: report.clarityScore, fullMark: 100 },
  ];

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <button onClick={() => navigate('/dashboard')} className="text-sm text-slate-400 hover:text-white flex items-center transition-colors mb-3">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold text-white tracking-tight">Performance Report</h1>
            <p className="text-slate-400 mt-1">Detailed analysis of your AI mock interview.</p>
          </div>
          <button className="flex items-center px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-medium transition-colors border border-slate-700">
            <Download className="w-4 h-4 mr-2" /> Download PDF
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Score & Radar */}
          <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-blue-500/10 blur-[80px] rounded-full" />
            
            <h2 className="text-xl font-semibold text-white mb-6 w-full text-left flex items-center">
              <Award className="w-5 h-5 mr-2 text-yellow-400" /> Overall Score
            </h2>
            
            <div className="relative w-48 h-48 flex items-center justify-center mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="96" cy="96" r="88" className="stroke-slate-800" strokeWidth="12" fill="none" />
                <motion.circle 
                  cx="96" cy="96" r="88" 
                  className="stroke-blue-500" 
                  strokeWidth="12" fill="none" strokeDasharray="552.92" 
                  initial={{ strokeDashoffset: 552.92 }}
                  animate={{ strokeDashoffset: 552.92 - (552.92 * report.overallScore) / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-5xl font-bold text-white">{report.overallScore}</span>
                <span className="text-sm text-slate-400">/ 100</span>
              </div>
            </div>

            <div className="w-full h-64 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Score" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.5} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Feedback Columns */}
          <div className="lg:col-span-2 space-y-6">
            
            <motion.div variants={itemVariants} className="glass-card p-6 border-emerald-500/20 bg-emerald-500/5">
              <h3 className="text-lg font-semibold text-emerald-400 flex items-center mb-4">
                <CheckCircle className="w-5 h-5 mr-2" /> Top Strengths
              </h3>
              <ul className="space-y-3">
                {report.strengths?.map((str, idx) => (
                  <li key={idx} className="flex items-start">
                    <Zap className="w-4 h-4 mr-3 text-emerald-500 mt-1 flex-shrink-0" />
                    <span className="text-slate-200 leading-relaxed">{str}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-card p-6 border-amber-500/20 bg-amber-500/5">
              <h3 className="text-lg font-semibold text-amber-400 flex items-center mb-4">
                <AlertTriangle className="w-5 h-5 mr-2" /> Areas for Improvement
              </h3>
              <ul className="space-y-3">
                {report.improvements?.map((imp, idx) => (
                  <li key={idx} className="flex items-start">
                    <Target className="w-4 h-4 mr-3 text-amber-500 mt-1 flex-shrink-0" />
                    <span className="text-slate-200 leading-relaxed">{imp}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Individual Metrics Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-xl">
                <p className="text-slate-400 text-sm mb-1 flex items-center"><MessageSquare className="w-4 h-4 mr-2" /> Technical Depth</p>
                <div className="flex items-end justify-between">
                  <p className="text-2xl font-bold text-white">{report.technicalScore}%</p>
                  <div className="w-2/3 bg-slate-700 h-1.5 rounded-full mb-1.5 overflow-hidden">
                    <div className="bg-blue-400 h-full rounded-full" style={{ width: `${report.technicalScore}%` }}></div>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-xl">
                <p className="text-slate-400 text-sm mb-1 flex items-center"><MessageSquare className="w-4 h-4 mr-2" /> Communication</p>
                <div className="flex items-end justify-between">
                  <p className="text-2xl font-bold text-white">{report.communicationScore}%</p>
                  <div className="w-2/3 bg-slate-700 h-1.5 rounded-full mb-1.5 overflow-hidden">
                    <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${report.communicationScore}%` }}></div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ReportView;
