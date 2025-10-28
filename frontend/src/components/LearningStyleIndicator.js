import React, { useState, useEffect } from 'react';
import { Chip, Box } from '@mui/material';
import { Visibility, Hearing, TouchApp, MenuBook } from '@mui/icons-material';
import axios from 'axios';

const LearningStyleIndicator = () => {
  const [userStyle, setUserStyle] = useState(null);

  useEffect(() => {
    // This would fetch the user's learning style from the backend
    // For now, we'll check if they've completed the assessment
    const checkUserStyle = async () => {
      try {
        // In a real app, this would be an API call to get user profile
        const savedStyle = localStorage.getItem('learningStyle');
        if (savedStyle) {
          setUserStyle(savedStyle);
        }
      } catch (error) {
        console.error('Error fetching learning style:', error);
      }
    };
    
    checkUserStyle();
  }, []);

  const getLearningStyleIcon = (style) => {
    switch (style) {
      case 'VISUAL': return <Visibility />;
      case 'AUDITORY': return <Hearing />;
      case 'KINESTHETIC': return <TouchApp />;
      case 'READING_WRITING': return <MenuBook />;
      default: return null;
    }
  };

  if (!userStyle) return null;

  return (
    <Box sx={{ mr: 2 }}>
      <Chip
        icon={getLearningStyleIcon(userStyle)}
        label={userStyle.replace('_', ' ')}
        size="small"
        sx={{ 
          bgcolor: 'rgba(255, 255, 255, 0.2)', 
          color: 'white',
          '& .MuiChip-icon': { color: 'white' }
        }}
      />
    </Box>
  );
};

export default LearningStyleIndicator;