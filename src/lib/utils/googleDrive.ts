/**
 * Google Drive Integration Utilities
 * Provides functions to generate Google Drive URLs for viewing and previewing files
 */

/**
 * Generate a Google Drive viewer link
 * Opens the file in Google Drive's standard viewer interface
 */
export function getGoogleDriveViewerUrl(fileId: string): string {
    return `https://drive.google.com/file/d/${fileId}/view`;
}

/**
 * Generate a Google Drive preview link
 * Opens the file in an embeddable preview mode
 */
export function getGoogleDrivePreviewUrl(fileId: string): string {
    return `https://drive.google.com/file/d/${fileId}/preview`;
}

/**
 * Generate a direct download link from Google Drive
 */
export function getGoogleDriveDownloadUrl(fileId: string): string {
    return `https://drive.google.com/uc?export=download&id=${fileId}`;
}

/**
 * Extract file ID from various Google Drive URL formats
 */
export function extractGoogleDriveFileId(url: string): string | null {
    const patterns = [
        /\/file\/d\/([a-zA-Z0-9_-]+)/,
        /id=([a-zA-Z0-9_-]+)/,
        /folders\/([a-zA-Z0-9_-]+)/,
    ];

    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) {
            return match[1];
        }
    }

    return null;
}
