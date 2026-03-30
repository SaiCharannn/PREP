import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

// Layout Components
import MainLayout from './components/Layout/MainLayout';

// Auth Components
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';

// Main Pages
import Dashboard from './components/Dashboard';
import CourseList from './components/CourseList';
import CourseForm from './components/CourseForm';
import CourseDetails from './components/CourseDetails';
import Students from './components/Students';
import Enrollments from './components/Enrollments';
import Fees from './components/Fees';
import Reports from './components/Reports';
import Analytics from './components/Analytics';
import Notifications from './components/Notifications';
import Settings from './components/Settings';
import Help from './components/Help';
import Profile from './components/Profile';

// API Service
import { courseAPI } from './services/api';

// Theme Configuration
const theme = createTheme({
    palette: {
        primary: {
            main: '#1976d2',
        },
        secondary: {
            main: '#dc004e',
        },
        background: {
            default: '#f5f5f5',
        },
    },
    typography: {
        h4: {
            fontWeight: 600,
        },
        h6: {
            fontWeight: 600,
        },
    },
    components: {
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                },
            },
        },
    },
});

function App() {
    // Course CRUD Handlers
    const handleCreateCourse = async (data) => {
        try {
            const response = await courseAPI.createCourse(data);
            console.log('Course created:', response.data);
            window.location.href = '/courses';
        } catch (err) {
            console.error('Create course error:', err);
            throw err;
        }
    };

    const handleUpdateCourse = async (data) => {
        try {
            const id = data.id || window.location.pathname.split('/')[3];
            const response = await courseAPI.updateCourse(id, data);
            console.log('Course updated:', response.data);
            window.location.href = '/courses';
        } catch (err) {
            console.error('Update course error:', err);
            throw err;
        }
    };

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <LocalizationProvider dateAdapter={AdapterDateFns}>
                <Router>
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/login" element={<Login />} />
                        
                        {/* Protected Routes with MainLayout */}
                        <Route
                            path="/"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <Navigate to="/dashboard" />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        
                        {/* Dashboard */}
                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <Dashboard />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        
                        {/* Course Management Routes */}
                        <Route
                            path="/courses"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <CourseList />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/courses/new"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <CourseForm onSubmit={handleCreateCourse} />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/courses/edit/:id"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <CourseForm
                                            isEdit={true}
                                            onSubmit={handleUpdateCourse}
                                        />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/courses/:id"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <CourseDetails />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        
                        {/* Student Management */}
                        <Route
                            path="/students"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <Students />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        
                        {/* Enrollment Management */}
                        <Route
                            path="/enrollments"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <Enrollments />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        
                        {/* Fee Management */}
                        <Route
                            path="/fees"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <Fees />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        
                        {/* Reports */}
                        <Route
                            path="/reports"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <Reports />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        
                        {/* Analytics */}
                        <Route
                            path="/analytics"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <Analytics />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        
                        {/* Notifications */}
                        <Route
                            path="/notifications"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <Notifications />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        
                        {/* Settings */}
                        <Route
                            path="/settings"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <Settings />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        
                        {/* Help */}
                        <Route
                            path="/help"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <Help />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        
                        {/* Profile */}
                        <Route
                            path="/profile"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <Profile />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                        
                        {/* Catch all route - redirect to dashboard */}
                        <Route
                            path="*"
                            element={
                                <ProtectedRoute>
                                    <MainLayout>
                                        <Navigate to="/dashboard" />
                                    </MainLayout>
                                </ProtectedRoute>
                            }
                        />
                    </Routes>
                </Router>
            </LocalizationProvider>
        </ThemeProvider>
    );
}

export default App;