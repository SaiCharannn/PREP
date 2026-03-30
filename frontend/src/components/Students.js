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
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Alert,
    InputAdornment,
    CircularProgress,
    Avatar,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from '@mui/material';
import {
    Edit,
    Delete,
    Search,
    Add,
} from '@mui/icons-material';
import { courseAPI } from '../services/api';

const Students = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        course: '',
        enrollmentDate: new Date().toISOString().split('T')[0],
        status: 'ACTIVE',
    });
    const [courses, setCourses] = useState([]);

    const fetchStudents = useCallback(async () => {
        try {
            setLoading(true);
            // Simulated data - replace with actual API call
            const mockStudents = [
                {
                    id: 1,
                    studentId: 'STU001',
                    name: 'John Doe',
                    email: 'john@example.com',
                    phone: '+1234567890',
                    course: 'Python Programming',
                    enrollmentDate: '2024-01-15',
                    status: 'ACTIVE',
                },
                {
                    id: 2,
                    studentId: 'STU002',
                    name: 'Jane Smith',
                    email: 'jane@example.com',
                    phone: '+1234567891',
                    course: 'Data Science',
                    enrollmentDate: '2024-02-01',
                    status: 'ACTIVE',
                },
                {
                    id: 3,
                    studentId: 'STU003',
                    name: 'Bob Johnson',
                    email: 'bob@example.com',
                    phone: '+1234567892',
                    course: 'Web Development',
                    enrollmentDate: '2024-01-20',
                    status: 'INACTIVE',
                },
            ];
            
            setStudents(mockStudents);
            setTotal(mockStudents.length);
        } catch (err) {
            setError('Failed to fetch students');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchStudents();
        fetchCourses();
    }, [fetchStudents, page, rowsPerPage, search]);

    const fetchCourses = async () => {
        try {
            const response = await courseAPI.getCourses();
            const coursesData = response.data.results || response.data;
            setCourses(coursesData);
        } catch (err) {
            console.error('Error fetching courses:', err);
        }
    };

    const handleOpenDialog = (student = null) => {
        if (student) {
            setEditingStudent(student);
            setFormData({
                name: student.name,
                email: student.email,
                phone: student.phone,
                course: student.course,
                enrollmentDate: student.enrollmentDate,
                status: student.status,
            });
        } else {
            setEditingStudent(null);
            setFormData({
                name: '',
                email: '',
                phone: '',
                course: '',
                enrollmentDate: new Date().toISOString().split('T')[0],
                status: 'ACTIVE',
            });
        }
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setEditingStudent(null);
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async () => {
        try {
            if (editingStudent) {
                // Update student
                setStudents(students.map(s => 
                    s.id === editingStudent.id ? { ...s, ...formData } : s
                ));
            } else {
                // Create new student
                const newStudent = {
                    id: students.length + 1,
                    studentId: `STU${String(students.length + 1).padStart(3, '0')}`,
                    ...formData,
                };
                setStudents([...students, newStudent]);
            }
            handleCloseDialog();
        } catch (err) {
            setError('Failed to save student');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            setStudents(students.filter(s => s.id !== id));
        }
    };

    const getStatusColor = (status) => {
        return status === 'ACTIVE' ? 'success' : 'default';
    };

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Student Management</Typography>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => handleOpenDialog()}
                >
                    Add Student
                </Button>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Paper sx={{ mb: 2, p: 2 }}>
                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Search by name, email, or student ID..."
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
                            <TableCell>Student ID</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Phone</TableCell>
                            <TableCell>Course</TableCell>
                            <TableCell>Enrollment Date</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="center">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={8} align="center">
                                    <CircularProgress />
                                </TableCell>
                            </TableRow>
                        ) : students.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={8} align="center">
                                    No students found. Click "Add Student" to create one.
                                </TableCell>
                            </TableRow>
                        ) : (
                            students.map((student) => (
                                <TableRow key={student.id}>
                                    <TableCell>{student.studentId}</TableCell>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <Avatar sx={{ width: 32, height: 32 }}>
                                                {student.name.charAt(0)}
                                            </Avatar>
                                            {student.name}
                                        </Box>
                                    </TableCell>
                                    <TableCell>{student.email}</TableCell>
                                    <TableCell>{student.phone}</TableCell>
                                    <TableCell>{student.course}</TableCell>
                                    <TableCell>{student.enrollmentDate}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={student.status}
                                            color={getStatusColor(student.status)}
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <IconButton
                                            size="small"
                                            onClick={() => handleOpenDialog(student)}
                                            title="Edit"
                                        >
                                            <Edit />
                                        </IconButton>
                                        <IconButton
                                            size="small"
                                            onClick={() => handleDelete(student.id)}
                                            title="Delete"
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

            {/* Add/Edit Student Dialog */}
            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
                <DialogTitle>
                    {editingStudent ? 'Edit Student' : 'Add New Student'}
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Full Name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Phone Number"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <FormControl fullWidth required>
                                <InputLabel>Course</InputLabel>
                                <Select
                                    name="course"
                                    value={formData.course}
                                    onChange={handleInputChange}
                                    label="Course"
                                >
                                    {courses.map((course) => (
                                        <MenuItem key={course.id} value={course.course_name}>
                                            {course.course_name}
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
                                    <MenuItem value="ACTIVE">Active</MenuItem>
                                    <MenuItem value="INACTIVE">Inactive</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Cancel</Button>
                    <Button onClick={handleSubmit} variant="contained">
                        {editingStudent ? 'Update' : 'Create'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Students;