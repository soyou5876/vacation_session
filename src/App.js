import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Product from './components/Section/Product';
import Explore from './components/Section/Explore'; 
import Nav from './components/Nav';
import Beverages from './components/Section/Beverages';
import Search from './components/Section/Search';
import Filterpage from './components/Section/Filterpage';
import Cart from './components/Section/Cart';
import Favorite from './components/Section/Favorite';


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/product" element={<Product />} />
        <Route path="/beverages" element={<Beverages />} />
        <Route path="/search" element={<Search />} />
        <Route path="/filterpage" element={<Filterpage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/favorite" element={<Favorite />} />
      </Routes>
    </Router>
  );
}

export default App;
