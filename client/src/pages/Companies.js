import React from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Rating,
  Button,
} from '@mui/material';

// Mock data - replace with API calls in production
const mockCompanies = [
  {
    id: 1,
    name: 'Tech Corp',
    logo: 'https://via.placeholder.com/150',
    industry: 'Technology',
    location: 'New York, NY',
    rating: 4.5,
    openPositions: 12,
    description: 'Leading technology company specializing in innovative solutions.',
  },
  {
    id: 2,
    name: 'Innovation Labs',
    logo: 'https://via.placeholder.com/150',
    industry: 'Software',
    location: 'San Francisco, CA',
    rating: 4.2,
    openPositions: 8,
    description: 'Research and development focused software company.',
  },
  // Add more mock companies as needed
];

const Companies = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Featured Companies
      </Typography>
      <Grid container spacing={3}>
        {mockCompanies.map((company) => (
          <Grid item xs={12} md={6} lg={4} key={company.id}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                bgcolor: 'background.paper',
                border: 1,
                borderColor: 'primary.main',
                '&:hover': {
                  borderWidth: 2,
                  transform: 'translateY(-4px)',
                  transition: 'transform 0.3s ease-in-out'
                }
              }}
            >
              <CardMedia
                component="img"
                height="140"
                image={company.logo}
                alt={company.name}
                sx={{ objectFit: 'contain', p: 2, bgcolor: 'background.default' }}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom>
                  {company.name}
                </Typography>
                <Typography color="text.secondary" gutterBottom>
                  {company.industry} • {company.location}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Rating value={company.rating} precision={0.1} readOnly />
                  <Typography variant="body2" sx={{ ml: 1 }}>
                    {company.rating}
                  </Typography>
                </Box>
                <Typography variant="body2" paragraph>
                  {company.description}
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                  <Typography variant="body2" color="primary">
                    {company.openPositions} open positions
                  </Typography>
                  <Button variant="outlined" size="small">
                    View Profile
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Companies;