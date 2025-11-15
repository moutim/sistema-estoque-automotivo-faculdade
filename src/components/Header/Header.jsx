import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, Tag } from 'lucide-react';
import './Header.scss';

const Header = () => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__brand">
          <Car className="header__icon" />
          <h1 className="header__title">Sistema de Estoque Automotivo</h1>
        </div>

        <nav className="header__nav">
          <Link 
            to="/" 
            className={`header__nav-link ${location.pathname === '/' ? 'header__nav-link--active' : ''}`}
          >
            <Car size={18} />
            Veículos
          </Link>
          <Link 
            to="/marcas" 
            className={`header__nav-link ${location.pathname === '/marcas' ? 'header__nav-link--active' : ''}`}
          >
            <Tag size={18} />
            Marcas
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;