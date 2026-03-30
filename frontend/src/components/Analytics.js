import React, { useState } from 'react';
import {
    Paper,
    Grid,
    Card,
    CardContent,
    Typography,
    Box,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Divider,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    LinearProgress,
} from '@mui/material';
import {
    TrendingUp,
    TrendingDown,
} from '@mui/icons-material';
import {
    AreaChart,
    Area,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';

const Analytics = () => {
    const [timeframe, setTimeframe] = useState('6months');

    // Sample data
    const performanceData = [
        { month: 'Jan', revenue: 125000, enrollments: 45, completion: 78 },
        { month: 'Feb', revenue: 148000, enrollments: 52, completion: 82 },
        { month: 'Mar', revenue: 162000, enrollments: 58, completion: 85 },
        { month: 'Apr', revenue: 189000, enrollments: 65, completion: 87 },
        { month: 'May', revenue: 210000, enrollments: 72, completion: 89 },
        { month: 'Jun', revenue: 235000, enrollments: 78, completion: 91 },
    ];

    const topCourses = [
        { name: 'Python Programming', enrollments: 78, revenue: 1170000, rating: 4.8 },
        { name: 'Web Development', enrollments: 65, revenue: 780000, rating: 4.7 },
        { name: 'Data Science', enrollments: 52, revenue: 26000, rating: 4.9 },
        { name: 'Machine Learning', enrollments: 48, revenue: 1200000, rating: 4.8 },
        { name: 'React Development', enrollments: 45, revenue: 450000, rating: 4.6 },
    ];

    const retentionData = [
        { month: 'Month 1', rate: 100 },
        { month: 'Month 2', rate: 92 },
        { month: 'Month 3', rate: 88 },
        { month: 'Month 4', rate: 85 },
        { month: 'Month 5', rate: 83 },
        { month: 'Month 6', rate: 81 },
    ];

    const getTrendIcon = (value) => {
        return value >= 0 ? <TrendingUp sx={{ color: 'success.main', fontSize: 20 }} /> : 
                           <TrendingDown sx={{ color: 'error.main', fontSize: 20 }} />;
    };

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Advanced Analytics</Typography>
                <FormControl sx={{ minWidth: 150 }}>
                    <InputLabel>Timeframe</InputLabel>
                    <Select
                        value={timeframe}
                        onChange={(e) => setTimeframe(e.target.value)}
                        label="Timeframe"
                    >
                        <MenuItem value="30days">Last 30 Days</MenuItem>
                        <MenuItem value="3months">Last 3 Months</MenuItem>
                        <MenuItem value="6months">Last 6 Months</MenuItem>
                        <MenuItem value="1year">Last Year</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            {/* KPI Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Box>
                                    <Typography color="textSecondary" gutterBottom>
                                        Revenue Growth
                                    </Typography>
                                    <Typography variant="h4">+23.5%</Typography>
                                    <Typography variant="caption" color="success.main">
                                        vs last period
                                    </Typography>
                                </Box>
                                {getTrendIcon(23.5)}
                            </Box>
                            <LinearProgress variant="determinate" value={75} sx={{ mt: 2 }} />
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Box>
                                    <Typography color="textSecondary" gutterBottom>
                                        Enrollment Rate
                                    </Typography>
                                    <Typography variant="h4">+18.2%</Typography>
                                    <Typography variant="caption" color="success.main">
                                        vs last period
                                    </Typography>
                                </Box>
                                {getTrendIcon(18.2)}
                            </Box>
                            <LinearProgress variant="determinate" value={65} sx={{ mt: 2 }} />
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Box>
                                    <Typography color="textSecondary" gutterBottom>
                                        Completion Rate
                                    </Typography>
                                    <Typography variant="h4">91%</Typography>
                                    <Typography variant="caption" color="success.main">
                                        +5% improvement
                                    </Typography>
                                </Box>
                                {getTrendIcon(5)}
                            </Box>
                            <LinearProgress variant="determinate" value={91} sx={{ mt: 2 }} />
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Box>
                                    <Typography color="textSecondary" gutterBottom>
                                        Student Satisfaction
                                    </Typography>
                                    <Typography variant="h4">4.8/5</Typography>
                                    <Typography variant="caption" color="success.main">
                                        +0.3 points
                                    </Typography>
                                </Box>
                                {getTrendIcon(0.3)}
                            </Box>
                            <LinearProgress variant="determinate" value={96} sx={{ mt: 2 }} />
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Charts */}
            <Grid container spacing={3}>
                <Grid item xs={12}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Performance Overview
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <ResponsiveContainer width="100%" height={400}>
                            <AreaChart data={performanceData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis yAxisId="left" />
                                <YAxis yAxisId="right" orientation="right" />
                                <Tooltip />
                                <Legend />
                                <Area yAxisId="left" type="monotone" dataKey="revenue" stackId="1" stroke="#1976d2" fill="#1976d2" fillOpacity={0.3} name="Revenue ($)" />
                                <Area yAxisId="right" type="monotone" dataKey="enrollments" stackId="2" stroke="#2e7d32" fill="#2e7d32" fillOpacity={0.3} name="Enrollments" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Student Retention
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={retentionData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis domain={[70, 100]} />
                                <Tooltip />
                                <Line type="monotone" dataKey="rate" stroke="#1976d2" strokeWidth={2} name="Retention Rate %" />
                            </LineChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Top Performing Courses
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <TableContainer>
                            <Table size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Course</TableCell>
                                        <TableCell align="right">Enrollments</TableCell>
                                        <TableCell align="right">Revenue</TableCell>
                                        <TableCell align="right">Rating</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {topCourses.map((course) => (
                                        <TableRow key={course.name}>
                                            <TableCell>{course.name}</TableCell>
                                            <TableCell align="right">{course.enrollments}</TableCell>
                                            <TableCell align="right">${(course.revenue / 1000).toFixed(0)}k</TableCell>
                                            <TableCell align="right">
                                                <Chip
                                                    label={course.rating}
                                                    size="small"
                                                    color="primary"
                                                    variant="outlined"
                                                />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Paper>
                </Grid>

                <Grid item xs={12}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Key Insights
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <Grid container spacing={2}>
                            <Grid item xs={12} md={4}>
                                <Box sx={{ p: 2, bgcolor: '#e3f2fd', borderRadius: 2 }}>
                                    <Typography variant="subtitle2" color="primary" gutterBottom>
                                        📈 Growth Opportunity
                                    </Typography>
                                    <Typography variant="body2">
                                        Data Science courses show 45% growth potential. Consider expanding this category.
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <Box sx={{ p: 2, bgcolor: '#e8f5e9', borderRadius: 2 }}>
                                    <Typography variant="subtitle2" color="success.main" gutterBottom>
                                        ✅ Best Performance
                                    </Typography>
                                    <Typography variant="body2">
                                        Python Programming has the highest enrollment rate with 78 students in Q2.
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <Box sx={{ p: 2, bgcolor: '#fff3e0', borderRadius: 2 }}>
                                    <Typography variant="subtitle2" color="warning.main" gutterBottom>
                                        ⚠️ Improvement Area
                                    </Typography>
                                    <Typography variant="body2">
                                        Course completion rate drops by 19% after month 3. Consider adding engagement activities.
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Analytics;