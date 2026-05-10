import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import '../vendor/bootstrap/css/bootstrap.min.css';
import '../vendor/font-awesome/css/font-awesome.min.css';
import '../vendor/animate/animate.min.css';
import '../vendor/owlcarousel/assets/owl.carousel.min.css';
import '../vendor/tempusdominus/css/tempusdominus-bootstrap-4.min.css';
import '../css/style.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);