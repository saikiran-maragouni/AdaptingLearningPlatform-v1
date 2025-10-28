import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Button,
  LinearProgress,
} from '@mui/material';
import {
  Code,
  Schedule,
  PlayArrow,
  MenuBook,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const TutorialCard = ({ tutorial }) => {
  const navigate = useNavigate();

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'BEGINNER': return 'success';
      case 'INTERMEDIATE': return 'warning';
      case 'ADVANCED': return 'error';
      default: return 'default';
    }
  };

  const getLanguageIcon = (language) => {
    const iconStyle = { fontSize: 40, color: tutorial.iconColor };
    return <Code sx={iconStyle} />;
  };

  return (
    <Card 
      sx={{ 
        height: '100%', 
        cursor: 'pointer',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
        }
      }}
      onClick={() => navigate(`/tutorials/${tutorial.id}`)}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          {getLanguageIcon(tutorial.programmingLanguage)}
          <Box sx={{ ml: 2, flex: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
              {tutorial.title}
            </Typography>
            <Chip
              label={tutorial.difficulty}
              color={getDifficultyColor(tutorial.difficulty)}
              size="small"
            />
          </Box>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: 40 }}>
          {tutorial.description}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <MenuBook sx={{ fontSize: 16, color: 'text.secondary', mr: 0.5 }} />
            <Typography variant="caption" color="text.secondary">
              {tutorial.lessonCount} lessons
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Schedule sx={{ fontSize: 16, color: 'text.secondary', mr: 0.5 }} />
            <Typography variant="caption" color="text.secondary">
              {Math.floor(tutorial.estimatedDuration / 60)}h {tutorial.estimatedDuration % 60}m
            </Typography>
          </Box>
        </Box>

        <LinearProgress 
          variant="determinate" 
          value={0} 
          sx={{ mb: 2, height: 6, borderRadius: 3 }}
        />

        <Button
          variant="contained"
          startIcon={<PlayArrow />}
          fullWidth
          sx={{ 
            background: `linear-gradient(135deg, ${tutorial.iconColor} 0%, ${tutorial.iconColor}CC 100%)`,
            '&:hover': {
              background: `linear-gradient(135deg, ${tutorial.iconColor}DD 0%, ${tutorial.iconColor}AA 100%)`,
            }
          }}
        >
          Start Learning
        </Button>
      </CardContent>
    </Card>
  );
};

export default TutorialCard;