import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
  CircularProgress,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import { Quiz, AutoAwesome } from '@mui/icons-material';
import axios from 'axios';

const QuizGenerator = () => {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [quiz, setQuiz] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerateQuiz = async () => {
    if (!topic.trim()) return;
    
    setLoading(true);
    try {
      const result = await axios.post('http://localhost:8080/api/ai/generate-quiz', {
        topic: topic,
        difficulty: difficulty
      });
      setQuiz(result.data.quiz);
    } catch (error) {
      setQuiz('Sorry, I encountered an error generating the quiz. Please try again.');
    }
    setLoading(false);
  };

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Quiz sx={{ color: 'primary.main', mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            AI Quiz Generator
          </Typography>
        </Box>
        
        <TextField
          fullWidth
          placeholder="Enter topic (e.g., JavaScript variables)"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          sx={{ mb: 2 }}
        />
        
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Difficulty</InputLabel>
          <Select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            label="Difficulty"
          >
            <MenuItem value="Easy">Easy</MenuItem>
            <MenuItem value="Medium">Medium</MenuItem>
            <MenuItem value="Hard">Hard</MenuItem>
          </Select>
        </FormControl>
        
        <Button
          variant="contained"
          onClick={handleGenerateQuiz}
          disabled={loading || !topic.trim()}
          startIcon={loading ? <CircularProgress size={20} /> : <AutoAwesome />}
          fullWidth
        >
          {loading ? 'Generating Quiz...' : 'Generate Quiz'}
        </Button>
        
        {quiz && (
          <Box 
            sx={{ 
              mt: 2, 
              p: 2, 
              bgcolor: 'background.paper', 
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'primary.main',
              maxHeight: 300,
              overflowY: 'auto'
            }}
          >
            <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
              {quiz}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default QuizGenerator;