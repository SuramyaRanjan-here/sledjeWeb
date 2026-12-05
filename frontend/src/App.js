import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Shop from './pages/Retailers/retailerShop';
import Shelf from './pages/Retailers/retailerShelf';
import Orders from './pages/Retailers/CreateOrder'; // Updated to CreateOrder inside Retailers
import Cart from './pages/Retailers/retailerCart';   // Replaced missing Payment with retailerCart
import You from './pages/Retailers/retailerYou';
import Layout from './pages/Retailers/retailerLayout';
import Login from './components/Login';
import Signup from './components/Signup';
import Home from './pages/Landing/Home'; // Assuming Home is inside pages/Landing
import API from './api'; 
import { AuthProvider } from './components/AuthContext'; 

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* Pages with navigation bar inside Layout */}
          <Route path="/layout" element={<Layout />}>
            <Route index element={<Navigate to="/layout/shop" />} />
            <Route path="shop" element={<Shop />} />
            <Route path="api" element={<API />} />
            <Route path="shelf" element={<Shelf />} />
            <Route path="cart" element={<Cart />} />
            <Route path="orders" element={<Orders />} />
            <Route path="you" element={<You />} />
          </Route>

          {/* Auth pages outside Layout */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;