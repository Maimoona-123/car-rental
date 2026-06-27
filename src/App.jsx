import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home/Home';
import CarDetail from './Pages/CarDetail/CarDetail';
import Cars from './Pages/Cars/Cars';
import MyBookings from './Pages/MyBooking/MyBooking';
import Checkout from './Pages/Checkout/Checkout';
import Footer from './Components/Footer/Footer';
import Login from './Components/login/login';

// Owner imports (Commented)
// import Layout from './Pages/owner/Layout/Layout'
// import Dashboard from './Pages/owner/Dashboard/Dashboard';
// import ManageCar from './Pages/owner/ManageCar/ManageCar';
// import AddCar from './Pages/owner/AddCar/AddCar';
// import ManageBooking from './Pages/owner/ManageBooking/ManageBooking';

const App = () => {

  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      {showLogin && <Login setShowLogin={setShowLogin} />}

      <Navbar setShowLogin={setShowLogin} />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/cars' element={<Cars />} />
        <Route path='/car-details/:id' element={<CarDetail />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/my-bookings' element={<MyBookings />} />

        {/* Owner Dashboard Routes (Commented)
        <Route path='/owner' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='add-car' element={<AddCar />} />
          <Route path='manage-cars' element={<ManageCar />} />
          <Route path='manage-bookings' element={<ManageBooking />} />
        </Route>
        */}
      </Routes>

      <Footer />
    </>
  );
}

export default App;