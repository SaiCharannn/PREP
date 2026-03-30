import React, { useState } from 'react';
import {
    Paper,
    Typography,
    Box,
    Grid,
    Card,
    CardContent,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    TextField,
    InputAdornment,
    Button,
    Divider,
    Chip,
    Avatar,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Link,
} from '@mui/material';
import {
    Search,
    ExpandMore,
    Email,
    Phone,
    Chat,
    Description,
    VideoLibrary,
    Forum,
} from '@mui/icons-material';

const Help = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const faqs = [
        {
            question: 'How do I create a new course?',
            answer: 'To create a new course, go to Courses → New Course, fill in the course details (name, category, duration, fee), and click "Create". The course ID will be automatically generated.',
            category: 'courses',
        },
        {
            question: 'How do I enroll a student?',
            answer: 'Navigate to Enrollments → New Enrollment, select the student and course, choose enrollment date, and confirm. The student will be enrolled immediately.',
            category: 'enrollments',
        },
        {
            question: 'How do I process fee payments?',
            answer: 'Go to Fees → Find the student with outstanding dues → Click "Pay" → Enter payment amount and method → Process payment. Receipt will be generated automatically.',
            category: 'fees',
        },
        {
            question: 'How do I generate reports?',
            answer: 'Visit Reports section, select report type (Course Enrollment, Revenue, etc.), choose date range, and click "Generate Report". You can export as CSV or PDF.',
            category: 'reports',
        },
        {
            question: 'How do I change user permissions?',
            answer: 'Go to Settings → User Management → Select user → Edit roles and permissions. Save changes to apply.',
            category: 'settings',
        },
    ];

    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const resources = [
        { title: 'Video Tutorials', icon: <VideoLibrary />, link: '#', description: 'Watch step-by-step video guides' },
        { title: 'Documentation', icon: <Description />, link: '#', description: 'Read detailed documentation' },
        { title: 'Community Forum', icon: <Forum />, link: '#', description: 'Join our community discussions' },
    ];

    const supportChannels = [
        { title: 'Email Support', icon: <Email />, info: 'support@cms.com', action: 'mailto:support@cms.com' },
        { title: 'Phone Support', icon: <Phone />, info: '+1 (555) 123-4567', action: 'tel:+15551234567' },
        { title: 'Live Chat', icon: <Chat />, info: 'Available 9 AM - 6 PM', action: '#' },
    ];

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
                Help & Support
            </Typography>
            <Typography variant="body1" color="textSecondary" paragraph>
                Find answers to common questions and get support.
            </Typography>

            {/* Search */}
            <Paper sx={{ p: 3, mb: 4 }}>
                <TextField
                    fullWidth
                    placeholder="Search for help topics, FAQs, or guides..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search />
                            </InputAdornment>
                        ),
                    }}
                />
            </Paper>

            <Grid container spacing={3}>
                {/* Quick Links */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Quick Resources
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <Grid container spacing={2}>
                            {resources.map((resource) => (
                                <Grid item xs={12} md={4} key={resource.title}>
                                    <Card>
                                        <CardContent>
                                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                                <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                                                    {resource.icon}
                                                </Avatar>
                                                <Typography variant="h6">
                                                    {resource.title}
                                                </Typography>
                                            </Box>
                                            <Typography variant="body2" color="textSecondary" paragraph>
                                                {resource.description}
                                            </Typography>
                                            <Button
                                                component={Link}
                                                href={resource.link}
                                                size="small"
                                                variant="outlined"
                                            >
                                                View
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Paper>
                </Grid>

                {/* FAQs */}
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Frequently Asked Questions
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        {filteredFaqs.length === 0 ? (
                            <Typography color="textSecondary" sx={{ py: 4, textAlign: 'center' }}>
                                No matching FAQs found.
                            </Typography>
                        ) : (
                            filteredFaqs.map((faq, index) => (
                                <Accordion key={index}>
                                    <AccordionSummary expandIcon={<ExpandMore />}>
                                        <Typography variant="subtitle1">{faq.question}</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <Typography variant="body2" color="textSecondary">
                                            {faq.answer}
                                        </Typography>
                                        <Chip
                                            label={faq.category}
                                            size="small"
                                            sx={{ mt: 1 }}
                                        />
                                    </AccordionDetails>
                                </Accordion>
                            ))
                        )}
                    </Paper>
                </Grid>

                {/* Support Channels */}
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Contact Support
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <List>
                            {supportChannels.map((channel) => (
                                <ListItem key={channel.title}>
                                    <ListItemIcon>
                                        <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                                            {channel.icon}
                                        </Avatar>
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={channel.title}
                                        secondary={channel.info}
                                    />
                                    <Button
                                        component={Link}
                                        href={channel.action}
                                        size="small"
                                        variant="outlined"
                                    >
                                        Contact
                                    </Button>
                                </ListItem>
                            ))}
                        </List>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Help;