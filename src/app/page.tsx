"use client";

import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Chatbot } from "@/components/Chatbot";
import { TaskManager } from "@/components/TaskManager";

export default function Home() {
  const [currentView, setCurrentView] = useState<'chat' | 'tasks'>('chat');

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <div className={`absolute inset-0 transition-opacity duration-300 ${currentView === 'chat' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
          <Chatbot />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-300 ${currentView === 'tasks' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
          <TaskManager />
        </div>
      </main>
    </div>
  );
}
