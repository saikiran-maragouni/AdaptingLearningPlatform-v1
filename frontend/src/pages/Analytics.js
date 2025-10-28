import React from 'react';
import { Container, Typography } from '@mui/material';
import AnalyticsDashboard from '../components/AnalyticsDashboard';

const Analytics = () => {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ color: 'primary.main', fontWeight: 700, mb: 3 }}>
        📊 Learning Analytics Dashboard
      </Typography>
      <AnalyticsDashboard />
    </Container>
  );
};

export default Analytics;