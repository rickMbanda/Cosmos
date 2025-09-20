import React from 'react';
import { 
  Container, 
  Typography, 
  Button, 
  Box, 
  Grid,
  Card,
  CardContent,
  TextField,
  InputAdornment
} from '@mui/material';
import { Search as SearchIcon, BusinessCenter, TrendingUp, Group } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(45deg, #000000 30%, #262626 90%)',
          borderBottom: '2px solid',
          borderColor: 'primary.main',
          color: 'white',
          py: { xs: 6, md: 12 },
          mb: 6
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h2" component="h1" gutterBottom>
                Find Your Dream Job Today
              </Typography>
              <Typography variant="h5" paragraph>
                Connect with top employers and discover opportunities that match your skills and aspirations.
              </Typography>
              <Box sx={{ mt: 4 }}>
                <TextField
                  fullWidth
                  placeholder="Search jobs..."
                  variant="outlined"
                  sx={{
                    background: 'background.paper',
                    borderRadius: 1,
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': {
                        borderColor: 'primary.main',
                      },
                      '&:hover fieldset': {
                        borderColor: 'primary.light',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: 'primary.main',
                      },
                    },
                    '& input': {
                      color: 'text.primary',
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
                <Button
                  variant="contained"
                  size="large"
                  sx={{ mt: 2 }}
                  onClick={() => navigate('/jobs')}
                >
                  Search Jobs
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              {/* Add an illustration or image here */}
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Card elevation={0} sx={{ height: '100%' }}>
              <CardContent>
                <BusinessCenter color="primary" sx={{ fontSize: 40, mb: 2 }} />
                <Typography variant="h5" gutterBottom>
                  Thousands of Jobs
                </Typography>
                <Typography color="text.secondary">
                  Access thousands of job postings from top companies across various industries.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card elevation={0} sx={{ height: '100%' }}>
              <CardContent>
                <TrendingUp color="primary" sx={{ fontSize: 40, mb: 2 }} />
                <Typography variant="h5" gutterBottom>
                  Career Growth
                </Typography>
                <Typography color="text.secondary">
                  Find opportunities that align with your career goals and help you grow professionally.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card elevation={0} sx={{ height: '100%' }}>
              <CardContent>
                <Group color="primary" sx={{ fontSize: 40, mb: 2 }} />
                <Typography variant="h5" gutterBottom>
                  Expert Network
                </Typography>
                <Typography color="text.secondary">
                  Connect with industry professionals and expand your professional network.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default Home;