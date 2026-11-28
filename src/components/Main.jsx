import React from 'react'
import "./Main.css"
import Headline from './Headline';

const phrases = [
  "uncovers insights hidden in everything.",
  "turns complex information into clarity.",
  "connects the dots others miss.",
  "finds meaning in mountains of data.",
  "reveals the bigger picture.",
];

function Main() {

  return (
    <div className='main-container'>
        <div className="quotes-container">
            <h2 className='main-quote'>Unified SI platform that</h2>
            <Headline/>
            <h2 className='main-quote'>Just send any data.</h2>
            <div className="description-container">
              <h3 className='description-text'>
                Upload a photo, product description, or any content. Our SI analyzes it, finds key information, and uncovers insights you might have missed — all in one unified workspace.
              </h3>
            </div>

            <button className='start-btn'>
              Generate your response<img src="/arrow.svg" alt="arrow" className='start-btn-arrow' />
            </button>
        </div>
    </div>
  )
}

export default Main