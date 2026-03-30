import React, { useState } from 'react';
import {
    Paper,
    Typography,
    Box,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Avatar,
    Divider,
    Button,
    Chip,
    IconButton,
    Tabs,
    Tab,
    Badge,
} from '@mui/material';
import {
    NotificationsActive,
    CheckCircle,
    Warning,
    School,
    Payment,
    Assignment,
    Delete,
    DoneAll,
} from '@mui/icons-material';

const Notifications = () => {
    const [tabValue, setTabValue] = useState(0);
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            type: 'info',
            title: 'New Course Added',
            message: 'Python Advanced course has been added to the catalog',
            time: '5 minutes ago',
            read: false,
            icon: <School />,
            color: '#1976d2',
        },
        {
            id: 2,
            type: 'success',
            title: 'Payment Received',
            message: 'Payment of $500 received from John Doe',
            time: '1 hour ago',
            read: false,
            icon: <Payment />,
            color: '#2e7d32',
        },
        {
            id: 3,
            type: 'warning',
            title: 'Course Expiring Soon',
            message: 'Data Science course will expire in 7 days',
            time: '3 hours ago',
            read: true,
            icon: <Warning />,
            color: '#ed6c02',
        },
        {
            id: 4,
            type: 'info',
            title: 'New Enrollment',
            message: 'Jane Smith enrolled in Web Development course',
            time: '1 day ago',
            read: true,
            icon: <Assignment />,
            color: '#1976d2',
        },
    ]);

    const unreadCount = notifications.filter(n => !n.read).length;

    const handleMarkAsRead = (id) => {
        setNotifications(notifications.map(n => 
            n.id === id ? { ...n, read: true } : n
        ));
    };

    const handleMarkAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const handleDelete = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const filteredNotifications = notifications.filter(n => {
        if (tabValue === 0) return true;
        if (tabValue === 1) return !n.read;
        if (tabValue === 2) return n.read;
        return true;
    });

    const getTypeColor = (type) => {
        switch(type) {
            case 'success': return 'success';
            case 'warning': return 'warning';
            case 'error': return 'error';
            default: return 'info';
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h4">
                    Notifications
                    {unreadCount > 0 && (
                        <Badge badgeContent={unreadCount} color="error" sx={{ ml: 2 }} />
                    )}
                </Typography>
                {unreadCount > 0 && (
                    <Button
                        startIcon={<DoneAll />}
                        onClick={handleMarkAllAsRead}
                    >
                        Mark all as read
                    </Button>
                )}
            </Box>

            <Paper sx={{ mb: 3 }}>
                <Tabs
                    value={tabValue}
                    onChange={(e, v) => setTabValue(v)}
                    sx={{ borderBottom: 1, borderColor: 'divider' }}
                >
                    <Tab label="All" />
                    <Tab label={`Unread (${unreadCount})`} />
                    <Tab label="Read" />
                </Tabs>
            </Paper>

            <Paper>
                {filteredNotifications.length === 0 ? (
                    <Box sx={{ p: 4, textAlign: 'center' }}>
                        <NotificationsActive sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
                        <Typography color="textSecondary">
                            No notifications to display
                        </Typography>
                    </Box>
                ) : (
                    <List>
                        {filteredNotifications.map((notification, index) => (
                            <React.Fragment key={notification.id}>
                                <ListItem
                                    sx={{
                                        bgcolor: notification.read ? 'transparent' : 'action.hover',
                                        transition: 'all 0.3s',
                                        '&:hover': {
                                            bgcolor: 'action.selected',
                                        },
                                    }}
                                    secondaryAction={
                                        <Box>
                                            <IconButton
                                                edge="end"
                                                onClick={() => handleMarkAsRead(notification.id)}
                                                disabled={notification.read}
                                                title="Mark as read"
                                            >
                                                <CheckCircle />
                                            </IconButton>
                                            <IconButton
                                                edge="end"
                                                onClick={() => handleDelete(notification.id)}
                                                title="Delete"
                                            >
                                                <Delete />
                                            </IconButton>
                                        </Box>
                                    }
                                >
                                    <ListItemAvatar>
                                        <Avatar sx={{ bgcolor: notification.color }}>
                                            {notification.icon}
                                        </Avatar>
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <Typography variant="subtitle1">
                                                    {notification.title}
                                                </Typography>
                                                <Chip
                                                    label={notification.type.toUpperCase()}
                                                    color={getTypeColor(notification.type)}
                                                    size="small"
                                                />
                                                {!notification.read && (
                                                    <Chip
                                                        label="New"
                                                        color="error"
                                                        size="small"
                                                    />
                                                )}
                                            </Box>
                                        }
                                        secondary={
                                            <>
                                                <Typography variant="body2" color="textSecondary">
                                                    {notification.message}
                                                </Typography>
                                                <Typography variant="caption" color="textSecondary">
                                                    {notification.time}
                                                </Typography>
                                            </>
                                        }
                                    />
                                </ListItem>
                                {index < filteredNotifications.length - 1 && <Divider />}
                            </React.Fragment>
                        ))}
                    </List>
                )}
            </Paper>
        </Box>
    );
};

export default Notifications;