import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import theme from './styles/theme';
import { AuthProvider } from './contexts/AuthContext';
import Dashboard from './pages/Dashboard';
import LearningPath from './pages/LearningPath';
import Quiz from './pages/Quiz';
import Analytics from './pages/Analytics';
import StudyMaterials from './pages/StudyMaterials';
import Tutorials from './pages/Tutorials';
import TutorialDetail from './pages/TutorialDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import ProfileEdit from './pages/ProfileEdit';
import Navbar from './components/Navbar';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <div className="App">
            <Navbar />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/learning-path" element={<LearningPath />} />
              <Route path="/quiz/:lessonId" element={<Quiz />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/materials" element={<StudyMaterials />} />
              <Route path="/tutorials" element={<Tutorials />} />
              <Route path="/tutorials/:tutorialId" element={<TutorialDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/profile/edit" element={<ProfileEdit />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;