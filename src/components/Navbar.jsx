import React from "react";
const Navbar = () => {
  return (
    <nav>
      <div className="left">
        <h3>Horizon Courts</h3>
      </div>
      <div className="center">
        <a href="#" className="link">
          About Us
        </a>
        <a href="#" className="link">
          Services
        </a>
        <a href="#" className="link">
          Coaches
        </a>
        <a href="#" className="link">
          Events
        </a>
        <a href="#" className="link">
          Contacts
        </a>
      </div>
      <div className="right">
        <button>
          Book Now
          <i class="ri-arrow-right-up-long-line"></i>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
