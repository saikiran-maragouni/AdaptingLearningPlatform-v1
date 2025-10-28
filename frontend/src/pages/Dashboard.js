import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  Chip,
  Button,
  Avatar,
  TextField,
} from '@mui/material';
import {
  TrendingUp,
  School,
  Timer,
  Star,
  PlayArrow,
  Lightbulb,
} from '@mui/icons-material';
import AIChat from '../components/AIChat';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [studentData, setStudentData] = useState({
    name: user ? `${user.firstName} ${user.lastName}` : 'Student',
    learningStyle: user?.learningStyle || 'Visual',
    totalCourses: 3,
    completedLessons: 0,
    totalLessons: 10,
    averageScore: 0,
    timeSpent: 0,
    streak: 0,
  });
  
  const [analytics, setAnalytics] = useState(null);
  
  useEffect(() => {
    fetchAnalytics();
  }, []);
  
  const fetchAnalytics = async () => {
    try {
      const result = await axios.get('http://localhost:8080/api/progress/analytics/1');
      setAnalytics(result.data);
      
      // Update student data with real analytics
      setStudentData(prev => ({
        ...prev,
        name: user ? `${user.firstName} ${user.lastName}` : 'Student',
        completedLessons: result.data.totalQuizzes,
        averageScore: result.data.averageScore,
        timeSpent: result.data.totalTimeSpent,
        streak: result.data.totalQuizzes > 0 ? Math.min(result.data.totalQuizzes, 7) : 0
      }));
    } catch (error) {
      console.error('Analytics fetch error:', error);
    }
  };

  const [recentLessons, setRecentLessons] = useState([
    {
      id: 1,
      title: 'Take Interactive Quiz',
      course: 'Generate AI-powered quizzes',
      progress: analytics?.totalQuizzes > 0 ? 100 : 0,
      score: analytics?.averageScore || 0,
      status: analytics?.totalQuizzes > 0 ? 'completed' : 'not-started',
      action: 'quiz'
    },
    {
      id: 2,
      title: 'View Learning Analytics',
      course: 'Track your progress',
      progress: analytics?.totalQuizzes > 0 ? 100 : 0,
      score: analytics?.averageScore || 0,
      status: analytics?.totalQuizzes > 0 ? 'completed' : 'not-started',
      action: 'analytics'
    },
    {
      id: 3,
      title: 'Get AI Recommendations',
      course: 'Personalized learning path',
      progress: analytics?.totalQuizzes >= 2 ? 100 : 0,
      score: analytics?.averageScore || 0,
      status: analytics?.totalQuizzes >= 2 ? 'completed' : 'not-started',
      action: 'recommendations'
    },
  ]);
  
  useEffect(() => {
    if (analytics) {
      setRecentLessons([
        {
          id: 1,
          title: 'Take Interactive Quiz',
          course: 'Generate AI-powered quizzes',
          progress: analytics.totalQuizzes > 0 ? 100 : 0,
          score: analytics.averageScore || 0,
          status: analytics.totalQuizzes > 0 ? 'completed' : 'not-started',
          action: 'quiz'
        },
        {
          id: 2,
          title: 'View Learning Analytics',
          course: 'Track your progress',
          progress: analytics.totalQuizzes > 0 ? 100 : 0,
          score: analytics.averageScore || 0,
          status: analytics.totalQuizzes > 0 ? 'completed' : 'not-started',
          action: 'analytics'
        },
        {
          id: 3,
          title: 'Get AI Recommendations',
          course: 'Personalized learning path',
          progress: analytics.totalQuizzes >= 2 ? 100 : 0,
          score: analytics.averageScore || 0,
          status: analytics.totalQuizzes >= 2 ? 'completed' : 'not-started',
          action: 'recommendations'
        },
      ]);
    }
  }, [analytics]);

  const [aiRecommendations] = useState([
    'Focus on practicing loops - you seem to struggle with nested iterations',
    'Great progress on functions! Try advanced recursion concepts next',
    'Consider reviewing array manipulation before moving to sorting algorithms',
  ]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'in-progress':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <Star />;
      case 'in-progress':
        return <Timer />;
      default:
        return <PlayArrow />;
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Welcome Section */}
        <motion.div variants={itemVariants}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, color: 'primary.main' }}>
              Welcome back, {studentData.name}! 👋
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Ready to continue your learning journey?
            </Typography>
          </Box>
        </motion.div>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            {
              title: 'Overall Progress',
              value: `${Math.round((studentData.completedLessons / studentData.totalLessons) * 100)}%`,
              subtitle: `${studentData.completedLessons}/${studentData.totalLessons} lessons`,
              icon: <TrendingUp />,
              color: 'primary',
            },
            {
              title: 'Average Score',
              value: `${studentData.averageScore}%`,
              subtitle: 'Excellent performance!',
              icon: <School />,
              color: 'success',
            },
            {
              title: 'Time Spent',
              value: `${Math.floor(studentData.timeSpent / 60)}h ${studentData.timeSpent % 60}m`,
              subtitle: 'This week',
              icon: <Timer />,
              color: 'info',
            },
            {
              title: 'Learning Streak',
              value: `${studentData.streak} days`,
              subtitle: 'Keep it up!',
              icon: <Star />,
              color: 'warning',
            },
          ].map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <motion.div variants={itemVariants}>
                <Card
                  sx={{
                    height: '100%',
                    background: `linear-gradient(135deg, ${
                      stat.color === 'primary' ? '#ff6b35' :
                      stat.color === 'success' ? '#00b894' :
                      stat.color === 'info' ? '#74b9ff' : '#fdcb6e'
                    } 0%, ${
                      stat.color === 'primary' ? '#f4a261' :
                      stat.color === 'success' ? '#55d4b8' :
                      stat.color === 'info' ? '#a0c9ff' : '#fed89a'
                    } 100%)`,
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                      <Typography variant="h6" sx={{ fontWeight: 500 }}>
                        {stat.title}
                      </Typography>
                      <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)' }}>
                        {stat.icon}
                      </Avatar>
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      {stat.subtitle}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3}>
          {/* Recent Lessons */}
          <Grid item xs={12} md={6}>
            <motion.div variants={itemVariants}>
              <Card>
                <CardContent>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                    Your Learning Progress
                  </Typography>
                  {recentLessons.map((lesson, index) => (
                    <motion.div
                      key={lesson.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Box
                        sx={{
                          p: 2,
                          mb: 2,
                          border: '1px solid',
                          borderColor: 'divider',
                          borderRadius: 2,
                          '&:hover': {
                            borderColor: 'primary.main',
                            transform: 'translateX(4px)',
                          },
                          transition: 'all 0.2s ease-in-out',
                          cursor: 'pointer',
                        }}
                        onClick={() => {
                          switch (lesson.action) {
                            case 'quiz':
                              navigate('/learning-path');
                              break;
                            case 'analytics':
                              navigate('/analytics');
                              break;
                            case 'recommendations':
                              navigate('/learning-path');
                              break;
                            default:
                              navigate('/learning-path');
                          }
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                          <Box>
                            <Typography variant="h6" sx={{ fontWeight: 500 }}>
                              {lesson.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {lesson.course}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Chip
                              icon={getStatusIcon(lesson.status)}
                              label={lesson.status.replace('-', ' ')}
                              color={getStatusColor(lesson.status)}
                              size="small"
                            />
                            {lesson.status !== 'not-started' && (
                              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                {lesson.score}%
                              </Typography>
                            )}
                          </Box>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={lesson.progress}
                          sx={{ height: 6, borderRadius: 3 }}
                        />
                      </Box>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

          {/* AI Chat */}
          <Grid item xs={12} md={3}>
            <AIChat />
          </Grid>
          
          {/* AI Recommendations */}
          <Grid item xs={12} md={3}>
            <motion.div variants={itemVariants}>
              <Card sx={{ height: 'fit-content' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Lightbulb sx={{ color: 'primary.main', mr: 1 }} />
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                      AI Insights
                    </Typography>
                  </Box>
                  {aiRecommendations.map((recommendation, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                    >
                      <Box
                        sx={{
                          p: 2,
                          mb: 2,
                          bgcolor: 'primary.light',
                          color: 'white',
                          borderRadius: 2,
                          position: 'relative',
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: 4,
                            bgcolor: 'primary.dark',
                            borderRadius: '0 2px 2px 0',
                          },
                        }}
                      >
                        <Typography variant="body2" sx={{ pl: 1 }}>
                          {recommendation}
                        </Typography>
                      </Box>
                    </motion.div>
                  ))}
                  <Typography variant="body2" sx={{ mt: 2, textAlign: 'center', color: 'text.secondary' }}>
                    💡 Get personalized AI recommendations in Learning Path!
                  </Typography>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={() => navigate('/learning-path')}
                  >
                    Get AI Learning Path
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </motion.div>
    </Container>
  );
};

export default Dashboard;