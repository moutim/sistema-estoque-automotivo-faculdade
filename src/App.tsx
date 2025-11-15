import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import VehicleList from './pages/VehicleList/VehicleList';
import BrandManager from './components/BrandManager/BrandManager';
import './styles/global.scss';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="app__main">
          <Routes>
            <Route path="/" element={<VehicleList />} />
            <Route path="/marcas" element={<BrandManager />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;