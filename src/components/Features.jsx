import React from 'react'

const Features = () => {
  return (
    <div className="features">
      <div className="left">
        <img src="/images/tennis-court.png" alt="" />
        <p>Professional hard courts <span className="faded">
            with tournament-grade lighting & climate control — play in</span> perfect conditions, in any season.</p>
        <p className='toggle'><i className="ri-toggle-fill"></i>Game Mode</p>
      </div>
      <div className="center">
        <span>Private & Group Lessons</span>
      </div>
      <div className="right">
        <div className="top">
            <h3>100+</h3>
            <h5>Pro Coaches</h5>
            <p>Certified professionals ready to boost your game from first serve to tournament level.</p>
        </div>
        <div className="bottom">
            <div className="beginner level">
                <h5>Beginner</h5>
                <img src="images/beginner_level.png" alt="" />
                <h5>55</h5>
            </div>
            <div className="intermediate level">
                <h5>Intermediate</h5>
                <img src="images/beginner_level.png" alt="" />
                <h5>40</h5>
            </div>
            <div className="advanced level">
                <h5>Advanced</h5>
                <img src="images/beginner_level.png" alt="" />
                <h5>35</h5>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Features
