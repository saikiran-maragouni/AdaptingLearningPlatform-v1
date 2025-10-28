import React from 'react';
import { Container, Typography } from '@mui/material';
import StudyMaterialsLibrary from '../components/StudyMaterialsLibrary';

const StudyMaterials = () => {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <StudyMaterialsLibrary />
    </Container>
  );
};

export default StudyMaterials;