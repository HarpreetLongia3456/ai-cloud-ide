import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import {
  ToastContainer,
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import Home from "./pages/Home";

import IDE from "./pages/IDE";

import Login from "./pages/Login";

import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";

import Profile from "./pages/Profile";

function App() {

  const token =
    localStorage.getItem(
      "token"
    );

  return (

    <BrowserRouter>

      <ToastContainer />

      <Routes>

        {/* HOME */}

        <Route
          path="/"
          element={<Home />}
        />

        {/* LOGIN */}

        <Route
          path="/login"
          element={
            token
              ? <Navigate to="/dashboard" />
              : <Login />
          }
        />

        {/* REGISTER */}

        <Route
          path="/register"
          element={
            token
              ? <Navigate to="/dashboard" />
              : <Register />
          }
        />

        {/* DASHBOARD */}

        <Route
          path="/dashboard"
          element={
            token
              ? <Dashboard />
              : <Navigate to="/login" />
          }
        />

        {/* PROFILE */}

        <Route
          path="/profile"
          element={
            token
              ? <Profile />
              : <Navigate to="/login" />
          }
        />

        {/* IDE */}

        <Route
          path="/ide"
          element={
            token
              ? <IDE />
              : <Navigate to="/login" />
          }
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;