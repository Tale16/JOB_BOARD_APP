import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import ApplyPage from './pages/ApplyPage';

export default function App(){
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
        <div className="container">
          <Link className="navbar-brand" to="/">JobBoard</Link>
          <div>
            <Link className="btn btn-outline-primary" to="/">Home</Link>
          </div>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apply/:jobId" element={<ApplyPage />} />
        </Routes>
      </div>
    </Router>
  );
}
