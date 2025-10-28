import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  CircularProgress,
  TextField,
  Chip,
} from '@mui/material';
import { 
  Psychology, 
  TrendingUp, 
  Lightbulb,
  Refresh 
} from '@mui/icons-material';
import axios from 'axios';

const LearningPathRecommendations = () => {
  const [currentTopic, setCurrentTopic] = useState('');
  const [learningPath, setLearningPath] = useState('');
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const result = await axios.get('http://localhost:8080/api/progress/analytics/1');
      setAnalytics(result.data);
    } catch (error) {
      console.error('Analytics fetch error:', error);
    }
  };

  const generateLearningPath = async () => {
    if (!currentTopic.trim() || !analytics) return;
    
    setLoading(true);
    try {
      const result = await axios.post('http://localhost:8080/api/ai/learning-path', {
        studentId: 1,
        currentTopic: currentTopic,
        averageScore: analytics.averageScore || 0
      });
      setLearningPath(result.data.learningPath);
    } catch (error) {
      console.error('Learning path generation error:', error);
      setLearningPath('Unable to generate learning path at this time. Please try again.');
    }
    setLoading(false);
  };

  const getPerformanceLevel = (score) => {
    if (score >= 80) return { level: 'Excellent', color: 'success' };
    if (score >= 60) return { level: 'Good', color: 'warning' };
    return { level: 'Needs Improvement', color: 'error' };
  };

  const performance = analytics ? getPerformanceLevel(analytics.averageScore) : null;

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Psychology sx={{ color: 'primary.main', mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            AI Learning Path Advisor
          </Typography>
        </Box>

        {analytics && (
          <Box sx={{ mb: 3, p: 2, bgcolor: 'background.default', borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Your Current Performance
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Chip 
                icon={<TrendingUp />}
                label={`${analytics.averageScore}% Average`}
                color={performance?.color}
                variant="outlined"
              />
              <Chip 
                label={performance?.level}
                color={performance?.color}
              />
              <Typography variant="body2" color="text.secondary">
                {analytics.totalQuizzes} quizzes completed
              </Typography>
            </Box>
          </Box>
        )}
        
        <TextField
          fullWidth
          placeholder="What topic are you currently studying? (e.g., JavaScript functions, Python loops)"
          value={currentTopic}
          onChange={(e) => setCurrentTopic(e.target.value)}
          sx={{ mb: 2 }}
        />
        
        <Button
          variant="contained"
          onClick={generateLearningPath}
          disabled={loading || !currentTopic.trim() || !analytics}
          startIcon={loading ? <CircularProgress size={20} /> : <Lightbulb />}
          fullWidth
          sx={{ mb: 2 }}
        >
          {loading ? 'Generating Path...' : 'Get AI Learning Recommendations'}
        </Button>
        
        {learningPath && (
          <Box 
            sx={{ 
              mt: 2, 
              p: 3, 
              bgcolor: 'primary.light', 
              borderRadius: 2,
              maxHeight: 400,
              overflowY: 'auto',
              position: 'relative'
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>
                📚 Your Personalized Learning Path
              </Typography>
              <Button
                size="small"
                onClick={generateLearningPath}
                disabled={loading}
                sx={{ color: 'white', minWidth: 'auto' }}
              >
                <Refresh />
              </Button>
            </Box>
            <Typography 
              variant="body2" 
              sx={{ 
                color: 'white', 
                whiteSpace: 'pre-line',
                lineHeight: 1.6
              }}
            >
              {learningPath}
            </Typography>
          </Box>
        )}

        {!analytics && (
          <Box sx={{ textAlign: 'center', py: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Take a few quizzes first to get personalized recommendations!
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default LearningPathRecommendations;