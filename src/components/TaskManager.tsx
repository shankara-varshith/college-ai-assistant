"use client";

import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Plus, GripVertical, Calendar, Clock } from 'lucide-react';

type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';

interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  date: string;
}

const COLUMNS: { id: TaskStatus; title: string; color: string }[] = [
  { id: 'TODO', title: 'To Do', color: 'border-slate-700 bg-slate-900' },
  { id: 'IN_PROGRESS', title: 'In Progress', color: 'border-blue-900/50 bg-blue-950/20' },
  { id: 'DONE', title: 'Done', color: 'border-emerald-900/50 bg-emerald-950/20' },
];

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Load from local storage
  useEffect(() => {
    const savedTasks = localStorage.getItem('college-tasks');
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error('Failed to parse tasks', e);
      }
    } else {
      setTasks([
        { id: 't1', title: 'Read Chapter 4 for Biology', status: 'TODO', date: new Date().toISOString() },
        { id: 't2', title: 'Finish CS Homework', status: 'IN_PROGRESS', date: new Date().toISOString() },
        { id: 't3', title: 'Register for next semester', status: 'DONE', date: new Date().toISOString() },
      ]);
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('college-tasks', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    
    const { source, destination } = result;
    
    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    const draggedTask = tasks.find(t => t.id === result.draggableId);
    if (!draggedTask) return;

    const newTasks = Array.from(tasks);
    // Remove from old state (conceptually, we just update the status, but if we want order preserved within columns, 
    // we would need a more complex state. For simplicity, we just update the status and move it to the end of the new column 
    // or reorder within the same array). 
    
    // Simplest approach: Update the status of the dragged item
    const updatedTasks = newTasks.map(t => {
      if (t.id === draggedTask.id) {
        return { ...t, status: destination.droppableId as TaskStatus };
      }
      return t;
    });

    setTasks(updatedTasks);
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      status: 'TODO',
      date: new Date().toISOString(),
    };

    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
  };

  if (!isLoaded) return <div className="h-full flex items-center justify-center text-slate-400">Loading tasks...</div>;

  return (
    <div className="flex flex-col h-full bg-slate-950 overflow-hidden">
      <div className="border-b border-slate-800 p-6 bg-slate-900/50 shrink-0">
        <h2 className="text-2xl font-bold text-slate-100">Task Manager</h2>
        <p className="text-slate-400 mt-1">Organize your assignments and study sessions.</p>
        
        <form onSubmit={handleAddTask} className="mt-6 flex gap-3 max-w-xl">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          <button
            type="submit"
            disabled={!newTaskTitle.trim()}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Task
          </button>
        </form>
      </div>

      <div className="flex-1 overflow-x-auto p-6">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-6 h-full min-w-max pb-4">
            {COLUMNS.map(column => (
              <div key={column.id} className="w-80 flex flex-col h-full">
                <div className="flex items-center justify-between mb-4 px-1">
                  <h3 className="font-semibold text-slate-200">{column.title}</h3>
                  <span className="bg-slate-800 text-slate-400 text-xs py-1 px-2.5 rounded-full font-medium">
                    {tasks.filter(t => t.status === column.id).length}
                  </span>
                </div>
                
                <Droppable droppableId={column.id}>
                  {(provided, snapshot) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className={`flex-1 rounded-xl p-3 border border-dashed transition-colors overflow-y-auto ${
                        snapshot.isDraggingOver ? 'bg-slate-800/50 border-blue-500/50' : column.color
                      }`}
                    >
                      <div className="space-y-3">
                        {tasks
                          .filter(t => t.status === column.id)
                          .map((task, index) => (
                            <Draggable key={task.id} draggableId={task.id} index={index}>
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  className={`bg-slate-800 border border-slate-700 rounded-lg p-4 group transition-shadow ${
                                    snapshot.isDragging ? 'shadow-xl shadow-black/50 rotate-2 z-50 ring-1 ring-blue-500' : 'hover:border-slate-600'
                                  }`}
                                >
                                  <div className="flex items-start gap-3">
                                    <div 
                                      {...provided.dragHandleProps}
                                      className="text-slate-500 hover:text-slate-300 transition-colors mt-0.5 cursor-grab active:cursor-grabbing"
                                    >
                                      <GripVertical className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className={`text-slate-200 text-sm font-medium break-words ${task.status === 'DONE' ? 'line-through text-slate-400' : ''}`}>
                                        {task.title}
                                      </p>
                                      <div className="flex items-center gap-4 mt-3">
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                          <Calendar className="w-3.5 h-3.5" />
                                          <span>{new Date(task.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </Draggable>
                          ))}
                        {provided.placeholder}
                      </div>
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
}
