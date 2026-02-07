import React from 'react';
import DatabaseForm from './components/DatabaseForm';
import DatabaseCheck from './components/DatabaseCheck';
import MigrationForm from './components/MigrationForm';

function App() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 mb-12 animate-fade-in-down drop-shadow-lg">
          Database Manager
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <DatabaseForm />
          <DatabaseCheck />
        </div>

        <div className="mt-8">
          <MigrationForm />
        </div>
      </div>
    </div>
  );
}

export default App;
