import React from 'react';
import { MessageSquare, CheckSquare } from 'lucide-react';

interface SidebarProps {
  currentView: 'chat' | 'tasks';
  setCurrentView: (view: 'chat' | 'tasks') => void;
}

export function Sidebar({ currentView, setCurrentView }: SidebarProps) {
  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-full">
      <div className="p-6">
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
          College AI
        </h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        <button
          onClick={() => setCurrentView('chat')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
            currentView === 'chat'
              ? 'bg-blue-600/10 text-blue-400 shadow-[inset_0_0_0_1px_rgba(59,130,246,0.2)]'
              : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          <span className="font-medium">AI Assistant</span>
        </button>

        <button
          onClick={() => setCurrentView('tasks')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
            currentView === 'tasks'
              ? 'bg-indigo-600/10 text-indigo-400 shadow-[inset_0_0_0_1px_rgba(99,102,241,0.2)]'
              : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
          }`}
        >
          <CheckSquare className="w-5 h-5" />
          <span className="font-medium">Task Manager</span>
        </button>
      </nav>
      
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center space-x-3 px-2">
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center">
            <span className="text-sm font-medium text-slate-300">ST</span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200">Student</p>
            <p className="text-xs text-slate-500">Computer Science</p>
          </div>
        </div>
      </div>
    </div>
  );
}
