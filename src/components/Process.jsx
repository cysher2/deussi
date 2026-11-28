import React from 'react'
import "./Process.css"

function Process() {
  return (
    <div className='process-container'>
      <div className="process-subcontainer">
        <h4 className='process-title'>Watch how we process your data step by step.</h4>
        <h5 className='process-description'>See how our SI processes your data step by step, extracts relevant information, and turns it into actionable insights for any use case.</h5>
      </div>
      <div className="process-visual">
        <div className="action-bubble"></div>
        <div className="process-step step-bottom">
          <span className="step-title">Data Input</span>
          <div className="step-description">
            Upload documents, text, and other types of information.
          </div>
          <div className="sphere sphere-emerald" />
        </div>
        <div className="stroke sphere-emerald" />

        <div className="process-step step-bottom">
          <div className="sphere sphere-sapphire" />
          <span className="step-title">Content Recognition</span>
          <div className="step-description">
            The SI identifies data formats and recognizes key elements.
          </div>
        </div>
        <div className="stroke sphere-sapphire" />

        <div className="process-step step-bottom">
          <span className="step-title">Data Analysis</span>
          <div className="step-description">
            Information is examined to identify patterns and relevant connections.
          </div>
          <div className="sphere sphere-violet" />
        </div>
        <div className="stroke sphere-violet" />

        <div className="process-step step-bottom">
          <div className="sphere sphere-amber" />
          <span className="step-title">Information Extraction</span>
          <div className="step-description">
            Key facts, entities, and relationships are extracted and organized.
          </div>
        </div>
        <div className="stroke sphere-amber" />

        <div className="process-step step-bottom">
          <span className="step-title">Insight Generation</span>
          <div className="step-description">
            The SI uncovers hidden connections and derives meaningful insights.
          </div>
          <div className="sphere sphere-rose" />
        </div>
        <div className="stroke sphere-rose" />

        <div className="process-result-container">
          <h2 className='result-title'>DASV SI Response</h2>
          <div className="result-window">
            <div className="result-header">
              <div className="result-status">
                <span className="status-dot"></span>
                DASV SI RESPONSE
              </div>
              <span className="result-label">COMPLETED</span>
            </div>

            <div className="result-message user-message">
              Analyze this information and identify the key insights.
            </div>


            <div className="result-response">
              <div className="response-icon">SI</div>
              <div className="response-content">
                <span className="response-title">Analysis complete</span>
                <p>
                  Relevant information identified, key patterns extracted,
                  and meaningful insights successfully generated.
                </p>
                <div className="response-tags">
                  <span>Key insights</span>
                  <span>Data analysis</span>
                  <span>Structured output</span>
                </div>
              </div>
            </div>
          </div>
          <button className='process-start-btn start-btn'>
            Generate your response<img src="/arrow.svg" alt="arrow" className='start-btn-arrow' />
          </button>
        </div>

      </div>
    </div>
  )
}

export default Process