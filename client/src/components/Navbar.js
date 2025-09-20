import React from 'react';
import { AppBar, Toolbar, Button, Box, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <AppBar position="fixed" color="secondary" elevation={1}>
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box
            component="img"
            src={process.env.PUBLIC_URL + '/whitlog.png'}
            alt="JobRecruiter Logo"
            sx={{ 
              cursor: 'pointer',
              height: 60,  // Increased size for better visibility
              width: 'auto',
              display: 'block' // Ensure proper display
            }}
            onClick={() => navigate('/')}
          />
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button 
              sx={{ color: 'primary.main' }} 
              onClick={() => navigate('/jobs')}
            >
              Find Jobs
            </Button>
            <Button 
              sx={{ color: 'primary.main' }} 
              onClick={() => navigate('/companies')}
            >
              Companies
            </Button>
            <Button 
              color="primary" 
              variant="contained" 
              onClick={() => navigate('/post-job')}
              sx={{
                color: 'secondary.main',
                '&:hover': {
                  backgroundColor: 'primary.dark',
                }
              }}
            >
              Post a Job
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;