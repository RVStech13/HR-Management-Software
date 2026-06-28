'use client';

import React, { useState, useEffect } from 'react';
import { useMockData } from '../context/MockDataContext';
import { 
  OnboardingView, AttendanceView, LeaveView, PayrollView, 
  DocumentsView, ExpensesView, PerformanceView, ContributionsView, 
  TrainingView, RecruitmentView, RecognitionView, AnnouncementsView, 
  TeamView, AnalyticsView 
} from '../components/HRMSModules';
import { 
  Sparkles, Bot, LogOut, ChevronDown, User, Globe, 
  Home, Clock, Award, BookOpen, Layers, Users, Calendar, 
  TrendingUp, FileText, Send, UserCheck, Briefcase, Megaphone, Trash2,
  DollarSign, ChevronRight
} from 'lucide-react';

export default function HomePage() {
  const { 
    activePersona, setActivePersonaKey, personas, 
    copilotHistory, sendCopilotMessage, clearCopilotHistory,
    onboardingTasks
  } = useMockData();

  // Tab mapping by role
  const employeeTabs = ['Home', 'Attendance', 'Performance', 'Training', 'Contributions'] as const;
  const managerTabs = ['Home', 'Team', 'Leave', 'Performance', 'Training'] as const;
  const hrTabs = ['Home', 'Recruitment', 'Analytics', 'Training', 'Announcements'] as const;
  const adminTabs = ['Home', 'Analytics', 'Team', 'Training', 'Announcements'] as const;
  const onboardingTabsList = ['Onboarding', 'Training', 'Documents'] as const;

  type AllTabs = 
    | typeof employeeTabs[number]
    | typeof managerTabs[number]
    | typeof hrTabs[number]
    | typeof adminTabs[number]
    | typeof onboardingTabsList[number]
    | 'Payroll'
    | 'Expenses';

  const [activeTab, setActiveTab] = useState<AllTabs>('Home');
  const [showPersonaDropdown, setShowPersonaDropdown] = useState(false);
  
  // Copilot Drawer state
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [copilotInput, setCopilotInput] = useState('');

  // Reset tab to Home when persona switches
  useEffect(() => {
    if (activePersona.role === 'Onboarding') {
      setActiveTab('Onboarding');
    } else {
      setActiveTab('Home');
    }
  }, [activePersona]);

  // Determine current active navigation tabs based on role
  const getTabsForRole = () => {
    switch (activePersona.role) {
      case 'Employee': return employeeTabs;
      case 'Manager': return managerTabs;
      case 'HR': return hrTabs;
      case 'Admin': return adminTabs;
      case 'Onboarding': return onboardingTabsList;
      default: return employeeTabs;
    }
  };

  const currentTabs = getTabsForRole();

  // Render navigation icon
  const getTabIcon = (tab: AllTabs) => {
    switch (tab) {
      case 'Home': return <Home className="w-5 h-5" />;
      case 'Attendance': return <Clock className="w-5 h-5" />;
      case 'Leave': return <Calendar className="w-5 h-5" />;
      case 'Performance': return <Award className="w-5 h-5" />;
      case 'Training': return <BookOpen className="w-5 h-5" />;
      case 'Contributions': return <Layers className="w-5 h-5" />;
      case 'Team': return <Users className="w-5 h-5" />;
      case 'Recruitment': return <Briefcase className="w-5 h-5" />;
      case 'Analytics': return <TrendingUp className="w-5 h-5" />;
      case 'Announcements': return <Megaphone className="w-5 h-5" />;
      case 'Onboarding': return <UserCheck className="w-5 h-5" />;
      case 'Documents': return <FileText className="w-5 h-5" />;
      default: return <Home className="w-5 h-5" />;
    }
  };

  // Render View Components
  const renderTabView = () => {
    switch (activeTab) {
      case 'Home':
        return <HomeDashboardView onNavigate={(tab) => setActiveTab(tab)} />;
      case 'Onboarding':
        return <OnboardingView />;
      case 'Attendance':
        return <AttendanceView />;
      case 'Leave':
        return <LeaveView />;
      case 'Payroll':
        return <PayrollView />;
      case 'Documents':
        return <DocumentsView />;
      case 'Expenses':
        return <ExpensesView />;
      case 'Performance':
        return <PerformanceView />;
      case 'Contributions':
        return <ContributionsView />;
      case 'Training':
        return <TrainingView />;
      case 'Recruitment':
        return <RecruitmentView />;
      case 'Announcements':
        return <AnnouncementsView />;
      case 'Team':
        return <TeamView />;
      case 'Analytics':
        return <AnalyticsView />;
      default:
        return <HomeDashboardView onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans flex flex-col items-center justify-start pb-24 md:py-8">
      
      {/* Premium mobile frame wrapper */}
      <div className="w-full md:max-w-2xl bg-white dark:bg-zinc-900 md:rounded-3xl md:shadow-2xl border border-zinc-100 dark:border-zinc-800 flex flex-col min-h-screen md:min-h-[820px] relative overflow-hidden">
        
        {/* Top Header & Role Switcher */}
        <header className="sticky top-0 z-40 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-800 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center text-white font-black text-sm shadow-sm">
              W
            </div>
            <span className="font-extrabold text-lg tracking-tight bg-linear-to-r from-zinc-950 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
              WorkFlow
            </span>
          </div>

          {/* Role Switcher */}
          <div className="relative">
            <button 
              onClick={() => setShowPersonaDropdown(!showPersonaDropdown)}
              className="flex items-center gap-2 py-1.5 px-3 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-750 rounded-xl transition text-xs font-semibold select-none shadow-xs border border-zinc-200/50 dark:border-zinc-700"
            >
              <img className="w-5 h-5 rounded-full object-cover" src={activePersona.profilePic} alt={activePersona.name} />
              <span className="text-zinc-700 dark:text-zinc-300">{activePersona.name.split(' ')[0]} ({activePersona.role})</span>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
            </button>

            {showPersonaDropdown && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-700 shadow-2xl p-1.5 z-50 text-xs">
                <p className="text-[10px] text-zinc-400 font-bold uppercase px-3 py-1.5">Select Role Switcher</p>
                {Object.entries(personas).map(([key, p]) => (
                  <button
                    key={key}
                    onClick={() => {
                      setActivePersonaKey(key);
                      setShowPersonaDropdown(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition ${
                      activePersona.id === p.id 
                        ? 'bg-teal-500 text-white' 
                        : 'hover:bg-zinc-50 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    <img className="w-7 h-7 rounded-full object-cover" src={p.profilePic} alt={p.name} />
                    <div>
                      <p className="font-bold">{p.name}</p>
                      <p className={`text-[10px] ${activePersona.id === p.id ? 'text-teal-100' : 'text-zinc-400'}`}>
                        {p.designation} ({p.role})
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Scrollable Viewport */}
        <main className="flex-1 p-5 overflow-y-auto">
          {renderTabView()}
        </main>

        {/* Role-Specific Bottom Navigation TabBar */}
        <nav className="sticky bottom-0 z-40 bg-white/95 dark:bg-zinc-900/95 border-t border-zinc-100 dark:border-zinc-850 px-3 py-2.5 flex justify-around items-center">
          {currentTabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex flex-col items-center gap-1.5 transition select-none ${
                activeTab === tab 
                  ? 'text-teal-500 font-bold scale-102' 
                  : 'text-zinc-400 hover:text-zinc-650'
              }`}
            >
              {getTabIcon(tab)}
              <span className="text-[9px] tracking-tight">{tab}</span>
            </button>
          ))}
        </nav>

        {/* AI Copilot Slide Drawer */}
        {isCopilotOpen ? (
          <div className="absolute inset-0 bg-black/30 backdrop-blur-xs z-50 flex flex-col justify-end">
            <div className="bg-white dark:bg-zinc-900 h-[80%] rounded-t-3xl border-t border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col">
              
              {/* Header */}
              <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-850 flex items-center justify-between bg-teal-500 text-white rounded-t-3xl">
                <div className="flex items-center gap-2">
                  <Bot className="w-6 h-6 animate-bounce" />
                  <div>
                    <h3 className="font-extrabold text-sm">HR Copilot AI</h3>
                    <p className="text-[10px] text-teal-100 font-medium">Context-aware based on: {activeTab}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={clearCopilotHistory} 
                    className="p-1 bg-white/10 rounded-lg hover:bg-white/20"
                    title="Clear history"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setIsCopilotOpen(false)}
                    className="p-1 bg-white/10 rounded-lg hover:bg-white/20 font-bold"
                  >
                    ×
                  </button>
                </div>
              </div>

              {/* Message List */}
              <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs">
                {copilotHistory.map((msg, i) => (
                  <div 
                    key={i} 
                    className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-7 h-7 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center shrink-0">
                        🤖
                      </div>
                    )}
                    <div className={`p-3 rounded-2xl leading-relaxed shadow-xs ${
                      msg.role === 'user' 
                        ? 'bg-teal-500 text-white rounded-tr-none' 
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-tl-none'
                    }`}>
                      <p>{msg.text}</p>
                      {msg.view && (
                        <span className="block mt-1.5 text-[8px] text-zinc-400 font-semibold uppercase tracking-wider">
                          Context: {msg.view}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <form 
                onSubmit={e => {
                  e.preventDefault();
                  if (copilotInput.trim()) {
                    sendCopilotMessage(copilotInput, activeTab);
                    setCopilotInput('');
                  }
                }}
                className="p-4 border-t border-zinc-100 dark:border-zinc-850 flex gap-2"
              >
                <input 
                  type="text" 
                  placeholder="Ask a policy, leave balance or task question..."
                  className="flex-1 text-xs rounded-xl border border-zinc-250 bg-background px-4 py-2.5 outline-hidden focus:border-teal-500"
                  value={copilotInput}
                  onChange={e => setCopilotInput(e.target.value)}
                />
                <button 
                  type="submit" 
                  className="p-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-xl shadow-md transition flex items-center justify-center"
                >
                  <Send className="w-4.5 h-4.5" />
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Floating bubble trigger */
          <button 
            onClick={() => setIsCopilotOpen(true)}
            className="absolute bottom-20 right-6 z-50 w-12 h-12 bg-teal-500 hover:bg-teal-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition cursor-pointer"
            aria-label="Open AI Copilot"
          >
            <Bot className="w-6 h-6 animate-pulse" />
          </button>
        )}

      </div>
    </div>
  );
}

// ==========================================
// HOME DASHBOARD SUB-VIEW
// ==========================================
type HomeDashboardProps = {
  onNavigate: (tab: any) => void;
};

function HomeDashboardView({ onNavigate }: HomeDashboardProps) {
  const { activePersona, leaveBalances, onboardingTasks } = useMockData();
  
  const pendingOnb = onboardingTasks.filter(t => t.status === 'Pending').length;
  const casualBal = leaveBalances[activePersona.id]?.find(b => b.type === 'Casual Leave')?.available || 0;

  return (
    <div className="space-y-6 text-xs">
      
      {/* Banner message based on role */}
      <div className="rounded-2xl bg-linear-to-r from-teal-500 to-emerald-600 p-5 text-white flex items-center justify-between shadow-md">
        <div>
          <span className="text-[10px] font-bold text-teal-100 uppercase tracking-widest">Active Workspace</span>
          <h2 className="text-lg font-extrabold mt-0.5">{activePersona.name}</h2>
          <p className="text-teal-500 bg-white/10 px-2 py-0.5 rounded-full inline-block mt-2 font-semibold text-[9px] uppercase">
            {activePersona.role} View Mode
          </p>
        </div>
        <div className="w-14 h-14 rounded-full border-2 border-white/20 bg-cover bg-center" style={{ backgroundImage: `url(${activePersona.profilePic})` }} />
      </div>

      {/* Quick Action Grid */}
      <div className="space-y-3">
        <p className="font-bold text-zinc-400 text-[10px] uppercase">Quick Modules Dashboard</p>
        
        <div className="grid grid-cols-2 gap-3 font-semibold text-zinc-700 dark:text-zinc-300">
          <div 
            onClick={() => onNavigate('Attendance')}
            className="p-4 bg-white dark:bg-zinc-900 border border-zinc-150/50 dark:border-zinc-800 rounded-2xl flex items-center gap-3 hover:border-zinc-300 transition cursor-pointer select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-zinc-800 dark:text-zinc-200">Attendance</p>
              <p className="text-[9px] text-zinc-400 mt-0.5">Selfie Clock-In</p>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('Leave')}
            className="p-4 bg-white dark:bg-zinc-900 border border-zinc-150/50 dark:border-zinc-800 rounded-2xl flex items-center gap-3 hover:border-zinc-300 transition cursor-pointer select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/20 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-zinc-800 dark:text-zinc-200">Leaves ({casualBal}d)</p>
              <p className="text-[9px] text-zinc-400 mt-0.5">Balance & Requests</p>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('Payroll')}
            className="p-4 bg-white dark:bg-zinc-900 border border-zinc-150/50 dark:border-zinc-800 rounded-2xl flex items-center gap-3 hover:border-zinc-300 transition cursor-pointer select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-zinc-800 dark:text-zinc-200">Payroll</p>
              <p className="text-[9px] text-zinc-400 mt-0.5">Payslips & Taxes</p>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('Expenses')}
            className="p-4 bg-white dark:bg-zinc-900 border border-zinc-150/50 dark:border-zinc-800 rounded-2xl flex items-center gap-3 hover:border-zinc-300 transition cursor-pointer select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-zinc-800 dark:text-zinc-200">Expenses</p>
              <p className="text-[9px] text-zinc-400 mt-0.5">Reimbursements</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic module widgets */}
      <div className="space-y-3">
        <p className="font-bold text-zinc-400 text-[10px] uppercase">Action Required</p>
        
        {/* Onboarding checklist reminder */}
        {activePersona.role === 'Onboarding' ? (
          <div 
            onClick={() => onNavigate('Onboarding')}
            className="p-4 border border-teal-100 dark:border-teal-950 bg-teal-50/20 dark:bg-teal-950/10 rounded-2xl cursor-pointer flex justify-between items-center"
          >
            <div className="flex gap-3 items-center">
              <UserCheck className="w-5 h-5 text-teal-600" />
              <div>
                <p className="font-bold text-zinc-800 dark:text-zinc-200">Finish Onboarding Checklist</p>
                <p className="text-zinc-500 mt-0.5">You have {pendingOnb} pending tasks before Day 1.</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-teal-500" />
          </div>
        ) : (
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800/40 rounded-2xl border border-zinc-100 dark:border-zinc-850 flex items-center gap-3">
            <Sparkles className="text-yellow-500 w-5 h-5 shrink-0" />
            <div>
              <p className="font-bold text-zinc-800 dark:text-zinc-200">All caught up!</p>
              <p className="text-zinc-500 mt-0.5 leading-relaxed">No pending actions required. Check Announcements or recognise your peers below.</p>
            </div>
          </div>
        )}
      </div>

      {/* Social Appreciation card */}
      <div 
        onClick={() => onNavigate('Contributions')}
        className="p-5 border border-zinc-150/50 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-2xl cursor-pointer hover:border-zinc-300 transition flex items-center justify-between"
      >
        <div className="flex gap-3 items-center">
          <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
            🔥
          </div>
          <div>
            <p className="font-bold text-zinc-800 dark:text-zinc-200">Browse Gamified Contributions</p>
            <p className="text-zinc-500 mt-0.5">Claim tasks, complete value additions and earn points!</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-orange-400" />
      </div>
    </div>
  );
}
