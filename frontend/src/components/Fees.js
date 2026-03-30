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
    TextField,
    Card,
    CardContent,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    InputAdornment,
} from '@mui/material';
import {
    Payment,
    Print,
    CheckCircle,
    Pending,
    Cancel,
} from '@mui/icons-material';

const Fees = () => {
    const [fees, setFees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [total, setTotal] = useState(0);
    const [openPaymentDialog, setOpenPaymentDialog] = useState(false);
    const [selectedFee, setSelectedFee] = useState(null);
    const [paymentData, setPaymentData] = useState({
        amount: '',
        paymentMethod: 'CASH',
        transactionId: '',
        paymentDate: new Date().toISOString().split('T')[0],
    });

    useEffect(() => {
        fetchFees();
    }, [page, rowsPerPage]);

    const fetchFees = async () => {
        try {
            setLoading(true);
            // Simulated fee data
            const mockFees = [
                {
                    id: 1,
                    studentId: 'STU001',
                    studentName: 'John Doe',
                    course: 'Python Programming',
                    totalFee: 15000,
                    paid: 5000,
                    due: 10000,
                    status: 'PARTIAL',
                    dueDate: '2024-04-15',
                },
                {
                    id: 2,
                    studentId: 'STU002',
                    studentName: 'Jane Smith',
                    course: 'Data Science',
                    totalFee: 500,
                    paid: 500,
                    due: 0,
                    status: 'PAID',
                    dueDate: '2024-03-01',
                },
                {
                    id: 3,
                    studentId: 'STU003',
                    studentName: 'Bob Johnson',
                    course: 'Web Development',
                    totalFee: 12000,
                    paid: 0,
                    due: 12000,
                    status: 'PENDING',
                    dueDate: '2024-03-30',
                },
            ];
            setFees(mockFees);
            setTotal(mockFees.length);
        } catch (err) {
            setError('Failed to fetch fee records');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenPayment = (fee) => {
        setSelectedFee(fee);
        setPaymentData({
            amount: fee.due,
            paymentMethod: 'CASH',
            transactionId: '',
            paymentDate: new Date().toISOString().split('T')[0],
        });
        setOpenPaymentDialog(true);
    };

    const handleClosePayment = () => {
        setOpenPaymentDialog(false);
        setSelectedFee(null);
    };

    const handlePaymentChange = (e) => {
        setPaymentData({
            ...paymentData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmitPayment = async () => {
        try {
            const updatedFees = fees.map(fee => {
                if (fee.id === selectedFee.id) {
                    const newPaid = fee.paid + parseFloat(paymentData.amount);
                    const newStatus = newPaid >= fee.totalFee ? 'PAID' : 'PARTIAL';
                    return {
                        ...fee,
                        paid: newPaid,
                        due: fee.totalFee - newPaid,
                        status: newStatus,
                    };
                }
                return fee;
            });
            setFees(updatedFees);
            handleClosePayment();
        } catch (err) {
            setError('Failed to process payment');
        }
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'PAID': return 'success';
            case 'PARTIAL': return 'warning';
            case 'PENDING': return 'error';
            default: return 'default';
        }
    };

    const getStatusIcon = (status) => {
        switch(status) {
            case 'PAID': return <CheckCircle />;
            case 'PARTIAL': return <Pending />;
            case 'PENDING': return <Cancel />;
            default: return null;
        }
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
                Fee Management
            </Typography>
            <Typography variant="body1" color="textSecondary" paragraph>
                Manage student fees, payments, and outstanding dues.
            </Typography>

            {/* Summary Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom>
                                Total Collected
                            </Typography>
                            <Typography variant="h4">
                                {formatCurrency(fees.reduce((sum, f) => sum + f.paid, 0))}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom>
                                Total Due
                            </Typography>
                            <Typography variant="h4" color="error">
                                {formatCurrency(fees.reduce((sum, f) => sum + f.due, 0))}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom>
                                Paid Students
                            </Typography>
                            <Typography variant="h4" color="success">
                                {fees.filter(f => f.status === 'PAID').length}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom>
                                Pending Payments
                            </Typography>
                            <Typography variant="h4" color="warning">
                                {fees.filter(f => f.status === 'PENDING').length}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Student ID</TableCell>
                            <TableCell>Student Name</TableCell>
                            <TableCell>Course</TableCell>
                            <TableCell>Total Fee</TableCell>
                            <TableCell>Paid</TableCell>
                            <TableCell>Due</TableCell>
                            <TableCell>Due Date</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="center">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={9} align="center">
                                    <CircularProgress />
                                </TableCell>
                            </TableRow>
                        ) : fees.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={9} align="center">
                                    No fee records found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            fees.map((fee) => (
                                <TableRow key={fee.id}>
                                    <TableCell>{fee.studentId}</TableCell>
                                    <TableCell>{fee.studentName}</TableCell>
                                    <TableCell>{fee.course}</TableCell>
                                    <TableCell>{formatCurrency(fee.totalFee)}</TableCell>
                                    <TableCell>{formatCurrency(fee.paid)}</TableCell>
                                    <TableCell>
                                        <Typography color={fee.due > 0 ? 'error' : 'success'}>
                                            {formatCurrency(fee.due)}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>{fee.dueDate}</TableCell>
                                    <TableCell>
                                        <Chip
                                            icon={getStatusIcon(fee.status)}
                                            label={fee.status}
                                            color={getStatusColor(fee.status)}
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            startIcon={<Payment />}
                                            onClick={() => handleOpenPayment(fee)}
                                            disabled={fee.due === 0}
                                        >
                                            Pay
                                        </Button>
                                        <IconButton
                                            size="small"
                                            title="Print Receipt"
                                            disabled={fee.paid === 0}
                                        >
                                            <Print />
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

            {/* Payment Dialog */}
            <Dialog open={openPaymentDialog} onClose={handleClosePayment} maxWidth="sm" fullWidth>
                <DialogTitle>Make Payment</DialogTitle>
                <DialogContent>
                    {selectedFee && (
                        <Grid container spacing={2} sx={{ mt: 1 }}>
                            <Grid item xs={12}>
                                <Typography variant="subtitle2">Student: {selectedFee.studentName}</Typography>
                                <Typography variant="subtitle2">Course: {selectedFee.course}</Typography>
                                <Typography variant="subtitle2">Total Due: {formatCurrency(selectedFee.due)}</Typography>
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Payment Amount"
                                    name="amount"
                                    type="number"
                                    value={paymentData.amount}
                                    onChange={handlePaymentChange}
                                    InputProps={{
                                        startAdornment: <InputAdornment position="start">$</InputAdornment>,
                                    }}
                                    required
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <FormControl fullWidth>
                                    <InputLabel>Payment Method</InputLabel>
                                    <Select
                                        name="paymentMethod"
                                        value={paymentData.paymentMethod}
                                        onChange={handlePaymentChange}
                                        label="Payment Method"
                                    >
                                        <MenuItem value="CASH">Cash</MenuItem>
                                        <MenuItem value="CARD">Credit/Debit Card</MenuItem>
                                        <MenuItem value="BANK_TRANSFER">Bank Transfer</MenuItem>
                                        <MenuItem value="CHECK">Check</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Transaction ID (Optional)"
                                    name="transactionId"
                                    value={paymentData.transactionId}
                                    onChange={handlePaymentChange}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Payment Date"
                                    name="paymentDate"
                                    type="date"
                                    value={paymentData.paymentDate}
                                    onChange={handlePaymentChange}
                                    InputLabelProps={{ shrink: true }}
                                />
                            </Grid>
                        </Grid>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClosePayment}>Cancel</Button>
                    <Button onClick={handleSubmitPayment} variant="contained">
                        Process Payment
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Fees;