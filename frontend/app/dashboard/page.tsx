"use client";

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { TodoCard } from '@/components/todo/TodoCard';
import type { Todo } from '@/lib/types';
import { SkeletonCard } from '@/components/ui/SkeletonCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';
import { getTodos, createTodo, updateTodo, deleteTodo, toggleTodoComplete } from '@/lib/api';
import { Plus, Sparkles, Layout, CheckCircle2, ArrowRight, X } from 'lucide-react';
import Hero from '@/components/layout/Hero';

export default function DashboardPage() {
  const [todos, setTodos] = React.useState<Todo[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [showAddModal, setShowAddModal] = React.useState(false);
  const [editingTodo, setEditingTodo] = React.useState<Todo | null>(null);
  const [formData, setFormData] = React.useState({ title: '', description: '' });
  const [userName, setUserName] = React.useState('');
  const { addToast } = useToast();

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const name = localStorage.getItem('user_name');
      if (name) setUserName(name);
    }

    const fetchTodos = async () => {
      try {
        setLoading(true);
        const data = await getTodos();
        setTodos(data);
      } catch {
        addToast({ type: 'error', message: 'Unable to retrieve tasks' });
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, [addToast]);

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    try {
      const newTodo = await createTodo({
        title: formData.title,
        description: formData.description,
        completed: false,
      });
      setTodos([newTodo, ...todos]);
      setShowAddModal(false);
      setFormData({ title: '', description: '' });
      addToast({ type: 'success', message: 'Task added!', duration: 3000 });
    } catch {
      addToast({ type: 'error', message: 'Failed to add task' });
    }
  };

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setFormData({ title: todo.title, description: todo.description || '' });
  };

  const handleUpdateTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTodo || !formData.title.trim()) return;

    try {
      const updated = await updateTodo(editingTodo.id, {
        title: formData.title,
        description: formData.description,
        completed: editingTodo.completed,
      });
      setTodos(todos.map((t) => (t.id === updated.id ? updated : t)));
      setEditingTodo(null);
      setFormData({ title: '', description: '' });
      addToast({ type: 'success', message: 'Task updated!', duration: 3000 });
    } catch {
      addToast({ type: 'error', message: 'Failed to update task' });
    }
  };

  const handleToggleTodo = async (id: number) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    try {
      const updated = await toggleTodoComplete(id, !todo.completed);
      setTodos(todos.map((t) => (t.id === id ? updated : t)));

      if (updated.completed) {
        addToast({ type: 'success', message: '✅ Task completed!', duration: 3000 });
      }
    } catch {
      addToast({ type: 'error', message: 'Failed to update task' });
    }
  };

  const handleDeleteTodo = async (id: number) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter((t) => t.id !== id));
      addToast({ type: 'info', message: 'Task deleted', duration: 3000 });
    } catch {
      addToast({ type: 'error', message: 'Failed to delete task' });
    }
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;
  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background">
      <div className="section-horizontal section-vertical max-w-7xl mx-auto">
        {/* Hero Section */}
        <React.Suspense fallback={<div className="h-36" />}>
          <Hero
            userName={userName || 'User'}
            pending={totalCount - completedCount}
            onPrimaryAction={() => setShowAddModal(true)}
          />
        </React.Suspense>

        {/* Productivity Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-16">
          <div className="lg:col-span-3 glass-premium p-10 rounded-[3rem] relative overflow-hidden group border-white/10">
            <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-1000">
              <Layout className="w-64 h-64 -mr-16 -mt-16 rotate-12 text-amber-400/20" />
            </div>
            <div className="relative z-10 text-amber-500">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.3em] mb-3 text-amber-400">Productivity Overview</p>
                  <div className="flex items-center gap-4">
                    <span className="text-7xl font-black tracking-tighter text-amber-500">{progress}%</span>
                    <div className="px-4 py-2 bg-amber-400/10 text-amber-500 rounded-full text-xs font-black border border-amber-400/20">
                      +12% Growth
                    </div>
                  </div>
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold opacity-70 text-amber-500">Completed / Total</p>
                  <p className="text-2xl font-black text-amber-500">{completedCount}/{totalCount}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Add New Task Card */}
          <div
            className="glass-premium p-10 rounded-[3rem] flex flex-col justify-between border-white/10 hover:border-amber-500 transition-all duration-500 group cursor-pointer"
            onClick={() => setShowAddModal(true)}
          >
            <div>
              <div className="w-16 h-16 rounded-[1.5rem] bg-amber-400 text-background flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-md">
                <Plus className="w-8 h-8 text-amber-50" strokeWidth={3} />
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 text-amber-500">New Task Entry</h3>
              <p className="text-sm font-bold opacity-70 text-amber-500 leading-relaxed">Quickly capture a high-priority task.</p>
            </div>
            <div className="mt-8 flex items-center gap-2 text-amber-500 text-sm font-black uppercase tracking-widest group-hover:translate-x-2 transition-transform">
              Start <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Tasks Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <h3 className="text-2xl font-black tracking-tighter text-amber-500">Active Tasks</h3>
            <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="px-4 py-1 bg-muted/50 rounded-full text-amber-500 text-[10px] font-black tracking-[0.2em] border border-amber-400/30">
              {todos.length} RECORDS
            </span>
          </div>
        </div>

        {/* Todo List */}
        {!loading && todos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {todos.map((todo, index) => (
              <TodoCard
                key={todo.id}
                todo={todo}
                onToggle={handleToggleTodo}
                onDelete={handleDeleteTodo}
                onEdit={handleEditTodo}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
