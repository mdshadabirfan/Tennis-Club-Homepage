import React from "react";

const Services = () => {
  return (
    <div className="services">
      <div className="left">
        <a href="#">Services</a>
        <p>
         Explore our full range of coaching, training, and tennis experiences. From first serve to match point — we've got the right program for you.
        </p>
        <div className="bottom">
          <button>
            Explore More
            <i className="ri-arrow-right-up-long-line"></i>
          </button>
        </div>
      </div>
      <div className="center">
        <span>Training Programs</span>
        <div className="bottom">
          <p>Programs designed for all ages and abilities.</p>
          <i className="ri-arrow-right-up-long-line"></i>
        </div>
      </div>
      <div className="right">
        <div className="top">
          <span>Training Programs</span>
          <p>Hourly Court Rental</p>
        </div>
        <p>
          Step into a space built for players — to grow, compete, and thrive.
        </p>
        <div className="arrows">
           <i className="ri-arrow-left-long-line"></i>
           <i className="ri-arrow-right-long-line"></i>
        </div>
      </div>
    </div>
  );
};

export default Services;
