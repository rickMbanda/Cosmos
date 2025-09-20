import React from 'react';
import { Box, Container, Typography, Grid, Link } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'secondary.main',
        py: 6,
        mt: 'auto',
        borderTop: '2px solid',
        borderColor: 'primary.main',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="primary" gutterBottom>
              JobRecruiter
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Connecting talented professionals with great opportunities.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Quick Links
            </Typography>
            <Link href="/jobs" color="inherit" display="block" sx={{ mb: 1 }}>
              Find Jobs
            </Link>
            <Link href="/companies" color="inherit" display="block" sx={{ mb: 1 }}>
              Browse Companies
            </Link>
            <Link href="/post-job" color="inherit" display="block">
              Post a Job
            </Link>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Contact
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Email: support@jobrecruiter.com
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Phone: (555) 123-4567
            </Typography>
          </Grid>
        </Grid>
        <Typography 
          variant="body2" 
          color="text.secondary" 
          align="center"
          sx={{ mt: 4 }}
        >
          © {new Date().getFullYear()} JobRecruiter. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;