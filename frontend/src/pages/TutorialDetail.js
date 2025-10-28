import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Chip,
  Paper,
} from '@mui/material';
import {
  PlayArrow,
  CheckCircle,
  Schedule,
  Code,
  ArrowBack,
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const TutorialDetail = () => {
  const { tutorialId } = useParams();
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);

  useEffect(() => {
    fetchLessons();
  }, [tutorialId]);

  useEffect(() => {
    if (lessons.length > 0 && !selectedLesson) {
      fetchLessonDetails(lessons[0].id);
      setCurrentLessonIndex(0);
    }
  }, [lessons]);

  const fetchLessons = async () => {
    try {
      const result = await axios.get(`http://localhost:8080/api/tutorials/${tutorialId}/lessons`);
      setLessons(result.data);
    } catch (error) {
      console.error('Lessons fetch error:', error);
    }
  };

  const fetchLessonDetails = async (lessonId) => {
    try {
      const result = await axios.get(`http://localhost:8080/api/tutorials/lesson/${lessonId}`);
      setSelectedLesson(result.data);
    } catch (error) {
      console.error('Lesson details fetch error:', error);
    }
  };

  const handleLessonSelect = (lesson, index) => {
    fetchLessonDetails(lesson.id);
    setCurrentLessonIndex(index);
  };

  const handleNextLesson = () => {
    if (currentLessonIndex < lessons.length - 1) {
      const nextIndex = currentLessonIndex + 1;
      handleLessonSelect(lessons[nextIndex], nextIndex);
    }
  };

  const handlePreviousLesson = () => {
    if (currentLessonIndex > 0) {
      const prevIndex = currentLessonIndex - 1;
      handleLessonSelect(lessons[prevIndex], prevIndex);
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/tutorials')}
        sx={{ mb: 3 }}
      >
        Back to Tutorials
      </Button>

      <Box sx={{ display: 'flex', gap: 3 }}>
        {/* Lesson List Sidebar */}
        <Card sx={{ width: 350, height: 'fit-content' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Course Lessons
            </Typography>
            <List dense>
              {lessons.map((lesson, index) => (
                <ListItem key={lesson.id} disablePadding>
                  <ListItemButton
                    selected={currentLessonIndex === index}
                    onClick={() => handleLessonSelect(lesson, index)}
                    sx={{
                      borderRadius: 1,
                      mb: 0.5,
                      '&.Mui-selected': {
                        bgcolor: 'primary.light',
                        color: 'white',
                        '&:hover': {
                          bgcolor: 'primary.main',
                        }
                      }
                    }}
                  >
                    <ListItemIcon>
                      {index < currentLessonIndex ? (
                        <CheckCircle sx={{ color: 'success.main' }} />
                      ) : (
                        <PlayArrow sx={{ color: currentLessonIndex === index ? 'white' : 'text.secondary' }} />
                      )}
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {lesson.lessonOrder}. {lesson.title}
                        </Typography>
                      }
                      secondary={
                        <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                          <Schedule sx={{ fontSize: 14, mr: 0.5 }} />
                          <Typography variant="caption">
                            {lesson.estimatedDuration} min
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>

        {/* Lesson Content */}
        <Box sx={{ flex: 1 }}>
          {selectedLesson ? (
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Chip
                    label={`Lesson ${selectedLesson.lessonOrder}`}
                    color="primary"
                    sx={{ mr: 2 }}
                  />
                  <Typography variant="h4" sx={{ fontWeight: 600, flex: 1 }}>
                    {selectedLesson.title}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Schedule sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
                    <Typography variant="body2" color="text.secondary">
                      {selectedLesson.estimatedDuration} minutes
                    </Typography>
                  </Box>
                </Box>

                <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8 }}>
                  {selectedLesson.content}
                </Typography>

                {selectedLesson.codeExample && (
                  <Box sx={{ mb: 4 }}>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                      <Code sx={{ mr: 1 }} />
                      Code Example
                    </Typography>
                    <Paper
                      sx={{
                        p: 3,
                        bgcolor: '#1e1e1e',
                        color: '#d4d4d4',
                        fontFamily: 'Monaco, Consolas, "Courier New", monospace',
                        fontSize: '14px',
                        lineHeight: 1.6,
                        overflow: 'auto',
                        borderRadius: 2,
                      }}
                    >
                      <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
                        {selectedLesson.codeExample}
                      </pre>
                    </Paper>
                  </Box>
                )}

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                  <Button
                    variant="outlined"
                    onClick={handlePreviousLesson}
                    disabled={currentLessonIndex === 0}
                  >
                    Previous Lesson
                  </Button>
                  
                  {currentLessonIndex === lessons.length - 1 ? (
                    <Button
                      variant="contained"
                      color="success"
                      onClick={() => {
                        alert('Congratulations! You have completed this course!');
                        navigate('/tutorials');
                      }}
                      endIcon={<CheckCircle />}
                    >
                      Complete Course
                    </Button>
                  ) : (
                    <Button
                      variant="contained"
                      onClick={handleNextLesson}
                      endIcon={<PlayArrow />}
                    >
                      Next Lesson
                    </Button>
                  )}
                </Box>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h6" color="text.secondary">
                  Loading lesson content...
                </Typography>
              </CardContent>
            </Card>
          )}
        </Box>
      </Box>
    </Container>
  );
};

export default TutorialDetail;