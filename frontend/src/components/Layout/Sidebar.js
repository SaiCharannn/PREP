import React from 'react';
import {
    Drawer,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    ListItemButton,
    Divider,
    Box,
    Typography,
    useTheme,
    Tooltip,
} from '@mui/material';
import {
    Dashboard,
    School,
    People,
    AttachMoney,
    BarChart,
    Settings,
    Assignment,
    Assessment,
    Notifications,
    Help,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = ({ open, onClose, variant = 'permanent' }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
        { text: 'Courses', icon: <School />, path: '/courses' },
        { text: 'Students', icon: <People />, path: '/students' },
        { text: 'Enrollments', icon: <Assignment />, path: '/enrollments' },
        { text: 'Fees', icon: <AttachMoney />, path: '/fees' },
        { text: 'Reports', icon: <BarChart />, path: '/reports' },
        { text: 'Analytics', icon: <Assessment />, path: '/analytics' },
        { text: 'Notifications', icon: <Notifications />, path: '/notifications' },
        { text: 'Settings', icon: <Settings />, path: '/settings' },
        { text: 'Help', icon: <Help />, path: '/help' },
    ];

    const drawerWidth = 240;

    const handleNavigation = (path) => {
        navigate(path);
        if (variant === 'temporary') {
            onClose();
        }
    };

    const drawerContent = (
        <Box sx={{ overflow: 'auto', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box
                sx={{
                    p: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    borderBottom: `1px solid ${theme.palette.divider}`,
                }}
            >
                <School sx={{ fontSize: 40, color: theme.palette.primary.main, mb: 1 }} />
                <Typography variant="h6" align="center">
                    CMS
                </Typography>
                <Typography variant="caption" color="textSecondary" align="center">
                    Course Management System
                </Typography>
            </Box>
            
            <List sx={{ flexGrow: 1 }}>
                {menuItems.map((item) => (
                    <ListItem key={item.text} disablePadding>
                        <Tooltip title={!open ? item.text : ''} placement="right">
                            <ListItemButton
                                onClick={() => handleNavigation(item.path)}
                                selected={location.pathname === item.path}
                                sx={{
                                    minHeight: 48,
                                    justifyContent: open ? 'initial' : 'center',
                                    px: 2.5,
                                    '&.Mui-selected': {
                                        backgroundColor: theme.palette.primary.main + '20',
                                        '&:hover': {
                                            backgroundColor: theme.palette.primary.main + '30',
                                        },
                                        '& .MuiListItemIcon-root': {
                                            color: theme.palette.primary.main,
                                        },
                                        '& .MuiListItemText-primary': {
                                            color: theme.palette.primary.main,
                                            fontWeight: 600,
                                        },
                                    },
                                }}
                            >
                                <ListItemIcon
                                    sx={{
                                        minWidth: 0,
                                        mr: open ? 3 : 'auto',
                                        justifyContent: 'center',
                                        color: location.pathname === item.path 
                                            ? theme.palette.primary.main 
                                            : theme.palette.text.secondary,
                                    }}
                                >
                                    {item.icon}
                                </ListItemIcon>
                                {open && <ListItemText primary={item.text} />}
                            </ListItemButton>
                        </Tooltip>
                    </ListItem>
                ))}
            </List>
            
            <Divider />
            
            <Box sx={{ p: 2 }}>
                <Typography variant="caption" color="textSecondary" align="center" display="block">
                    Version 1.0.0
                </Typography>
                <Typography variant="caption" color="textSecondary" align="center" display="block">
                    © 2024 CMS
                </Typography>
            </Box>
        </Box>
    );

    if (variant === 'temporary') {
        return (
            <Drawer
                anchor="left"
                open={open}
                onClose={onClose}
                sx={{
                    display: { xs: 'block', sm: 'none' },
                    '& .MuiDrawer-paper': {
                        width: drawerWidth,
                        boxSizing: 'border-box',
                    },
                }}
            >
                {drawerContent}
            </Drawer>
        );
    }

    return (
        <Drawer
            variant="permanent"
            sx={{
                display: { xs: 'none', sm: 'block' },
                width: open ? drawerWidth : 65,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: open ? drawerWidth : 65,
                    boxSizing: 'border-box',
                    transition: theme.transitions.create('width', {
                        easing: theme.transitions.easing.sharp,
                        duration: theme.transitions.duration.enteringScreen,
                    }),
                    overflowX: 'hidden',
                    borderRight: `1px solid ${theme.palette.divider}`,
                },
            }}
        >
            {drawerContent}
        </Drawer>
    );
};

export default Sidebar;