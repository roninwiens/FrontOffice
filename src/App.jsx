import React from 'react';

export default function App() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#080d18',
      color: 'white',
      fontFamily: 'Arial',
      padding: '25px'
    }}>
      <h1>SLEEPER LEAGUE SCOUT</h1>
      <p>YOUR FANTASY FOOTBALL COMMAND CENTER</p>

      <h2>Dashboard</h2>

      <div style={{
        background: '#151e30',
        padding: '20px',
        borderRadius: '12px'
      }}>
        <h3>Connect Your Sleeper League</h3>
        <input
          placeholder="Enter Sleeper League ID"
          style={{padding: '12px', width: '90%'}}
        />
        <button style={{
          padding: '12px',
          marginTop: '12px',
          background: '#36a3ff',
          border: 'none',
          borderRadius: '8px'
        }}>
          Connect League
        </button>
      </div>

      <h2>Tools</h2>
      <p>🏈 Trade Analyzer</p>
      <p>📊 Player Rankings</p>
      <p>👥 Team Evaluations</p>
      <p>🔥 Matchup Analyzer</p>
      <p>🎯 Waiver Wire</p>
      <p>🏆 Playoff Predictor</p>
    </div>
  );
}
