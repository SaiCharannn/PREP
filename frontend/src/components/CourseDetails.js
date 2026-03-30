import React, { useState, useEffect, useCallback } from 'react';
import {
    Paper,
    Grid,
    Typography,
    Box,
    Chip,
    Button,
    Divider,
    Card,
    CardContent,
    CircularProgress,
    Alert,
    Tabs,
    Tab,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material';
import { Edit, ArrowBack } from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { courseAPI } from '../services/api';

const CourseDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [auditLogs, setAuditLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [tabValue, setTabValue] = useState(0);

    const fetchCourseDetails = useCallback(async () => {
        try {
            setLoading(true);
            const [courseRes, auditRes] = await Promise.all([
                courseAPI.getCourse(id),
                courseAPI.getAuditLog(id),
            ]);
            setCourse(courseRes.data);
            setAuditLogs(auditRes.data);
        } catch (err) {
            setError('Failed to fetch course details');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [id]); // Add id as dependency

    useEffect(() => {
        fetchCourseDetails();
    }, [fetchCourseDetails]); // Now fetchCourseDetails is a dependency

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Box p={3}>
                <Alert severity="error">{error}</Alert>
            </Box>
        );
    }

    if (!course) {
        return (
            <Box p={3}>
                <Alert severity="warning">Course not found</Alert>
            </Box>
        );
    }

    return (
        <Box sx={{ p: 3 }}>
            <Button
                startIcon={<ArrowBack />}
                onClick={() => navigate('/courses')}
                sx={{ mb: 2 }}
            >
                Back to List
            </Button>

            <Paper sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                    <Typography variant="h4">{course.course_name}</Typography>
                    <Button
                        variant="outlined"
                        startIcon={<Edit />}
                        onClick={() => navigate(`/courses/edit/${id}`)}
                    >
                        Edit Course
                    </Button>
                </Box>

                <Divider sx={{ mb: 3 }} />

                <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Basic Information
                                </Typography>
                                <Grid container spacing={2}>
                                    <Grid item xs={6}>
                                        <Typography variant="caption" color="textSecondary">
                                            Course ID
                                        </Typography>
                                        <Typography variant="body1">
                                            {course.course_id}
                                        </Typography>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <Typography variant="caption" color="textSecondary">
                                            Short Name
                                        </Typography>
                                        <Typography variant="body1">
                                            {course.course_short_name}
                                        </Typography>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Typography variant="caption" color="textSecondary">
                                            Category
                                        </Typography>
                                        <Typography variant="body1">
                                            {course.course_category}
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Course Details
                                </Typography>
                                <Grid container spacing={2}>
                                    <Grid item xs={6}>
                                        <Typography variant="caption" color="textSecondary">
                                            Duration
                                        </Typography>
                                        <Typography variant="body1">
                                            {course.course_duration} {course.duration_unit.toLowerCase()}
                                        </Typography>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <Typography variant="caption" color="textSecondary">
                                            Fee
                                        </Typography>
                                        <Typography variant="body1">
                                            {course.currency_code} {course.course_fee}
                                        </Typography>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <Typography variant="caption" color="textSecondary">
                                            Status
                                        </Typography>
                                        <Chip
                                            label={course.course_status}
                                            color={course.course_status === 'ACTIVE' ? 'success' : 'default'}
                                            size="small"
                                        />
                                    </Grid>
                                    <Grid item xs={6}>
                                        <Typography variant="caption" color="textSecondary">
                                            Created
                                        </Typography>
                                        <Typography variant="body2">
                                            {new Date(course.created_at).toLocaleDateString()}
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                <Box sx={{ mt: 4 }}>
                    <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
                        <Tab label="Audit Log" />
                    </Tabs>

                    {tabValue === 0 && (
                        <TableContainer sx={{ mt: 2 }}>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Timestamp</TableCell>
                                        <TableCell>Action</TableCell>
                                        <TableCell>User</TableCell>
                                        <TableCell>Changes</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {auditLogs.map((log, index) => (
                                        <TableRow key={index}>
                                            <TableCell>
                                                {new Date(log.timestamp).toLocaleString()}
                                            </TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={log.action}
                                                    size="small"
                                                    color={
                                                        log.action === 'CREATE' ? 'success' :
                                                        log.action === 'UPDATE' ? 'info' :
                                                        log.action === 'STATUS_CHANGE' ? 'warning' : 'default'
                                                    }
                                                />
                                            </TableCell>
                                            <TableCell>{log.user}</TableCell>
                                            <TableCell>
                                                {log.action === 'UPDATE' && (
                                                    <Typography variant="caption">
                                                        Updated fields: {Object.keys(log.new_value || {}).join(', ')}
                                                    </Typography>
                                                )}
                                                {log.action === 'STATUS_CHANGE' && (
                                                    <Typography variant="caption">
                                                        Status changed from {log.old_value?.course_status} to {log.new_value?.course_status}
                                                    </Typography>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    )}
                </Box>
            </Paper>
        </Box>
    );
};

export default CourseDetails;