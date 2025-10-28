import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
  CircularProgress,
} from '@mui/material';
import { Send, Psychology } from '@mui/icons-material';
import axios from 'axios';

const AIChat = () => {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!message.trim()) return;
    
    setLoading(true);
    try {
      const result = await axios.post('http://localhost:8080/api/ai/chat', {
        message: message
      });
      setResponse(result.data.response);
    } catch (error) {
      setResponse('Sorry, I encountered an error. Please try again.');
    }
    setLoading(false);
  };

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Psychology sx={{ color: 'primary.main', mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            AI Learning Assistant
          </Typography>
        </Box>
        
        <TextField
          fullWidth
          multiline
          rows={2}
          placeholder="Ask me anything about your learning..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          sx={{ mb: 2 }}
        />
        
        <Button
          variant="contained"
          onClick={handleSendMessage}
          disabled={loading || !message.trim()}
          startIcon={loading ? <CircularProgress size={20} /> : <Send />}
          fullWidth
        >
          {loading ? 'Thinking...' : 'Ask AI'}
        </Button>
        
        {response && (
          <Box 
            sx={{ 
              mt: 2, 
              p: 2, 
              bgcolor: 'primary.light', 
              borderRadius: 2,
              maxHeight: 200,
              overflowY: 'auto'
            }}
          >
            <Typography variant="body2" sx={{ color: 'white' }}>
              {response}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default AIChat;