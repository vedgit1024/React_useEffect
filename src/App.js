import React, { useState } from "react";
import Login from "./components/Login";
import Home from "./components/Home";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div>
      {isLoggedIn ? (
        <Home onLogout={handleLogout}></Home>
      ) : (
        <Login onLogin={handleLogin}></Login>
      )}
    </div>
  );
}

export default App;
