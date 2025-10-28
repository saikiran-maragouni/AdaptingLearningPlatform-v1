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
  Radio,
  RadioGroup,
  FormControlLabel,
  LinearProgress,
} from '@mui/material';
import { Quiz, AutoAwesome, CheckCircle } from '@mui/icons-material';
import axios from 'axios';

const InteractiveQuiz = () => {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(null);

  const handleGenerateQuiz = async () => {
    if (!topic.trim()) return;
    
    setLoading(true);
    try {
      const result = await axios.post('http://localhost:8080/api/ai/generate-quiz', {
        topic: topic,
        difficulty: difficulty
      });
      
      console.log('Raw quiz response:', result.data.quiz);
      
      let quizData;
      try {
        quizData = JSON.parse(result.data.quiz);
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        // Fallback: create sample questions
        quizData = [
          {
            question: `What is the main concept of ${topic}?`,
            options: ['Option A', 'Option B', 'Option C', 'Option D'],
            correct: 0
          }
        ];
      }
      
      setQuestions(quizData);
      setAnswers(new Array(quizData.length).fill(-1));
      setQuizStarted(true);
      setCurrentQuestion(0);
    } catch (error) {
      console.error('Quiz generation error:', error);
    }
    setLoading(false);
  };

  const handleAnswerSelect = (answerIndex) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitQuiz = async () => {
    setLoading(true);
    try {
      const correctAnswers = questions.map(q => q.correct);
      const result = await axios.post('http://localhost:8080/api/ai/submit-quiz', {
        answers: answers,
        correct: correctAnswers
      });
      setScore(result.data);
      
      // Save progress
      await axios.post('http://localhost:8080/api/progress/save', {
        studentId: 1, // Default student ID
        topic: topic,
        score: result.data.score,
        total: result.data.total
      });
      
      setQuizCompleted(true);
    } catch (error) {
      console.error('Quiz submission error:', error);
    }
    setLoading(false);
  };

  const resetQuiz = () => {
    setQuestions([]);
    setAnswers([]);
    setCurrentQuestion(0);
    setQuizStarted(false);
    setQuizCompleted(false);
    setScore(null);
    setTopic('');
  };

  if (quizCompleted) {
    return (
      <Card>
        <CardContent>
          <Box sx={{ textAlign: 'center' }}>
            <CheckCircle sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
            <Typography variant="h4" gutterBottom>
              Quiz Completed!
            </Typography>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Your Score: {score?.score}/{score?.total} ({score?.percentage.toFixed(1)}%)
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Progress saved! Check Analytics to see your improvement.
            </Typography>
            <Button variant="contained" onClick={resetQuiz}>
              Take Another Quiz
            </Button>
          </Box>
        </CardContent>
      </Card>
    );
  }

  if (quizStarted && questions.length > 0) {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <Card>
        <CardContent>
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" gutterBottom>
              Question {currentQuestion + 1} of {questions.length}
            </Typography>
            <LinearProgress variant="determinate" value={progress} sx={{ mb: 2 }} />
          </Box>

          <Typography variant="h6" sx={{ mb: 3 }}>
            {question.question}
          </Typography>

          <RadioGroup
            value={answers[currentQuestion]}
            onChange={(e) => handleAnswerSelect(parseInt(e.target.value))}
          >
            {question.options.map((option, index) => (
              <FormControlLabel
                key={index}
                value={index}
                control={<Radio />}
                label={option}
                sx={{ mb: 1 }}
              />
            ))}
          </RadioGroup>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              variant="outlined"
            >
              Previous
            </Button>
            
            {currentQuestion === questions.length - 1 ? (
              <Button
                onClick={handleSubmitQuiz}
                disabled={answers.includes(-1) || loading}
                variant="contained"
                startIcon={loading ? <CircularProgress size={20} /> : null}
              >
                {loading ? 'Submitting...' : 'Submit Quiz'}
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={answers[currentQuestion] === -1}
                variant="contained"
              >
                Next
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Quiz sx={{ color: 'primary.main', mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Interactive Quiz Generator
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
          {loading ? 'Generating Quiz...' : 'Generate 10 Question Quiz'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default InteractiveQuiz;