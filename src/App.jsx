import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Design1 from './pages/design/Design1';
import Design2 from './pages/design/Design2';
import Design3 from './pages/design/Design3';
const App = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/1" replace />} />
    <Route path="/landing" element={<LandingPage />} />
    <Route path="/1" element={<Design1 />} />
    <Route path="/2" element={<Design2 />} />
    <Route path="/3" element={<Design3 />} />
  </Routes>
);

export default App;
