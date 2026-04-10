import React from "react";
import { useNavigate } from "react-router-dom"; // 1. Import useNavigate
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate(); // 2. Initialize the navigate function

  const features = [
    {
      title: "AI Generation",
      description: "Automatically turn your PDFs and notes into study-ready flashcards in seconds.",
      icon: "🤖",
      color: "#e0e7ff"
    },
    {
      title: "Smart Analytics",
      description: "Track your memory strength and see exactly which topics need more focus.",
      icon: "📈",
      color: "#fef3c7"
    },
    {
      title: "Library Organizer",
      description: "Keep your decks organized by subject, exam date, or priority level.",
      icon: "📚",
      color: "#dcfce7"
    },
    {
      title: "Spaced Repetition",
      description: "Our algorithm reminds you to study right before you're about to forget.",
      icon: "🧠",
      color: "#fae8ff"
    }
  ];

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Welcome to Flash-CardMaker ⚡</h1>
        <p>Master any subject with the power of AI-driven active recall.</p>
      </header>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <div className="feature-icon" style={{ backgroundColor: feature.color }}>
              {feature.icon}
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            {/* 3. Add onClick to feature buttons as well */}
            <button className="feature-btn" onClick={() => navigate("/upload")}>
              Try it out
            </button>
          </div>
        ))}
      </div>

      <section className="cta-section">
        <h2>Ready to start learning?</h2>
        {/* 4. Add the onClick handler to the main button */}
        <button className="start-btn" onClick={() => navigate("/upload")}>
          Create Your First Deck
        </button>
      </section>
    </div>
  );
};

export default Dashboard;