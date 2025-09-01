import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminDashboard from './Components/Admin';
import Login from './Components/Login';
import Welcome from './Components/Welcome';
import ProtectedRoute from './Components/ProtectedRoute'; 
import Register from './Components/Register';
import Landing from './Components/Landing';// Import ProtectedRoute

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<Landing/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/Register" element={<Register />} />

        {/* Protected route for admin */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
