import React, { useState } from 'react';
import axios from 'axios';

const DatabaseCheck = () => {
    const [dbName, setDbName] = useState('');
    const [status, setStatus] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleCheck = async (e) => {
        e.preventDefault();
        setStatus(null);
        setMessage('');
        setLoading(true);

        try {
            const response = await axios.post('http://localhost:5001/api/check-database', { dbName });
            if (response.data.exists) {
                setStatus('exists');
                setMessage(response.data.message);
            }
        } catch (err) {
            if (err.response && err.response.status === 404) {
                setStatus('not_found');
                setMessage(err.response.data.message);
            } else {
                setStatus('error');
                setMessage(err.response?.data?.error || 'Error checking database');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card p-8 mb-6 hover:shadow-2xl transition-shadow duration-300">
            <h2 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Check Database</h2>
            <form onSubmit={handleCheck} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Database Name</label>
                    <input
                        type="text"
                        value={dbName}
                        onChange={(e) => setDbName(e.target.value)}
                        className="input-field"
                        placeholder="Enter database name to check"
                        required
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className={`btn-success ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? (
                        <span className="flex items-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Checking...
                        </span>
                    ) : 'Check Database'}
                </button>
                {message && (
                    <div className={`p-3 rounded-lg text-sm mt-4 text-center ${status === 'exists' ? 'bg-green-900/30 border border-green-500/30 text-green-400' :
                        status === 'not_found' ? 'bg-yellow-900/30 border border-yellow-500/30 text-yellow-400' :
                            'bg-red-900/30 border border-red-500/30 text-red-400'
                        }`}>
                        {message}
                    </div>
                )}
            </form>
        </div>
    );
};

export default DatabaseCheck;
