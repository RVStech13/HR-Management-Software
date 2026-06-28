'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// Definitions for Entities
export type Role = 'Employee' | 'Manager' | 'HR' | 'Admin' | 'Onboarding';

export type UserPersona = {
  id: string;
  name: string;
  email: string;
  role: Role;
  designation: string;
  department: string;
  manager: string;
  buddy?: string;
  joiningDate?: string;
  profilePic?: string;
  country: 'US' | 'IN';
};

export const Personas: Record<string, UserPersona> = {
  employee: {
    id: 'usr-101',
    name: 'Sarah Jenkins',
    email: 'sarah@workflow.com',
    role: 'Employee',
    designation: 'Senior Frontend Engineer',
    department: 'Engineering',
    manager: 'Michael Vance',
    profilePic: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
    country: 'US'
  },
  manager: {
    id: 'usr-102',
    name: 'Michael Vance',
    email: 'michael@workflow.com',
    role: 'Manager',
    designation: 'Engineering Manager',
    department: 'Engineering',
    manager: 'Diana Prince (Director)',
    profilePic: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120',
    country: 'US'
  },
  hr: {
    id: 'usr-103',
    name: 'Rebecca Mercer',
    email: 'hr@workflow.com',
    role: 'HR',
    designation: 'HR Lead Specialist',
    department: 'Human Resources',
    manager: 'Chief People Officer',
    profilePic: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120',
    country: 'IN'
  },
  admin: {
    id: 'usr-104',
    name: 'David Miller',
    email: 'admin@workflow.com',
    role: 'Admin',
    designation: 'System Administrator',
    department: 'IT Operations',
    manager: 'CTO',
    profilePic: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120',
    country: 'US'
  },
  newjoiner: {
    id: 'usr-105',
    name: 'Alex Rivera',
    email: 'alex@workflow.com',
    role: 'Onboarding',
    designation: 'Associate Cloud Engineer',
    department: 'DevOps & Infrastructure',
    manager: 'Michael Vance',
    buddy: 'Rahul Mehta',
    joiningDate: '2026-07-01',
    profilePic: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120',
    country: 'US'
  }
};

export type OnboardingTask = {
  id: string;
  title: string;
  description: string;
  phase: 'PreJoining' | 'Day1' | 'Week1' | 'Week2' | 'Month1';
  priority: 'Low' | 'Medium' | 'High';
  assignedTo: string;
  status: 'Pending' | 'Completed';
  dueDate: string;
  completionDate?: string;
};

export type RelocationTicket = {
  id: string;
  subject: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  date: string;
};

export type AttendanceRecord = {
  id: string;
  userId: string;
  date: string;
  clockIn: string;
  clockOut?: string;
  productiveHours: number;
  breakHours: number;
  overtimeHours: number;
  selfieUrl?: string;
  latitude?: number;
  longitude?: number;
  ipAddress?: string;
  isIpValidated?: boolean;
  isLocationVerified?: boolean;
  status: 'Present' | 'Absent' | 'Late' | 'HalfDay' | 'OnLeave';
};

export type LeaveBalance = {
  type: string;
  allowed: number;
  used: number;
  pending: number;
  available: number;
  carriedForward: number;
  encashed: number;
};

export type LeaveRequest = {
  id: string;
  userId: string;
  userName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Cancelled';
  comments?: string;
  dateSubmitted: string;
};

export type DocumentItem = {
  id: string;
  userId: string;
  category: 'identity' | 'employment' | 'work-auth' | 'tax' | 'education' | 'other';
  name: string;
  url: string;
  size: string;
  status: 'Missing' | 'Uploaded' | 'Verified' | 'Rejected';
  expiryDate?: string;
  rejectionReason?: string;
  verificationDate?: string;
};

export type ExpenseClaim = {
  id: string;
  userId: string;
  userName: string;
  category: 'travel' | 'food' | 'accommodation' | 'communication' | 'medical' | 'office-supplies' | 'other';
  amount: number;
  currency: string;
  description: string;
  date: string;
  receiptUrl?: string;
  mileageDistance?: number;
  isPolicyCompliant: boolean;
  policyDetails?: string;
  status: 'Draft' | 'Submitted' | 'PendingApproval' | 'Approved' | 'Rejected' | 'Paid';
  comments?: string;
  paidDate?: string;
};

export type GoalItem = {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: 'Individual' | 'Team' | 'Departmental' | 'Organizational';
  type: 'Quarterly' | 'Annual' | 'Project';
  weight: number; // percentage
  status: 'Not Started' | 'In Progress' | 'On Track' | 'At Risk' | 'Completed' | 'Cancelled';
  progress: number; // percentage
  dueDate: string;
  keyResults: Array<{ id: string; text: string; target: number; current: number; completed: boolean }>;
};

export type PerformanceReview = {
  id: string;
  userId: string;
  period: string; // e.g. "Q2 2026"
  type: string; // "Quarterly" | "Annual"
  overallRating: number;
  ratings: Record<string, number>;
  strengths: string;
  improvements: string;
  recommendations: string;
  employeeComments?: string;
  goalsAchieved: number;
  totalGoals: number;
};

export type Contribution = {
  id: string;
  userId: string;
  userName: string;
  userPic?: string;
  title: string;
  description: string;
  type: 'Self-initiated' | 'Committed' | 'Assigned';
  category: 'Innovation' | 'Process Improvement' | 'Cost Saving' | 'Revenue Generation' | 'Quality' | 'Team Building' | 'Other';
  suggestedPoints: number;
  awardedPoints?: number;
  impactLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  evidenceUrl?: string;
  tags: string[];
  status: 'Draft' | 'Proposal Pending' | 'Approved to Start' | 'In Progress' | 'Under Review' | 'Completed' | 'Rejected';
  comments?: string;
  dateCreated: string;
};

export type ContributionItem = {
  id: string;
  title: string;
  description: string;
  points: number;
  category: string;
};

export type TrainingModule = {
  id: string;
  title: string;
  category: 'Orientation' | 'Technical' | 'Compliance' | 'Soft Skills' | 'Product';
  duration: string;
  dueDate: string;
  isMandatory: boolean;
  isCertificateEligible: boolean;
  status: 'Not Started' | 'In Progress' | 'Completed';
  progress: number; // percentage
  contentItems: Array<{ id: string; title: string; type: 'video' | 'document' | 'quiz'; completed: boolean }>;
  certificateUrl?: string;
};

export type JobPosting = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  salaryRange: string;
  requirements: string[];
  status: 'Active' | 'Closed';
  applicantsCount: number;
  shortlistedCount: number;
  interviewingCount: number;
};

export type Candidate = {
  id: string;
  jobId: string;
  jobTitle: string;
  name: string;
  email: string;
  skills: string[];
  experience: number;
  expectedSalary: string;
  noticePeriod: string;
  status: 'New' | 'Screening' | 'Shortlisted' | 'Interview Scheduled' | 'Interviewed' | 'Offer Extended' | 'Hired' | 'Rejected';
  rating: number;
  notes: string;
  interviewDate?: string;
  interviewTime?: string;
};

export type Recognition = {
  id: string;
  senderId: string;
  senderName: string;
  senderPic?: string;
  recipientId: string;
  recipientName: string;
  recipientPic?: string;
  category: 'Excellence' | 'Team Player' | 'Innovation' | 'Leadership' | 'Customer Focus';
  message: string;
  isPublic: boolean;
  likes: string[]; // list of user ids
  comments: Array<{ id: string; userName: string; text: string; date: string }>;
  date: string;
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  category: 'hr-update' | 'event' | 'policy' | 'celebration' | 'compliance' | 'general';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  visibilityScope: 'Global' | 'Department' | 'Location';
  targetValue?: string;
  expiryDate?: string;
  dateCreated: string;
  views: number;
  likes: string[]; // user ids
  acknowledgments: string[]; // user ids
  attachments?: string[];
};

export type MockDataContextType = {
  activePersona: UserPersona;
  setActivePersonaKey: (key: string) => void;
  personas: Record<string, UserPersona>;
  
  // Onboarding
  onboardingTasks: OnboardingTask[];
  toggleOnboardingTask: (id: string) => void;
  relocationTickets: RelocationTicket[];
  addRelocationTicket: (subject: string, description: string) => void;
  isOnboardingCompleted: boolean;
  completeOnboardingFlow: () => void;
  
  // Attendance
  attendanceRecords: AttendanceRecord[];
  clockIn: (method: string, selfieUrl?: string) => void;
  clockOut: () => void;
  isClockedIn: boolean;
  currentClockRecord: AttendanceRecord | null;
  
  // Leaves
  leaveBalances: Record<string, LeaveBalance[]>;
  leaveRequests: LeaveRequest[];
  submitLeaveRequest: (type: string, start: string, end: string, reason: string) => void;
  actionLeaveRequest: (id: string, action: 'Approved' | 'Rejected', comment?: string) => void;
  
  // Documents
  documents: DocumentItem[];
  uploadDocument: (category: DocumentItem['category'], name: string, size: string) => void;
  actionDocument: (id: string, action: 'Verified' | 'Rejected', reason?: string) => void;
  
  // Expenses
  expenses: ExpenseClaim[];
  submitExpenseClaim: (claim: Omit<ExpenseClaim, 'id' | 'userId' | 'userName' | 'status' | 'isPolicyCompliant'>) => void;
  actionExpenseClaim: (id: string, action: 'Approved' | 'Rejected', comment?: string) => void;
  
  // Goals & Reviews
  goals: GoalItem[];
  updateGoalProgress: (id: string, progress: number) => void;
  updateKeyResult: (goalId: string, krId: string, value: number) => void;
  reviews: PerformanceReview[];
  
  // Contributions
  contributions: Contribution[];
  claimContributionItem: (item: ContributionItem) => void;
  submitContributionProposal: (title: string, desc: string, category: Contribution['category'], pts: number) => void;
  actionContribution: (id: string, action: 'Approved to Start' | 'Completed' | 'Rejected', pts?: number, comment?: string) => void;
  contributionCatalog: ContributionItem[];
  
  // Training
  trainingModules: TrainingModule[];
  toggleContentItem: (moduleId: string, itemId: string) => void;
  
  // Recruitment
  jobPostings: JobPosting[];
  candidates: Candidate[];
  updateCandidateStatus: (candidateId: string, status: Candidate['status']) => void;
  scheduleInterview: (candidateId: string, date: string, time: string) => void;
  
  // Recognition
  recognitions: Recognition[];
  sendRecognition: (recipientId: string, category: Recognition['category'], message: string, isPublic: boolean) => void;
  likeRecognition: (id: string) => void;
  commentOnRecognition: (id: string, comment: string) => void;
  
  // Announcements
  announcements: Announcement[];
  createAnnouncement: (ann: Omit<Announcement, 'id' | 'views' | 'likes' | 'acknowledgments' | 'dateCreated'>) => void;
  likeAnnouncement: (id: string) => void;
  acknowledgeAnnouncement: (id: string) => void;
  
  // AI Copilot
  copilotHistory: Array<{ role: 'user' | 'assistant'; text: string; view?: string }>;
  sendCopilotMessage: (text: string, currentView: string) => void;
  clearCopilotHistory: () => void;
};

const MockDataContext = createContext<MockDataContextType | undefined>(undefined);

export function MockDataProvider({ children }: { children: React.ReactNode }) {
  const [personaKey, setPersonaKey] = useState<string>('employee');
  const [activePersona, setActivePersona] = useState<UserPersona>(Personas.employee);
  
  useEffect(() => {
    setActivePersona(Personas[personaKey]);
  }, [personaKey]);

  // ONBOARDING STATE
  const [onboardingTasks, setOnboardingTasks] = useState<OnboardingTask[]>([
    { id: 't-1', title: 'Submit signed Offer Letter', description: 'Scan and upload your signed offer letter PDF.', phase: 'PreJoining', priority: 'High', assignedTo: 'Employee', status: 'Completed', dueDate: '2026-06-20', completionDate: '2026-06-20' },
    { id: 't-2', title: 'Upload Tax Forms (W-4 / Form 12BB)', description: 'Provide country-specific tax exemptions declarations.', phase: 'PreJoining', priority: 'High', assignedTo: 'Employee', status: 'Pending', dueDate: '2026-06-24' },
    { id: 't-3', title: 'Provide Bank Direct Deposit details', description: 'Enter bank name, routing number, and account number.', phase: 'PreJoining', priority: 'High', assignedTo: 'Employee', status: 'Completed', dueDate: '2026-06-24', completionDate: '2026-06-23' },
    { id: 't-4', title: 'Collect Laptop & Badge', description: 'Pick up your workspace hardware from the IT front desk.', phase: 'Day1', priority: 'Medium', assignedTo: 'IT Ops', status: 'Pending', dueDate: '2026-07-01' },
    { id: 't-5', title: 'Slack & Email accounts registration', description: 'Log in using your corporate identity credentials.', phase: 'Day1', priority: 'Medium', assignedTo: 'Employee', status: 'Pending', dueDate: '2026-07-01' },
    { id: 't-6', title: 'Attend Team Welcome Lunch', description: 'Join your direct team members for a casual lunch meet.', phase: 'Week1', priority: 'Low', assignedTo: 'Manager', status: 'Pending', dueDate: '2026-07-03' },
    { id: 't-7', title: 'Security Awareness Training completion', description: 'Watch the security video and pass the short quiz.', phase: 'Week1', priority: 'High', assignedTo: 'Employee', status: 'Pending', dueDate: '2026-07-05' },
    { id: 't-8', title: '1-Month Check-in Review', description: 'One-on-one review meeting with Michael Vance.', phase: 'Month1', priority: 'Medium', assignedTo: 'Manager', status: 'Pending', dueDate: '2026-07-31' }
  ]);

  const [relocationTickets, setRelocationTickets] = useState<RelocationTicket[]>([
    { id: 'rel-1', subject: 'Corporate housing check-in confirmation', description: 'Need details regarding key pickup at Oakwood apartments.', status: 'In Progress', date: '2026-06-24' },
    { id: 'rel-2', subject: 'Shipping allowance limits query', status: 'Resolved', description: 'Confirmed: Shipping reimbursement is capped at $1,000 for domestic relocation.', date: '2026-06-23' }
  ]);
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(false);

  const toggleOnboardingTask = (id: string) => {
    setOnboardingTasks(prev => prev.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === 'Completed' ? 'Pending' : 'Completed';
        return {
          ...t,
          status: nextStatus,
          completionDate: nextStatus === 'Completed' ? new Date().toISOString().slice(0, 10) : undefined
        };
      }
      return t;
    }));
  };

  const addRelocationTicket = (sub: string, desc: string) => {
    setRelocationTickets(prev => [
      { id: `rel-${Date.now()}`, subject: sub, description: desc, status: 'Open', date: new Date().toISOString().slice(0, 10) },
      ...prev
    ]);
  };

  const completeOnboardingFlow = () => {
    setIsOnboardingCompleted(true);
    setPersonaKey('employee');
  };

  // ATTENDANCE STATE
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([
    { id: 'att-1', userId: 'usr-101', date: '2026-06-24', clockIn: '09:02 AM', clockOut: '06:05 PM', productiveHours: 8.5, breakHours: 0.5, overtimeHours: 0, status: 'Present', ipAddress: '192.168.1.105', isIpValidated: true, isLocationVerified: true },
    { id: 'att-2', userId: 'usr-101', date: '2026-06-23', clockIn: '08:58 AM', clockOut: '05:30 PM', productiveHours: 8.0, breakHours: 0.5, overtimeHours: 0, status: 'Present', ipAddress: '192.168.1.105', isIpValidated: true, isLocationVerified: true },
    { id: 'att-3', userId: 'usr-101', date: '2026-06-22', clockIn: '09:45 AM', clockOut: '06:15 PM', productiveHours: 7.75, breakHours: 0.5, overtimeHours: 0, status: 'Late', ipAddress: '192.168.1.105', isIpValidated: true, isLocationVerified: true },
    { id: 'att-4', userId: 'usr-102', date: '2026-06-24', clockIn: '08:45 AM', clockOut: '05:15 PM', productiveHours: 8.0, breakHours: 0.5, overtimeHours: 0, status: 'Present', ipAddress: '10.200.12.44', isIpValidated: true, isLocationVerified: true }
  ]);

  const [isClockedIn, setIsClockedIn] = useState(false);
  const [currentClockRecord, setCurrentClockRecord] = useState<AttendanceRecord | null>(null);

  const clockIn = (method: string, selfieUrl?: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dateStr = new Date().toISOString().slice(0, 10);
    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      userId: activePersona.id,
      date: dateStr,
      clockIn: timeStr,
      productiveHours: 0,
      breakHours: 0,
      overtimeHours: 0,
      selfieUrl: selfieUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
      latitude: 37.3382,
      longitude: -121.8863,
      ipAddress: '192.168.1.12',
      isIpValidated: true,
      isLocationVerified: true,
      status: 'Present'
    };
    setAttendanceRecords(prev => [newRecord, ...prev]);
    setIsClockedIn(true);
    setCurrentClockRecord(newRecord);
  };

  const clockOut = () => {
    if (!currentClockRecord) return;
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAttendanceRecords(prev => prev.map(rec => {
      if (rec.id === currentClockRecord.id) {
        return {
          ...rec,
          clockOut: timeStr,
          productiveHours: 8.25,
          breakHours: 0.5,
          overtimeHours: 0.25
        };
      }
      return rec;
    }));
    setIsClockedIn(false);
    setCurrentClockRecord(null);
  };

  // LEAVE STATE
  const [leaveBalances, setLeaveBalances] = useState<Record<string, LeaveBalance[]>>({
    'usr-101': [
      { type: 'Casual Leave', allowed: 12, used: 4, pending: 1, available: 7, carriedForward: 2, encashed: 0 },
      { type: 'Sick Leave', allowed: 10, used: 2, pending: 0, available: 8, carriedForward: 0, encashed: 0 },
      { type: 'Personal Leave', allowed: 5, used: 1, pending: 0, available: 4, carriedForward: 0, encashed: 0 },
      { type: 'Maternity Leave', allowed: 90, used: 0, pending: 0, available: 90, carriedForward: 0, encashed: 0 },
      { type: 'Comp-Off', allowed: 3, used: 1, pending: 0, available: 2, carriedForward: 0, encashed: 0 }
    ],
    'usr-102': [
      { type: 'Casual Leave', allowed: 12, used: 3, pending: 0, available: 9, carriedForward: 1, encashed: 0 },
      { type: 'Sick Leave', allowed: 10, used: 1, pending: 0, available: 9, carriedForward: 0, encashed: 0 }
    ],
    'usr-105': [
      { type: 'Casual Leave', allowed: 12, used: 0, pending: 0, available: 12, carriedForward: 0, encashed: 0 },
      { type: 'Sick Leave', allowed: 10, used: 0, pending: 0, available: 10, carriedForward: 0, encashed: 0 }
    ]
  });

  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([
    { id: 'lv-1', userId: 'usr-101', userName: 'Sarah Jenkins', leaveType: 'Casual Leave', startDate: '2026-07-10', endDate: '2026-07-11', totalDays: 2, reason: 'Family trip to Yosemite.', status: 'Pending', dateSubmitted: '2026-06-23' },
    { id: 'lv-2', userId: 'usr-101', userName: 'Sarah Jenkins', leaveType: 'Sick Leave', startDate: '2026-05-12', endDate: '2026-05-12', totalDays: 1, reason: 'Doctor checkup.', status: 'Approved', comments: 'Get well soon!', dateSubmitted: '2026-05-11' },
    { id: 'lv-3', userId: 'usr-102', userName: 'Michael Vance', leaveType: 'Casual Leave', startDate: '2026-06-15', endDate: '2026-06-16', totalDays: 2, reason: 'Long weekend.', status: 'Approved', dateSubmitted: '2026-06-10' }
  ]);

  const submitLeaveRequest = (type: string, start: string, end: string, reason: string) => {
    const totalDays = Math.ceil((new Date(end).getTime() - new Date(start).getTime()) / (1000 * 3600 * 24)) + 1;
    const newReq: LeaveRequest = {
      id: `lv-${Date.now()}`,
      userId: activePersona.id,
      userName: activePersona.name,
      leaveType: type,
      startDate: start,
      endDate: end,
      totalDays,
      reason,
      status: 'Pending',
      dateSubmitted: new Date().toISOString().slice(0, 10)
    };

    setLeaveRequests(prev => [newReq, ...prev]);

    // Update pending balance
    setLeaveBalances(prev => {
      const userBals = prev[activePersona.id] || [];
      const updated = userBals.map(b => {
        if (b.type === type) {
          return {
            ...b,
            pending: b.pending + totalDays,
            available: b.available - totalDays
          };
        }
        return b;
      });
      return { ...prev, [activePersona.id]: updated };
    });
  };

  const actionLeaveRequest = (id: string, action: 'Approved' | 'Rejected', comment?: string) => {
    setLeaveRequests(prev => prev.map(req => {
      if (req.id === id) {
        // Adjust leave balance based on approval or rejection
        if (action === 'Approved') {
          setLeaveBalances(bal => {
            const userBals = bal[req.userId] || [];
            const updated = userBals.map(b => {
              if (b.type === req.leaveType) {
                return {
                  ...b,
                  pending: Math.max(0, b.pending - req.totalDays),
                  used: b.used + req.totalDays
                };
              }
              return b;
            });
            return { ...bal, [req.userId]: updated };
          });
        } else {
          setLeaveBalances(bal => {
            const userBals = bal[req.userId] || [];
            const updated = userBals.map(b => {
              if (b.type === req.leaveType) {
                return {
                  ...b,
                  pending: Math.max(0, b.pending - req.totalDays),
                  available: b.available + req.totalDays
                };
              }
              return b;
            });
            return { ...bal, [req.userId]: updated };
          });
        }
        return { ...req, status: action, comments: comment };
      }
      return req;
    }));
  };

  // DOCUMENTS STATE
  const [documents, setDocuments] = useState<DocumentItem[]>([
    { id: 'doc-1', userId: 'usr-101', category: 'identity', name: 'Passport_Copy.pdf', url: '#', size: '2.4 MB', status: 'Verified', verificationDate: '2025-01-10', expiryDate: '2030-05-15' },
    { id: 'doc-2', userId: 'usr-101', category: 'tax', name: 'W4_Declaration_2026.pdf', url: '#', size: '1.1 MB', status: 'Verified', verificationDate: '2026-01-05' },
    { id: 'doc-3', userId: 'usr-101', category: 'work-auth', name: 'I-797_H1B_Approval.pdf', url: '#', size: '4.8 MB', status: 'Verified', verificationDate: '2025-10-01', expiryDate: '2028-09-30' },
    { id: 'doc-4', userId: 'usr-105', category: 'identity', name: 'Passport_Alex.pdf', url: '#', size: '3.1 MB', status: 'Uploaded' }
  ]);

  const uploadDocument = (cat: DocumentItem['category'], name: string, size: string) => {
    const newDoc: DocumentItem = {
      id: `doc-${Date.now()}`,
      userId: activePersona.id,
      category: cat,
      name,
      url: '#',
      size,
      status: 'Uploaded'
    };
    setDocuments(prev => [newDoc, ...prev]);
  };

  const actionDocument = (id: string, action: 'Verified' | 'Rejected', reason?: string) => {
    setDocuments(prev => prev.map(d => {
      if (d.id === id) {
        return {
          ...d,
          status: action,
          rejectionReason: reason,
          verificationDate: action === 'Verified' ? new Date().toISOString().slice(0, 10) : undefined
        };
      }
      return d;
    }));
  };

  // EXPENSES STATE
  const [expenses, setExpenses] = useState<ExpenseClaim[]>([
    { id: 'exp-1', userId: 'usr-101', userName: 'Sarah Jenkins', category: 'travel', amount: 350.00, currency: 'USD', description: 'Flight ticket for regional engineering summit in Seattle.', date: '2026-06-12', receiptUrl: 'receipt.pdf', isPolicyCompliant: true, status: 'Approved', paidDate: '2026-06-20' },
    { id: 'exp-2', userId: 'usr-101', userName: 'Sarah Jenkins', category: 'food', amount: 95.50, currency: 'USD', description: 'Team dinner with client stakeholders.', date: '2026-06-23', receiptUrl: 'receipt_dinner.png', isPolicyCompliant: true, status: 'Submitted' },
    { id: 'exp-3', userId: 'usr-101', userName: 'Sarah Jenkins', category: 'office-supplies', amount: 180.00, currency: 'USD', description: 'Ergonomic keyboard and mouse.', date: '2026-06-24', receiptUrl: 'receipt_keyboard.jpg', isPolicyCompliant: false, policyDetails: 'Over limit ($150 max for accessories without approval)', status: 'Submitted' },
    { id: 'exp-4', userId: 'usr-102', userName: 'Michael Vance', category: 'communication', amount: 45.00, currency: 'USD', description: 'Monthly mobile internet allowance.', date: '2026-06-01', receiptUrl: 'bill.pdf', isPolicyCompliant: true, status: 'Paid', paidDate: '2026-06-15' }
  ]);

  const submitExpenseClaim = (claim: Omit<ExpenseClaim, 'id' | 'userId' | 'userName' | 'status' | 'isPolicyCompliant'>) => {
    const isPolicyCompliant = claim.amount <= 300 || claim.category !== 'office-supplies';
    const newClaim: ExpenseClaim = {
      ...claim,
      id: `exp-${Date.now()}`,
      userId: activePersona.id,
      userName: activePersona.name,
      isPolicyCompliant,
      policyDetails: isPolicyCompliant ? undefined : 'Amount exceeds default threshold of $300 for category.',
      status: 'Submitted'
    };
    setExpenses(prev => [newClaim, ...prev]);
  };

  const actionExpenseClaim = (id: string, action: 'Approved' | 'Rejected', comment?: string) => {
    setExpenses(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: action,
          comments: comment,
          paidDate: action === 'Approved' ? new Date().toISOString().slice(0, 10) : undefined
        };
      }
      return c;
    }));
  };

  // GOALS STATE
  const [goals, setGoals] = useState<GoalItem[]>([
    {
      id: 'g-1',
      userId: 'usr-101',
      title: 'Optimize Next.js core application bundle size',
      description: 'Implement dynamic imports, code splitting, and optimize image assets to reduce bundle size by 30%.',
      category: 'Individual',
      type: 'Quarterly',
      weight: 40,
      status: 'In Progress',
      progress: 65,
      dueDate: '2026-06-30',
      keyResults: [
        { id: 'kr-1', text: 'Reduce bundle size from 450kb to under 310kb', target: 310, current: 335, completed: false },
        { id: 'kr-2', text: 'Achieve Next.js LCP core web vital score <= 2.2s on mobile', target: 2.2, current: 2.4, completed: false }
      ]
    },
    {
      id: 'g-2',
      userId: 'usr-101',
      title: 'Implement GraphQL schema boundaries for Modules',
      description: 'Support type definitions mapping for recruitment, documents, and payroll features.',
      category: 'Individual',
      type: 'Project',
      weight: 30,
      status: 'On Track',
      progress: 80,
      dueDate: '2026-07-15',
      keyResults: [
        { id: 'kr-3', text: 'Define mutations and queries for 3 modules', target: 3, current: 3, completed: true },
        { id: 'kr-4', text: 'Successfully run end-to-end integration tests', target: 100, current: 80, completed: false }
      ]
    },
    {
      id: 'g-3',
      userId: 'usr-101',
      title: 'Mentor DevOps Associate Cloud Engineer',
      description: 'Support associate engineer onboarding and training schedules.',
      category: 'Team',
      type: 'Annual',
      weight: 30,
      status: 'Not Started',
      progress: 0,
      dueDate: '2026-12-31',
      keyResults: [
        { id: 'kr-5', text: 'Conduct 10 pair-programming sessions', target: 10, current: 0, completed: false }
      ]
    }
  ]);

  const updateGoalProgress = (id: string, progress: number) => {
    setGoals(prev => prev.map(g => {
      if (g.id === id) {
        return {
          ...g,
          progress,
          status: progress === 100 ? 'Completed' : progress > 70 ? 'On Track' : 'In Progress'
        };
      }
      return g;
    }));
  };

  const updateKeyResult = (goalId: string, krId: string, value: number) => {
    setGoals(prev => prev.map(g => {
      if (g.id === goalId) {
        const nextKrs = g.keyResults.map(kr => {
          if (kr.id === krId) {
            const completed = value >= kr.target;
            return { ...kr, current: value, completed };
          }
          return kr;
        });
        const completedKrs = nextKrs.filter(k => k.completed).length;
        const nextProgress = Math.round((completedKrs / nextKrs.length) * 100);
        return {
          ...g,
          keyResults: nextKrs,
          progress: nextProgress,
          status: nextProgress === 100 ? 'Completed' : 'In Progress'
        };
      }
      return g;
    }));
  };

  // REVIEWS STATE
  const [reviews] = useState<PerformanceReview[]>([
    {
      id: 'rev-1',
      userId: 'usr-101',
      period: 'Q1 2026',
      type: 'Quarterly',
      overallRating: 4.5,
      ratings: {
        'Technical Execution': 4.8,
        'Collaboration & Teamwork': 4.2,
        'Problem Solving': 4.5,
        'Ownership & Reliability': 4.5
      },
      strengths: 'Outstanding capabilities in optimizing frontend bundle performance. Sarah took full ownership of modularizing the application components.',
      improvements: 'Could expand communication boundaries to help cross-functional team members resolve integration blocks faster.',
      recommendations: 'Recommended for Senior Frontend Lead track starting next fiscal cycle.',
      goalsAchieved: 3,
      totalGoals: 3
    }
  ]);

  // CONTRIBUTIONS STATE
  const [contributions, setContributions] = useState<Contribution[]>([
    { id: 'cn-1', userId: 'usr-101', userName: 'Sarah Jenkins', userPic: Personas.employee.profilePic, title: 'Modular monolith configuration script', description: 'Created a CLI script template automating the configuration and template scaffolding of new features inside the Modules backend structure, saving 4 hours per developer.', type: 'Self-initiated', category: 'Innovation', suggestedPoints: 150, awardedPoints: 150, impactLevel: 'High', status: 'Completed', dateCreated: '2026-06-20', tags: ['Scaffolding', '.NET', 'CLI'] },
    { id: 'cn-2', userId: 'usr-101', userName: 'Sarah Jenkins', userPic: Personas.employee.profilePic, title: 'Clean up unused assets on CSS compiler', description: 'Proposed a purge rule on CSS build configurations saving 14% payload bundle weight.', type: 'Committed', category: 'Cost Saving', suggestedPoints: 80, impactLevel: 'Medium', status: 'Proposal Pending', dateCreated: '2026-06-24', tags: ['CSS', 'PostCSS'] }
  ]);

  const [contributionCatalog] = useState<ContributionItem[]>([
    { id: 'citem-1', title: 'Optimize PostgreSQL query indexes', description: 'Redesign indexes for core attendance queries to reduce response query latency.', points: 120, category: 'Process Improvement' },
    { id: 'citem-2', title: 'Build automated onboarding welcoming pipeline', description: 'Build workflow triggers posting Slack welcomes when new joiner transitions from onboarding.', points: 100, category: 'Innovation' },
    { id: 'citem-3', title: 'Refactor UI forms for accessibility compliance', description: 'Ensure all inputs pass WCAG Adequacy contrast and keyboard accessibility.', points: 150, category: 'Quality' }
  ]);

  const claimContributionItem = (item: ContributionItem) => {
    const newContrib: Contribution = {
      id: `cn-${Date.now()}`,
      userId: activePersona.id,
      userName: activePersona.name,
      userPic: activePersona.profilePic,
      title: item.title,
      description: item.description,
      type: 'Committed',
      category: 'Innovation',
      suggestedPoints: item.points,
      impactLevel: 'Medium',
      status: 'Approved to Start',
      dateCreated: new Date().toISOString().slice(0, 10),
      tags: [item.category]
    };
    setContributions(prev => [newContrib, ...prev]);
  };

  const submitContributionProposal = (title: string, desc: string, category: Contribution['category'], pts: number) => {
    const newContrib: Contribution = {
      id: `cn-${Date.now()}`,
      userId: activePersona.id,
      userName: activePersona.name,
      userPic: activePersona.profilePic,
      title,
      description: desc,
      type: 'Self-initiated',
      category,
      suggestedPoints: pts,
      impactLevel: 'Medium',
      status: 'Proposal Pending',
      dateCreated: new Date().toISOString().slice(0, 10),
      tags: [category]
    };
    setContributions(prev => [newContrib, ...prev]);
  };

  const actionContribution = (id: string, action: 'Approved to Start' | 'Completed' | 'Rejected', pts?: number, comment?: string) => {
    setContributions(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: action === 'Approved to Start' ? 'Approved to Start' : action === 'Completed' ? 'Completed' : 'Rejected',
          awardedPoints: action === 'Completed' ? (pts || c.suggestedPoints) : undefined,
          comments: comment
        };
      }
      return c;
    }));
  };

  // TRAINING STATE
  const [trainingModules, setTrainingModules] = useState<TrainingModule[]>([
    {
      id: 'tr-1',
      title: 'Company Policy and Ethical Code Guidelines',
      category: 'Compliance',
      duration: '45 mins',
      dueDate: '2026-07-15',
      isMandatory: true,
      isCertificateEligible: true,
      status: 'In Progress',
      progress: 33,
      contentItems: [
        { id: 'itm-1', title: 'Interactive handbook walkthrough', type: 'document', completed: true },
        { id: 'itm-2', title: 'Workplace ethics and harassment rules', type: 'video', completed: false },
        { id: 'itm-3', title: 'Ethics Code Quiz', type: 'quiz', completed: false }
      ]
    },
    {
      id: 'tr-2',
      title: 'GraphQL Schema Scaffolding best practices',
      category: 'Technical',
      duration: '1.5 hours',
      dueDate: '2026-08-01',
      isMandatory: false,
      isCertificateEligible: true,
      status: 'Completed',
      progress: 100,
      contentItems: [
        { id: 'itm-4', title: 'GraphQL schemas query extensions', type: 'video', completed: true },
        { id: 'itm-5', title: 'HotChocolate resolver configuration', type: 'document', completed: true }
      ],
      certificateUrl: '/cert-graphql.pdf'
    },
    {
      id: 'tr-3',
      title: 'Effective Client Communication & Empathy',
      category: 'Soft Skills',
      duration: '1 hour',
      dueDate: '2026-08-30',
      isMandatory: false,
      isCertificateEligible: false,
      status: 'Not Started',
      progress: 0,
      contentItems: [
        { id: 'itm-6', title: 'Building trust in team structures', type: 'video', completed: false },
        { id: 'itm-7', title: 'Handling difficult conversations', type: 'document', completed: false }
      ]
    }
  ]);

  const toggleContentItem = (moduleId: string, itemId: string) => {
    setTrainingModules(prev => prev.map(mod => {
      if (mod.id === moduleId) {
        const nextItems = mod.contentItems.map(item => {
          if (item.id === itemId) {
            return { ...item, completed: !item.completed };
          }
          return item;
        });
        const completedCount = nextItems.filter(i => i.completed).length;
        const progress = Math.round((completedCount / nextItems.length) * 100);
        return {
          ...mod,
          contentItems: nextItems,
          progress,
          status: progress === 100 ? 'Completed' : progress > 0 ? 'In Progress' : 'Not Started',
          certificateUrl: progress === 100 && mod.isCertificateEligible ? `/cert-${mod.id}.pdf` : undefined
        };
      }
      return mod;
    }));
  };

  // RECRUITMENT STATE
  const [jobPostings] = useState<JobPosting[]>([
    { id: 'job-1', title: 'Senior Frontend Engineer (React/Next.js)', department: 'Engineering', location: 'San Jose, CA (Hybrid)', type: 'Full-time', salaryRange: '$140k - $175k', requirements: ['5+ years React', 'Next.js App Router', 'TailwindCSS'], status: 'Active', applicantsCount: 42, shortlistedCount: 12, interviewingCount: 5 },
    { id: 'job-2', title: 'Cloud Infrastructure Developer', department: 'DevOps & DevOps', location: 'Remote (US)', type: 'Full-time', salaryRange: '$130k - $160k', requirements: ['AWS/Azure', 'Terraform', 'CI/CD Pipelines'], status: 'Active', applicantsCount: 29, shortlistedCount: 6, interviewingCount: 2 }
  ]);

  const [candidates, setCandidates] = useState<Candidate[]>([
    { id: 'cand-1', jobId: 'job-1', jobTitle: 'Senior Frontend Engineer (React/Next.js)', name: 'Eleanor Vance', email: 'eleanor@gmail.com', skills: ['React', 'TypeScript', 'Next.js', 'GraphQL'], experience: 6, expectedSalary: '$160k', noticePeriod: '2 weeks', status: 'Shortlisted', rating: 4.5, notes: 'Strong architectural skills, optimized multiple React apps in past role.' },
    { id: 'cand-2', jobId: 'job-1', jobTitle: 'Senior Frontend Engineer (React/Next.js)', name: 'Marcus Sterling', email: 'marcus@yahoo.com', skills: ['React', 'CSS', 'Redux', 'Tailwind'], experience: 4, expectedSalary: '$145k', noticePeriod: 'Immediate', status: 'Interview Scheduled', rating: 4.0, notes: 'Great CSS styling skills. Solid understanding of state management.', interviewDate: '2026-06-29', interviewTime: '10:00 AM' },
    { id: 'cand-3', jobId: 'job-2', jobTitle: 'Cloud Infrastructure Developer', name: 'Rohan Deshmukh', email: 'rohan@outlook.com', skills: ['AWS', 'Docker', 'Kubernetes', 'Python'], experience: 5, expectedSalary: '₹22,00,000', noticePeriod: '1 month', status: 'Screening', rating: 3.5, notes: 'Very strong script infrastructure automation background.' }
  ]);

  const updateCandidateStatus = (id: string, nextStatus: Candidate['status']) => {
    setCandidates(prev => prev.map(c => {
      if (c.id === id) {
        return { ...c, status: nextStatus };
      }
      return c;
    }));
  };

  const scheduleInterview = (id: string, date: string, time: string) => {
    setCandidates(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: 'Interview Scheduled',
          interviewDate: date,
          interviewTime: time
        };
      }
      return c;
    }));
  };

  // RECOGNITION STATE
  const [recognitions, setRecognitions] = useState<Recognition[]>([
    {
      id: 'recog-1',
      senderId: 'usr-102',
      senderName: 'Michael Vance',
      senderPic: Personas.manager.profilePic,
      recipientId: 'usr-101',
      recipientName: 'Sarah Jenkins',
      recipientPic: Personas.employee.profilePic,
      category: 'Excellence',
      message: 'Incredible work refactoring the core bundle build size! Sarah really optimized the application speed for mobile devices.',
      isPublic: true,
      likes: ['usr-103', 'usr-104'],
      comments: [
        { id: 'c-1', userName: 'Rebecca Mercer', text: 'Amazing optimization work! Super proud of this.', date: '2026-06-24' }
      ],
      date: '2026-06-24'
    },
    {
      id: 'recog-2',
      senderId: 'usr-101',
      senderName: 'Sarah Jenkins',
      senderPic: Personas.employee.profilePic,
      recipientId: 'usr-104',
      recipientName: 'David Miller',
      recipientPic: Personas.admin.profilePic,
      category: 'Team Player',
      message: 'Big shoutout to David for setting up PostgreSQL replication schema so quickly!',
      isPublic: true,
      likes: ['usr-102'],
      comments: [],
      date: '2026-06-23'
    }
  ]);

  const sendRecognition = (recipId: string, category: Recognition['category'], message: string, isPublic: boolean) => {
    const recipient = Object.values(Personas).find(p => p.id === recipId);
    const newRecog: Recognition = {
      id: `recog-${Date.now()}`,
      senderId: activePersona.id,
      senderName: activePersona.name,
      senderPic: activePersona.profilePic,
      recipientId: recipId,
      recipientName: recipient ? recipient.name : 'Colleague',
      recipientPic: recipient ? recipient.profilePic : undefined,
      category,
      message,
      isPublic,
      likes: [],
      comments: [],
      date: new Date().toISOString().slice(0, 10)
    };
    setRecognitions(prev => [newRecog, ...prev]);
  };

  const likeRecognition = (id: string) => {
    setRecognitions(prev => prev.map(rec => {
      if (rec.id === id) {
        const isLiked = rec.likes.includes(activePersona.id);
        const nextLikes = isLiked
          ? rec.likes.filter(uid => uid !== activePersona.id)
          : [...rec.likes, activePersona.id];
        return { ...rec, likes: nextLikes };
      }
      return rec;
    }));
  };

  const commentOnRecognition = (id: string, text: string) => {
    const newComment = {
      id: `c-${Date.now()}`,
      userName: activePersona.name,
      text,
      date: new Date().toISOString().slice(0, 10)
    };
    setRecognitions(prev => prev.map(rec => {
      if (rec.id === id) {
        return { ...rec, comments: [...rec.comments, newComment] };
      }
      return rec;
    }));
  };

  // ANNOUNCEMENTS STATE
  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: 'ann-1',
      title: 'Global Remote Work Policy Updates 2026',
      content: 'Starting next month, all engineering departments are moving to a structured hybrid layout (2 days office, 3 days remote). Please reach out to your reporting manager for schedule alignments.',
      category: 'policy',
      priority: 'High',
      visibilityScope: 'Global',
      dateCreated: '2026-06-22',
      views: 140,
      likes: ['usr-101', 'usr-102'],
      acknowledgments: ['usr-101', 'usr-102']
    },
    {
      id: 'ann-2',
      title: 'System Maintenance Window (PostgreSQL Server)',
      content: 'The PostgreSQL production database will undergo routine index rebuilding on Saturday, June 27th between 2:00 AM and 4:00 AM UTC. Some services might experience brief latency spikes.',
      category: 'hr-update',
      priority: 'Critical',
      visibilityScope: 'Global',
      dateCreated: '2026-06-25',
      views: 78,
      likes: [],
      acknowledgments: ['usr-101']
    }
  ]);

  const createAnnouncement = (ann: Omit<Announcement, 'id' | 'views' | 'likes' | 'acknowledgments' | 'dateCreated'>) => {
    const newAnn: Announcement = {
      ...ann,
      id: `ann-${Date.now()}`,
      views: 1,
      likes: [],
      acknowledgments: [],
      dateCreated: new Date().toISOString().slice(0, 10)
    };
    setAnnouncements(prev => [newAnn, ...prev]);
  };

  const likeAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.map(ann => {
      if (ann.id === id) {
        const isLiked = ann.likes.includes(activePersona.id);
        const nextLikes = isLiked
          ? ann.likes.filter(uid => uid !== activePersona.id)
          : [...ann.likes, activePersona.id];
        return { ...ann, likes: nextLikes };
      }
      return ann;
    }));
  };

  const acknowledgeAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.map(ann => {
      if (ann.id === id) {
        const isAck = ann.acknowledgments.includes(activePersona.id);
        const nextAcks = isAck ? ann.acknowledgments : [...ann.acknowledgments, activePersona.id];
        return { ...ann, acknowledgments: nextAcks };
      }
      return ann;
    }));
  };

  // COPILOT AI MOCK CHAT
  const [copilotHistory, setCopilotHistory] = useState<Array<{ role: 'user' | 'assistant'; text: string; view?: string }>>([
    { role: 'assistant', text: 'Hello! I am your HR Copilot. Ask me anything about onboarding tasks, leaves, policies, or expense submissions.' }
  ]);

  const clearCopilotHistory = () => {
    setCopilotHistory([
      { role: 'assistant', text: 'Hello! I am your HR Copilot. Ask me anything about onboarding tasks, leaves, policies, or expense submissions.' }
    ]);
  };

  const sendCopilotMessage = (text: string, currentView: string) => {
    const userMsg = { role: 'user' as const, text };
    setCopilotHistory(prev => [...prev, userMsg]);

    setTimeout(() => {
      let responseText = '';
      const lowercase = text.toLowerCase();

      // Custom context responses
      if (lowercase.includes('onboarding') || currentView.includes('onboarding')) {
        responseText = `Hi ${activePersona.name}, I see you are asking about onboarding. You currently have ${onboardingTasks.filter(t => t.status === 'Pending').length} pending onboarding tasks. Your buddy is ${activePersona.buddy || 'Rahul Mehta'} and you can reach out to them for help.`;
      } else if (lowercase.includes('leave') || lowercase.includes('vacation')) {
        const casualBal = leaveBalances[activePersona.id]?.find(b => b.type === 'Casual Leave')?.available || 0;
        responseText = `Your leave balance shows you have ${casualBal} days of Casual Leave available. You can submit a leave request by clicking the "Submit Leave" button. Managers will receive a notification immediately to review.`;
      } else if (lowercase.includes('expense') || lowercase.includes('reimbursement')) {
        responseText = `Expenses can be submitted under the Expenses view. Make sure to upload a receipt for items over $25. Mileage travel claims require travel distance. Michael Vance will review engineering department expenses.`;
      } else if (lowercase.includes('payroll') || lowercase.includes('payslip') || lowercase.includes('tax')) {
        responseText = `Your payslips are detailed under the Payroll module. It divides your gross salary into basic salary, allowances, and statutory contributions (PF/ESI for India, FICA for US). You can download PDFs directly.`;
      } else if (lowercase.includes('who is my manager') || lowercase.includes('reporting')) {
        responseText = `Your reporting manager is ${activePersona.manager}. Let me know if you would like to email them or request a meeting.`;
      } else if (lowercase.includes('clock') || lowercase.includes('attendance')) {
        responseText = `You can record your working hours in the Attendance module. Just click the Selfie Clock-In button. We verify location coordinates and IP routing.`;
      } else {
        responseText = `Based on your role as **${activePersona.role}** and active view **${currentView.replace(/^\//, '') || 'Home'}**, you can complete actions or check analytics. Let me know if you would like me to draft a leave request or view payslips.`;
      }

      setCopilotHistory(prev => [...prev, { role: 'assistant', text: responseText, view: currentView }]);
    }, 800);
  };

  return (
    <MockDataContext.Provider value={{
      activePersona,
      setActivePersonaKey: setPersonaKey,
      personas: Personas,
      
      // Onboarding
      onboardingTasks,
      toggleOnboardingTask,
      relocationTickets,
      addRelocationTicket,
      isOnboardingCompleted,
      completeOnboardingFlow,
      
      // Attendance
      attendanceRecords,
      clockIn,
      clockOut,
      isClockedIn,
      currentClockRecord,
      
      // Leaves
      leaveBalances,
      leaveRequests,
      submitLeaveRequest,
      actionLeaveRequest,
      
      // Documents
      documents,
      uploadDocument,
      actionDocument,
      
      // Expenses
      expenses,
      submitExpenseClaim,
      actionExpenseClaim,
      
      // Goals
      goals,
      updateGoalProgress,
      updateKeyResult,
      reviews,
      
      // Contributions
      contributions,
      claimContributionItem,
      submitContributionProposal,
      actionContribution,
      contributionCatalog,
      
      // Training
      trainingModules,
      toggleContentItem,
      
      // Recruitment
      jobPostings,
      candidates,
      updateCandidateStatus,
      scheduleInterview,
      
      // Recognition
      recognitions,
      sendRecognition,
      likeRecognition,
      commentOnRecognition,
      
      // Announcements
      announcements,
      createAnnouncement,
      likeAnnouncement,
      acknowledgeAnnouncement,
      
      // AI Copilot
      copilotHistory,
      sendCopilotMessage,
      clearCopilotHistory
    }}>
      {children}
    </MockDataContext.Provider>
  );
}

export function useMockData() {
  const context = useContext(MockDataContext);
  if (!context) throw new Error('useMockData must be used within MockDataProvider');
  return context;
}
