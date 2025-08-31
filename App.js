import React, { useState } from 'react';
import Login from './Login';
import MainPage from './MainPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return isLoggedIn ? (
    <MainPage />
  ) : (
    <Login onLogin={() => setIsLoggedIn(true)} />
  );
}

export default App;
