// API Configuration - Change this to your InfinityFree URL
export const API_BASE_URL = "https://expense-tracker2026.infinityfreeapp.com/backend/api";

// Helper function to get user_id
export const getUserId = () => {
    return localStorage.getItem('user_id');
};

// Helper function to get headers
export const getHeaders = () => {
    return {
        'Content-Type': 'application/json'
    };
};