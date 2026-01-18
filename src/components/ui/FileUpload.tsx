'use client';

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import clsx from 'clsx';

interface FileUploadProps {
    onFileSelect: (file: File) => void;
    accept?: Record<string, string[]>;
    maxSize?: number; // in bytes
    label?: string;
    helperText?: string;
    error?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
    onFileSelect,
    accept = { 'application/pdf': ['.pdf'] },
    maxSize = 10 * 1024 * 1024, // 10MB
    label,
    helperText,
    error,
}) => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            if (acceptedFiles.length > 0) {
                const file = acceptedFiles[0];
                setSelectedFile(file);
                onFileSelect(file);
            }
        },
        [onFileSelect]
    );

    const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
        onDrop,
        accept,
        maxSize,
        multiple: false,
    });

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    };

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {label}
                </label>
            )}

            <div
                {...getRootProps()}
                className={clsx(
                    'border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-200',
                    isDragActive
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-300 dark:border-gray-600 hover:border-primary-400',
                    error && 'border-red-500'
                )}
            >
                <input {...getInputProps()} />

                <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 48 48"
                >
                    <path
                        d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>

                {selectedFile ? (
                    <div className="mt-4">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {selectedFile.name}
                        </p>
                        <p className="text-sm text-gray-500">
                            {formatFileSize(selectedFile.size)}
                        </p>
                        <p className="text-xs text-primary-600 mt-2">
                            Click or drag to replace
                        </p>
                    </div>
                ) : (
                    <div className="mt-4">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            {isDragActive ? (
                                <span className="text-primary-600 font-medium">Drop the file here</span>
                            ) : (
                                <>
                                    <span className="text-primary-600 font-medium">Click to upload</span> or drag
                                    and drop
                                </>
                            )}
                        </p>
                        {helperText && (
                            <p className="text-xs text-gray-500 mt-1">{helperText}</p>
                        )}
                    </div>
                )}
            </div>

            {fileRejections.length > 0 && (
                <p className="mt-2 text-sm text-red-600">
                    {fileRejections[0].errors[0].message}
                </p>
            )}

            {error && (
                <p className="mt-2 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
};
