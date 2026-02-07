import React from 'react'
import './Hero.css'
import penguin from '../../../assets/penguin.jpeg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
 

const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img src={penguin} alt=""  />
        <h1><span>hi iam a Hero, </span> call me hero </h1>
        <p>
            iam a frontend developer with experience in react js
        </p>
        <div className="hero-action">
            <div className="hero-connect">
               <AnchorLink className='anchor-link' offset={50} href='#contact'>
                connect with me
                </AnchorLink>
            </div>
            <div className="hero-resume">
                my resume 
            </div>
        </div>
    
       
    </div>
  )
}

export default Hero
