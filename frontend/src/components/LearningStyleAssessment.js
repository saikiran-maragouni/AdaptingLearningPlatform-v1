import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  CircularProgress,
  Chip,
  FormGroup,
  FormControlLabel,
  Checkbox,
  TextField,
} from '@mui/material';
import { 
  Psychology, 
  Visibility,
  Hearing,
  TouchApp,
  MenuBook,
  AutoAwesome
} from '@mui/icons-material';
import axios from 'axios';

const LearningStyleAssessment = () => {
  const [selectedPreferences, setSelectedPreferences] = useState([]);
  const [topic, setTopic] = useState('');
  const [learningStyle, setLearningStyle] = useState(null);
  const [adaptiveContent, setAdaptiveContent] = useState('');
  const [loading, setLoading] = useState(false);

  const learningPreferences = [
    { id: 'diagrams', label: 'Diagrams and Charts', category: 'visual' },
    { id: 'videos', label: 'Educational Videos', category: 'visual' },
    { id: 'colors', label: 'Color-coded Information', category: 'visual' },
    { id: 'discussions', label: 'Group Discussions', category: 'auditory' },
    { id: 'lectures', label: 'Audio Lectures', category: 'auditory' },
    { id: 'verbal', label: 'Verbal Explanations', category: 'auditory' },
    { id: 'hands-on', label: 'Hands-on Practice', category: 'kinesthetic' },
    { id: 'experiments', label: 'Interactive Experiments', category: 'kinesthetic' },
    { id: 'building', label: 'Building Projects', category: 'kinesthetic' },
    { id: 'reading', label: 'Reading Texts', category: 'reading' },
    { id: 'notes', label: 'Taking Notes', category: 'reading' },
    { id: 'writing', label: 'Writing Summaries', category: 'reading' },
  ];

  const handlePreferenceChange = (preferenceId) => {
    setSelectedPreferences(prev => 
      prev.includes(preferenceId)
        ? prev.filter(id => id !== preferenceId)
        : [...prev, preferenceId]
    );
  };

  const detectLearningStyle = async () => {
    if (selectedPreferences.length < 3) return;
    
    setLoading(true);
    try {
      const result = await axios.post('http://localhost:8080/api/learning-style/detect', {
        studentId: 1,
        preferences: selectedPreferences
      });
      setLearningStyle(result.data);
    } catch (error) {
      console.error('Learning style detection error:', error);
    }
    setLoading(false);
  };

  const generateAdaptiveContent = async () => {
    if (!topic.trim() || !learningStyle) return;
    
    setLoading(true);
    try {
      const result = await axios.post('http://localhost:8080/api/learning-style/adaptive-content', {
        topic: topic,
        learningStyle: learningStyle.learningStyle
      }, {
        timeout: 10000 // 10 second timeout
      });
      setAdaptiveContent(result.data.content);
    } catch (error) {
      console.error('Adaptive content generation error:', error);
      // Fallback content
      const fallbackContent = getFallbackContent(topic, learningStyle.learningStyle);
      setAdaptiveContent(fallbackContent);
    }
    setLoading(false);
  };
  
  const getFallbackContent = (topic, style) => {
    switch (style) {
      case 'VISUAL':
        return `For ${topic}: Use visual aids like diagrams and charts. Create mind maps and use color coding to organize information.`;
      case 'AUDITORY':
        return `For ${topic}: Listen to explanations, join study groups, and discuss concepts aloud. Use audio resources and verbal repetition.`;
      case 'KINESTHETIC':
        return `For ${topic}: Practice hands-on exercises and build projects. Learn through interactive tutorials and real-world applications.`;
      case 'READING_WRITING':
        return `For ${topic}: Read documentation thoroughly, take detailed notes, and write summaries. Create lists and written explanations.`;
      default:
        return `Study ${topic} using multiple approaches: visual aids, practice exercises, reading, and discussion.`;
    }
  };

  const getLearningStyleIcon = (style) => {
    switch (style) {
      case 'VISUAL': return <Visibility />;
      case 'AUDITORY': return <Hearing />;
      case 'KINESTHETIC': return <TouchApp />;
      case 'READING_WRITING': return <MenuBook />;
      default: return <Psychology />;
    }
  };

  const getLearningStyleColor = (style) => {
    switch (style) {
      case 'VISUAL': return 'primary';
      case 'AUDITORY': return 'secondary';
      case 'KINESTHETIC': return 'success';
      case 'READING_WRITING': return 'info';
      default: return 'default';
    }
  };

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Psychology sx={{ color: 'primary.main', mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Learning Style Assessment
          </Typography>
        </Box>

        {!learningStyle ? (
          <>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Select your learning preferences to discover your learning style:
            </Typography>

            <FormGroup>
              {learningPreferences.map((pref) => (
                <FormControlLabel
                  key={pref.id}
                  control={
                    <Checkbox
                      checked={selectedPreferences.includes(pref.id)}
                      onChange={() => handlePreferenceChange(pref.id)}
                      color="primary"
                    />
                  }
                  label={pref.label}
                  sx={{ mb: 0.5 }}
                />
              ))}
            </FormGroup>

            <Button
              variant="contained"
              onClick={detectLearningStyle}
              disabled={loading || selectedPreferences.length < 3}
              startIcon={loading ? <CircularProgress size={20} /> : <AutoAwesome />}
              fullWidth
              sx={{ mt: 3 }}
            >
              {loading ? 'Analyzing...' : `Detect My Learning Style (${selectedPreferences.length}/3 min)`}
            </Button>
          </>
        ) : (
          <>
            <Box sx={{ mb: 3, p: 2, bgcolor: 'background.default', borderRadius: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Chip
                  icon={getLearningStyleIcon(learningStyle.learningStyle)}
                  label={learningStyle.learningStyle.replace('_', ' ')}
                  color={getLearningStyleColor(learningStyle.learningStyle)}
                  sx={{ mr: 2 }}
                />
                <Typography variant="h6">Your Learning Style</Typography>
              </Box>
              
              <Typography variant="body2" sx={{ mb: 2 }}>
                {learningStyle.description}
              </Typography>
              
              <Typography variant="body2" color="primary.main" sx={{ fontWeight: 500 }}>
                💡 Tips: {learningStyle.tips}
              </Typography>
            </Box>

            <Typography variant="h6" gutterBottom>
              Get Adaptive Content
            </Typography>
            
            <TextField
              fullWidth
              placeholder="Enter a topic to get personalized content"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              sx={{ mb: 2 }}
            />
            
            <Button
              variant="contained"
              onClick={generateAdaptiveContent}
              disabled={loading || !topic.trim()}
              startIcon={loading ? <CircularProgress size={20} /> : <AutoAwesome />}
              fullWidth
              sx={{ mb: 2 }}
            >
              {loading ? 'Generating... (may take 10s)' : 'Generate Adaptive Content'}
            </Button>

            {adaptiveContent && (
              <Box 
                sx={{ 
                  p: 2, 
                  bgcolor: 'primary.light', 
                  borderRadius: 2,
                  maxHeight: 300,
                  overflowY: 'auto'
                }}
              >
                <Typography variant="body2" sx={{ color: 'white', whiteSpace: 'pre-line' }}>
                  {adaptiveContent}
                </Typography>
              </Box>
            )}

            <Button
              variant="outlined"
              onClick={() => {
                setLearningStyle(null);
                setSelectedPreferences([]);
                setTopic('');
                setAdaptiveContent('');
              }}
              sx={{ mt: 2 }}
              fullWidth
            >
              Retake Assessment
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default LearningStyleAssessment;