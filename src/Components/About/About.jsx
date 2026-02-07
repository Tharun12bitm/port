import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/profile_img.svg'
const About = () => {
  return (
    <div id='about' className='about'>
        <div className="about-title">
            <h1>About me</h1>
            <img src={theme_pattern} alt="" />
        </div>
      <div className="about-section">
        <div className="above-left">
          <img src={profile_img} alt="Profile" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>iam a friend of tharun iam co-Assistant to tharun he is my wonderful guide my name is Alex</p>
            <p>iam passionate frontend web developer is not only react i have wonderful skills learnt from tharun</p>

          </div>
          <div className="about-skills">
            <div className="about-skill">
              <p>
                HTML AND CSS
                <hr style={{width:"50%"}}/>
              </p>
            </div>
            <div className="about-skill">
              <p>
              React js
                <hr style={{width:"70%"}}/>
              </p>
            </div>
            <div className="about-skill">
              <p>
                Javascript
                <hr style={{width:"60%"}}/>
              </p>
            </div>
            <div className="about-skill">
              <p>
                 Next js
                <hr style={{width:"50%"}}/>
              </p>
            </div>

          </div>

        </div>
        <div className="about-achievements">
          <div className="about-achievement">
            <h1>10+</h1>
            <h2> Years of experience</h2>
          </div>
          <hr />
           <div className="about-achievement">
            <h1>iam developer</h1>
            <h2> i heartfullly congratulated my guide Tharun sir 2 projects developed </h2>
          </div>
          <hr />
           <div className="about-achievement">
          
            <h1> 90+ Projects completed</h1>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
