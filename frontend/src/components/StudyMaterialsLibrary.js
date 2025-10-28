import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Grid,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  LibraryBooks,
  Add,
  Favorite,
  FavoriteBorder,
  Delete,
  Link,
  PictureAsPdf,
  VideoLibrary,
  Image,
  Description,
  Note,
  OpenInNew,
} from '@mui/icons-material';
import axios from 'axios';

const StudyMaterialsLibrary = () => {
  const [materials, setMaterials] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [newMaterial, setNewMaterial] = useState({
    title: '',
    description: '',
    type: 'LINK',
    url: '',
    subject: ''
  });

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    try {
      const result = await axios.get('http://localhost:8080/api/materials/1');
      setMaterials(result.data);
    } catch (error) {
      console.error('Materials fetch error:', error);
    }
  };

  const handleAddMaterial = async () => {
    try {
      await axios.post('http://localhost:8080/api/materials/add', {
        studentId: 1,
        ...newMaterial
      });
      setOpenDialog(false);
      setNewMaterial({ title: '', description: '', type: 'LINK', url: '', subject: '' });
      fetchMaterials();
    } catch (error) {
      console.error('Add material error:', error);
    }
  };

  const toggleFavorite = async (materialId) => {
    try {
      await axios.post(`http://localhost:8080/api/materials/favorite/${materialId}`);
      fetchMaterials();
    } catch (error) {
      console.error('Toggle favorite error:', error);
    }
  };

  const deleteMaterial = async (materialId) => {
    try {
      await axios.delete(`http://localhost:8080/api/materials/${materialId}`);
      fetchMaterials();
    } catch (error) {
      console.error('Delete material error:', error);
    }
  };

  const getMaterialIcon = (type) => {
    switch (type) {
      case 'PDF': return <PictureAsPdf sx={{ color: 'error.main' }} />;
      case 'VIDEO': return <VideoLibrary sx={{ color: 'primary.main' }} />;
      case 'IMAGE': return <Image sx={{ color: 'success.main' }} />;
      case 'NOTE': return <Note sx={{ color: 'warning.main' }} />;
      case 'DOCUMENT': return <Description sx={{ color: 'info.main' }} />;
      default: return <Link sx={{ color: 'secondary.main' }} />;
    }
  };

  const getMaterialColor = (type) => {
    switch (type) {
      case 'PDF': return 'error';
      case 'VIDEO': return 'primary';
      case 'IMAGE': return 'success';
      case 'NOTE': return 'warning';
      case 'DOCUMENT': return 'info';
      default: return 'secondary';
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <LibraryBooks sx={{ color: 'primary.main', mr: 1, fontSize: 30 }} />
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Study Materials Library
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
        >
          Add Material
        </Button>
      </Box>

      {materials.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <LibraryBooks sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No study materials yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Add your first study material to get started!
            </Typography>
            <Button variant="contained" onClick={() => setOpenDialog(true)}>
              Add Your First Material
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {materials.map((material) => (
            <Grid item xs={12} sm={6} md={4} key={material.id}>
              <Card sx={{ height: '100%', position: 'relative' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      {getMaterialIcon(material.type)}
                      <Chip
                        label={material.type}
                        color={getMaterialColor(material.type)}
                        size="small"
                        sx={{ ml: 1 }}
                      />
                    </Box>
                    <Box>
                      <IconButton
                        size="small"
                        onClick={() => toggleFavorite(material.id)}
                      >
                        {material.isFavorite ? 
                          <Favorite sx={{ color: 'error.main' }} /> : 
                          <FavoriteBorder />
                        }
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => deleteMaterial(material.id)}
                      >
                        <Delete />
                      </IconButton>
                    </Box>
                  </Box>

                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    {material.title}
                  </Typography>

                  {material.description && (
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {material.description}
                    </Typography>
                  )}

                  {material.subject && (
                    <Chip
                      label={material.subject}
                      variant="outlined"
                      size="small"
                      sx={{ mb: 2 }}
                    />
                  )}

                  {material.url && (
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<OpenInNew />}
                      onClick={() => window.open(material.url, '_blank')}
                      fullWidth
                    >
                      Open Material
                    </Button>
                  )}

                  <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                    Added {new Date(material.createdAt).toLocaleDateString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Add Material Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Study Material</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Title"
            value={newMaterial.title}
            onChange={(e) => setNewMaterial({ ...newMaterial, title: e.target.value })}
            sx={{ mb: 2, mt: 1 }}
          />
          
          <TextField
            fullWidth
            label="Description (optional)"
            multiline
            rows={2}
            value={newMaterial.description}
            onChange={(e) => setNewMaterial({ ...newMaterial, description: e.target.value })}
            sx={{ mb: 2 }}
          />

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Material Type</InputLabel>
            <Select
              value={newMaterial.type}
              onChange={(e) => setNewMaterial({ ...newMaterial, type: e.target.value })}
              label="Material Type"
            >
              <MenuItem value="LINK">Link/Website</MenuItem>
              <MenuItem value="PDF">PDF Document</MenuItem>
              <MenuItem value="VIDEO">Video</MenuItem>
              <MenuItem value="NOTE">Personal Note</MenuItem>
              <MenuItem value="IMAGE">Image</MenuItem>
              <MenuItem value="DOCUMENT">Document</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="URL/Link"
            value={newMaterial.url}
            onChange={(e) => setNewMaterial({ ...newMaterial, url: e.target.value })}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Subject (optional)"
            value={newMaterial.subject}
            onChange={(e) => setNewMaterial({ ...newMaterial, subject: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleAddMaterial} 
            variant="contained"
            disabled={!newMaterial.title.trim()}
          >
            Add Material
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default StudyMaterialsLibrary;