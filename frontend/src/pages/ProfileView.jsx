import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Upload, Save, CheckCircle } from 'lucide-react';
import api from '../services/api';

const ProfileView = () => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setLoading(true);
    // Mock save logic
    setTimeout(() => {
      setLoading(false);
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    }, 1000);
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const formData = new FormData();
    formData.append('resume', file);
    
    setUploading(true);
    try {
      const { data } = await api.post('/auth/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setUser({ ...user, resume: data.resume });
      setSuccess('Resume uploaded successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
      alert('Failed to upload resume. ' + (err.response?.data?.message || err.message));
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
        
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Your Profile</h1>
          <p className="text-slate-400 mt-1">Manage your account settings and preferences.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left Column: Avatar & Resume */}
          <div className="space-y-6">
            <div className="glass-card p-6 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-gradient-to-tr from-blue-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/20 mb-4 text-3xl font-bold text-white">
                {user?.name?.charAt(0)}
              </div>
              <h2 className="text-xl font-semibold text-white">{user?.name}</h2>
              <p className="text-sm text-slate-400">{user?.domain}</p>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Upload className="w-5 h-5 mr-2 text-indigo-400" /> Resume
              </h3>
              <div className="relative border-2 border-dashed border-slate-700 rounded-xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-blue-500/50 hover:bg-slate-800/50 transition-colors cursor-pointer group">
                <input type="file" onChange={handleResumeUpload} accept=".pdf,.doc,.docx" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" disabled={uploading} title="Click to upload" />
                <Upload className="w-8 h-8 mb-3 text-slate-500 group-hover:text-blue-400 transition-colors" />
                <span className="text-sm text-center">
                  {uploading ? 'Uploading...' : <>Click to upload or drag & drop<br/>PDF, DOCX (Max 5MB)</>}
                </span>
              </div>
              {user?.resume && (
                <div className="mt-4 flex flex-col items-center justify-center text-emerald-400 text-sm">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-1" /> Resume Uploaded 
                  </div>
                  <a href={`http://localhost:5000${user.resume}`} target="_blank" rel="noreferrer" className="mt-1 text-xs underline hover:text-emerald-300">View current resume</a>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Details form */}
          <div className="md:col-span-2 glass-card p-8">
            <h3 className="text-xl font-semibold text-white mb-6 border-b border-slate-700/50 pb-4">Personal Information</h3>
            
            {success && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 flex items-center text-emerald-400 bg-emerald-500/10 px-4 py-3 rounded-lg border border-emerald-500/20">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span className="text-sm">{success}</span>
              </motion.div>
            )}

            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                    <input type="text" defaultValue={user?.name} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 pl-10 pr-4 text-slate-200 focus:ring-2 focus:ring-blue-500/50" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                    <input type="email" defaultValue={user?.email} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 pl-10 pr-4 text-slate-200 focus:ring-2 focus:ring-blue-500/50" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Preferred Interview Domain</label>
                <select defaultValue={user?.domain} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-3 px-4 text-slate-200 focus:ring-2 focus:ring-blue-500/50 appearance-none">
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Full Stack Developer">Full Stack Developer</option>
                  <option value="Data Scientist">Data Scientist</option>
                  <option value="HR / Behavioral">HR / Behavioral</option>
                </select>
              </div>

              <div className="pt-6 border-t border-slate-700/50">
                <h3 className="text-lg font-semibold text-white mb-4">Change Password</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                      <input type="password" placeholder="New Password" className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 pl-9 pr-4 text-sm text-slate-200 focus:ring-2 focus:ring-blue-500/50" />
                    </div>
                  </div>
                  <div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                      <input type="password" placeholder="Confirm Password" className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 pl-9 pr-4 text-sm text-slate-200 focus:ring-2 focus:ring-blue-500/50" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button type="submit" disabled={loading} className="flex items-center px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors disabled:opacity-50">
                  <Save className="w-4 h-4 mr-2" /> {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export default ProfileView;
