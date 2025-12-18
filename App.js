// src/App.js
import React, { useState, useEffect } from 'react';
import './App.css'; 

function App() {
  const [data, setData] = useState(null); // API data store karva mate
  const [loading, setLoading] = useState(true); // Loading state manage karva mate
  const [error, setError] = useState(null); // Error store karva mate

  useEffect(() => {
    const fetchBackendData = async () => {
      try {
        // NOTE: Ahiya frontend (3000) backend (5000) ne call kare chhe. CORS na kaaran e chalashe.
        const response = await fetch('http://localhost:5000/api/users'); 
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const result = await response.json();
        setData(result); // Backend data store karo
      } catch (e) {
        console.error("Fetching error:", e);
        // Jo error aave to check karvo ke backend chalu chhe ke nahi
        setError("Could not connect to backend. Is Node.js server running on port 5000?"); 
      } finally {
        setLoading(false); 
      }
    };

    fetchBackendData();
  }, []); 

  return (
    <div className="App">
      <header className="App-header">
        <h1>Day 1: Frontend-Backend Integration Task</h1>
        
        {loading && <p>Loading data from backend (http://localhost:5000)...</p>}

        {error && <p style={{ color: 'red', fontWeight: 'bold' }}>Error: {error}</p>}

        {/* Data Display logic */}
        {data && (
          <div style={{ padding: '20px', border: '2px solid #61dafb', borderRadius: '10px', width: '80%', margin: '20px auto' }}>
            <h2>✅ Data Fetched Successfully!</h2>
            <p style={{ fontSize: '1.1em' }}><strong>Backend Message:</strong> {data.message}</p>
            
            <h3>Users List (from API):</h3>
            <ul style={{ listStyleType: 'disc', textAlign: 'left', margin: '0 auto', width: 'fit-content' }}>
              {data.data.map(user => (
                <li key={user.id} style={{ margin: '8px 0', color: '#61dafb' }}>
                  <span style={{ fontWeight: 'bold', color: 'white' }}>{user.name}</span> - {user.role}
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;