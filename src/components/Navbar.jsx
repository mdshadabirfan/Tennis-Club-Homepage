import React from "react";
const Navbar = () => {
  const navLinks = ["About Us", "Services", "Coaches", "Events", "Contacts"];
  return (
    <nav>
      <div className="left">
        <h3>Horizon Courts</h3>
      </div>
      <div className="center">
        {navLinks.map((link) => (
          <a href="#" key={link}>{link}</a>
        ))}
      </div>
      <div className="right">
        <button>
          Book Now
          <i className="ri-arrow-right-up-long-line"></i>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
