// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Signup from "./components/Signup";
import Login from "./components/Login";
import AddUrlForm from "./components/AddUrlForm";
import UrlList from "./components/UrlList";
import Logout from "./components/Logout";

function App() {
  return (
    <AuthProvider>
      {/* now your app pages have access to user info */}
      <Router>
        <Navbar />
        <div style={{ padding: "20px" }}>
          <Routes>
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={
              <>
                <AddUrlForm />
                <UrlList />
                <Logout />
              </>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
