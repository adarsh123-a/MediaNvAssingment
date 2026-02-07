import React, { useState } from 'react';
import axios from 'axios';

const MigrationForm = () => {
    const [sourceDb, setSourceDb] = useState('');
    const [targetDb, setTargetDb] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleMigrate = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        setLoading(true);

        try {
            const response = await axios.post('http://localhost:5001/api/migrate-database', { sourceDb, targetDb });
            setMessage(response.data.message);
        } catch (err) {
            setError(err.response?.data?.error || 'Migration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card p-8 mb-6 hover:shadow-2xl transition-shadow duration-300">
            <h2 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Migrate Database</h2>
            <form onSubmit={handleMigrate} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Source Database</label>
                    <input
                        type="text"
                        value={sourceDb}
                        onChange={(e) => setSourceDb(e.target.value)}
                        className="input-field"
                        placeholder="Existing database name"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Target Database</label>
                    <input
                        type="text"
                        value={targetDb}
                        onChange={(e) => setTargetDb(e.target.value)}
                        className="input-field"
                        placeholder="New database name"
                        required
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className={`btn-primary bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? (
                        <span className="flex items-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Migrating...
                        </span>
                    ) : 'Migrate Database'}
                </button>
                {message && <div className="p-3 bg-green-900/30 border border-green-500/30 rounded-lg text-green-400 text-sm mt-4 text-center">{message}</div>}
                {error && <div className="p-3 bg-red-900/30 border border-red-500/30 rounded-lg text-red-400 text-sm mt-4 text-center">{error}</div>}
            </form>
        </div>
    );
};

export default MigrationForm;
