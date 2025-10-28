import React from 'react';
import { Container, Typography, Grid } from '@mui/material';
import InteractiveQuiz from '../components/InteractiveQuiz';
import LearningPathRecommendations from '../components/LearningPathRecommendations';

const LearningPath = () => {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ color: 'primary.main', fontWeight: 700 }}>
        🎯 Learning Path & AI Recommendations
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <InteractiveQuiz />
        </Grid>
        <Grid item xs={12} lg={6}>
          <LearningPathRecommendations />
        </Grid>
      </Grid>
    </Container>
  );
};

export default LearningPath;