import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { motion } from 'framer-motion';
import { Play, TrendingUp, Award, Clock, Activity, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get('/interviews');
        setInterviews(res.data);
      } catch (error) {
        console.error('Error fetching interviews', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const startInterview = async () => {
    try {
      const res = await api.post('/interviews', { domain: user.domain });
      navigate(`/interview/${res.data.interview._id}`);
    } catch (error) {
      console.error('Error starting interview', error);
    }
  };

  const completedInterviews = interviews.filter(i => i.status === 'completed');
  const avgScore = completedInterviews.length > 0 
    ? Math.round(completedInterviews.reduce((acc, curr) => acc + curr.overallScore, 0) / completedInterviews.length) 
    : 0;

  const chartData = completedInterviews.map((i, index) => ({
    name: `Interview ${index + 1}`,
    score: i.overallScore
  })).reverse();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Welcome back, {user?.name.split(' ')[0]} 👋</h1>
            <p className="text-slate-400 mt-1">Ready to ace your next {user?.domain} interview?</p>
          </div>
          <button 
            onClick={startInterview}
            className="group relative inline-flex items-center justify-center px-6 py-3 font-semibold text-white transition-all duration-200 bg-blue-600 border border-transparent rounded-xl hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-blue-600 shadow-lg shadow-blue-500/25"
          >
            <Play className="w-5 h-5 mr-2 transition-transform group-hover:scale-110" />
            Start Mock Interview
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div variants={itemVariants} className="glass-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">Total Interviews</p>
                <p className="text-3xl font-bold text-white mt-1">{interviews.length}</p>
              </div>
              <div className="bg-blue-500/10 p-3 rounded-xl">
                <Target className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">Average Score</p>
                <p className="text-3xl font-bold text-white mt-1">{avgScore}%</p>
              </div>
              <div className="bg-emerald-500/10 p-3 rounded-xl">
                <Award className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">Completed</p>
                <p className="text-3xl font-bold text-white mt-1">{completedInterviews.length}</p>
              </div>
              <div className="bg-purple-500/10 p-3 rounded-xl">
                <Activity className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">Learning Time</p>
                <p className="text-3xl font-bold text-white mt-1">{completedInterviews.length * 15}m</p>
              </div>
              <div className="bg-amber-500/10 p-3 rounded-xl">
                <Clock className="w-6 h-6 text-amber-400" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Chart Section */}
          <motion.div variants={itemVariants} className="glass-card p-6 lg:col-span-2 hover:bg-white/[0.07] transition-colors duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-indigo-400" />
                Performance Progress
              </h2>
            </div>
            <div className="h-72 w-full">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', color: '#f1f5f9' }}
                      itemStyle={{ color: '#3b82f6' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4, stroke: '#0f172a' }}
                      activeDot={{ r: 6, strokeWidth: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-500">
                  <Activity className="w-12 h-12 mb-3 text-slate-600" />
                  <p>Complete an interview to see your progress</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* History List */}
          <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col hover:bg-white/[0.07] transition-colors duration-300">
            <h2 className="text-xl font-semibold text-white mb-6">Recent History</h2>
            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
              {loading ? (
                <p className="text-slate-400 text-center py-4">Loading history...</p>
              ) : interviews.length > 0 ? (
                interviews.map((interview) => (
                  <div key={interview._id} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-colors group cursor-pointer" onClick={() => navigate(interview.status === 'completed' ? `/report/${interview._id}` : `/interview/${interview._id}`)}>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-medium text-white">{interview.domain}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${interview.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'}`}>
                        {interview.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">{new Date(interview.createdAt).toLocaleDateString()}</span>
                      {interview.status === 'completed' && <span className="font-semibold text-emerald-400">{interview.overallScore}%</span>}
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-500 py-8">
                  <Clock className="w-10 h-10 mb-3 text-slate-600" />
                  <p className="text-center text-sm">No interviews yet.<br/>Start one today!</p>
                </div>
              )}
            </div>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
