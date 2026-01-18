import { Timestamp } from 'firebase/firestore';

// User Roles - expanded to include admin roles
export type UserRole = 'teacher' | 'student' | 'department-admin' | 'college-admin';

export interface User {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    departmentId?: string; // Optional for students/teachers, required for department admins
    createdAt: Timestamp;
    updatedAt?: Timestamp;
}

// Department Management
export interface Department {
    id: string;
    name: string;
    code: string; // e.g., "CS", "ME", "EC"
    description: string;
    hodId?: string; // Head of Department user ID
    hodName?: string;
    studentCount: number;
    teacherCount: number;
    createdAt: Timestamp;
    updatedAt: Timestamp;
}

// Enhanced Class with semester and department
export interface Class {
    id: string;
    name: string;
    code?: string; // Course code like "BSC101"
    description: string;
    joinCode: string;
    teacherId: string;
    teacherName: string;
    departmentId: string;
    semester: string; // e.g., "SEM-I DIV-D" or "1", "2", "3"... "8"
    year?: string; // e.g., "AY 2025-26"
    academicYear: string; // e.g., "2023-24"
    studentIds: string[];
    createdAt: Timestamp;
    updatedAt: Timestamp;
}

// Enhanced Material with versioning
export interface Material {
    id: string;
    classId: string;
    teacherId: string;
    title: string;
    description: string;
    fileUrl: string;
    fileName: string;
    fileSize: number;
    version: number; // Version number
    previousVersionId?: string; // Reference to previous version
    uploadedAt: Timestamp;
}

// Enhanced Assignment with late submission rules
export interface Assignment {
    id: string;
    classId: string;
    teacherId: string;
    title: string;
    description: string;
    deadline: Timestamp;
    maxMarks?: number;
    allowLateSubmission: boolean;
    lateSubmissionDeadline?: Timestamp;
    latePenaltyPercentage?: number; // Percentage deduction for late submission
    createdAt: Timestamp;
}

export interface Submission {
    id: string;
    assignmentId: string;
    studentId: string;
    studentName: string;
    fileUrl: string;
    fileName: string;
    submittedAt: Timestamp;
    status: 'pending' | 'graded' | 'late';
    isLate: boolean;
    marks?: number;
    feedback?: string;
}

export interface TestQuestion {
    question: string;
    options: string[];
    correctAnswer: number; // Index of correct option (0-3)
}

export interface Test {
    id: string;
    classId: string;
    teacherId: string;
    title: string;
    description: string;
    questions: TestQuestion[];
    duration: number; // in minutes
    totalMarks: number;
    createdAt: Timestamp;
    scheduledAt?: Timestamp;
}

export interface TestAttempt {
    id: string;
    testId: string;
    studentId: string;
    studentName: string;
    answers: number[]; // Array of selected option indices
    score: number;
    totalMarks: number;
    percentage: number;
    startedAt: Timestamp;
    submittedAt: Timestamp;
    timeTaken: number; // in seconds
}

export interface Analytics {
    classId: string;
    totalStudents: number;
    totalAssignments: number;
    totalTests: number;
    submissionRate: number;
    averageTestScore: number;
    pendingSubmissions: number;
}

// Events System
export interface Event {
    id: string;
    title: string;
    description: string;
    imageUrl?: string;
    location: string;
    startDate: Timestamp;
    endDate: Timestamp;
    departmentId?: string; // If department-specific
    createdBy: string; // User ID
    createdByName: string;
    category: 'academic' | 'cultural' | 'sports' | 'technical' | 'other';
    maxAttendees?: number;
    attendeeIds: string[]; // Array of user IDs who RSVP'd
    status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
    createdAt: Timestamp;
    updatedAt: Timestamp;
}

// Announcements System
export type AnnouncementType = 'latest' | 'exam' | 'office' | 'scholarship';

export interface Announcement {
    id: string;
    type: AnnouncementType;
    title: string;
    content: string;
    link?: string;
    attachmentUrl?: string;
    departmentId?: string; // If department-specific
    createdBy: string; // User ID
    createdByName: string;
    priority: 'normal' | 'high' | 'urgent';
    expiryDate?: Timestamp;
    createdAt: Timestamp;
    updatedAt: Timestamp;
}

// Carousel/Banner Images
export interface CarouselSlide {
    id: string;
    imageUrl: string;
    title?: string;
    description?: string;
    link?: string;
    order: number; // Display order
    isActive: boolean;
    createdAt: Timestamp;
    updatedAt: Timestamp;
}

// System Analytics (for college admin)
export interface SystemAnalytics {
    totalUsers: number;
    totalStudents: number;
    totalTeachers: number;
    totalDepartments: number;
    totalClasses: number;
    totalAssignments: number;
    totalTests: number;
    storageUsedMB: number;
    storageQuotaMB: number;
    activeUsersToday: number;
    activeUsersThisWeek: number;
    lastUpdated: Timestamp;
}
