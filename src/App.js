import React from 'react';
import './App.css';
import Navbar from './components/Navbar.js';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <section className="hero-section">
          <div className="container-fluid">
            <div className="row align-items-center py-5">
              <div className="col-md-6">
                <h1 className="hero-title">Welcome to NurseryLive</h1>
                <p className="hero-subtitle">Your one-stop destination for all gardening needs</p>
              </div>
              <div className="col-md-6">
                <div className="hero-image-placeholder">
                  <img src="https://via.placeholder.com/400x300" alt="Plants" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
