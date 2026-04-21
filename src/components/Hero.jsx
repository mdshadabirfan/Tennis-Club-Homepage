import React from "react";

const Hero = () => {
    const socialLinks = ["Instagram", "Facebook", "Tik Tok"]
  return (
    <div className="hero">
      <div className="top">
        <h2>
          Unleash your inner champion today.
          <br />
          All in one place.
        </h2>
        <p>
          Join the ultimate tennis experience — where passion meets performance,
          <br />
          and every swings brings you closer to victory.
        </p>
        <button>Start your own journey</button>
      </div>

      <div className="bottom">
        <div className="left">
          <p>
            Train with real professionals.
            <br />
            Get the real results.
          </p>
          <img src="../src/assets/images/hero_testimonials.png" alt="" />
        </div>
        <div className="right">
            {socialLinks.map((social)=>(

                <a href="#" key={social}>{social} <i className="ri-arrow-right-up-long-line"></i></a>
                
            ))}
            
        </div>
      </div>
    </div>
  );
};

export default Hero;
