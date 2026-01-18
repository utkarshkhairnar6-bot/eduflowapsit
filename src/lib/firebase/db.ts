import {
    collection,
    doc,
    setDoc,
    getDoc,
    getDocs,
    query,
    where,
    orderBy,
    serverTimestamp,
    updateDoc,
    arrayUnion,
    deleteDoc,
    Timestamp,
} from 'firebase/firestore';
import { db } from './config';
import {
    Class,
    Material,
    Assignment,
    Submission,
    Test,
    TestAttempt,
} from '@/types';
import { generateJoinCode } from '@/lib/utils/joinCode';

// Classes
export const createClass = async (
    teacherId: string,
    teacherName: string,
    name: string,
    description: string
): Promise<Class> => {
    const joinCode = generateJoinCode();
    const classData = {
        name,
        description,
        joinCode,
        teacherId,
        teacherName,
        studentIds: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    };

    const classRef = doc(collection(db, 'classes'));
    await setDoc(classRef, classData);

    return {
        id: classRef.id,
        ...classData,
    } as Class;
};

export const getClassByJoinCode = async (joinCode: string): Promise<Class | null> => {
    const q = query(collection(db, 'classes'), where('joinCode', '==', joinCode));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
        return null;
    }

    const classDoc = querySnapshot.docs[0];
    return {
        id: classDoc.id,
        ...classDoc.data(),
    } as Class;
};

export const joinClass = async (classId: string, studentId: string): Promise<void> => {
    const classRef = doc(db, 'classes', classId);
    await updateDoc(classRef, {
        studentIds: arrayUnion(studentId),
        updatedAt: serverTimestamp(),
    });
};

export const getTeacherClasses = async (teacherId: string): Promise<Class[]> => {
    const q = query(
        collection(db, 'classes'),
        where('teacherId', '==', teacherId),
        orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
    })) as Class[];
};

export const getStudentClasses = async (studentId: string): Promise<Class[]> => {
    const q = query(
        collection(db, 'classes'),
        where('studentIds', 'array-contains', studentId)
    );
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
    })) as Class[];
};

export const getClassById = async (classId: string): Promise<Class | null> => {
    const classDoc = await getDoc(doc(db, 'classes', classId));
    if (classDoc.exists()) {
        return {
            id: classDoc.id,
            ...classDoc.data(),
        } as Class;
    }
    return null;
};

// Alias for compatibility
export const getClass = getClassById;

// Materials
export const createMaterial = async (materialData: Omit<Material, 'id' | 'uploadedAt'>): Promise<Material> => {
    const materialRef = doc(collection(db, 'materials'));
    const data = {
        ...materialData,
        uploadedAt: serverTimestamp(),
    };

    await setDoc(materialRef, data);

    return {
        id: materialRef.id,
        ...data,
    } as Material;
};

export const getClassMaterials = async (classId: string): Promise<Material[]> => {
    const q = query(
        collection(db, 'materials'),
        where('classId', '==', classId),
        orderBy('uploadedAt', 'desc')
    );
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
    })) as Material[];
};

// Assignments
export const createAssignment = async (assignmentData: Omit<Assignment, 'id' | 'createdAt'>): Promise<Assignment> => {
    const assignmentRef = doc(collection(db, 'assignments'));
    const data = {
        ...assignmentData,
        createdAt: serverTimestamp(),
    };

    await setDoc(assignmentRef, data);

    return {
        id: assignmentRef.id,
        ...data,
    } as Assignment;
};

export const getClassAssignments = async (classId: string): Promise<Assignment[]> => {
    const q = query(
        collection(db, 'assignments'),
        where('classId', '==', classId),
        orderBy('deadline', 'desc')
    );
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
    })) as Assignment[];
};

export const getAssignmentById = async (assignmentId: string): Promise<Assignment | null> => {
    const assignmentDoc = await getDoc(doc(db, 'assignments', assignmentId));
    if (assignmentDoc.exists()) {
        return {
            id: assignmentDoc.id,
            ...assignmentDoc.data(),
        } as Assignment;
    }
    return null;
};

// Submissions
export const createSubmission = async (submissionData: Omit<Submission, 'id' | 'submittedAt' | 'status'>): Promise<Submission> => {
    const submissionRef = doc(collection(db, 'submissions'));
    const data = {
        ...submissionData,
        submittedAt: serverTimestamp(),
        status: 'pending' as const,
    };

    await setDoc(submissionRef, data);

    return {
        id: submissionRef.id,
        ...data,
    } as Submission;
};

export const getAssignmentSubmissions = async (assignmentId: string): Promise<Submission[]> => {
    const q = query(
        collection(db, 'submissions'),
        where('assignmentId', '==', assignmentId),
        orderBy('submittedAt', 'desc')
    );
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
    })) as Submission[];
};

export const getStudentSubmission = async (
    assignmentId: string,
    studentId: string
): Promise<Submission | null> => {
    const q = query(
        collection(db, 'submissions'),
        where('assignmentId', '==', assignmentId),
        where('studentId', '==', studentId)
    );
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
        return null;
    }

    const submissionDoc = querySnapshot.docs[0];
    return {
        id: submissionDoc.id,
        ...submissionDoc.data(),
    } as Submission;
};

// Tests
export const createTest = async (testData: Omit<Test, 'id' | 'createdAt'>): Promise<Test> => {
    const testRef = doc(collection(db, 'tests'));
    const data = {
        ...testData,
        createdAt: serverTimestamp(),
    };

    await setDoc(testRef, data);

    return {
        id: testRef.id,
        ...data,
    } as Test;
};

export const getClassTests = async (classId: string): Promise<Test[]> => {
    const q = query(
        collection(db, 'tests'),
        where('classId', '==', classId),
        orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
    })) as Test[];
};

export const getTestById = async (testId: string): Promise<Test | null> => {
    const testDoc = await getDoc(doc(db, 'tests', testId));
    if (testDoc.exists()) {
        return {
            id: testDoc.id,
            ...testDoc.data(),
        } as Test;
    }
    return null;
};

// Test Attempts
export const createTestAttempt = async (attemptData: Omit<TestAttempt, 'id'>): Promise<TestAttempt> => {
    const attemptRef = doc(collection(db, 'testAttempts'));
    await setDoc(attemptRef, attemptData);

    return {
        id: attemptRef.id,
        ...attemptData,
    } as TestAttempt;
};

export const getStudentTestAttempt = async (
    testId: string,
    studentId: string
): Promise<TestAttempt | null> => {
    const q = query(
        collection(db, 'testAttempts'),
        where('testId', '==', testId),
        where('studentId', '==', studentId)
    );
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
        return null;
    }

    const attemptDoc = querySnapshot.docs[0];
    return {
        id: attemptDoc.id,
        ...attemptDoc.data(),
    } as TestAttempt;
};

export const getTestAttempts = async (testId: string): Promise<TestAttempt[]> => {
    const q = query(
        collection(db, 'testAttempts'),
        where('testId', '==', testId),
        orderBy('submittedAt', 'desc')
    );
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
    })) as TestAttempt[];
};

export const getStudentResults = async (studentId: string): Promise<TestAttempt[]> => {
    const q = query(
        collection(db, 'testAttempts'),
        where('studentId', '==', studentId),
        orderBy('submittedAt', 'desc')
    );
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
    })) as TestAttempt[];
};
