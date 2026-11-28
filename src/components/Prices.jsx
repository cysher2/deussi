import React from 'react'
import "./Prices.css"

function Prices() {
  return (
    <div className='prices-container'>
      <div className="prices-subcontainer">
        <img src="/money.png" alt="money" className='prices-money' />
        <h4 className='prices-title'>Start free, watch the magic, be impressed, pay for subscription.</h4>
        <h5 className='prices-description'>Experience the platform, discover its potential, and unlock more when you're ready.</h5>
      </div>
      <div className="prices-offers">

        <div className="price-card free-offer">
          <div className="price-card-top">
            <span className="price-plan">01 / FREE</span>
            <h3 className="price-name">Explore</h3>
            <p className="price-card-description">
              Discover the essential capabilities of our platform.
            </p>
          </div>

          <div className="price-features-block">
            <span className="features-heading">INCLUDED FEATURES</span>
            <ul className="price-features">
              <li>Core content recognition</li>
              <li>Basic information extraction</li>
              <li>Limited data analysis</li>
              <li>Structured results</li>
            </ul>
          </div>

          <div className="price-bottom">
            <div className="price-value">
              <span className="price-amount">$0</span>
              <span className="price-period">/ forever</span>
            </div>
            <button className="price-button" type="button">Get started</button>
          </div>
        </div>


        <div className="price-card standart-offer">
          <div className="popular-badge">MOST POPULAR</div>

          <div className="price-card-top">
            <span className="price-plan">02 / STANDARD</span>
            <h3 className="price-name">Discover</h3>
            <p className="price-card-description">
              Go deeper with expanded access to SI capabilities.
            </p>
          </div>

          <div className="price-features-block">
            <span className="features-heading">EVERYTHING IN FREE, PLUS</span>
            <ul className="price-features">
              <li>Extended data analysis</li>
              <li>Advanced information extraction</li>
              <li>Deeper pattern recognition</li>
              <li>More content processing</li>
              <li>Expanded usage limits</li>
            </ul>
          </div>

          <div className="price-bottom">
            <div className="price-value">
              <span className="price-amount">$19</span>
              <span className="price-period">/ month</span>
            </div>
            <button className="price-button featured-button" type="button">
              Choose Standard
            </button>
          </div>
        </div>


        <div className="price-card premium-offer">
          <div className="price-card-top">
            <span className="price-plan">03 / PREMIUM</span>
            <h3 className="price-name">Master</h3>
            <p className="price-card-description">
              Experience the full potential of SI without limitations.
            </p>
          </div>

          <div className="price-features-block">
            <span className="features-heading">EVERYTHING IN STANDARD, PLUS</span>
            <ul className="price-features">
              <li>Maximum usage limits</li>
              <li>Extensive data processing</li>
              <li>Advanced pattern analysis</li>
              <li>Comprehensive insights</li>
              <li>Priority access</li>
            </ul>
          </div>

          <div className="price-bottom">
            <div className="price-value">
              <span className="price-amount">$49</span>
              <span className="price-period">/ month</span>
            </div>
            <button className="price-button" type="button">
              Choose Premium
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Prices