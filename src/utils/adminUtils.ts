/**
 * Admin utility functions for authentication and data management
 */

export interface ImageUploadRequest {
  file: File;
  category: 'hero' | 'offer' | 'product' | 'service' | 'other';
}

/**
 * Validates admin credentials against hardcoded values
 * @param username - Admin username
 * @param password - Admin password
 * @returns boolean indicating if credentials are valid
 */
export const validateAdminCredentials = (username: string, password: string): boolean => {
  // In production, this should be handled by a secure backend
  const validCredentials = {
    username: 'admin',
    password: 'kpsolar2024'
  };
  
  return username === validCredentials.username && password === validCredentials.password;
};

/**
 * Clears all admin-related data from localStorage
 * Used for testing and logout purposes
 */
export const clearAdminData = (): void => {
  localStorage.removeItem('uploadedImages');
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminTokenExpiry');
};
