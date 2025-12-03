import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import Navbar from './components/Navbar';
import Breadcrumbs from './components/Breadcrumbs';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import CartPage from './pages/CartPage';
import ModeratorPage from './pages/ModeratorPage';

function App() {
  const [searchCount, setSearchCount] = useState<number>(0);

  // @ts-ignore
  const isTauri = typeof window !== 'undefined' && window.__TAURI__;
  const basename = import.meta.env.PROD && !isTauri ? '/Wifi-router-bandwidth-f' : '';

  return (
    <Router basename={basename}>
      <div className="App">
        <Navbar searchCount={searchCount} />
        <Container fluid>
          <Breadcrumbs />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage searchCount={searchCount} setSearchCount={setSearchCount} />} />
            <Route path="/service/:id" element={<ServiceDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/moderator" element={<ModeratorPage />} />
          </Routes>
        </Container>
      </div>
    </Router>
  );
}

export default App;
