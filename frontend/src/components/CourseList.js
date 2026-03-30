import React, { useState, useEffect, useCallback } from 'react';
import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    TextField,
    Button,
    IconButton,
    Chip,
    Box,
    Typography,
    Menu,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Alert,
    InputAdornment,
    CircularProgress,
} from '@mui/material';
import {
    Edit,
    MoreVert,
    Search,
    Add,
    Download,
    Visibility,
    Logout,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { courseAPI, authAPI } from '../services/api';

const CourseList = () => {
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState('');
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [statusDialogOpen, setStatusDialogOpen] = useState(false);
    const [newStatus, setNewStatus] = useState('');

    const fetchCourses = useCallback(async () => {
        try {
            setLoading(true);
            setError('');
            
            const token = localStorage.getItem('access_token');
            if (!token) {
                navigate('/login');
                return;
            }
            
            const response = await courseAPI.getCourses({
                page: page + 1,
                page_size: rowsPerPage,
                search: search || undefined,
            });
            
            console.log('API Response:', response.data);
            
            // Handle different response formats
            let coursesData = [];
            let totalCount = 0;
            
            if (response.data && response.data.results) {
                coursesData = response.data.results;
                totalCount = response.data.count;
            } else if (Array.isArray(response.data)) {
                coursesData = response.data;
                totalCount = response.data.length;
            } else if (response.data && response.data.data) {
                coursesData = response.data.data;
                totalCount = response.data.total || response.data.data.length;
            } else {
                coursesData = response.data || [];
                totalCount = coursesData.length;
            }
            
            setCourses(coursesData);
            setTotal(totalCount);
        } catch (err) {
            console.error('Fetch courses error:', err);
            if (err.response?.status === 401) {
                navigate('/login');
            } else {
                setError(err.response?.data?.message || err.message || 'Failed to fetch courses');
            }
        } finally {
            setLoading(false);
        }
    }, [page, rowsPerPage, search, navigate]);

    useEffect(() => {
        fetchCourses();
    }, [fetchCourses]);

    const handleStatusChange = async () => {
        try {
            await courseAPI.updateStatus(selectedCourse.id, newStatus);
            fetchCourses();
            setStatusDialogOpen(false);
            setAnchorEl(null);
        } catch (err) {
            setError('Failed to update status');
        }
    };

    const handleExport = async () => {
        try {
            const response = await courseAPI.exportCourses();
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'courses.csv');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (err) {
            setError('Failed to export courses');
        }
    };

    const handleLogout = () => {
        authAPI.logout();
    };

    const getStatusColor = (status) => {
        return status === 'ACTIVE' ? 'success' : 'default';
    };

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Course Management</Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate('/courses/new')}
                    >
                        New Course
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Download />}
                        onClick={handleExport}
                    >
                        Export
                    </Button>
                    <Button
                        variant="outlined"
                        color="error"
                        startIcon={<Logout />}
                        onClick={handleLogout}
                    >
                        Logout
                    </Button>
                </Box>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Paper sx={{ mb: 2, p: 2 }}>
                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Search by course name, ID, or short name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search />
                            </InputAdornment>
                        ),
                    }}
                />
            </Paper>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Course ID</TableCell>
                            <TableCell>Course Name</TableCell>
                            <TableCell>Category</TableCell>
                            <TableCell>Duration</TableCell>
                            <TableCell>Fee</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="center">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={7} align="center">
                                    <CircularProgress />
                                </TableCell>
                            </TableRow>
                        ) : courses.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} align="center">
                                    No courses found. Click "New Course" to create one.
                                </TableCell>
                            </TableRow>
                        ) : (
                            courses.map((course) => (
                                <TableRow key={course.id}>
                                    <TableCell>{course.course_id}</TableCell>
                                    <TableCell>
                                        <Box>
                                            <Typography variant="body1">
                                                {course.course_name}
                                            </Typography>
                                            <Typography variant="caption" color="textSecondary">
                                                {course.course_short_name}
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                    <TableCell>{course.course_category}</TableCell>
                                    <TableCell>
                                        {course.course_duration} {course.duration_unit?.toLowerCase()}
                                    </TableCell>
                                    <TableCell>
                                        {course.currency_code} {course.course_fee}
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={course.course_status}
                                            color={getStatusColor(course.course_status)}
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <IconButton
                                            size="small"
                                            onClick={() => navigate(`/courses/${course.id}`)}
                                            title="View Details"
                                        >
                                            <Visibility />
                                        </IconButton>
                                        <IconButton
                                            size="small"
                                            onClick={() => navigate(`/courses/edit/${course.id}`)}
                                            title="Edit Course"
                                        >
                                            <Edit />
                                        </IconButton>
                                        <IconButton
                                            size="small"
                                            onClick={(e) => {
                                                setAnchorEl(e.currentTarget);
                                                setSelectedCourse(course);
                                            }}
                                            title="More Options"
                                        >
                                            <MoreVert />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
                <TablePagination
                    rowsPerPageOptions={[5, 10, 25]}
                    component="div"
                    count={total}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={(e, newPage) => setPage(newPage)}
                    onRowsPerPageChange={(e) => {
                        setRowsPerPage(parseInt(e.target.value, 10));
                        setPage(0);
                    }}
                />
            </TableContainer>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
            >
                <MenuItem
                    onClick={() => {
                        setAnchorEl(null);
                        setNewStatus(selectedCourse?.course_status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE');
                        setStatusDialogOpen(true);
                    }}
                >
                    {selectedCourse?.course_status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                </MenuItem>
            </Menu>

            <Dialog open={statusDialogOpen} onClose={() => setStatusDialogOpen(false)}>
                <DialogTitle>Change Course Status</DialogTitle>
                <DialogContent>
                    Are you sure you want to {newStatus === 'ACTIVE' ? 'activate' : 'deactivate'} 
                    course "{selectedCourse?.course_name}"?
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setStatusDialogOpen(false)}>Cancel</Button>
                    <Button onClick={handleStatusChange} variant="contained">
                        Confirm
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default CourseList;