import {
    ref,
    uploadBytesResumable,
    getDownloadURL,
    deleteObject,
    UploadTaskSnapshot,
} from 'firebase/storage';
import { storage } from './config';

export interface UploadProgress {
    progress: number;
    snapshot: UploadTaskSnapshot;
}

export const uploadFile = (
    file: File,
    path: string,
    onProgress?: (progress: UploadProgress) => void
): Promise<string> => {
    return new Promise((resolve, reject) => {
        const storageRef = ref(storage, path);
        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on(
            'state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                if (onProgress) {
                    onProgress({ progress, snapshot });
                }
            },
            (error) => {
                reject(error);
            },
            async () => {
                try {
                    const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                    resolve(downloadURL);
                } catch (error) {
                    reject(error);
                }
            }
        );
    });
};

export const deleteFile = async (fileUrl: string): Promise<void> => {
    try {
        const fileRef = ref(storage, fileUrl);
        await deleteObject(fileRef);
    } catch (error) {
        console.error('Error deleting file:', error);
        throw error;
    }
};

export const uploadMaterial = async (
    file: File,
    classId: string,
    onProgress?: (progress: UploadProgress) => void
): Promise<string> => {
    const timestamp = Date.now();
    const fileName = `${timestamp}_${file.name}`;
    const path = `materials/${classId}/${fileName}`;
    return uploadFile(file, path, onProgress);
};

export const uploadSubmission = async (
    file: File,
    assignmentId: string,
    studentId: string,
    onProgress?: (progress: UploadProgress) => void
): Promise<string> => {
    const timestamp = Date.now();
    const fileName = `${timestamp}_${file.name}`;
    const path = `submissions/${assignmentId}/${studentId}/${fileName}`;
    return uploadFile(file, path, onProgress);
};
