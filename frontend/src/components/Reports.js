import React, { useState } from 'react';
import {
    Paper,
    Grid,
    Card,
    CardContent,
    Typography,
    Button,
    Box,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    TextField,
    Divider,
} from '@mui/material';
import {
    PictureAsPdf,
    TableChart,
    School,
    People,
    AttachMoney,
    TrendingUp,
} from '@mui/icons-material';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
} from 'recharts';

const Reports = () => {
    const [reportType, setReportType] = useState('courses');
    const [dateRange, setDateRange] = useState({
        start: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0],
        end: new Date().toISOString().split('T')[0],
    });
    const [generating, setGenerating] = useState(false);

    // Sample data for charts
    const courseEnrollmentData = [
        { name: 'Python Programming', enrollments: 45, revenue: 675000 },
        { name: 'Data Science', enrollments: 38, revenue: 19000 },
        { name: 'Web Development', enrollments: 52, revenue: 624000 },
        { name: 'Machine Learning', enrollments: 29, revenue: 725000 },
        { name: 'React Development', enrollments: 41, revenue: 410000 },
    ];

    const monthlyRevenueData = [
        { month: 'Jan', revenue: 125000, students: 12 },
        { month: 'Feb', revenue: 148000, students: 15 },
        { month: 'Mar', revenue: 162000, students: 18 },
        { month: 'Apr', revenue: 189000, students: 22 },
        { month: 'May', revenue: 210000, students: 25 },
        { month: 'Jun', revenue: 235000, students: 28 },
    ];

    const categoryData = [
        { name: 'Programming', value: 45, color: '#1976d2' },
        { name: 'Data Science', value: 30, color: '#2e7d32' },
        { name: 'Web Development', value: 25, color: '#ed6c02' },
    ];

    const generateReport = () => {
        setGenerating(true);
        setTimeout(() => {
            setGenerating(false);
        }, 1500);
    };

    const exportCSV = () => {
        const headers = ['Course Name', 'Enrollments', 'Revenue'];
        const rows = courseEnrollmentData.map(item => [item.name, item.enrollments, item.revenue]);
        const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${reportType}_report.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
    };

    const exportPDF = () => {
        alert('PDF export would be implemented with a PDF library');
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
                Reports & Analytics
            </Typography>
            <Typography variant="body1" color="textSecondary" paragraph>
                Generate comprehensive reports and analyze course performance.
            </Typography>

            {/* Report Controls */}
            <Paper sx={{ p: 3, mb: 4 }}>
                <Grid container spacing={3} alignItems="flex-end">
                    <Grid item xs={12} sm={3}>
                        <FormControl fullWidth>
                            <InputLabel>Report Type</InputLabel>
                            <Select
                                value={reportType}
                                onChange={(e) => setReportType(e.target.value)}
                                label="Report Type"
                            >
                                <MenuItem value="courses">Course Enrollment Report</MenuItem>
                                <MenuItem value="revenue">Revenue Report</MenuItem>
                                <MenuItem value="students">Student Performance</MenuItem>
                                <MenuItem value="attendance">Attendance Report</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={3}>
                        <TextField
                            fullWidth
                            label="Start Date"
                            type="date"
                            value={dateRange.start}
                            onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={3}>
                        <TextField
                            fullWidth
                            label="End Date"
                            type="date"
                            value={dateRange.end}
                            onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={3}>
                        <Button
                            fullWidth
                            variant="contained"
                            onClick={generateReport}
                            disabled={generating}
                        >
                            {generating ? 'Generating...' : 'Generate Report'}
                        </Button>
                    </Grid>
                </Grid>
            </Paper>

            {/* Summary Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <School color="primary" sx={{ mr: 1 }} />
                                <Typography color="textSecondary">Total Courses</Typography>
                            </Box>
                            <Typography variant="h4">10</Typography>
                            <Typography variant="caption" color="success.main">+2 this month</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <People color="secondary" sx={{ mr: 1 }} />
                                <Typography color="textSecondary">Total Students</Typography>
                            </Box>
                            <Typography variant="h4">1,250</Typography>
                            <Typography variant="caption" color="success.main">+18% growth</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <AttachMoney color="success" sx={{ mr: 1 }} />
                                <Typography color="textSecondary">Total Revenue</Typography>
                            </Box>
                            <Typography variant="h4">$2.1M</Typography>
                            <Typography variant="caption" color="success.main">+23% vs last year</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <TrendingUp color="info" sx={{ mr: 1 }} />
                                <Typography color="textSecondary">Completion Rate</Typography>
                            </Box>
                            <Typography variant="h4">87%</Typography>
                            <Typography variant="caption" color="success.main">+5% improvement</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Charts */}
            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Course Enrollment Trends
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <ResponsiveContainer width="100%" height={400}>
                            <BarChart data={courseEnrollmentData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis yAxisId="left" />
                                <YAxis yAxisId="right" orientation="right" />
                                <Tooltip />
                                <Legend />
                                <Bar yAxisId="left" dataKey="enrollments" fill="#1976d2" name="Enrollments" />
                                <Bar yAxisId="right" dataKey="revenue" fill="#2e7d32" name="Revenue ($)" />
                            </BarChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Course Categories
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={(entry) => `${entry.name}: ${entry.value}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                <Grid item xs={12}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Monthly Revenue & Enrollment
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <ResponsiveContainer width="100%" height={400}>
                            <LineChart data={monthlyRevenueData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis yAxisId="left" />
                                <YAxis yAxisId="right" orientation="right" />
                                <Tooltip />
                                <Legend />
                                <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#1976d2" name="Revenue ($)" />
                                <Line yAxisId="right" type="monotone" dataKey="students" stroke="#2e7d32" name="Students" />
                            </LineChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>
            </Grid>

            {/* Export Options */}
            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                <Button
                    variant="outlined"
                    startIcon={<TableChart />}
                    onClick={exportCSV}
                >
                    Export CSV
                </Button>
                <Button
                    variant="outlined"
                    startIcon={<PictureAsPdf />}
                    onClick={exportPDF}
                >
                    Export PDF
                </Button>
            </Box>
        </Box>
    );
};

export default Reports;