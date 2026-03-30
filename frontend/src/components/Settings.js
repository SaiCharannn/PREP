import React, { useState } from 'react';
import {
    Paper,
    Typography,
    Box,
    Grid,
    TextField,
    Button,
    Switch,
    FormControlLabel,
    Divider,
    Alert,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Slider,
} from '@mui/material';
import {
    Save,
    Language,
    Security,
    Notifications,
    Palette,
} from '@mui/icons-material';

const Settings = () => {
    const [settings, setSettings] = useState({
        // General Settings
        siteName: 'Course Management System',
        siteEmail: 'admin@cms.com',
        timezone: 'Asia/Kolkata',
        dateFormat: 'DD/MM/YYYY',
        
        // Notification Settings
        emailNotifications: true,
        pushNotifications: true,
        paymentAlerts: true,
        courseUpdates: true,
        
        // Security Settings
        twoFactorAuth: false,
        sessionTimeout: 30,
        passwordExpiry: 90,
        
        // Appearance
        theme: 'light',
        primaryColor: '#1976d2',
        fontSize: 14,
        
        // System Settings
        maintenanceMode: false,
        autoBackup: true,
        backupFrequency: 'daily',
    });

    const [saveSuccess, setSaveSuccess] = useState(false);
    const [activeTab, setActiveTab] = useState('general');

    const handleChange = (field) => (event) => {
        setSettings({
            ...settings,
            [field]: event.target.value,
        });
    };

    const handleSwitchChange = (field) => (event) => {
        setSettings({
            ...settings,
            [field]: event.target.checked,
        });
    };

    const handleSave = () => {
        // Save settings to backend
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
    };

    const tabs = [
        { id: 'general', label: 'General', icon: <Language /> },
        { id: 'notifications', label: 'Notifications', icon: <Notifications /> },
        { id: 'security', label: 'Security', icon: <Security /> },
        { id: 'appearance', label: 'Appearance', icon: <Palette /> },
    ];

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
                Settings
            </Typography>
            <Typography variant="body1" color="textSecondary" paragraph>
                Configure your application preferences and system settings.
            </Typography>

            {saveSuccess && (
                <Alert severity="success" sx={{ mb: 3 }}>
                    Settings saved successfully!
                </Alert>
            )}

            <Grid container spacing={3}>
                <Grid item xs={12} md={3}>
                    <Paper sx={{ p: 2 }}>
                        {tabs.map((tab) => (
                            <Button
                                key={tab.id}
                                fullWidth
                                startIcon={tab.icon}
                                onClick={() => setActiveTab(tab.id)}
                                sx={{
                                    mb: 1,
                                    justifyContent: 'flex-start',
                                    bgcolor: activeTab === tab.id ? 'action.selected' : 'transparent',
                                }}
                            >
                                {tab.label}
                            </Button>
                        ))}
                    </Paper>
                </Grid>

                <Grid item xs={12} md={9}>
                    <Paper sx={{ p: 3 }}>
                        {/* General Settings */}
                        {activeTab === 'general' && (
                            <Box>
                                <Typography variant="h6" gutterBottom>
                                    General Settings
                                </Typography>
                                <Divider sx={{ mb: 3 }} />
                                <Grid container spacing={3}>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Site Name"
                                            value={settings.siteName}
                                            onChange={handleChange('siteName')}
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Site Email"
                                            type="email"
                                            value={settings.siteEmail}
                                            onChange={handleChange('siteEmail')}
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <FormControl fullWidth>
                                            <InputLabel>Timezone</InputLabel>
                                            <Select
                                                value={settings.timezone}
                                                onChange={handleChange('timezone')}
                                                label="Timezone"
                                            >
                                                <MenuItem value="Asia/Kolkata">India (IST)</MenuItem>
                                                <MenuItem value="America/New_York">USA (EST)</MenuItem>
                                                <MenuItem value="Europe/London">UK (GMT)</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <FormControl fullWidth>
                                            <InputLabel>Date Format</InputLabel>
                                            <Select
                                                value={settings.dateFormat}
                                                onChange={handleChange('dateFormat')}
                                                label="Date Format"
                                            >
                                                <MenuItem value="DD/MM/YYYY">DD/MM/YYYY</MenuItem>
                                                <MenuItem value="MM/DD/YYYY">MM/DD/YYYY</MenuItem>
                                                <MenuItem value="YYYY-MM-DD">YYYY-MM-DD</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                </Grid>
                            </Box>
                        )}

                        {/* Notification Settings */}
                        {activeTab === 'notifications' && (
                            <Box>
                                <Typography variant="h6" gutterBottom>
                                    Notification Preferences
                                </Typography>
                                <Divider sx={{ mb: 3 }} />
                                <Grid container spacing={2}>
                                    <Grid item xs={12}>
                                        <FormControlLabel
                                            control={
                                                <Switch
                                                    checked={settings.emailNotifications}
                                                    onChange={handleSwitchChange('emailNotifications')}
                                                />
                                            }
                                            label="Email Notifications"
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <FormControlLabel
                                            control={
                                                <Switch
                                                    checked={settings.pushNotifications}
                                                    onChange={handleSwitchChange('pushNotifications')}
                                                />
                                            }
                                            label="Push Notifications"
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <FormControlLabel
                                            control={
                                                <Switch
                                                    checked={settings.paymentAlerts}
                                                    onChange={handleSwitchChange('paymentAlerts')}
                                                />
                                            }
                                            label="Payment Alerts"
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <FormControlLabel
                                            control={
                                                <Switch
                                                    checked={settings.courseUpdates}
                                                    onChange={handleSwitchChange('courseUpdates')}
                                                />
                                            }
                                            label="Course Updates"
                                        />
                                    </Grid>
                                </Grid>
                            </Box>
                        )}

                        {/* Security Settings */}
                        {activeTab === 'security' && (
                            <Box>
                                <Typography variant="h6" gutterBottom>
                                    Security Settings
                                </Typography>
                                <Divider sx={{ mb: 3 }} />
                                <Grid container spacing={3}>
                                    <Grid item xs={12}>
                                        <FormControlLabel
                                            control={
                                                <Switch
                                                    checked={settings.twoFactorAuth}
                                                    onChange={handleSwitchChange('twoFactorAuth')}
                                                />
                                            }
                                            label="Two-Factor Authentication"
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Typography gutterBottom>
                                            Session Timeout (minutes)
                                        </Typography>
                                        <Slider
                                            value={settings.sessionTimeout}
                                            onChange={(e, v) => setSettings({ ...settings, sessionTimeout: v })}
                                            min={5}
                                            max={120}
                                            marks
                                            valueLabelDisplay="auto"
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Typography gutterBottom>
                                            Password Expiry (days)
                                        </Typography>
                                        <Slider
                                            value={settings.passwordExpiry}
                                            onChange={(e, v) => setSettings({ ...settings, passwordExpiry: v })}
                                            min={30}
                                            max={365}
                                            marks
                                            valueLabelDisplay="auto"
                                        />
                                    </Grid>
                                </Grid>
                            </Box>
                        )}

                        {/* Appearance Settings */}
                        {activeTab === 'appearance' && (
                            <Box>
                                <Typography variant="h6" gutterBottom>
                                    Appearance
                                </Typography>
                                <Divider sx={{ mb: 3 }} />
                                <Grid container spacing={3}>
                                    <Grid item xs={12}>
                                        <FormControl fullWidth>
                                            <InputLabel>Theme</InputLabel>
                                            <Select
                                                value={settings.theme}
                                                onChange={handleChange('theme')}
                                                label="Theme"
                                            >
                                                <MenuItem value="light">Light</MenuItem>
                                                <MenuItem value="dark">Dark</MenuItem>
                                                <MenuItem value="system">System Default</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Typography gutterBottom>
                                            Primary Color
                                        </Typography>
                                        <input
                                            type="color"
                                            value={settings.primaryColor}
                                            onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
                                            style={{ width: '100%', height: '50px' }}
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Typography gutterBottom>
                                            Font Size
                                        </Typography>
                                        <Slider
                                            value={settings.fontSize}
                                            onChange={(e, v) => setSettings({ ...settings, fontSize: v })}
                                            min={12}
                                            max={18}
                                            marks
                                            valueLabelDisplay="auto"
                                        />
                                    </Grid>
                                </Grid>
                            </Box>
                        )}

                        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
                            <Button
                                variant="contained"
                                startIcon={<Save />}
                                onClick={handleSave}
                            >
                                Save Changes
                            </Button>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Settings;