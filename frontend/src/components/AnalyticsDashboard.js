import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  LinearProgress,
  Chip,
} from '@mui/material';
import {
  TrendingUp,
  Quiz,
  Timer,
  School,
} from '@mui/icons-material';
import axios from 'axios';

const AnalyticsDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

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
    setLoading(false);
  };

  if (loading) {
    return (
      <Card>
        <CardContent>
          <Typography>Loading analytics...</Typography>
        </CardContent>
      </Card>
    );
  }

  if (!analytics) {
    return (
      <Card>
        <CardContent>
          <Typography>No analytics data available.</Typography>
        </CardContent>
      </Card>
    );
  }

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'Improving': return 'success';
      case 'Declining': return 'error';
      default: return 'primary';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'success.main';
    if (score >= 60) return 'warning.main';
    return 'error.main';
  };

  return (
    <Grid container spacing={3}>
      {/* Stats Cards */}
      <Grid item xs={12} sm={6} md={3}>
        <Card sx={{ background: 'linear-gradient(135deg, #ff6b35 0%, #f4a261 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {analytics.totalQuizzes}
                </Typography>
                <Typography variant="body2">
                  Total Quizzes
                </Typography>
              </Box>
              <Quiz sx={{ fontSize: 40, opacity: 0.8 }} />
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <Card sx={{ background: 'linear-gradient(135deg, #00b894 0%, #55d4b8 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {analytics.averageScore}%
                </Typography>
                <Typography variant="body2">
                  Average Score
                </Typography>
              </Box>
              <School sx={{ fontSize: 40, opacity: 0.8 }} />
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <Card sx={{ background: 'linear-gradient(135deg, #74b9ff 0%, #a0c9ff 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {analytics.totalTimeSpent}m
                </Typography>
                <Typography variant="body2">
                  Time Spent
                </Typography>
              </Box>
              <Timer sx={{ fontSize: 40, opacity: 0.8 }} />
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <Card sx={{ background: 'linear-gradient(135deg, #fdcb6e 0%, #fed89a 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Chip 
                  label={analytics.progressTrend} 
                  color={getTrendColor(analytics.progressTrend)}
                  sx={{ mb: 1 }}
                />
                <Typography variant="body2">
                  Progress Trend
                </Typography>
              </Box>
              <TrendingUp sx={{ fontSize: 40, opacity: 0.8 }} />
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Recent Scores */}
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Recent Quiz Scores
            </Typography>
            {analytics.recentScores.length > 0 ? (
              analytics.recentScores.map((score, index) => (
                <Box key={index} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">
                      Quiz {analytics.recentScores.length - index}
                    </Typography>
                    <Typography variant="body2" sx={{ color: getScoreColor(score) }}>
                      {score.toFixed(1)}%
                    </Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={score} 
                    sx={{ 
                      height: 8, 
                      borderRadius: 4,
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: getScoreColor(score)
                      }
                    }} 
                  />
                </Box>
              ))
            ) : (
              <Typography variant="body2" color="text.secondary">
                No quiz data available yet. Take a quiz to see your progress!
              </Typography>
            )}
          </CardContent>
        </Card>
      </Grid>

      {/* Performance Summary */}
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Performance Summary
            </Typography>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Overall Performance
              </Typography>
              <LinearProgress 
                variant="determinate" 
                value={analytics.averageScore} 
                sx={{ 
                  height: 12, 
                  borderRadius: 6, 
                  mt: 1,
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: getScoreColor(analytics.averageScore)
                  }
                }} 
              />
              <Typography variant="h6" sx={{ mt: 1, color: getScoreColor(analytics.averageScore) }}>
                {analytics.averageScore}% Average
              </Typography>
            </Box>
            
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              {analytics.progressTrend === 'Improving' && '📈 Great job! Your scores are improving over time.'}
              {analytics.progressTrend === 'Declining' && '📉 Consider reviewing topics where you scored lower.'}
              {analytics.progressTrend === 'Stable' && '📊 Your performance is consistent. Keep it up!'}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default AnalyticsDashboard;