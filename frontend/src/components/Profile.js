import React from 'react';
import { Box, Typography, Paper, Avatar, Grid, TextField, Button } from '@mui/material';
import { Person } from '@mui/icons-material';

const Profile = () => {
    return (
        <Box>
            <Typography variant="h4" gutterBottom>
                User Profile
            </Typography>
            <Paper sx={{ p: 3 }}>
                <Grid container spacing={3}>
                    <Grid item xs={12} display="flex" justifyContent="center">
                        <Avatar sx={{ width: 100, height: 100, bgcolor: '#1976d2' }}>
                            <Person sx={{ fontSize: 60 }} />
                        </Avatar>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="Username"
                            value="admin"
                            disabled
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="Email"
                            value="admin@example.com"
                            disabled
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="First Name"
                            value="Admin"
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            fullWidth
                            label="Last Name"
                            value="User"
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <Button variant="contained">
                            Update Profile
                        </Button>
                    </Grid>
                </Grid>
            </Paper>
        </Box>
    );
};

export default Profile;