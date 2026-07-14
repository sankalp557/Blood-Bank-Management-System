import { Routes, Route } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/login";
import Donor from "./pages/Donor";
import Seeker from "./pages/Seeker";
import Admin from "./pages/Admin";
import AddBlood from "./pages/AddBlood";
import SearchBlood from "./pages/SearchBlood";
import Users from "./pages/Users";
import RequestBlood from "./pages/RequestBlood";
import Requests from "./pages/Requests";
import BloodRecords from "./pages/BloodRecords";
import EditUser from "./pages/EditUser";
import EditBlood from "./pages/EditBlood";
import MyRequests from "./pages/MyRequests";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <>

      <Navbar />
    <Routes>

      <Route
    path="/"
    element={<Home />}
/>

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      
      <Route
    path="/donor"
    element={
        <ProtectedRoute role="donor">
            <Donor />
        </ProtectedRoute>
    }
/>

      
      <Route
    path="/seeker"
    element={
        <ProtectedRoute role="seeker">
            <Seeker />
        </ProtectedRoute>
    }
/>

      
      <Route
    path="/admin"
    element={
        <ProtectedRoute role="admin">
            <Admin />
        </ProtectedRoute>
    }
/>

      <Route
    path="/addblood"
    element={<AddBlood />}
/>

<Route
    path="/searchblood"
    element={<SearchBlood />}
/>

<Route
    path="/users"
    element={<Users />}
/>  

<Route
    path="/requestblood"
    element={<RequestBlood />}
/>

<Route
    path="/myrequests"
    element={<MyRequests />}
 />

 <Route
    path="/profile"
    element={<Profile />}
/>

 

<Route
    path="/requests"
    element={<Requests />}
/>

<Route
    path="/bloodrecords"
    element={<BloodRecords />}
/>

<Route
    path="/edituser/:id"
    element={<EditUser />}
/>

<Route
    path="/editblood/:id"
    element={<EditBlood />}
/>

<Route
    path="*"
    element={<NotFound />}
/>

    </Routes>
       </>
  );
}

export default App;