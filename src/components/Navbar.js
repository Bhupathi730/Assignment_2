import React, { useState } from 'react';
import {
  FaBars,
  FaTimes,
  FaSearch,
  FaShoppingCart,
  FaMapMarkerAlt,
  FaChevronDown,
  FaFacebookF,
  FaTwitter,
  FaInstagram
} from 'react-icons/fa';
import './Navbar.css';

function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeMenuItem, setActiveMenuItem] = useState('Gardening');

  const menuItems = [
    'Gardening',
    'Plants',
    'Seeds',
    'Bulbs',
    'Planters',
    'Soil & Fertilizer',
    'Gifts',
    'Pebbles',
    'Accessories',
    'Corporate Gifting'
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log(searchTerm);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const handleMenuItemClick = (item) => {
    setActiveMenuItem(item);
    closeSidebar();
  };

  return (
    <>
      {/* Top Utility Bar - Desktop Only */}
      <div className="top-utility-bar d-none d-lg-block">
        <div className="container-fluid px-3">
          <div className="row align-items-center py-2">
            {/* Left Side - Menu */}
            <div className="col-md-6">
              <div className="utility-menu">
                <a href="#rewards" className="utility-link">Rewards</a>
                <span className="utility-separator">|</span>
                <a href="#help" className="utility-link">Help</a>
                <span className="utility-separator">|</span>
                <a href="#orders" className="utility-link">My Orders</a>
                <span className="utility-separator">|</span>
                <a href="#offers" className="utility-link">Offers</a>
              </div>
            </div>

            {/* Right Side - Social Icons */}
            <div className="col-md-6 text-end">
              <div className="social-icons">
                <a href="#facebook" className="social-link" aria-label="Facebook">
                  <FaFacebookF />
                </a>
                <a href="#twitter" className="social-link" aria-label="Twitter">
                  <FaTwitter />
                </a>
                <a href="#instagram" className="social-link" aria-label="Instagram">
                  <FaInstagram />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <nav className="navbar-main sticky-top">
        <div className="container-fluid px-3">
          <div className="row align-items-center py-3">
            {/* Desktop Logo - Left Side */}
            <div className="col-lg-2 col-md-3 col-6">
              <div className="logo d-none d-md-block">
                <span className="logo-nursery">nursery</span>
                <span className="logo-live">live</span>
              </div>
            </div>

            {/* Mobile Hamburger - Left */}
            <div className="col-6 d-lg-none d-flex justify-content-start">
              <button
                className="hamburger-btn"
                onClick={toggleSidebar}
                aria-label="Toggle navigation menu"
                aria-expanded={sidebarOpen}
              >
                <FaBars size={24} />
              </button>
            </div>

            {/* Mobile Logo - Center */}
            <div className="col-12 d-lg-none d-flex justify-content-center mb-3">
              <div className="logo">
                <span className="logo-nursery">nursery</span>
                <span className="logo-live">live</span>
              </div>
            </div>

            {/* Desktop Search Bar - Center */}
            <div className="col-lg-5 col-md-6 col-12 mb-3 mb-md-0">
              <form onSubmit={handleSearch} className="search-form">
                <div className="position-relative">
                  <input
                    type="text"
                    className="form-control search-input"
                    placeholder="What are you looking for?"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    aria-label="Search products"
                  />
                  <button
                    className="btn-search"
                    type="submit"
                    aria-label="Submit search"
                  >
                    <FaSearch />
                  </button>
                </div>
              </form>
            </div>

            {/* Right Side - Location Button & Cart (Desktop) */}
            <div className="col-lg-5 col-md-3 col-6 d-flex justify-content-end align-items-center gap-3">
              {/* Location Button */}
              <button className="btn-location d-none d-md-inline-flex">
                <FaMapMarkerAlt className="location-icon" />
                <span className="location-text">Select Delivery Location</span>
              </button>

              {/* Shopping Cart Icon */}
              <button className="btn-cart d-lg-none" aria-label="Shopping cart">
                <FaShoppingCart size={20} />
                <span className="cart-badge">3</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="d-lg-none px-3 pb-3">
          <form onSubmit={handleSearch} className="search-form">
            <div className="position-relative">
              <input
                type="text"
                className="form-control search-input"
                placeholder="What are you looking for?"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search products"
              />
              <button
                className="btn-search"
                type="submit"
                aria-label="Submit search"
              >
                <FaSearch />
              </button>
            </div>
          </form>
        </div>

        {/* Mobile Location Button */}
        <div className="d-lg-none px-3 pb-3">
          <button className="btn-location w-100">
            <FaMapMarkerAlt className="location-icon" />
            <span className="location-text">Select Delivery Location</span>
          </button>
        </div>
      </nav>

      {/* Second Navigation Bar - Desktop Only */}
      <div className="navbar-secondary d-none d-lg-block sticky-top">
        <div className="container-fluid px-3">
          <div className="row">
            <div className="col-12">
              <div className="menu-items">
                {menuItems.map((item) => (
                  <div
                    key={item}
                    className={`menu-item ${activeMenuItem === item ? 'active' : ''}`}
                    onClick={() => handleMenuItemClick(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        handleMenuItemClick(item);
                      }
                    }}
                  >
                    <span className="menu-text">{item}</span>
                    <FaChevronDown className="menu-chevron" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`sidebar ${sidebarOpen ? 'open' : ''}`}
      >
        {/* Close Button */}
        <button
          className="sidebar-close"
          onClick={closeSidebar}
          aria-label="Close sidebar menu"
        >
          <FaTimes size={24} />
        </button>

        {/* Sidebar Menu */}
        <div className="sidebar-menu">
          {menuItems.map((item) => (
            <div
              key={item}
              className={`sidebar-link ${activeMenuItem === item ? 'active' : ''}`}
              onClick={() => handleMenuItemClick(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleMenuItemClick(item);
                }
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}
    </>
  );
}

export default Navbar;
