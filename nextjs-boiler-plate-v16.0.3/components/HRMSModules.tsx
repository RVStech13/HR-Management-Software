'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useMockData, Contribution, Candidate, Personas, Announcement } from '../context/MockDataContext';
import { 
  CheckCircle2, Clock, Calendar, ShieldAlert, Award, FileText, 
  MapPin, Plus, ThumbsUp, Send, Check, X, FileUp, Info, 
  UserCheck, Briefcase, GraduationCap, ChevronRight, BarChart3, 
  Sparkles, DollarSign, Users, AlertTriangle, Play, HelpCircle
} from 'lucide-react';

// ==========================================
// 1. ONBOARDING VIEW
// ==========================================
export function OnboardingView() {
  const { 
    onboardingTasks, toggleOnboardingTask, relocationTickets, 
    addRelocationTicket, completeOnboardingFlow, activePersona 
  } = useMockData();
  
  const [activePhase, setActivePhase] = useState<'PreJoining' | 'Day1' | 'Week1' | 'Month1'>('PreJoining');
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketDesc, setTicketDesc] = useState('');
  const [showVideo, setShowVideo] = useState(false);

  const phases = [
    { key: 'PreJoining', label: 'Pre-Joining' },
    { key: 'Day1', label: 'Day 1' },
    { key: 'Week1', label: 'Week 1' },
    { key: 'Month1', label: 'Month 1' }
  ] as const;

  const filteredTasks = onboardingTasks.filter(t => t.phase === activePhase);
  const totalTasks = onboardingTasks.length;
  const completedTasks = onboardingTasks.filter(t => t.status === 'Completed').length;
  const progressPercent = Math.round((completedTasks / totalTasks) * 100);

  // Relocation buddy contact info
  const buddy = {
    name: 'Rahul Mehta',
    role: 'Senior DevOps Buddy',
    funFact: 'Avid climber and coffee roaster.',
    profile: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120'
  };

  return (
    <div className="space-y-6">
      {/* Header card with progress */}
      <div className="rounded-2xl bg-linear-to-r from-teal-500 to-emerald-600 p-6 text-white shadow-lg">
        <h2 className="text-xl font-bold">Welcome, {activePersona.name}!</h2>
        <p className="text-teal-100 text-sm mt-1">Role: {activePersona.designation} • Dept: {activePersona.department}</p>
        
        <div className="mt-6 space-y-2">
          <div className="flex justify-between text-sm font-medium">
            <span>Overall Onboarding Progress</span>
            <span>{progressPercent}% ({completedTasks}/{totalTasks} Completed)</span>
          </div>
          <div className="w-full bg-teal-900/40 rounded-full h-3">
            <div className="bg-white h-3 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        {progressPercent === 100 && (
          <button 
            onClick={completeOnboardingFlow}
            className="mt-6 w-full py-3 bg-white text-emerald-700 font-semibold rounded-xl hover:bg-teal-50 transition shadow-sm active:scale-98"
          >
            Complete Onboarding & Enter Dashboard
          </button>
        )}
      </div>

      {/* Welcome Video / CEO message */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-100 dark:border-zinc-800 shadow-xs">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
          <Sparkles className="text-yellow-500 w-5 h-5" /> Welcome Message from our CEO
        </h3>
        
        {showVideo ? (
          <div className="mt-4 aspect-video rounded-xl bg-zinc-900 flex flex-col items-center justify-center text-white p-4 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600')` }} />
            <div className="z-10 space-y-2">
              <Play className="w-12 h-12 mx-auto text-teal-400 animate-pulse" />
              <p className="font-semibold">Workflow Global Welcome Video 2026</p>
              <p className="text-xs text-zinc-300">CEO Jane Doe welcomes you to the family.</p>
              <button 
                onClick={() => setShowVideo(false)}
                className="mt-2 text-xs border border-zinc-400 px-3 py-1 rounded-full hover:bg-white/10"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 flex items-center justify-between bg-teal-50/50 dark:bg-teal-950/20 p-4 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-900 flex items-center justify-center text-teal-600 dark:text-teal-400 font-bold">JD</div>
              <div>
                <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">Jane Doe</p>
                <p className="text-xs text-zinc-500">Chief Executive Officer</p>
              </div>
            </div>
            <button 
              onClick={() => setShowVideo(true)}
              className="text-xs bg-teal-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-teal-700 transition"
            >
              Play Video
            </button>
          </div>
        )}
      </div>

      {/* Onboarding Checklist */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-100 dark:border-zinc-800 shadow-xs">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50 mb-4">Task Checklist</h3>
        
        {/* Phase selector tabs */}
        <div className="flex border-b border-zinc-100 dark:border-zinc-800 pb-2 gap-2 overflow-x-auto">
          {phases.map(p => (
            <button
              key={p.key}
              onClick={() => setActivePhase(p.key)}
              className={`px-3 py-2 text-xs font-semibold rounded-lg transition shrink-0 ${
                activePhase === p.key 
                  ? 'bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400' 
                  : 'text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Tasks list */}
        <div className="mt-4 space-y-3">
          {filteredTasks.length === 0 ? (
            <p className="text-sm text-zinc-500 text-center py-6">No tasks assigned for this phase.</p>
          ) : (
            filteredTasks.map(t => (
              <div 
                key={t.id} 
                onClick={() => toggleOnboardingTask(t.id)}
                className={`flex gap-3 p-4 border rounded-xl cursor-pointer transition select-none ${
                  t.status === 'Completed'
                    ? 'border-emerald-100 bg-emerald-50/20 dark:border-emerald-950/20 dark:bg-emerald-950/5'
                    : 'border-zinc-100 bg-zinc-50/30 hover:border-zinc-200 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700'
                }`}
              >
                <div className={`w-5 h-5 rounded-md border flex items-center justify-center mt-0.5 transition shrink-0 ${
                  t.status === 'Completed' 
                    ? 'bg-emerald-500 border-emerald-500 text-white' 
                    : 'border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800'
                }`}>
                  {t.status === 'Completed' && <Check className="w-3.5 h-3.5" />}
                </div>
                <div className="space-y-1">
                  <p className={`text-sm font-medium ${t.status === 'Completed' ? 'line-through text-zinc-400' : 'text-zinc-800 dark:text-zinc-200'}`}>
                    {t.title}
                  </p>
                  <p className="text-xs text-zinc-500 leading-relaxed">{t.description}</p>
                  <div className="flex gap-2 items-center pt-1 text-[10px] font-semibold text-zinc-400">
                    <span className={`px-2 py-0.5 rounded-full ${
                      t.priority === 'High' 
                        ? 'bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400' 
                        : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}>{t.priority}</span>
                    <span>Due: {t.dueDate}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Relocation Support */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-100 dark:border-zinc-800 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Relocation & Accommodations</h3>
        
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl">
            <span className="text-zinc-400 block mb-1">Visa / Work Auth Status</span>
            <span className="font-semibold text-emerald-600">Approved (H-1B Visa)</span>
          </div>
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl">
            <span className="text-zinc-400 block mb-1">Housing Support</span>
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">Oakwood Apts (2 Weeks)</span>
          </div>
        </div>

        {/* Local Buddy Profile */}
        <div className="bg-emerald-50/30 dark:bg-emerald-950/10 p-4 rounded-xl flex items-center gap-3 border border-emerald-50 dark:border-emerald-950/20">
          <img className="w-10 h-10 rounded-full object-cover" src={buddy.profile} alt={buddy.name} />
          <div className="text-xs">
            <p className="font-semibold text-zinc-800 dark:text-zinc-200">{buddy.name} (Buddy)</p>
            <p className="text-zinc-500 mt-0.5">{buddy.role}</p>
            <p className="text-zinc-400 italic mt-1">"{buddy.funFact}"</p>
          </div>
        </div>

        {/* Relocation Tickets */}
        <div className="space-y-3">
          <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">Relocation Support Tickets</p>
          
          <div className="space-y-2">
            {relocationTickets.map(ticket => (
              <div key={ticket.id} className="p-3 border border-zinc-100 dark:border-zinc-800 rounded-xl text-xs flex justify-between items-center">
                <div>
                  <p className="font-medium text-zinc-800 dark:text-zinc-200">{ticket.subject}</p>
                  <p className="text-zinc-400 mt-0.5">{ticket.description}</p>
                </div>
                <span className={`px-2 py-0.5 rounded font-semibold ${
                  ticket.status === 'Resolved' 
                    ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30' 
                    : 'bg-yellow-50 text-yellow-600 dark:bg-yellow-950/30'
                }`}>{ticket.status}</span>
              </div>
            ))}
          </div>

          {/* New Ticket Form */}
          <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <input 
              type="text" 
              placeholder="Ticket Subject" 
              className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
              value={ticketSubject}
              onChange={e => setTicketSubject(e.target.value)}
            />
            <textarea 
              placeholder="Describe your issue..." 
              className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2 h-16"
              value={ticketDesc}
              onChange={e => setTicketDesc(e.target.value)}
            />
            <button 
              onClick={() => {
                if (ticketSubject.trim() && ticketDesc.trim()) {
                  addRelocationTicket(ticketSubject, ticketDesc);
                  setTicketSubject('');
                  setTicketDesc('');
                }
              }}
              className="w-full py-2 bg-zinc-950 text-white text-xs font-semibold rounded-lg hover:bg-zinc-850 transition"
            >
              Submit Support Ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. ATTENDANCE VIEW
// ==========================================
export function AttendanceView() {
  const { attendanceRecords, clockIn, clockOut, isClockedIn, currentClockRecord, activePersona } = useMockData();
  const [secTimer, setSecTimer] = useState(0);
  const [uploadingSelfie, setUploadingSelfie] = useState(false);
  const [selfieMock, setSelfieMock] = useState<string | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isClockedIn) {
      interval = setInterval(() => {
        setSecTimer(prev => prev + 1);
      }, 1000);
    } else {
      setSecTimer(0);
    }
    return () => clearInterval(interval);
  }, [isClockedIn]);

  const formattedTimer = () => {
    const hrs = Math.floor(secTimer / 3600);
    const mins = Math.floor((secTimer % 3600) / 60);
    const secs = secTimer % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSelfieClockIn = () => {
    setUploadingSelfie(true);
    // Mock webcam capture delay
    setTimeout(() => {
      setSelfieMock('https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120');
      clockIn('Selfie verification', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120');
      setUploadingSelfie(false);
    }, 1500);
  };

  const isPrivileged = ['Manager', 'HR', 'Admin'].includes(activePersona.role);

  return (
    <div className="space-y-6">
      {/* Active Clock Panel */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 shadow-xs text-center space-y-4">
        <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm">Attendance Capture</h3>
        
        <div className="py-4">
          {isClockedIn ? (
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400 text-xs rounded-full font-semibold animate-pulse">
                Active Session
              </span>
              <p className="text-4xl font-extrabold font-mono tracking-tight text-zinc-900 dark:text-zinc-100">{formattedTimer()}</p>
              <p className="text-xs text-zinc-500 mt-1">Clocked in at {currentClockRecord?.clockIn}</p>
            </div>
          ) : (
            <div className="space-y-2">
              <span className="inline-flex px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 text-xs rounded-full font-semibold">
                Off Duty
              </span>
              <p className="text-4xl font-extrabold font-mono tracking-tight text-zinc-300 dark:text-zinc-700">00:00:00</p>
              <p className="text-xs text-zinc-500 mt-1">No active clock-in recorded today.</p>
            </div>
          )}
        </div>

        <div className="flex gap-3 justify-center">
          {isClockedIn ? (
            <button 
              onClick={clockOut}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl text-sm transition active:scale-98"
            >
              Clock Out
            </button>
          ) : (
            <button 
              onClick={handleSelfieClockIn}
              disabled={uploadingSelfie}
              className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition active:scale-98 disabled:opacity-50 flex items-center gap-2"
            >
              {uploadingSelfie ? 'Verifying Coordinates...' : 'Selfie Clock-In'}
            </button>
          )}
        </div>

        <div className="text-[11px] text-zinc-400 space-y-1 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <p className="flex items-center justify-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-teal-500" /> Geolocation coordinates: 37.3382° N, 121.8863° W (San Jose, CA)
          </p>
          <p>IP Address verified: 192.168.1.12 (Whitelist Corporate Subnet)</p>
        </div>
      </div>

      {/* Personal Shift Calendar */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Shift Calendar & Work Hours</h3>
        
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl">
            <span className="text-zinc-400 block mb-1">Productive Hours</span>
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">16.25h</span>
          </div>
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl">
            <span className="text-zinc-400 block mb-1">Break Hours</span>
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">1.0h</span>
          </div>
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl">
            <span className="text-zinc-400 block mb-1">Overtime Hours</span>
            <span className="font-semibold text-emerald-600">0.75h</span>
          </div>
        </div>

        {/* Calendar Shifts */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-zinc-500">Regular Shifts</p>
          <div className="flex justify-between items-center p-3 bg-teal-50/20 dark:bg-teal-950/10 border border-teal-50 dark:border-teal-950/20 rounded-xl text-xs">
            <div>
              <p className="font-semibold text-zinc-800 dark:text-zinc-200">Day Shift (Regular Eng)</p>
              <p className="text-zinc-500 mt-0.5">09:00 AM - 06:00 PM • Monday to Friday</p>
            </div>
            <span className="px-2 py-0.5 bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200 rounded font-semibold">Active</span>
          </div>
        </div>
      </div>

      {/* Manager / privileged exceptions feed */}
      {isPrivileged && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Team Exception Logs</h3>
            <span className="text-[10px] font-bold text-red-500 px-2 py-0.5 bg-red-50 dark:bg-red-950/30 rounded">2 Alerts</span>
          </div>
          
          <div className="space-y-3">
            {attendanceRecords.filter(r => r.status === 'Late' || r.status === 'Absent').map(record => (
              <div key={record.id} className="p-3 border border-zinc-100 dark:border-zinc-800 rounded-xl text-xs flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-950/30 flex items-center justify-center text-red-600 font-bold font-mono">L</div>
                  <div>
                    <p className="font-semibold text-zinc-800 dark:text-zinc-200">Sarah Jenkins (Late Clock-In)</p>
                    <p className="text-zinc-400 mt-0.5">Date: {record.date} • Clocked at {record.clockIn}</p>
                  </div>
                </div>
                <span className="text-[10px] bg-red-50 text-red-600 font-semibold px-2 py-0.5 rounded">45m Late</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 3. LEAVE MANAGEMENT VIEW
// ==========================================
export function LeaveView() {
  const { leaveBalances, leaveRequests, submitLeaveRequest, actionLeaveRequest, activePersona } = useMockData();
  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [actionComments, setActionComments] = useState<Record<string, string>>({});

  const userBalances = leaveBalances[activePersona.id] || [];
  const isPrivileged = ['Manager', 'HR', 'Admin'].includes(activePersona.role);

  return (
    <div className="space-y-6">
      {/* Leave Balances Widgets */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Leave Balances</h3>
        <div className="grid grid-cols-2 gap-3">
          {userBalances.map(bal => (
            <div key={bal.type} className="p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl bg-zinc-50/40 dark:bg-zinc-800/10 space-y-2">
              <p className="text-xs font-semibold text-zinc-500">{bal.type}</p>
              <div className="flex justify-between items-baseline">
                <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{bal.available}</span>
                <span className="text-[10px] text-zinc-400">Available of {bal.allowed}</span>
              </div>
              <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-1.5">
                <div 
                  className="bg-teal-500 h-1.5 rounded-full" 
                  style={{ width: `${(bal.available / bal.allowed) * 100}%` }} 
                />
              </div>
              <div className="flex justify-between text-[9px] font-bold text-zinc-400 pt-1">
                <span>Used: {bal.used}</span>
                <span>Pending: {bal.pending}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Submit Leave Request Form */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Submit Leave Request</h3>
        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-zinc-500">Leave Type</label>
            <select 
              value={leaveType}
              onChange={e => setLeaveType(e.target.value)}
              className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
            >
              {userBalances.map(b => (
                <option key={b.type} value={b.type}>{b.type} (Avail: {b.available} days)</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500">Start Date</label>
              <input 
                type="date"
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500">End Date</label>
              <input 
                type="date"
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-zinc-500">Reason</label>
            <textarea 
              placeholder="Reason for time off..."
              value={reason}
              onChange={e => setReason(e.target.value)}
              className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2 h-16"
            />
          </div>

          <button 
            onClick={() => {
              if (startDate && endDate && reason.trim()) {
                submitLeaveRequest(leaveType, startDate, endDate, reason);
                setStartDate('');
                setEndDate('');
                setReason('');
              }
            }}
            className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-lg transition active:scale-98"
          >
            Submit Request
          </button>
        </div>
      </div>

      {/* Leave Approval Queue for Managers */}
      {isPrivileged && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
          <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Pending Approvals</h3>
          
          <div className="space-y-3">
            {leaveRequests.filter(r => r.status === 'Pending').length === 0 ? (
              <p className="text-sm text-zinc-500 text-center py-4">No pending leave requests in your queue.</p>
            ) : (
              leaveRequests.filter(r => r.status === 'Pending').map(req => (
                <div key={req.id} className="p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl space-y-3 text-xs bg-zinc-50/20 dark:bg-zinc-800/10">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-zinc-800 dark:text-zinc-200">{req.userName}</p>
                      <p className="text-[10px] text-zinc-400 mt-0.5">Type: {req.leaveType} • {req.totalDays} Days</p>
                      <p className="text-[10px] text-zinc-400">Date: {req.startDate} to {req.endDate}</p>
                    </div>
                    <span className="px-2 py-0.5 bg-yellow-50 text-yellow-600 rounded font-semibold">Pending</span>
                  </div>
                  <p className="text-zinc-500 bg-white dark:bg-zinc-900 p-2.5 rounded border border-zinc-100 dark:border-zinc-800 italic">"{req.reason}"</p>
                  
                  <div className="space-y-2">
                    <input 
                      type="text" 
                      placeholder="Optional comment..."
                      className="w-full text-[11px] rounded-lg border border-zinc-200 bg-background px-3 py-1.5"
                      value={actionComments[req.id] || ''}
                      onChange={e => setActionComments({ ...actionComments, [req.id]: e.target.value })}
                    />
                    <div className="flex gap-2">
                      <button 
                        onClick={() => actionLeaveRequest(req.id, 'Approved', actionComments[req.id])}
                        className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-semibold transition"
                      >
                        Approve
                      </button>
                      <button 
                        onClick={() => actionLeaveRequest(req.id, 'Rejected', actionComments[req.id])}
                        className="flex-1 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded font-semibold transition"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* History */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Request History</h3>
        <div className="space-y-2">
          {leaveRequests.filter(r => r.userId === activePersona.id || activePersona.role === 'Admin').map(req => (
            <div key={req.id} className="p-3 border border-zinc-100 dark:border-zinc-800 rounded-xl text-xs flex justify-between items-center bg-zinc-50/10 dark:bg-zinc-900/50">
              <div>
                <p className="font-semibold text-zinc-800 dark:text-zinc-200">{req.leaveType} ({req.totalDays} days)</p>
                <p className="text-zinc-400 mt-0.5">{req.startDate} to {req.endDate}</p>
                {req.comments && <p className="text-[10px] text-teal-600 mt-1 italic">Comment: {req.comments}</p>}
              </div>
              <span className={`px-2.5 py-0.5 rounded font-bold text-[10px] ${
                req.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20' :
                req.status === 'Rejected' ? 'bg-red-50 text-red-600 dark:bg-red-950/20' :
                'bg-yellow-50 text-yellow-600 dark:bg-yellow-950/20'
              }`}>{req.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. PAYROLL & COMPLIANCE VIEW
// ==========================================
export function PayrollView() {
  const { activePersona } = useMockData();
  const [country, setCountry] = useState<'US' | 'IN'>(activePersona.country);

  useEffect(() => {
    setCountry(activePersona.country);
  }, [activePersona]);

  // Payslip components based on country
  const USPay = {
    gross: 9500.00,
    basic: 6000.00,
    allowance: 2500.00,
    bonus: 1000.00,
    tax: 1450.00, // Federal + State Income Tax
    statutory: 726.75, // FICA + Health Insurance
    employerContr: 580.00, // 401(k) Match
    net: 7323.25
  };

  const INPay = {
    gross: 185000.00,
    basic: 92500.00,
    hra: 46250.00,
    allowance: 31250.00,
    bonus: 15000.00,
    tax: 27500.00, // Income Tax
    statutory: 16500.00, // PF + Professional Tax + ESI
    employerContr: 11100.00, // PF Matching + Gratuity
    net: 141000.00
  };

  const activePay = country === 'US' ? USPay : INPay;
  const currency = country === 'US' ? '$' : '₹';

  return (
    <div className="space-y-6">
      {/* Country localization switcher */}
      <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
        <button 
          onClick={() => setCountry('US')}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition ${country === 'US' ? 'bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 shadow-xs' : 'text-zinc-500'}`}
        >
          United States (USD)
        </button>
        <button 
          onClick={() => setCountry('IN')}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition ${country === 'IN' ? 'bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 shadow-xs' : 'text-zinc-500'}`}
        >
          India (INR)
        </button>
      </div>

      {/* Payslip Card */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <div>
            <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-base">Monthly Payslip</h3>
            <p className="text-[10px] text-zinc-400 mt-0.5">Pay Period: June 1, 2026 - June 30, 2026</p>
          </div>
          <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded font-semibold text-[10px]">Processed & Paid</span>
        </div>

        {/* Net Salary breakdown */}
        <div className="text-center py-2">
          <span className="text-[10px] text-zinc-400 block mb-1">Net Pay Credited</span>
          <span className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-100">
            {currency}{activePay.net.toLocaleString()}
          </span>
        </div>

        {/* Earnings & Deductions grid */}
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="space-y-2 border-r border-zinc-100 dark:border-zinc-800 pr-4">
            <p className="font-bold text-emerald-600 border-b border-zinc-100 dark:border-zinc-800 pb-1 flex justify-between">
              <span>Earnings</span>
              <span>{currency}{activePay.gross.toLocaleString()}</span>
            </p>
            <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
              <span>Basic Salary</span>
              <span>{currency}{activePay.basic.toLocaleString()}</span>
            </div>
            {country === 'IN' && (
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>HRA</span>
                <span>{currency}{(activePay as typeof INPay).hra.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
              <span>Special Allowances</span>
              <span>{currency}{activePay.allowance.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
              <span>Performance Bonus</span>
              <span>{currency}{activePay.bonus.toLocaleString()}</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-red-500 border-b border-zinc-100 dark:border-zinc-800 pb-1 flex justify-between">
              <span>Deductions</span>
              <span>{currency}{(activePay.tax + activePay.statutory).toLocaleString()}</span>
            </p>
            <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
              <span>Income Tax (TDS)</span>
              <span>{currency}{activePay.tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
              <span>{country === 'US' ? 'FICA & Insurance' : 'PF + PT + ESI'}</span>
              <span>{currency}{activePay.statutory.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-[10px] text-zinc-400 font-medium pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <span>Employer Match</span>
              <span>{currency}{activePay.employerContr.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Payslip action */}
        <button 
          onClick={() => alert('PDF document download initiated.')}
          className="w-full py-2 border border-zinc-200 hover:border-zinc-300 dark:border-zinc-850 dark:hover:border-zinc-700 font-semibold text-xs rounded-lg transition"
        >
          Download PDF Payslip
        </button>
      </div>

      {/* Statutory Compliance Checklist Dashboard */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Statutory & Tax Compliance</h3>
        
        <div className="space-y-2.5 text-xs">
          <div className="flex justify-between items-center p-3 border border-zinc-100 dark:border-zinc-800 rounded-xl">
            <div className="flex gap-2.5 items-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <div>
                <p className="font-semibold text-zinc-800 dark:text-zinc-200">Form 16 / W-2 Annual Statements</p>
                <p className="text-[10px] text-zinc-400">FY 2025-2026 statements released.</p>
              </div>
            </div>
            <button className="text-[10px] text-teal-600 font-bold hover:underline">Download</button>
          </div>

          <div className="flex justify-between items-center p-3 border border-zinc-100 dark:border-zinc-800 rounded-xl bg-zinc-50/20">
            <div className="flex gap-2.5 items-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <div>
                <p className="font-semibold text-zinc-800 dark:text-zinc-200">Federal Tax Exemption Declaration</p>
                <p className="text-[10px] text-zinc-400">Updated via onboarding tasks.</p>
              </div>
            </div>
            <span className="text-[9px] font-bold text-zinc-400 uppercase">Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 5. DOCUMENTS VIEW
// ==========================================
export function DocumentsView() {
  const { documents, uploadDocument, actionDocument, activePersona } = useMockData();
  const [docCat, setDocCat] = useState<'identity' | 'employment' | 'work-auth' | 'tax' | 'education' | 'other'>('identity');
  const [docName, setDocName] = useState('');
  const [rejectionReason, setRejectionReason] = useState<Record<string, string>>({});

  const isHR = ['HR', 'Admin'].includes(activePersona.role);

  return (
    <div className="space-y-6">
      {/* Upload document */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Upload Required Documents</h3>
        
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500">Document Name</label>
              <input 
                type="text"
                placeholder="e.g. Passport_Copy.pdf"
                value={docName}
                onChange={e => setDocName(e.target.value)}
                className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500">Category</label>
              <select
                value={docCat}
                onChange={e => setDocCat(e.target.value as any)}
                className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
              >
                <option value="identity">Identity Card / Passport</option>
                <option value="employment">Employment History</option>
                <option value="work-auth">Work Authorization (Visa)</option>
                <option value="tax">Tax Forms Declaration</option>
                <option value="education">Education Certificates</option>
              </select>
            </div>
          </div>

          <button 
            onClick={() => {
              if (docName.trim()) {
                uploadDocument(docCat, docName, '1.8 MB');
                setDocName('');
              }
            }}
            className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-lg transition active:scale-98 flex items-center justify-center gap-1.5"
          >
            <FileUp className="w-4 h-4" /> Upload Document File
          </button>
        </div>
      </div>

      {/* Document Alerts / Expiry */}
      <div className="space-y-2">
        {documents.filter(d => d.expiryDate && d.userId === activePersona.id).map(doc => {
          const daysLeft = Math.ceil((new Date(doc.expiryDate!).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
          if (daysLeft < 90) {
            return (
              <div key={`alert-${doc.id}`} className="bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-950/30 p-3.5 rounded-xl text-xs text-red-700 dark:text-red-400 flex items-start gap-2.5">
                <AlertTriangle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Document Expiry Alert: {doc.name}</p>
                  <p className="mt-0.5">Your work authorization document expires on {doc.expiryDate} (in {daysLeft} days). Please initiate renewal procedures immediately.</p>
                </div>
              </div>
            );
          }
          return null;
        })}
      </div>

      {/* Roster list */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">My Document Cabinet</h3>
        
        <div className="space-y-3">
          {documents.filter(d => d.userId === activePersona.id || isHR).map(doc => (
            <div key={doc.id} className="p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl space-y-3 text-xs bg-zinc-50/10 dark:bg-zinc-900/50">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-teal-600" />
                  <div>
                    <p className="font-semibold text-zinc-800 dark:text-zinc-200">{doc.name}</p>
                    <p className="text-[10px] text-zinc-400 uppercase mt-0.5">{doc.category} • {doc.size}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-0.5 rounded font-bold text-[9px] ${
                  doc.status === 'Verified' ? 'bg-emerald-50 text-emerald-600' :
                  doc.status === 'Rejected' ? 'bg-red-50 text-red-600' :
                  'bg-yellow-50 text-yellow-600'
                }`}>{doc.status}</span>
              </div>

              {doc.rejectionReason && (
                <p className="text-red-600 bg-red-50/50 p-2.5 rounded border border-red-50 text-[10px] font-medium">Rejection Reason: {doc.rejectionReason}</p>
              )}

              {/* HR Verification actions */}
              {isHR && doc.status === 'Uploaded' && (
                <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <input 
                    type="text" 
                    placeholder="Rejection reason (if rejecting)..."
                    className="w-full text-[11px] rounded-lg border border-zinc-200 bg-background px-3 py-1.5"
                    value={rejectionReason[doc.id] || ''}
                    onChange={e => setRejectionReason({ ...rejectionReason, [doc.id]: e.target.value })}
                  />
                  <div className="flex gap-2">
                    <button 
                      onClick={() => actionDocument(doc.id, 'Verified')}
                      className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-semibold transition"
                    >
                      Verify Document
                    </button>
                    <button 
                      onClick={() => {
                        if (rejectionReason[doc.id]?.trim()) {
                          actionDocument(doc.id, 'Rejected', rejectionReason[doc.id]);
                        } else {
                          alert('Please enter a rejection reason.');
                        }
                      }}
                      className="flex-1 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded font-semibold transition"
                    >
                      Reject Document
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 6. EXPENSES VIEW
// ==========================================
export function ExpensesView() {
  const { expenses, submitExpenseClaim, actionExpenseClaim, activePersona } = useMockData();
  const [category, setCategory] = useState<'travel' | 'food' | 'accommodation' | 'communication' | 'medical' | 'office-supplies' | 'other'>('travel');
  const [amount, setAmount] = useState('');
  const [desc, setDesc] = useState('');
  const [mileage, setMileage] = useState('');
  const [actionComments, setActionComments] = useState<Record<string, string>>({});

  const isPrivileged = ['Manager', 'HR', 'Admin'].includes(activePersona.role);

  return (
    <div className="space-y-6">
      {/* Submit expense claim */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Submit Expense Claim</h3>
        
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
              >
                <option value="travel">Travel & Transport</option>
                <option value="food">Meals & Food</option>
                <option value="accommodation">Accommodation / Hotel</option>
                <option value="communication">Mobile & Internet</option>
                <option value="office-supplies">Office Equipment</option>
                <option value="medical">Medical Expenses</option>
                <option value="other">Other Expenses</option>
              </select>
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500">Amount (USD)</label>
              <input 
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
              />
            </div>
          </div>

          {category === 'travel' && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-zinc-500">Mileage Distance (miles)</label>
              <input 
                type="number"
                placeholder="e.g. 45"
                value={mileage}
                onChange={e => setMileage(e.target.value)}
                className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-zinc-500">Description</label>
            <textarea 
              placeholder="Provide merchant receipt context..."
              value={desc}
              onChange={e => setDesc(e.target.value)}
              className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2 h-16"
            />
          </div>

          {/* Automated Policy Warning */}
          {category === 'office-supplies' && Number(amount) > 150 && (
            <div className="bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-100 p-3 rounded-lg text-[10px] text-yellow-700 dark:text-yellow-400 flex items-start gap-2">
              <Info className="w-4 h-4 shrink-0" />
              <span>Claims for office accessories exceeding $150 require supplementary approval notes.</span>
            </div>
          )}

          <button 
            onClick={() => {
              if (amount && desc.trim()) {
                submitExpenseClaim({
                  category,
                  amount: Number(amount),
                  currency: 'USD',
                  description: desc,
                  date: new Date().toISOString().slice(0, 10),
                  mileageDistance: mileage ? Number(mileage) : undefined
                });
                setAmount('');
                setDesc('');
                setMileage('');
              }
            }}
            className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-lg transition active:scale-98"
          >
            Submit Claims
          </button>
        </div>
      </div>

      {/* Approval Queue for Managers */}
      {isPrivileged && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
          <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Pending Expense Claims</h3>
          
          <div className="space-y-3">
            {expenses.filter(e => e.status === 'Submitted').length === 0 ? (
              <p className="text-sm text-zinc-500 text-center py-4">No pending expense claims in your queue.</p>
            ) : (
              expenses.filter(e => e.status === 'Submitted').map(claim => (
                <div key={claim.id} className="p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl space-y-3 text-xs bg-zinc-50/20 dark:bg-zinc-800/10">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-zinc-800 dark:text-zinc-200">{claim.userName}</p>
                      <p className="text-[10px] text-zinc-400 uppercase mt-0.5">Category: {claim.category} • {claim.date}</p>
                    </div>
                    <span className="text-base font-bold text-zinc-900 dark:text-zinc-100">${claim.amount}</span>
                  </div>
                  
                  <p className="text-zinc-500 bg-white dark:bg-zinc-900 p-2.5 rounded border border-zinc-100 dark:border-zinc-800 italic">"{claim.description}"</p>

                  {!claim.isPolicyCompliant && (
                    <div className="bg-red-50 text-red-600 p-2.5 rounded border border-red-50 text-[10px] font-bold">
                      Policy Exception Flag: {claim.policyDetails}
                    </div>
                  )}

                  <div className="space-y-2">
                    <input 
                      type="text" 
                      placeholder="Action comment..."
                      className="w-full text-[11px] rounded-lg border border-zinc-200 bg-background px-3 py-1.5"
                      value={actionComments[claim.id] || ''}
                      onChange={e => setActionComments({ ...actionComments, [claim.id]: e.target.value })}
                    />
                    <div className="flex gap-2">
                      <button 
                        onClick={() => actionExpenseClaim(claim.id, 'Approved', actionComments[claim.id])}
                        className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-semibold transition"
                      >
                        Approve Claim
                      </button>
                      <button 
                        onClick={() => actionExpenseClaim(claim.id, 'Rejected', actionComments[claim.id])}
                        className="flex-1 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded font-semibold transition"
                      >
                        Reject Claim
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Claim list */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Expense History</h3>
        <div className="space-y-2">
          {expenses.filter(e => e.userId === activePersona.id || activePersona.role === 'Admin').map(claim => (
            <div key={claim.id} className="p-3 border border-zinc-100 dark:border-zinc-800 rounded-xl text-xs flex justify-between items-center bg-zinc-50/10 dark:bg-zinc-900/50">
              <div>
                <p className="font-semibold text-zinc-800 dark:text-zinc-200">{claim.category.toUpperCase()} (${claim.amount})</p>
                <p className="text-zinc-400 mt-0.5">{claim.date} • {claim.description.slice(0, 45)}...</p>
                {claim.comments && <p className="text-[10px] text-teal-600 mt-1 italic">Approver: {claim.comments}</p>}
              </div>
              <span className={`px-2.5 py-0.5 rounded font-bold text-[10px] ${
                claim.status === 'Approved' || claim.status === 'Paid' ? 'bg-emerald-50 text-emerald-600' :
                claim.status === 'Rejected' ? 'bg-red-50 text-red-600' :
                'bg-yellow-50 text-yellow-600'
              }`}>{claim.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 7. PERFORMANCE & GOALS VIEW
// ==========================================
export function PerformanceView() {
  const { goals, updateKeyResult, reviews, activePersona } = useMockData();

  return (
    <div className="space-y-6">
      {/* Performance Review Summary */}
      {reviews.filter(r => r.userId === activePersona.id).map(rev => (
        <div key={rev.id} className="bg-linear-to-r from-violet-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg space-y-4">
          <div className="flex justify-between items-start border-b border-white/10 pb-3">
            <div>
              <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest">{rev.period} Review Period</span>
              <h3 className="text-lg font-bold">Review Feedback Summary</h3>
            </div>
            <div className="bg-white/10 px-3 py-1.5 rounded-xl text-center">
              <span className="text-[9px] text-indigo-200 block font-semibold uppercase">Overall</span>
              <span className="text-lg font-extrabold">{rev.overallRating} / 5</span>
            </div>
          </div>

          <div className="space-y-3 text-xs leading-relaxed">
            <div>
              <p className="font-bold text-indigo-200">Key Strengths:</p>
              <p className="mt-0.5 text-zinc-100">{rev.strengths}</p>
            </div>
            <div>
              <p className="font-bold text-indigo-200">Areas of Improvement:</p>
              <p className="mt-0.5 text-zinc-100">{rev.improvements}</p>
            </div>
            <div>
              <p className="font-bold text-indigo-200">Review Recommendations:</p>
              <p className="mt-0.5 text-zinc-100">{rev.recommendations}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Goal & Key Results OKR Dashboard */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Objectives & Key Results (OKRs)</h3>
        
        <div className="space-y-4">
          {goals.filter(g => g.userId === activePersona.id).map(goal => (
            <div key={goal.id} className="p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl space-y-3 bg-zinc-50/20 dark:bg-zinc-850/10">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 font-semibold text-[9px] rounded uppercase">{goal.category} Objective</span>
                  <p className="font-bold text-zinc-800 dark:text-zinc-200 text-sm mt-1">{goal.title}</p>
                </div>
                <span className={`px-2 py-0.5 rounded font-bold text-[9px] uppercase shrink-0 ${
                  goal.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                  goal.status === 'At Risk' ? 'bg-red-50 text-red-600' :
                  'bg-teal-50 text-teal-600'
                }`}>{goal.status}</span>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-zinc-500 font-medium">
                  <span>Objective Progress</span>
                  <span>{goal.progress}%</span>
                </div>
                <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-2">
                  <div className="bg-teal-500 h-2 rounded-full transition-all duration-300" style={{ width: `${goal.progress}%` }} />
                </div>
              </div>

              {/* Key Results list */}
              <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                <p className="font-bold text-zinc-400 text-[10px] uppercase">Key Results Breakdown</p>
                {goal.keyResults.map(kr => (
                  <div key={kr.id} className="flex justify-between items-center gap-4 bg-white dark:bg-zinc-900 p-2.5 rounded border border-zinc-100 dark:border-zinc-800">
                    <span className="text-zinc-600 dark:text-zinc-400">{kr.text}</span>
                    <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-zinc-700 dark:text-zinc-300">
                      <input 
                        type="number"
                        className="w-12 text-center rounded border border-zinc-200 bg-background px-1 py-0.5 font-bold"
                        value={kr.current}
                        onChange={e => updateKeyResult(goal.id, kr.id, Number(e.target.value))}
                      />
                      <span>/ {kr.target}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 8. CONTRIBUTIONS VIEW
// ==========================================
export function ContributionsView() {
  const { contributions, claimContributionItem, submitContributionProposal, actionContribution, contributionCatalog, activePersona } = useMockData();
  const [propTitle, setPropTitle] = useState('');
  const [propDesc, setPropDesc] = useState('');
  const [propCat, setPropCat] = useState<Contribution['category']>('Innovation');
  const [propPoints, setPropPoints] = useState('');
  const [awardPts, setAwardPts] = useState<Record<string, string>>({});
  const [actionComments, setActionComments] = useState<Record<string, string>>({});

  const isHR = ['HR', 'Admin'].includes(activePersona.role);

  return (
    <div className="space-y-6">
      {/* Gamified points display */}
      <div className="bg-linear-to-r from-orange-500 to-amber-600 p-6 rounded-2xl text-white text-center shadow-lg space-y-1">
        <span className="text-[10px] font-bold tracking-widest text-amber-200 uppercase">Value contributions gamification</span>
        <h3 className="text-2xl font-black">Contributions Leaderboard</h3>
        
        {/* User rank mock */}
        <div className="mt-4 flex justify-around border-t border-white/10 pt-4 text-xs font-semibold">
          <div>
            <span className="text-amber-200 block text-[9px] uppercase">My Points</span>
            <span className="text-lg font-bold">230 Points</span>
          </div>
          <div>
            <span className="text-amber-200 block text-[9px] uppercase">Global Rank</span>
            <span className="text-lg font-bold">#4 Rank</span>
          </div>
          <div>
            <span className="text-amber-200 block text-[9px] uppercase">Active Badge</span>
            <span className="text-lg font-bold">Process Innovator</span>
          </div>
        </div>
      </div>

      {/* Catalog of Contribution opportunities */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Claim Available Contributions</h3>
        
        <div className="space-y-3">
          {contributionCatalog.map(item => (
            <div key={item.id} className="p-3 border border-zinc-100 dark:border-zinc-800 rounded-xl text-xs flex justify-between items-center bg-zinc-50/20 hover:border-zinc-200 transition">
              <div>
                <p className="font-semibold text-zinc-800 dark:text-zinc-200">{item.title}</p>
                <p className="text-zinc-400 mt-0.5">{item.description}</p>
                <span className="inline-block mt-1 text-[9px] font-bold px-1.5 py-0.5 bg-orange-50 text-orange-600 rounded uppercase">{item.category}</span>
              </div>
              <button 
                onClick={() => claimContributionItem(item)}
                className="px-3 py-1.5 bg-orange-500 text-white rounded font-bold hover:bg-orange-600 transition tracking-tight shrink-0 text-[10px]"
              >
                Claim ({item.points} pts)
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Self-initiated Proposal form */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Propose New Value Contribution</h3>
        
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-zinc-500">Proposal Title</label>
              <input 
                type="text" 
                placeholder="Title"
                value={propTitle}
                onChange={e => setPropTitle(e.target.value)}
                className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-zinc-500">Category</label>
              <select
                value={propCat}
                onChange={e => setPropCat(e.target.value as any)}
                className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
              >
                <option value="Innovation">Innovation</option>
                <option value="Process Improvement">Process Improvement</option>
                <option value="Cost Saving">Cost Saving</option>
                <option value="Revenue Generation">Revenue Generation</option>
                <option value="Quality">Quality / Clean Code</option>
                <option value="Team Building">Team Building</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-zinc-500">Suggested Points</label>
            <input 
              type="number"
              placeholder="e.g. 100"
              value={propPoints}
              onChange={e => setPropPoints(e.target.value)}
              className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-zinc-500">Description & Evidence Proposal</label>
            <textarea 
              placeholder="What did you build / optimize?"
              value={propDesc}
              onChange={e => setPropDesc(e.target.value)}
              className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2 h-16"
            />
          </div>

          <button 
            onClick={() => {
              if (propTitle.trim() && propDesc.trim() && propPoints) {
                submitContributionProposal(propTitle, propDesc, propCat, Number(propPoints));
                setPropTitle('');
                setPropDesc('');
                setPropPoints('');
              }
            }}
            className="w-full py-2 bg-zinc-950 text-white font-bold rounded-lg hover:bg-zinc-850 transition"
          >
            Submit Proposal
          </button>
        </div>
      </div>

      {/* Approvals timeline feed */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Contributions Status Feed</h3>
        
        <div className="space-y-4">
          {contributions.map(item => (
            <div key={item.id} className="p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl space-y-3 text-xs bg-zinc-50/10">
              <div className="flex justify-between items-start gap-4">
                <div className="flex items-center gap-2">
                  <img className="w-8 h-8 rounded-full object-cover" src={item.userPic} alt={item.userName} />
                  <div>
                    <p className="font-semibold text-zinc-800 dark:text-zinc-200">{item.userName}</p>
                    <p className="text-[10px] text-zinc-400">{item.dateCreated} • {item.type}</p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded font-bold text-[9px] uppercase ${
                  item.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                  item.status === 'Rejected' ? 'bg-red-50 text-red-600' :
                  'bg-yellow-50 text-yellow-600'
                }`}>{item.status}</span>
              </div>

              <div>
                <p className="font-bold text-zinc-700 dark:text-zinc-300 text-xs">{item.title}</p>
                <p className="text-zinc-500 mt-1">{item.description}</p>
              </div>

              <div className="flex gap-2 text-[10px] font-bold text-zinc-400">
                <span className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded">{item.category}</span>
                <span className="px-2 py-0.5 bg-orange-50 text-orange-600 rounded">Points: {item.awardedPoints || item.suggestedPoints}</span>
              </div>

              {/* HR action triggers */}
              {isHR && item.status === 'Proposal Pending' && (
                <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-850">
                  <div className="grid grid-cols-2 gap-2">
                    <input 
                      type="number" 
                      placeholder="Award Points" 
                      className="text-[11px] rounded-lg border border-zinc-200 bg-background px-3 py-1.5"
                      value={awardPts[item.id] || ''}
                      onChange={e => setAwardPts({ ...awardPts, [item.id]: e.target.value })}
                    />
                    <input 
                      type="text" 
                      placeholder="Optional comment..." 
                      className="text-[11px] rounded-lg border border-zinc-200 bg-background px-3 py-1.5"
                      value={actionComments[item.id] || ''}
                      onChange={e => setActionComments({ ...actionComments, [item.id]: e.target.value })}
                    />
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => actionContribution(item.id, 'Completed', Number(awardPts[item.id] || item.suggestedPoints), actionComments[item.id])}
                      className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-semibold transition"
                    >
                      Approve & Complete
                    </button>
                    <button 
                      onClick={() => actionContribution(item.id, 'Rejected', undefined, actionComments[item.id])}
                      className="flex-1 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded font-semibold transition"
                    >
                      Reject Proposal
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 9. TRAINING & LEARNING VIEW
// ==========================================
export function TrainingView() {
  const { trainingModules, toggleContentItem, activePersona } = useMockData();
  const [activeVideo, setActiveVideo] = useState<{ title: string; id: string } | null>(null);

  return (
    <div className="space-y-6">
      {/* Video player view if active */}
      {activeVideo && (
        <div className="bg-zinc-950 rounded-2xl p-5 border border-zinc-800 text-white space-y-3 relative overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600')` }} />
          <div className="z-10 relative space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold tracking-widest text-teal-400 uppercase">Video Lecture</span>
              <button onClick={() => setActiveVideo(null)} className="text-zinc-400 hover:text-white font-bold">×</button>
            </div>
            <div className="aspect-video bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800 shadow-inner">
              <Play className="w-14 h-14 text-teal-500 animate-pulse cursor-pointer" />
            </div>
            <div>
              <p className="font-bold text-sm">{activeVideo.title}</p>
              <p className="text-xs text-zinc-400">Duration: 12 minutes • Press space to play/pause.</p>
            </div>
          </div>
        </div>
      )}

      {/* Learning modules */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Assigned Training Modules</h3>
        
        <div className="space-y-4">
          {trainingModules.map(mod => (
            <div key={mod.id} className="p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl space-y-3 bg-zinc-50/20 dark:bg-zinc-850/10 text-xs">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className={`px-2 py-0.5 font-bold text-[8px] rounded uppercase ${
                    mod.isMandatory ? 'bg-red-50 text-red-600' : 'bg-zinc-100 text-zinc-500'
                  }`}>
                    {mod.isMandatory ? 'Mandatory' : 'Optional'}
                  </span>
                  <p className="font-bold text-zinc-800 dark:text-zinc-200 text-sm mt-1">{mod.title}</p>
                </div>
                <span className={`px-2 py-0.5 rounded font-bold text-[9px] uppercase shrink-0 ${
                  mod.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                  mod.status === 'In Progress' ? 'bg-teal-50 text-teal-600' :
                  'bg-zinc-100 text-zinc-500'
                }`}>{mod.status}</span>
              </div>

              {/* Progress counter */}
              <div className="space-y-1">
                <div className="flex justify-between text-zinc-500 text-[10px] font-bold">
                  <span>Module Progress</span>
                  <span>{mod.progress}%</span>
                </div>
                <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-1.5">
                  <div className="bg-teal-500 h-1.5 rounded-full transition-all duration-300" style={{ width: `${mod.progress}%` }} />
                </div>
              </div>

              {/* Content items checklist */}
              <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <p className="font-bold text-zinc-400 text-[9px] uppercase">Content Outline</p>
                
                {mod.contentItems.map(item => (
                  <div key={item.id} className="flex justify-between items-center p-2.5 border border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-lg">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => toggleContentItem(mod.id, item.id)}
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                          item.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-zinc-300'
                        }`}
                      >
                        {item.completed && <Check className="w-3 h-3" />}
                      </button>
                      <span className={item.completed ? 'line-through text-zinc-400' : 'text-zinc-700 dark:text-zinc-300'}>{item.title}</span>
                    </div>

                    {item.type === 'video' && (
                      <button 
                        onClick={() => setActiveVideo({ title: item.title, id: item.id })}
                        className="text-[10px] text-teal-600 font-bold hover:underline"
                      >
                        Watch
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Certificate Download */}
              {mod.status === 'Completed' && mod.isCertificateEligible && (
                <button 
                  onClick={() => alert(`Downloaded Certificate for ${mod.title}`)}
                  className="w-full py-2 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 font-bold rounded-lg transition"
                >
                  Download Achievement Certificate
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 10. RECRUITMENT VIEW
// ==========================================
export function RecruitmentView() {
  const { jobPostings, candidates, updateCandidateStatus, scheduleInterview, activePersona } = useMockData();
  const [activeJobId, setActiveJobId] = useState<string>('job-1');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [schedDate, setSchedDate] = useState('');
  const [schedTime, setSchedTime] = useState('');

  const filteredCandidates = candidates.filter(c => c.jobId === activeJobId);

  return (
    <div className="space-y-6">
      {/* Job postings cards */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Active Job Postings</h3>
        <div className="grid grid-cols-2 gap-3">
          {jobPostings.map(job => (
            <div 
              key={job.id} 
              onClick={() => setActiveJobId(job.id)}
              className={`p-4 border rounded-xl cursor-pointer transition text-xs space-y-2 ${
                activeJobId === job.id 
                  ? 'border-teal-500 bg-teal-50/10 dark:bg-teal-950/10' 
                  : 'border-zinc-100 hover:border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <p className="font-bold text-zinc-800 dark:text-zinc-200">{job.title}</p>
              <p className="text-zinc-400">{job.department} • {job.location}</p>
              <div className="flex gap-2 text-[9px] font-bold text-zinc-400 pt-1">
                <span>Applicants: {job.applicantsCount}</span>
                <span className="text-teal-600">Active</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Candidate Pipeline */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Candidate pipeline</h3>
        
        <div className="space-y-3">
          {filteredCandidates.length === 0 ? (
            <p className="text-sm text-zinc-500 text-center py-4">No candidates for this job posting.</p>
          ) : (
            filteredCandidates.map(c => (
              <div 
                key={c.id} 
                onClick={() => setSelectedCandidate(c)}
                className="p-3 border border-zinc-100 dark:border-zinc-800 rounded-xl text-xs flex justify-between items-center bg-zinc-50/20 hover:border-zinc-200 cursor-pointer transition"
              >
                <div>
                  <p className="font-semibold text-zinc-800 dark:text-zinc-200">{c.name}</p>
                  <p className="text-zinc-400 mt-0.5">Exp: {c.experience} years • Rating: {c.rating}★</p>
                  {c.interviewDate && (
                    <p className="text-[10px] text-teal-600 font-medium mt-1">Interview: {c.interviewDate} at {c.interviewTime}</p>
                  )}
                </div>
                
                <span className="px-2 py-0.5 bg-teal-50 text-teal-700 font-semibold rounded text-[10px]">
                  {c.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Candidate Profile Details modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 max-w-sm w-full rounded-2xl p-5 shadow-xl text-xs space-y-4">
            <div className="flex justify-between items-start border-b border-zinc-100 dark:border-zinc-800 pb-2">
              <div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{selectedCandidate.name}</h4>
                <p className="text-[10px] text-zinc-400">{selectedCandidate.email}</p>
              </div>
              <button onClick={() => setSelectedCandidate(null)} className="text-zinc-400 font-bold text-base hover:text-zinc-600">×</button>
            </div>

            <div className="space-y-2.5">
              <div>
                <p className="font-semibold text-zinc-400">Target Role:</p>
                <p className="font-medium text-zinc-700 dark:text-zinc-300">{selectedCandidate.jobTitle}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="font-semibold text-zinc-400">Notice Period:</p>
                  <p className="font-medium text-zinc-700 dark:text-zinc-300">{selectedCandidate.noticePeriod}</p>
                </div>
                <div>
                  <p className="font-semibold text-zinc-400">Expected Salary:</p>
                  <p className="font-medium text-zinc-700 dark:text-zinc-300">{selectedCandidate.expectedSalary}</p>
                </div>
              </div>

              <div>
                <p className="font-semibold text-zinc-400">Skills Profile:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedCandidate.skills.map(s => (
                    <span key={s} className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 rounded font-medium text-[9px]">{s}</span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-semibold text-zinc-400">Candidate Notes:</p>
                <p className="italic text-zinc-500 p-2 bg-zinc-50 dark:bg-zinc-850 rounded border border-zinc-100 dark:border-zinc-800 mt-1">"{selectedCandidate.notes}"</p>
              </div>

              {/* Status Update Dropdown */}
              <div className="space-y-1">
                <label className="font-semibold text-zinc-500">Pipeline Status</label>
                <select 
                  value={selectedCandidate.status}
                  onChange={e => updateCandidateStatus(selectedCandidate.id, e.target.value as any)}
                  className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
                >
                  <option value="New">New</option>
                  <option value="Screening">Screening</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Interview Scheduled">Interview Scheduled</option>
                  <option value="Interviewed">Interviewed</option>
                  <option value="Offer Extended">Offer Extended</option>
                  <option value="Hired">Hired</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              {/* Schedule Interview */}
              <div className="space-y-2 border-t border-zinc-100 dark:border-zinc-850 pt-3">
                <p className="font-semibold text-zinc-500">Schedule Interview</p>
                <div className="grid grid-cols-2 gap-2">
                  <input 
                    type="date"
                    value={schedDate}
                    onChange={e => setSchedDate(e.target.value)}
                    className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-2.5 py-1.5"
                  />
                  <input 
                    type="time"
                    value={schedTime}
                    onChange={e => setSchedTime(e.target.value)}
                    className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-2.5 py-1.5"
                  />
                </div>
                <button 
                  onClick={() => {
                    if (schedDate && schedTime) {
                      scheduleInterview(selectedCandidate.id, schedDate, schedTime);
                      setSchedDate('');
                      setSchedTime('');
                      setSelectedCandidate(null);
                    } else {
                      alert('Please select date and time.');
                    }
                  }}
                  className="w-full py-1.5 bg-teal-600 text-white rounded font-bold transition hover:bg-teal-700"
                >
                  Schedule Meet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 11. RECOGNITION VIEW
// ==========================================
export function RecognitionView() {
  const { recognitions, sendRecognition, likeRecognition, commentOnRecognition, personas, activePersona } = useMockData();
  const [recipient, setRecipient] = useState(Personas.employee.id);
  const [category, setCategory] = useState<'Excellence' | 'Team Player' | 'Innovation' | 'Leadership' | 'Customer Focus'>('Excellence');
  const [message, setMessage] = useState('');
  const [commentText, setCommentText] = useState<Record<string, string>>({});

  return (
    <div className="space-y-6">
      {/* Send peer recognition */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50 flex items-center gap-1.5">
          <Award className="text-yellow-500 w-5 h-5" /> Recognize a Colleague
        </h3>
        
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-zinc-500">Recipient</label>
              <select 
                value={recipient}
                onChange={e => setRecipient(e.target.value)}
                className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
              >
                {Object.values(personas).filter(p => p.id !== activePersona.id).map(p => (
                  <option key={p.id} value={p.id}>{p.name} ({p.designation})</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-1">
              <label className="font-semibold text-zinc-500">Category</label>
              <select 
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
              >
                <option value="Excellence">Excellence</option>
                <option value="Team Player">Team Player</option>
                <option value="Innovation">Innovation</option>
                <option value="Leadership">Leadership</option>
                <option value="Customer Focus">Customer Focus</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-zinc-500">Appreciation Message</label>
            <textarea 
              placeholder="What did they do that was great?"
              value={message}
              onChange={e => setMessage(e.target.value)}
              className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2 h-16"
            />
          </div>

          <button 
            onClick={() => {
              if (message.trim()) {
                sendRecognition(recipient, category, message, true);
                setMessage('');
              }
            }}
            className="w-full py-2 bg-zinc-950 text-white font-bold rounded-lg hover:bg-zinc-850 transition"
          >
            Post Recognition
          </button>
        </div>
      </div>

      {/* Recognition Feed */}
      <div className="space-y-4">
        {recognitions.map(rec => (
          <div key={rec.id} className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs text-xs space-y-4">
            {/* Sender / Recipient */}
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-center gap-2">
                <img className="w-9 h-9 rounded-full object-cover" src={rec.senderPic} alt={rec.senderName} />
                <div className="leading-tight">
                  <p className="font-semibold text-zinc-800 dark:text-zinc-200">
                    {rec.senderName} <span className="text-zinc-400 font-normal">recognized</span> {rec.recipientName}
                  </p>
                  <p className="text-[10px] text-zinc-400">{rec.date}</p>
                </div>
              </div>
              
              <span className="px-2 py-0.5 bg-yellow-50 text-yellow-600 font-bold rounded text-[9px] uppercase tracking-wider">
                🏆 {rec.category}
              </span>
            </div>

            {/* Message */}
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium bg-zinc-50/40 dark:bg-zinc-850/10 p-3 rounded-xl">
              "{rec.message}"
            </p>

            {/* Actions / Likes */}
            <div className="flex gap-4 border-t border-zinc-100 dark:border-zinc-850 pt-3">
              <button 
                onClick={() => likeRecognition(rec.id)}
                className={`flex items-center gap-1.5 font-bold transition ${
                  rec.likes.includes(activePersona.id) ? 'text-teal-600' : 'text-zinc-400 hover:text-zinc-650'
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
                <span>{rec.likes.length} Likes</span>
              </button>
            </div>

            {/* Comments List */}
            {rec.comments.length > 0 && (
              <div className="space-y-2 bg-zinc-50/50 p-3 rounded-xl border border-zinc-100 dark:border-zinc-850">
                {rec.comments.map(c => (
                  <div key={c.id} className="text-[10px]">
                    <span className="font-bold text-zinc-700">{c.userName}: </span>
                    <span className="text-zinc-600">{c.text}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Comment Form */}
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Write a comment..."
                className="flex-1 text-[11px] rounded-lg border border-zinc-200 bg-background px-3 py-1.5"
                value={commentText[rec.id] || ''}
                onChange={e => setCommentText({ ...commentText, [rec.id]: e.target.value })}
              />
              <button 
                onClick={() => {
                  if (commentText[rec.id]?.trim()) {
                    commentOnRecognition(rec.id, commentText[rec.id]);
                    setCommentText({ ...commentText, [rec.id]: '' });
                  }
                }}
                className="p-1.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 rounded-lg text-zinc-600"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 12. ANNOUNCEMENTS VIEW
// ==========================================
export function AnnouncementsView() {
  const { announcements, createAnnouncement, likeAnnouncement, acknowledgeAnnouncement, activePersona } = useMockData();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<Announcement['category']>('general');
  const [priority, setPriority] = useState<Announcement['priority']>('Low');

  const isHR = ['HR', 'Admin'].includes(activePersona.role);

  return (
    <div className="space-y-6">
      {/* Create Announcement for HR */}
      {isHR && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
          <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Publish Targeted Announcement</h3>
          
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-semibold text-zinc-500">Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Health Insurance updates"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-zinc-500">Category</label>
                <select 
                  value={category}
                  onChange={e => setCategory(e.target.value as any)}
                  className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
                >
                  <option value="hr-update">HR Update</option>
                  <option value="policy">Policy Update</option>
                  <option value="compliance">Compliance</option>
                  <option value="event">Company Event</option>
                  <option value="celebration">Celebration</option>
                  <option value="general">General</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-semibold text-zinc-500">Priority Level</label>
                <select 
                  value={priority}
                  onChange={e => setPriority(e.target.value as any)}
                  className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>
              
              <div className="space-y-1">
                <label className="font-semibold text-zinc-500">Target Visibility</label>
                <select className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2">
                  <option>Global (All Employees)</option>
                  <option>Department (Engineering Only)</option>
                  <option>Location (San Jose Only)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-zinc-500">Content</label>
              <textarea 
                placeholder="Announcement details..."
                value={content}
                onChange={e => setContent(e.target.value)}
                className="w-full text-xs rounded-lg border border-zinc-200 bg-background px-3 py-2 h-16"
              />
            </div>

            <button 
              onClick={() => {
                if (title.trim() && content.trim()) {
                  createAnnouncement({
                    title,
                    content,
                    category,
                    priority,
                    visibilityScope: 'Global'
                  });
                  setTitle('');
                  setContent('');
                }
              }}
              className="w-full py-2 bg-zinc-950 text-white font-bold rounded-lg hover:bg-zinc-850 transition"
            >
              Publish Announcement
            </button>
          </div>
        </div>
      )}

      {/* Feed list */}
      <div className="space-y-4">
        {announcements.map(ann => (
          <div key={ann.id} className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs text-xs space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className={`px-2 py-0.5 text-[8px] rounded uppercase font-bold ${
                  ann.priority === 'Critical' ? 'bg-red-50 text-red-600' :
                  ann.priority === 'High' ? 'bg-orange-50 text-orange-600' :
                  'bg-zinc-100 text-zinc-500'
                }`}>{ann.priority} Priority</span>
                <h4 className="font-bold text-zinc-900 dark:text-zinc-100 text-sm mt-1">{ann.title}</h4>
              </div>
              <span className="text-[10px] text-zinc-400">{ann.dateCreated}</span>
            </div>

            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
              {ann.content}
            </p>

            <div className="flex gap-4 border-t border-zinc-100 dark:border-zinc-850 pt-3 items-center justify-between">
              <button 
                onClick={() => likeAnnouncement(ann.id)}
                className={`font-bold transition ${
                  ann.likes.includes(activePersona.id) ? 'text-teal-600' : 'text-zinc-400'
                }`}
              >
                ♥ {ann.likes.length} Likes
              </button>

              {/* Policy receipt acknowledgment button */}
              {ann.category === 'policy' || ann.category === 'compliance' ? (
                <button 
                  onClick={() => acknowledgeAnnouncement(ann.id)}
                  disabled={ann.acknowledgments.includes(activePersona.id)}
                  className={`px-3 py-1.5 rounded font-bold text-[10px] transition ${
                    ann.acknowledgments.includes(activePersona.id)
                      ? 'bg-zinc-100 text-zinc-400 dark:bg-zinc-800'
                      : 'bg-teal-600 text-white hover:bg-teal-700'
                  }`}
                >
                  {ann.acknowledgments.includes(activePersona.id) ? 'Acknowledged' : 'Acknowledge Receipt'}
                </button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 13. TEAM MANAGEMENT VIEW
// ==========================================
export function TeamView() {
  const { personas } = useMockData();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Team Roster & reporting</h3>
        
        <div className="space-y-3">
          {Object.values(personas).map(member => (
            <div key={member.id} className="p-3 border border-zinc-100 dark:border-zinc-800 rounded-xl flex items-center justify-between text-xs bg-zinc-50/20">
              <div className="flex items-center gap-3">
                <img className="w-9 h-9 rounded-full object-cover" src={member.profilePic} alt={member.name} />
                <div>
                  <p className="font-semibold text-zinc-800 dark:text-zinc-200">{member.name}</p>
                  <p className="text-zinc-400 mt-0.5">{member.designation} • {member.department}</p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-semibold rounded text-[9px] uppercase">
                  {member.role}
                </span>
                <p className="text-[9px] text-zinc-400 mt-1">Reports: {member.manager.split(' ')[0]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 14. ANALYTICS VIEW
// ==========================================
export function AnalyticsView() {
  const { activePersona } = useMockData();
  const isPrivileged = ['Manager', 'HR', 'Admin'].includes(activePersona.role);

  return (
    <div className="space-y-6">
      {/* Mini self metrics */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">My Attendance analytics</h3>
        
        <div className="space-y-3 text-xs">
          <div className="flex justify-between items-center text-zinc-600 dark:text-zinc-400">
            <span>Average Clock-In Time</span>
            <span className="font-bold text-zinc-800 dark:text-zinc-200">09:04 AM</span>
          </div>
          <div className="flex justify-between items-center text-zinc-600 dark:text-zinc-400">
            <span>Working hours compliance score</span>
            <span className="font-bold text-emerald-600">98.2%</span>
          </div>
          
          <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-24 rounded-xl flex items-end justify-between p-3 gap-2">
            {[45, 55, 60, 48, 52, 65, 58, 62, 59, 64].map((h, i) => (
              <div key={i} className="flex-1 bg-teal-500 rounded-xs" style={{ height: `${h}%` }} />
            ))}
          </div>
          <p className="text-[9px] text-zinc-400 text-center">Daily productive hours trend (Last 10 days)</p>
        </div>
      </div>

      {/* Privileged org-wide metrics */}
      {isPrivileged && (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-5 shadow-xs space-y-4">
          <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">Organization Health Analytics</h3>
          
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl space-y-1">
              <span className="text-zinc-400 block text-[10px]">Headcount Growth</span>
              <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100">+12%</span>
              <span className="text-[9px] text-emerald-600 block">▲ 3 hires this month</span>
            </div>
            <div className="p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl space-y-1">
              <span className="text-zinc-400 block text-[10px]">Monthly Attrition</span>
              <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100">1.2%</span>
              <span className="text-[9px] text-zinc-400 block">Well under 5% threshold</span>
            </div>
          </div>

          <div className="p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl space-y-2 text-xs">
            <p className="font-semibold text-zinc-500">Expenses budget utilization</p>
            <div className="flex justify-between font-bold">
              <span>$4,890 Claimed</span>
              <span>$10,000 Limit</span>
            </div>
            <div className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-full h-2">
              <div className="bg-orange-500 h-2 rounded-full" style={{ width: '48.9%' }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
