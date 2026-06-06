import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Button, TextField, Typography, Container, Box } from '@mui/material';

const API_URL = 'http://localhost:8000';

function Landing() {
  const navigate = useNavigate();
  return (
    <Container maxWidth="sm" sx={{ mt: 10, textAlign: 'center' }}>
      <Typography variant="h4" gutterBottom>Select Your Role</Typography>
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 4 }}>
        <Button variant="contained" onClick={() => navigate('/player')}>Player</Button>
        <Button variant="contained" color="secondary" onClick={() => navigate('/admin')}>Admin</Button>
      </Box>
    </Container>
  );
}

function Player() {
  const [weather, setWeather] = useState('Loading...');

  useEffect(() => {
    fetch(`${API_URL}/weather`)
      .then(res => res.json())
      .then(data => setWeather(data.weather))
      .catch(err => console.error("Error fetching weather:", err));
  }, []);

  return (
    <Container maxWidth="sm" sx={{ mt: 10, textAlign: 'center' }}>
      <Typography variant="h4">Current Weather</Typography>
      <Typography variant="h5" color="primary" sx={{ mt: 2 }}>{weather}</Typography>
    </Container>
  );
}

function Admin() {
  const [weatherInput, setWeatherInput] = useState('');
  const [currentWeather, setCurrentWeather] = useState('Loading...');

  const fetchWeather = () => {
    fetch(`${API_URL}/weather`)
      .then(res => res.json())
      .then(data => setCurrentWeather(data.weather))
      .catch(err => console.error("Error fetching weather:", err));
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const handleUpdate = () => {
    fetch(`${API_URL}/weather`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ condition: weatherInput })
    })
    .then(() => {
      fetchWeather();
      setWeatherInput('');
    })
    .catch(err => console.error("Error updating weather:", err));
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 10, textAlign: 'center' }}>
      <Typography variant="h4">Admin Panel</Typography>
      <Typography variant="h6" sx={{ mt: 2, mb: 4 }}>Current Weather: {currentWeather}</Typography>
      
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', alignItems: 'center' }}>
        <TextField 
          label="New Weather Condition" 
          variant="outlined" 
          size="small" 
          value={weatherInput} 
          onChange={(e) => setWeatherInput(e.target.value)} 
        />
        <Button variant="contained" onClick={handleUpdate} disabled={!weatherInput}>
          Update
        </Button>
      </Box>
    </Container>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/player" element={<Player />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}
