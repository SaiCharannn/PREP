import React, { useState, useEffect } from 'react';
import {
    Grid,
    Paper,
    Typography,
    Box,
    Card,
    CardContent,
    List,
    ListItem,
    ListItemText,
    Divider,
    Chip,
    Avatar,
} from '@mui/material';
import {
    School,
    People,
    AttachMoney,
    TrendingUp,
    CheckCircle,
} from '@mui/icons-material';
import { courseAPI } from '../services/api';

const StatCard = ({ title, value, icon, color, trend }) => (
    <Card sx={{ height: '100%' }}>
        <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    <Typography color="textSecondary" gutterBottom variant="subtitle2">
                        {title}
                    </Typography>
                    <Typography variant="h4" component="div" fontWeight="bold">
                        {value}
                    </Typography>
                    {trend && (
                        <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                            <TrendingUp sx={{ fontSize: 14, color: 'success.main', mr: 0.5 }} />
                            <Typography variant="caption" color="success.main">
                                {trend}
                            </Typography>
                        </Box>
                    )}
                </Box>
                <Avatar sx={{ bgcolor: color, width: 56, height: 56 }}>
                    {icon}
                </Avatar>
            </Box>
        </CardContent>
    </Card>
);

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalCourses: 0,
        activeCourses: 0,
        totalStudents: 0,
        totalRevenue: 0,
    });
    const [recentCourses, setRecentCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const coursesResponse = await courseAPI.getCourses();
            const courses = coursesResponse.data.results || coursesResponse.data;
            
            // Calculate total revenue
            const totalRevenue = courses.reduce((sum, c) => sum + parseFloat(c.course_fee), 0);
            
            setStats({
                totalCourses: courses.length,
                activeCourses: courses.filter(c => c.course_status === 'ACTIVE').length,
                totalStudents: 1250, // This would come from students API
                totalRevenue: totalRevenue,
            });
            
            setRecentCourses(courses.slice(0, 5));
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
                <Typography>Loading dashboard data...</Typography>
            </Box>
        );
    }

    return (
        <Box>
            <Typography variant="h4" gutterBottom fontWeight="bold">
                Dashboard
            </Typography>
            <Typography variant="body1" color="textSecondary" paragraph>
                Welcome back! Here's what's happening with your courses today.
            </Typography>

            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Total Courses"
                        value={stats.totalCourses}
                        icon={<School />}
                        color="#1976d2"
                        trend="+12% from last month"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Active Courses"
                        value={stats.activeCourses}
                        icon={<CheckCircle />}
                        color="#2e7d32"
                        trend="+5% from last month"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Total Students"
                        value={stats.totalStudents}
                        icon={<People />}
                        color="#ed6c02"
                        trend="+18% from last month"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Total Revenue"
                        value={`$${stats.totalRevenue.toLocaleString()}`}
                        icon={<AttachMoney />}
                        color="#9c27b0"
                        trend="+23% from last month"
                    />
                </Grid>
            </Grid>

            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 2, height: '100%' }}>
                        <Typography variant="h6" gutterBottom>
                            Recent Courses
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        {recentCourses.length === 0 ? (
                            <Typography color="textSecondary" sx={{ py: 4, textAlign: 'center' }}>
                                No courses found. Create your first course!
                            </Typography>
                        ) : (
                            <List>
                                {recentCourses.map((course, index) => (
                                    <React.Fragment key={course.id}>
                                        <ListItem>
                                            <ListItemText
                                                primary={course.course_name}
                                                secondary={`${course.course_category} • ${course.course_duration} ${course.duration_unit}`}
                                            />
                                            <Chip
                                                label={course.course_status}
                                                color={course.course_status === 'ACTIVE' ? 'success' : 'default'}
                                                size="small"
                                            />
                                            <Typography variant="body2" sx={{ ml: 2 }}>
                                                {course.currency_code} {course.course_fee}
                                            </Typography>
                                        </ListItem>
                                        {index < recentCourses.length - 1 && <Divider />}
                                    </React.Fragment>
                                ))}
                            </List>
                        )}
                    </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 2, height: '100%' }}>
                        <Typography variant="h6" gutterBottom>
                            Quick Actions
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <List>
                            <ListItem 
                                button 
                                onClick={() => window.location.href = '/courses/new'}
                                sx={{
                                    '&:hover': {
                                        backgroundColor: 'action.hover',
                                    },
                                }}
                            >
                                <ListItemText 
                                    primary="Add New Course" 
                                    secondary="Create a new course offering"
                                />
                            </ListItem>
                            <Divider />
                            <ListItem 
                                button 
                                onClick={() => window.location.href = '/students'}
                                sx={{
                                    '&:hover': {
                                        backgroundColor: 'action.hover',
                                    },
                                }}
                            >
                                <ListItemText 
                                    primary="Enroll Students" 
                                    secondary="Add students to courses"
                                />
                            </ListItem>
                            <Divider />
                            <ListItem 
                                button 
                                onClick={() => window.location.href = '/reports'}
                                sx={{
                                    '&:hover': {
                                        backgroundColor: 'action.hover',
                                    },
                                }}
                            >
                                <ListItemText 
                                    primary="Generate Reports" 
                                    secondary="View analytics and insights"
                                />
                            </ListItem>
                        </List>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Dashboard;