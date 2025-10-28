import React from 'react';
import { Container, Typography, Card, CardContent } from '@mui/material';
import { useParams } from 'react-router-dom';

const Quiz = () => {
  const { lessonId } = useParams();
  
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Quiz for Lesson {lessonId}
      </Typography>
      <Card>
        <CardContent>
          <Typography variant="body1">
            Quiz content will appear here.
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Quiz;