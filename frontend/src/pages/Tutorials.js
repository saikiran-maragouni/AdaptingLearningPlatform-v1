import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Box,
  TextField,
  InputAdornment,
  Chip,
} from '@mui/material';
import { Search, Code } from '@mui/icons-material';
import TutorialCard from '../components/TutorialCard';
import axios from 'axios';

const Tutorials = () => {
  const [tutorials, setTutorials] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');

  useEffect(() => {
    fetchTutorials();
  }, []);

  const fetchTutorials = async () => {
    try {
      const result = await axios.get('http://localhost:8080/api/tutorials');
      setTutorials(result.data);
    } catch (error) {
      console.error('Tutorials fetch error:', error);
    }
  };

  const filteredTutorials = tutorials.filter(tutorial => {
    const matchesSearch = tutorial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tutorial.programmingLanguage.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLanguage = selectedLanguage === '' || tutorial.programmingLanguage === selectedLanguage;
    return matchesSearch && matchesLanguage;
  });

  const languages = [...new Set(tutorials.map(t => t.programmingLanguage))];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <Code sx={{ color: 'primary.main', mr: 1, fontSize: 35 }} />
        <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
          Programming Tutorials
        </Typography>
      </Box>
      
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
        Master programming languages with interactive lessons and hands-on coding examples
      </Typography>

      {/* Search and Filter */}
      <Box sx={{ mb: 4 }}>
        <TextField
          fullWidth
          placeholder="Search tutorials or programming languages..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />
        
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip
            label="All Languages"
            onClick={() => setSelectedLanguage('')}
            color={selectedLanguage === '' ? 'primary' : 'default'}
            variant={selectedLanguage === '' ? 'filled' : 'outlined'}
          />
          {languages.map(language => (
            <Chip
              key={language}
              label={language}
              onClick={() => setSelectedLanguage(language)}
              color={selectedLanguage === language ? 'primary' : 'default'}
              variant={selectedLanguage === language ? 'filled' : 'outlined'}
            />
          ))}
        </Box>
      </Box>

      {/* Tutorial Grid */}
      <Grid container spacing={3}>
        {filteredTutorials.map((tutorial) => (
          <Grid item xs={12} sm={6} md={4} key={tutorial.id}>
            <TutorialCard tutorial={tutorial} />
          </Grid>
        ))}
      </Grid>

      {filteredTutorials.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Code sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No tutorials found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try adjusting your search or filter criteria
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default Tutorials;