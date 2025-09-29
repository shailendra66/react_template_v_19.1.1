import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import RootLayout from './src/Components/Screens/RootLayout.jsx';
import Home from './src/Components/Screens/Home/Home.jsx';
import Product from './src/Components/Screens/Product/Product.jsx';
import Context from './src/ContextAPI/Context.jsx';
import UserData from './src/Components/Screens/UserData/UserData.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Context>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<Product />} />
          <Route path='/userdata' element={<UserData />} />
        </Route>
      </Routes>
    </Context>
  </BrowserRouter>,
)
