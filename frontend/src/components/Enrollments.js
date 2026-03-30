import React, { useState, useEffect } from 'react';
import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    Button,
    IconButton,
    Chip,
    Box,
    Typography,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Alert,
    CircularProgress,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    TextField,
} from '@mui/material';
import {
    Add,
    Delete,
    School,
    Person,
} from '@mui/icons-material';
import { courseAPI } from '../services/api';

const Enrollments = () => {
    const [enrollments, setEnrollments] = useState([]);
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [total, setTotal] = useState(0);
    const [openDialog, setOpenDialog] = useState(false);
    const [formData, setFormData] = useState({
        studentId: '',
        courseId: '',
        enrollmentDate: new Date().toISOString().split('T')[0],
        status: 'ENROLLED',
    });

    useEffect(() => {
        fetchEnrollments();
        fetchStudents();
        fetchCourses();
    }, [page, rowsPerPage]);

    const fetchEnrollments = async () => {
        try {
            setLoading(true);
            // Simulated data
            const mockEnrollments = [
                {
                    id: 1,
                    enrollmentId: 'ENR001',
                    student: { id: 1, name: 'John Doe', studentId: 'STU001' },
                    course: { id: 1, course_name: 'Python Programming', course_id: 'CRS00021' },
                    enrollmentDate: '2024-01-15',
                    status: 'ENROLLED',
                    fee: 15000,
                },
                {
                    id: 2,
                    enrollmentId: 'ENR002',
                    student: { id: 2, name: 'Jane Smith', studentId: 'STU002' },
                    course: { id: 2, course_name: 'Data Science', course_id: 'CRS00022' },
                    enrollmentDate: '2024-02-01',
                    status: 'COMPLETED',
                    fee: 500,
                },
            ];
            setEnrollments(mockEnrollments);
            setTotal(mockEnrollments.length);
        } catch (err) {
            setError('Failed to fetch enrollments');
        } finally {
            setLoading(false);
        }
    };

    const fetchStudents = async () => {
        try {
            // Simulated students
            setStudents([
                { id: 1, name: 'John Doe', studentId: 'STU001' },
                { id: 2, name: 'Jane Smith', studentId: 'STU002' },
                { id: 3, name: 'Bob Johnson', studentId: 'STU003' },
            ]);
        } catch (err) {
            console.error('Error fetching students:', err);
        }
    };

    const fetchCourses = async () => {
        try {
            const response = await courseAPI.getCourses();
            const coursesData = response.data.results || response.data;
            setCourses(coursesData);
        } catch (err) {
            console.error('Error fetching courses:', err);
        }
    };

    const handleOpenDialog = () => {
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setFormData({
            studentId: '',
            courseId: '',
            enrollmentDate: new Date().toISOString().split('T')[0],
            status: 'ENROLLED',
        });
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async () => {
        try {
            const student = students.find(s => s.id === parseInt(formData.studentId));
            const course = courses.find(c => c.id === formData.courseId);
            
            const newEnrollment = {
                id: enrollments.length + 1,
                enrollmentId: `ENR${String(enrollments.length + 1).padStart(3, '0')}`,
                student: student,
                course: course,
                enrollmentDate: formData.enrollmentDate,
                status: formData.status,
                fee: course?.course_fee || 0,
            };
            
            setEnrollments([...enrollments, newEnrollment]);
            handleCloseDialog();
        } catch (err) {
            setError('Failed to create enrollment');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to cancel this enrollment?')) {
            setEnrollments(enrollments.filter(e => e.id !== id));
        }
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'ENROLLED': return 'primary';
            case 'COMPLETED': return 'success';
            case 'DROPPED': return 'error';
            default: return 'default';
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Enrollment Management</Typography>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={handleOpenDialog}
                >
                    New Enrollment
                </Button>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Enrollment ID</TableCell>
                            <TableCell>Student</TableCell>
                            <TableCell>Course</TableCell>
                            <TableCell>Enrollment Date</TableCell>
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
                        ) : enrollments.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} align="center">
                                    No enrollments found. Click "New Enrollment" to create one.
                                </TableCell>
                            </TableRow>
                        ) : (
                            enrollments.map((enrollment) => (
                                <TableRow key={enrollment.id}>
                                    <TableCell>{enrollment.enrollmentId}</TableCell>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <Person fontSize="small" />
                                            {enrollment.student.name} ({enrollment.student.studentId})
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <School fontSize="small" />
                                            {enrollment.course.course_name}
                                        </Box>
                                    </TableCell>
                                    <TableCell>{enrollment.enrollmentDate}</TableCell>
                                    <TableCell>${enrollment.fee}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={enrollment.status}
                                            color={getStatusColor(enrollment.status)}
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <IconButton
                                            size="small"
                                            onClick={() => handleDelete(enrollment.id)}
                                            title="Cancel Enrollment"
                                            color="error"
                                        >
                                            <Delete />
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

            {/* New Enrollment Dialog */}
            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
                <DialogTitle>New Enrollment</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <FormControl fullWidth required>
                                <InputLabel>Student</InputLabel>
                                <Select
                                    name="studentId"
                                    value={formData.studentId}
                                    onChange={handleInputChange}
                                    label="Student"
                                >
                                    {students.map((student) => (
                                        <MenuItem key={student.id} value={student.id}>
                                            {student.name} ({student.studentId})
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <FormControl fullWidth required>
                                <InputLabel>Course</InputLabel>
                                <Select
                                    name="courseId"
                                    value={formData.courseId}
                                    onChange={handleInputChange}
                                    label="Course"
                                >
                                    {courses.map((course) => (
                                        <MenuItem key={course.id} value={course.id}>
                                            {course.course_name} - {course.currency_code} {course.course_fee}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Enrollment Date"
                                name="enrollmentDate"
                                type="date"
                                value={formData.enrollmentDate}
                                onChange={handleInputChange}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <InputLabel>Status</InputLabel>
                                <Select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleInputChange}
                                    label="Status"
                                >
                                    <MenuItem value="ENROLLED">Enrolled</MenuItem>
                                    <MenuItem value="COMPLETED">Completed</MenuItem>
                                    <MenuItem value="DROPPED">Dropped</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Cancel</Button>
                    <Button onClick={handleSubmit} variant="contained">
                        Enroll Student
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Enrollments;