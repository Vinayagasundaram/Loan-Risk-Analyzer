import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle2, XCircle, ShieldAlert } from 'lucide-react';
import axios from 'axios';

function App() {
  const [formData, setFormData] = useState({
    age: '',
    income: '',
    loan_amount: '',
    credit_score: '',
    employment_years: '',
    education_level: '',
    housing_status: ''
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const response = await axios.post(`${apiUrl}/predict`, {
        age: parseInt(formData.age),
        income: parseFloat(formData.income),
        loan_amount: parseFloat(formData.loan_amount),
        credit_score: parseInt(formData.credit_score),
        employment_years: parseFloat(formData.employment_years),
        education_level: parseInt(formData.education_level),
        housing_status: parseInt(formData.housing_status)
      });

      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred during prediction');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      age: '',
      income: '',
      loan_amount: '',
      credit_score: '',
      employment_years: '',
      education_level: '',
      housing_status: ''
    });
    setResult(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#f4f4f5] flex flex-col justify-between py-12 px-4 select-none">
      
      {/* Centered App Container */}
      <div className="w-full max-w-xl mx-auto my-auto">
        
        {/* Sleek Minimal Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/20 border border-red-500/15 text-[11px] font-bold text-red-500 uppercase tracking-widest mb-4">
            <ShieldAlert className="w-3.5 h-3.5" />
            AI Risk Assessor
          </div>
          <h1 className="text-3xl font-bold font-display tracking-tight text-white">
            Loan Risk Predictor
          </h1>
          <p className="text-sm text-zinc-400 mt-2">
            Calculate default probability and decision status for loan applications.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-[#121214] border border-zinc-800 rounded-2xl p-6 md:p-8 shadow-2xl relative">
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Age */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Age
                </label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-700 focus:border-red-600 focus:ring-1 focus:ring-red-600/30 outline-none transition-all"
                  placeholder="e.g. 32"
                  required
                  min="18"
                  max="100"
                />
              </div>

              {/* Employment Years */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Employment Years
                </label>
                <input
                  type="number"
                  name="employment_years"
                  value={formData.employment_years}
                  onChange={handleInputChange}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-700 focus:border-red-600 focus:ring-1 focus:ring-red-600/30 outline-none transition-all"
                  placeholder="e.g. 5"
                  required
                  min="0"
                  step="0.1"
                />
              </div>

              {/* Annual Income */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Annual Income ($)
                </label>
                <input
                  type="number"
                  name="income"
                  value={formData.income}
                  onChange={handleInputChange}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-700 focus:border-red-600 focus:ring-1 focus:ring-red-600/30 outline-none transition-all"
                  placeholder="e.g. 60000"
                  required
                  min="0"
                  step="0.01"
                />
              </div>

              {/* Loan Amount */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Requested Loan ($)
                </label>
                <input
                  type="number"
                  name="loan_amount"
                  value={formData.loan_amount}
                  onChange={handleInputChange}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-700 focus:border-red-600 focus:ring-1 focus:ring-red-600/30 outline-none transition-all"
                  placeholder="e.g. 15000"
                  required
                  min="0"
                  step="0.01"
                />
              </div>

              {/* Credit Score */}
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Credit Score (300 - 850)
                </label>
                <input
                  type="number"
                  name="credit_score"
                  value={formData.credit_score}
                  onChange={handleInputChange}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-700 focus:border-red-600 focus:ring-1 focus:ring-red-600/30 outline-none transition-all"
                  placeholder="e.g. 700"
                  required
                  min="300"
                  max="850"
                />
              </div>

              {/* Education Level */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Education Level
                </label>
                <select
                  name="education_level"
                  value={formData.education_level}
                  onChange={handleInputChange}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-zinc-200 outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600/30 cursor-pointer"
                  required
                >
                  <option value="" className="bg-zinc-950 text-zinc-500">Select...</option>
                  <option value="0" className="bg-zinc-950 text-zinc-200">High School</option>
                  <option value="1" className="bg-zinc-950 text-zinc-200">Bachelors</option>
                  <option value="2" className="bg-zinc-950 text-zinc-200">Masters</option>
                  <option value="3" className="bg-zinc-950 text-zinc-200">PhD</option>
                </select>
              </div>

              {/* Housing Status */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Housing Status
                </label>
                <select
                  name="housing_status"
                  value={formData.housing_status}
                  onChange={handleInputChange}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-zinc-200 outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600/30 cursor-pointer"
                  required
                >
                  <option value="" className="bg-zinc-950 text-zinc-500">Select...</option>
                  <option value="0" className="bg-zinc-950 text-zinc-200">Renting</option>
                  <option value="1" className="bg-zinc-950 text-zinc-200">Mortgage</option>
                  <option value="2" className="bg-zinc-950 text-zinc-200">Own</option>
                </select>
              </div>

            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-sm tracking-wide shadow-md active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <span>Predict Risk</span>
                )}
              </button>
            </div>
          </form>

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-4 p-3 rounded-lg border border-red-500/20 bg-red-950/20 text-red-400 text-xs font-semibold flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Clean Minimalist Result Box */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="mt-6 border-t border-zinc-800 pt-6"
              >
                <div className={`p-5 rounded-xl border ${result.prediction === 0 ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400' : 'border-red-500/20 bg-red-500/5 text-red-400'}`}>
                  <div className="flex items-center gap-3 mb-2">
                    {result.prediction === 0 ? (
                      <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
                    ) : (
                      <XCircle className="w-6 h-6 flex-shrink-0" />
                    )}
                    <div>
                      <h3 className="text-lg font-bold uppercase tracking-tight">
                        {result.status}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Risk Level: {result.risk_level}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-between items-center border-t border-zinc-800/60 pt-3 text-xs">
                    <span className="text-zinc-400 font-medium">Default Risk Probability</span>
                    <span className="font-extrabold text-sm text-white">
                      {(result.probability * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="w-full mt-4 py-2.5 px-4 rounded-lg bg-zinc-950 border border-zinc-800 hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 text-xs font-bold transition-all"
                >
                  Clear simulation
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* Footer */}
      <footer className="w-full text-center py-4 text-[10px] text-zinc-600">
        <p>© 2026 CreditShield Risk Engine. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
