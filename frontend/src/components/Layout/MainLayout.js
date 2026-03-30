import React, { useState } from 'react';
import { Box, useTheme } from '@mui/material';
import Header from './Header';
import Sidebar from './Sidebar';

const MainLayout = ({ children }) => {
    const theme = useTheme();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleSidebarToggle = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            <Header 
                onMenuClick={handleDrawerToggle} 
                onSidebarToggle={handleSidebarToggle}
            />
            
            <Sidebar 
                open={sidebarOpen} 
                onClose={handleDrawerToggle}
                variant="permanent"
            />
            
            <Sidebar 
                open={mobileOpen} 
                onClose={handleDrawerToggle}
                variant="temporary"
            />
            
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    mt: 8,
                    backgroundColor: '#f5f5f5',
                    minHeight: '100vh',
                    transition: theme.transitions.create('margin', {
                        easing: theme.transitions.easing.sharp,
                        duration: theme.transitions.duration.leavingScreen,
                    }),
                }}
            >
                {children}
            </Box>
        </Box>
    );
};

export default MainLayout;