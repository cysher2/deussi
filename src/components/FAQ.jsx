import React, { useState } from "react";
import "./FAQ.css";

const faqItems = [
  {
    question: "What is this platform?",
    answer: "Our platform uses SI to analyze different types of information, recognize important details, identify connections, and turn raw data into structured, meaningful insights."
  },
  {
    question: "What does SI mean?",
    answer: "SI stands for Synthetic Intelligence. It powers the platform's ability to recognize, interpret, analyze, and organize information."
  },
  {
    question: "What types of files can I upload?",
    answer: "You can provide different types of content, including images, documents, text, and other information sources. Supported formats may vary."
  },
  {
    question: "How does the analysis process work?",
    answer: "The platform recognizes your content, examines its context, extracts relevant information, identifies patterns and relationships, and presents the results in a structured format."
  },
  {
    question: "Can it recognize information inside images and documents?",
    answer: "Yes. The platform can analyze visual and text-based content, recognize relevant elements, and extract useful information from supported sources."
  },
  {
    question: "What kind of results will I receive?",
    answer: "You receive organized information, extracted details, identified connections, and meaningful insights that can be searched and used for your goals."
  },
  {
    question: "Can I analyze multiple sources of information?",
    answer: "The platform is designed to work with diverse information sources. Available processing capabilities and limits depend on your subscription plan."
  },
  {
    question: "Is the platform suitable for professional use?",
    answer: "Yes. Its information analysis and extraction capabilities can support research, business workflows, information management, and many other use cases."
  },
  {
    question: "Is there a free plan?",
    answer: "Yes. You can start with the Free plan to explore the platform and experience its core capabilities before choosing a paid subscription."
  },
  {
    question: "Can I change my subscription later?",
    answer: "You can choose a plan that matches your needs and upgrade when you require additional capabilities or higher usage limits. Exact subscription options depend on the available plans."
  },
  {
    question: "Is my uploaded information private?",
    answer: "We take information security seriously. Please refer to our Privacy Policy for details about data handling, storage, and protection."
  },
  {
    question: "How can I get support?",
    answer: "If you have questions or experience an issue, contact our support team through the contact page. We'll be happy to help."
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-container">

      <div className="faq-header">
        <span className="faq-label">GOT QUESTIONS?</span>

        <h2 className="faq-title">
          Everything you need to <span>know.</span>
        </h2>

        <p className="faq-description">
          Find answers to common questions about our platform,
          its capabilities, and how to get the most out of it.
        </p>
      </div>

      <div className="faq-content">

        <div className="faq-sidebar">
          <h3>Still curious?</h3>
          <p>
            Can't find what you're looking for?
            Get in touch with our team.
          </p>
          <a href="mailto:support@example.com" className="faq-contact">
            Contact support <span>↗</span>
          </a>
        </div>

        <div className="faq-list">
          {faqItems.map((item, index) => (
            <div
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
              >
                <span className="faq-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="faq-question-text">
                  {item.question}
                </span>

                <span className="faq-icon">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              <div className="faq-answer-wrapper">
                <div className="faq-answer">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}

export default FAQ;