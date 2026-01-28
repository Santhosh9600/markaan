import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route } from "react-router-dom";
import Layout from './Pages/Layout';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Error from './Pages/Error';
import Pagess from './Pages/Pagess';
import Property from './Pages/Property';
import Propertyagent from './Pages/Propertyagent';
import Propertylist from './Pages/Propertylist';
import Propertytype from './Pages/Propertytype';
import Testimonial from './Pages/Testimonial';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "bootstrap/dist/css/bootstrap.min.css"
// import './index.css';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="Contact" element={<Contact />} />
          <Route path="About" element={<About />} />

          <Route path="Property" element={<Property />} />
          <Route path="Propertylist" element={<Propertylist />} />
          <Route path="Propertytype" element={<Propertytype />} />
          <Route path="Propertyagent" element={<Propertyagent />} />

          <Route path="Pagess" element={<Pagess />} />
          <Route path="Testimonial" element={<Testimonial />} />
          <Route path="Error" element={<Error />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
const r1 = ReactDOM.createRoot(document.getElementById("root"))
r1.render(<App />)