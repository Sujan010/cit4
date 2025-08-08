import React, { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import IssueForm from './components/IssueForm';
import IssueList from './components/IssueList';
import './App.css'; // 👈 Import CSS

function App() {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  return (
    <div className="app-container">
      <header>
        <h1 className="main-heading">COMMUNITY ISSUE TRACKER</h1>
      </header>
      <main>
        {!token ? (
          <div className="auth-container">
            <Login setToken={setToken} setRole={setRole} />
            <Register />
          </div>
        ) : (
          <div className="dashboard">
            <IssueForm token={token} />
            <IssueList token={token} role={role} />
          </div>
        )}
      </main>
    </div>
    
  );
}

export default App;
