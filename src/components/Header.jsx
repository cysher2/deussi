import React from 'react'
import "./Header.css"

function Header() {
  return (
    <div className='header-container'>
        <div className="header-subcontainer">
            <div className="header-logo">
                <img src="/star.svg" alt="star" className='header-icon' />
                <h1 className='logo-title'>DASV SI</h1>
            </div>
            <div className="header-links">
                <a href="#" className='header-link'>Intelligent</a>
                <a href="#" className='header-link'>Process</a>
                <a href="#" className='header-link'>Prices</a>
                <a href="#" className='header-link'>FAQ</a>
                <a href="#" className='header-link'>Legal</a>
            </div>
            <div className="header-starter">
                <img src="/discord.svg" alt="dc" className='header-icon-tg' />
                <a href='#' className='heander-starter-btn'>Start free</a>
            </div>
        </div>
        <div className="separator"></div>
    </div>
  )
}

export default Header