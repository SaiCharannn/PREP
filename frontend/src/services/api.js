import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 second timeout
});

// Request interceptor to add token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`, config.data); // Debug log
        return config;
    },
    (error) => {
        console.error('Request error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => {
        console.log(`API Response: ${response.config.url}`, response.data); // Debug log
        return response;
    },
    async (error) => {
        console.error('Response error:', error.response?.data || error.message);
        
        const originalRequest = error.config;
        
        // Handle 401 Unauthorized
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            
            try {
                const refreshToken = localStorage.getItem('refresh_token');
                if (!refreshToken) {
                    throw new Error('No refresh token');
                }
                
                const response = await axios.post(`${API_BASE_URL}/token/refresh/`, {
                    refresh: refreshToken,
                });
                
                localStorage.setItem('access_token', response.data.access);
                originalRequest.headers.Authorization = `Bearer ${response.data.access}`;
                return api(originalRequest);
                
            } catch (refreshError) {
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }
        
        return Promise.reject(error);
    }
);

// Auth API calls
export const authAPI = {
    login: (credentials) => api.post('/token/', credentials),
    refresh: (refreshToken) => api.post('/token/refresh/', { refresh: refreshToken }),
    logout: () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
    },
};

// Course API calls with better error handling
export const courseAPI = {
    getCourses: async (params) => {
        try {
            const response = await api.get('/courses/', { params });
            return response;
        } catch (error) {
            console.error('Get courses error:', error);
            throw error;
        }
    },
    
    getCourse: async (id) => {
        try {
            const response = await api.get(`/courses/${id}/`);
            return response;
        } catch (error) {
            console.error('Get course error:', error);
            throw error;
        }
    },
    
    createCourse: async (data) => {
        try {
            const response = await api.post('/courses/', data);
            return response;
        } catch (error) {
            console.error('Create course error:', error.response?.data || error);
            throw error;
        }
    },
    
    updateCourse: async (id, data) => {
        try {
            const response = await api.put(`/courses/${id}/`, data);
            return response;
        } catch (error) {
            console.error('Update course error:', error.response?.data || error);
            throw error;
        }
    },
    
    deleteCourse: async (id) => {
        try {
            const response = await api.delete(`/courses/${id}/`);
            return response;
        } catch (error) {
            console.error('Delete course error:', error.response?.data || error);
            throw error;
        }
    },
    
    updateStatus: async (id, status) => {
        try {
            const response = await api.patch(`/courses/${id}/status/`, { course_status: status });
            return response;
        } catch (error) {
            console.error('Update status error:', error.response?.data || error);
            throw error;
        }
    },
    
    getCategories: async () => {
        try {
            const response = await api.get('/courses/categories/');
            return response;
        } catch (error) {
            console.error('Get categories error:', error);
            throw error;
        }
    },
    
    exportCourses: async () => {
        try {
            const response = await api.get('/courses/export/', { responseType: 'blob' });
            return response;
        } catch (error) {
            console.error('Export courses error:', error);
            throw error;
        }
    },
    
    getAuditLog: async (id) => {
        try {
            const response = await api.get(`/courses/${id}/audit-log/`);
            return response;
        } catch (error) {
            console.error('Get audit log error:', error);
            throw error;
        }
    },
};

// Numbering API calls
export const numberingAPI = {
    getNextNumber: async (module) => {
        try {
            const response = await api.get('/numbering/next/', { params: { module } });
            return response;
        } catch (error) {
            console.error('Get next number error:', error);
            throw error;
        }
    },
};

export default api;