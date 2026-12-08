import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin/adminlayout";
import AdminDashboard from "./pages/Admin/Admindashboard";
import UserDetails from "./pages/Admin/userDetails";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<Admin/>}>
           <Route path="Admindashboard" element={<AdminDashboard />} />
           <Route path="userDetails" element={<UserDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
