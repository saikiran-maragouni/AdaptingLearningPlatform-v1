import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Avatar,
  Button,
  Grid,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Badge,
  Tooltip,
} from '@mui/material';
import {
  Edit,
  School,
  EmojiEvents,
  TrendingUp,
  Star,
  Timer,
  Quiz,
  Verified,
  Psychology,
  Language,
  Flag,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const Profile = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [stats, setStats] = useState({
    coursesCompleted: 3,
    totalLessons: 45,
    completedLessons: 32,
    studyStreak: 7,
    totalPoints: 1250,
    achievements: 8
  });

  const achievements = [
    { name: 'First Steps', description: 'Completed your first lesson', icon: '🎯', color: '#4CAF50' },
    { name: 'Java Master', description: 'Completed Java Fundamentals', icon: '☕', color: '#FF9800' },
    { name: 'Quick Learner', description: 'Completed 5 lessons in one day', icon: '⚡', color: '#2196F3' },
    { name: 'Consistent', description: '7-day study streak', icon: '🔥', color: '#F44336' },
  ];

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchUserAnalytics();
  }, [isAuthenticated, navigate]);

  const fetchUserAnalytics = async () => {
    try {
      const result = await axios.get(`/api/progress/analytics/${user.id}`);
      setAnalytics(result.data);
      
      setStats(prev => ({
        ...prev,
        completedLessons: result.data.totalQuizzes || 0,
        totalPoints: result.data.totalQuizzes * 50 || 0,
        studyStreak: Math.min(result.data.totalQuizzes || 0, 30)
      }));
    } catch (error) {
      console.error('Analytics fetch error:', error);
    }
  };

  if (!user) {
    return null;
  }

  const completionPercentage = Math.round((stats.completedLessons / stats.totalLessons) * 100);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        {/* Profile Header */}
        <Grid item xs={12}>
          <Paper sx={{ p: 4, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Avatar
                sx={{
                  width: 100,
                  height: 100,
                  bgcolor: 'primary.main',
                  fontSize: '2rem',
                  mr: 3
                }}
              >
                {user.firstName?.[0]}{user.lastName?.[0]}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                  {user.firstName} {user.lastName}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                  @{user.username} • {user.role}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip
                    icon={<Psychology />}
                    label={`${user.learningStyle || 'Visual'} Learner`}
                    color="primary"
                    variant="outlined"
                  />
                  <Chip
                    icon={<Language />}
                    label={user.preferredLanguage || 'JavaScript'}
                    color="secondary"
                    variant="outlined"
                  />
                  <Chip
                    icon={<Flag />}
                    label={user.studyGoal || 'General Learning'}
                    color="success"
                    variant="outlined"
                  />
                </Box>
                {user.bio && (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 2, fontStyle: 'italic' }}>
                    "{user.bio}"
                  </Typography>
                )}
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="contained"
                  startIcon={<Edit />}
                  onClick={() => navigate('/profile/edit')}
                >
                  Edit Profile
                </Button>
                <Tooltip title="Verified User">
                  <Badge
                    badgeContent={<Verified sx={{ fontSize: 16 }} />}
                    color="primary"
                    sx={{ ml: 1 }}
                  >
                    <Box />
                  </Badge>
                </Tooltip>
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Stats Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, height: '100%', background: 'linear-gradient(135deg, #ff6b35 0%, #f4a261 100%)', color: 'white' }}>
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <Quiz sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
              <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                {analytics?.totalQuizzes || 0}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Quizzes Completed
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, height: '100%', background: 'linear-gradient(135deg, #00b894 0%, #55d4b8 100%)', color: 'white' }}>
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <School sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
              <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                {analytics?.averageScore || 0}%
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Average Score
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, height: '100%', background: 'linear-gradient(135deg, #74b9ff 0%, #a0c9ff 100%)', color: 'white' }}>
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <Timer sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
              <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                {analytics?.totalTimeSpent || 0}m
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Study Time
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, height: '100%', background: 'linear-gradient(135deg, #fdcb6e 0%, #fed89a 100%)', color: 'white' }}>
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <Star sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
              <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
                {stats.totalPoints}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Total Points
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Progress Section */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 4, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Learning Progress
            </Typography>
            
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Learning Progress</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {analytics?.averageScore || 0}% Average
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={analytics?.averageScore || 0}
                sx={{ 
                  height: 12, 
                  borderRadius: 6,
                  '& .MuiLinearProgress-bar': {
                    background: 'linear-gradient(135deg, #ff6b35 0%, #f4a261 100%)'
                  }
                }}
              />
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={4}>
                <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'primary.light', color: 'white', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {analytics?.totalQuizzes || 0}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Quizzes
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'success.light', color: 'white', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {stats.studyStreak}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Day Streak
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'warning.light', color: 'white', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {stats.achievements}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Badges
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Achievements */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 4, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Recent Achievements
            </Typography>
            
            <List dense>
              {achievements.map((achievement, index) => (
                <ListItem key={index} sx={{ px: 0 }}>
                  <ListItemIcon>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        bgcolor: achievement.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.2rem'
                      }}
                    >
                      {achievement.icon}
                    </Box>
                  </ListItemIcon>
                  <ListItemText
                    primary={achievement.name}
                    secondary={achievement.description}
                    primaryTypographyProps={{ fontWeight: 500, fontSize: '0.9rem' }}
                    secondaryTypographyProps={{ fontSize: '0.8rem' }}
                  />
                </ListItem>
              ))}
            </List>

            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<EmojiEvents />}
                size="small"
              >
                View All
              </Button>
              <Button
                fullWidth
                variant="contained"
                size="small"
                onClick={() => navigate('/learning-path')}
              >
                Continue Learning
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Profile;