import React, { useState, useEffect, useCallback } from 'react'; // Add useCallback
import {
    Paper,
    TextField,
    Button,
    Grid,
    MenuItem,
    Typography,
    Box,
    Alert,
    CircularProgress,
} from '@mui/material';
import { Save, Cancel, Refresh } from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom'; // Add this import
import { numberingAPI } from '../services/api';

const validationSchema = Yup.object({
    course_name: Yup.string()
        .required('Course name is required')
        .min(3, 'Minimum 3 characters')
        .max(200, 'Maximum 200 characters'),
    course_short_name: Yup.string()
        .required('Short name is required')
        .max(50, 'Maximum 50 characters'),
    course_category: Yup.string()
        .required('Category is required'),
    course_duration: Yup.number()
        .required('Duration is required')
        .positive('Must be positive')
        .integer('Must be integer'),
    duration_unit: Yup.string()
        .required('Duration unit is required'),
    course_fee: Yup.number()
        .required('Fee is required')
        .min(0, 'Fee cannot be negative'),
    currency_code: Yup.string()
        .required('Currency is required'),
    course_status: Yup.string()
        .required('Status is required'),
});

const durationUnits = [
    { value: 'DAY', label: 'Days' },
    { value: 'WEEK', label: 'Weeks' },
    { value: 'MONTH', label: 'Months' },
];

const currencies = [
    { code: 'INR', name: 'Indian Rupee' },
    { code: 'USD', name: 'US Dollar' },
    { code: 'EUR', name: 'Euro' },
    { code: 'GBP', name: 'British Pound' },
];

const statuses = [
    { value: 'ACTIVE', label: 'Active' },
    { value: 'INACTIVE', label: 'Inactive' },
];

const CourseForm = ({ initialValues, onSubmit, isEdit = false }) => {
    const navigate = useNavigate(); // Add this
    const [generatedId, setGeneratedId] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Define generateCourseId with useCallback
    const generateCourseId = useCallback(async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('access_token');
            if (!token && !isEdit) {
                navigate('/login');
                return;
            }
            const response = await numberingAPI.getNextNumber('course');
            setGeneratedId(response.data.nextNumber);
        } catch (err) {
            console.error('Generate ID error:', err);
            setError('Failed to generate course ID. Please make sure you are logged in.');
            if (err.response?.status === 401) {
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    }, [isEdit, navigate]); // Add dependencies

    useEffect(() => {
        // Check if user is authenticated
        const token = localStorage.getItem('access_token');
        if (!token && !isEdit) {
            navigate('/login');
        }
        
        if (!isEdit) {
            generateCourseId();
        }
    }, [isEdit, navigate, generateCourseId]); // Add generateCourseId to dependencies

    const defaultValues = initialValues || {
        course_name: '',
        course_short_name: '',
        course_category: '',
        course_duration: 1,
        duration_unit: 'MONTH',
        course_fee: 0,
        currency_code: 'INR',
        course_status: 'ACTIVE',
    };

    return (
        <Paper elevation={3} sx={{ p: 4, maxWidth: 800, mx: 'auto', mt: 4 }}>
            <Typography variant="h5" gutterBottom>
                {isEdit ? 'Edit Course' : 'Create New Course'}
            </Typography>
            
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            
            {!isEdit && (
                <Box sx={{ mb: 3, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                    <Typography variant="body2" color="textSecondary">
                        Course ID (Auto Generated)
                    </Typography>
                    <Typography variant="h6">
                        {loading ? <CircularProgress size={24} /> : generatedId || 'Generating...'}
                    </Typography>
                    <Button
                        size="small"
                        startIcon={<Refresh />}
                        onClick={generateCourseId}
                        disabled={loading}
                    >
                        Generate New
                    </Button>
                </Box>
            )}
            
            <Formik
                initialValues={defaultValues}
                validationSchema={validationSchema}
                onSubmit={async (values, { setSubmitting }) => {
                    try {
                        const submitData = isEdit ? values : { ...values, course_id: generatedId };
                        await onSubmit(submitData);
                    } catch (err) {
                        setError(err.response?.data?.message || 'An error occurred');
                    } finally {
                        setSubmitting(false);
                    }
                }}
            >
                {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
                    <Form>
                        <Grid container spacing={3}>
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    name="course_name"
                                    label="Course Name"
                                    value={values.course_name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={touched.course_name && Boolean(errors.course_name)}
                                    helperText={touched.course_name && errors.course_name}
                                />
                            </Grid>
                            
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    name="course_short_name"
                                    label="Short Name"
                                    value={values.course_short_name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={touched.course_short_name && Boolean(errors.course_short_name)}
                                    helperText={touched.course_short_name && errors.course_short_name}
                                />
                            </Grid>
                            
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    name="course_category"
                                    label="Category"
                                    value={values.course_category}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={touched.course_category && Boolean(errors.course_category)}
                                    helperText={touched.course_category && errors.course_category}
                                />
                            </Grid>
                            
                            <Grid item xs={12} sm={6}>
                                <Grid container spacing={2}>
                                    <Grid item xs={6}>
                                        <TextField
                                            fullWidth
                                            type="number"
                                            name="course_duration"
                                            label="Duration"
                                            value={values.course_duration}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            error={touched.course_duration && Boolean(errors.course_duration)}
                                            helperText={touched.course_duration && errors.course_duration}
                                        />
                                    </Grid>
                                    <Grid item xs={6}>
                                        <TextField
                                            fullWidth
                                            select
                                            name="duration_unit"
                                            label="Unit"
                                            value={values.duration_unit}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                        >
                                            {durationUnits.map(unit => (
                                                <MenuItem key={unit.value} value={unit.value}>
                                                    {unit.label}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    </Grid>
                                </Grid>
                            </Grid>
                            
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    type="number"
                                    name="course_fee"
                                    label="Course Fee"
                                    value={values.course_fee}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={touched.course_fee && Boolean(errors.course_fee)}
                                    helperText={touched.course_fee && errors.course_fee}
                                />
                            </Grid>
                            
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    select
                                    name="currency_code"
                                    label="Currency"
                                    value={values.currency_code}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                >
                                    {currencies.map(currency => (
                                        <MenuItem key={currency.code} value={currency.code}>
                                            {currency.code} - {currency.name}
                                        </MenuItem>
                                    ))}
                                </TextField>
                            </Grid>
                            
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    select
                                    name="course_status"
                                    label="Status"
                                    value={values.course_status}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                >
                                    {statuses.map(status => (
                                        <MenuItem key={status.value} value={status.value}>
                                            {status.label}
                                        </MenuItem>
                                    ))}
                                </TextField>
                            </Grid>
                        </Grid>
                        
                        <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
                            <Button
                                type="submit"
                                variant="contained"
                                startIcon={<Save />}
                                disabled={isSubmitting}
                            >
                                {isEdit ? 'Update' : 'Create'}
                            </Button>
                            <Button
                                type="button"
                                variant="outlined"
                                startIcon={<Cancel />}
                                onClick={() => navigate('/courses')}
                            >
                                Cancel
                            </Button>
                        </Box>
                    </Form>
                )}
            </Formik>
        </Paper>
    );
};

export default CourseForm;