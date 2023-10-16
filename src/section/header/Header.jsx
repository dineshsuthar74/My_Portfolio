import { useEffect } from 'react';
import HeaderImage from '../../assets/hj.png';
import data from './data';
import './header.css'
import React from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css'
import {useTypewriter, Cursor} from 'react-simple-typewriter'

const Header = () => {
  useEffect(() =>{
    AOS.init({duration: 2000})
  }, [])

  const [text] =  useTypewriter ({
      words:['Fullstack Developer',
              'Web Developer',
               'Coder',
              'Backend Developer',
            'Java with DSA'  ],
            loop:{},
            typeSpeed:180,
            delaySpeed:50
  })
  return (
   <header id="header">
   <div className="container header__container">
    <div className="header__profile" data-aos='fade-in'>
      <img src={HeaderImage} alt="Profile_Image" />
    </div>
    <h3 data-aos='fade-up'>Sachin Kumawat</h3>
    <br />
    <h6 data-aos='fade-up'>I am a <span className='role'>{text} </span><span className='role' ><Cursor cursorStyle="|"/></span></h6>
   
    <p data-aos='fade-up'>I am a highly skilled and versatile software engineer who has expertise in both front-end and back-end development (Fullstack Developer). I am able to design, develop and maintain complete web applications.</p>
    <div className="header__cta" data-aos='fade-up'>
          <a href="#contact" className='btn primary'>Let's Talk</a>
          <a href="#portfolio" className='btn light'>My Work</a>
        </div>
    <div className="header__socials">
      {
       data.map(item => <a href={item.link} target='_blank' rel="noreferrer">{item.icon}</a>)
      }
    </div>
   </div>
   </header>
  )
}

export default Header