import { useState, useEffect } from "react";
import "./Library.css";

const initialCards = {
  General: [],
  Math: [
    { id: 1, question: "What is the derivative of sin(x)?", answer: "cos(x)" },
    { id: 2, question: "What is the integral of 1/x?", answer: "ln|x| + C" },
  ],
  Science: [
    { id: 3, question: "What is Newton's second law?", answer: "F = ma" },
    { id: 4, question: "What is the speed of light?", answer: "≈ 3 × 10⁸ m/s" },
  ],
  History: [
    { id: 5, question: "When did WW2 end?", answer: "1945" },
    { id: 6, question: "Who was the first US President?", answer: "George Washington" },
  ],
};

function FlashCard({ question, answer }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`card-scene${flipped ? " is-flipped" : ""}`}
      onClick={() => setFlipped((f) => !f)}
    >
      <div className="card-body">
        <div className="card-face card-front">
          <span className="card-label">Question</span>
          <p className="card-text">{question}</p>
          <span className="card-hint">Tap to reveal</span>
        </div>
        <div className="card-face card-back">
          <span className="card-label">Answer</span>
          <p className="card-text mono">{answer}</p>
          <span className="card-hint">Tap to flip back</span>
        </div>
      </div>
    </div>
  );
}

export default function Library() {
  const [cards, setCards] = useState(initialCards);
  const [activeSubject, setActiveSubject] = useState("General");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // ✅ Reusable fetch function
  const fetchCards = () => {
    setLoading(true);
    fetch("http://localhost:5000/flashcards", {
      headers: { "Authorization": token }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setCards(prev => ({ ...prev, General: data }));
        } else {
          setError(data.message || "Failed to load cards");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Server error. Try again.");
        setLoading(false);
      });
  };

  // ✅ Fetch on mount
  useEffect(() => { fetchCards(); }, []);

  const subjects = Object.keys(cards);
  const totalCards = subjects.reduce((sum, s) => sum + cards[s].length, 0);
  const currentCards = cards[activeSubject] || [];

  // ✅ Add card with re-fetch after success
  const handleAdd = async () => {
    if (!question.trim() || !answer.trim()) return;

    const newCard = { question: question.trim(), answer: answer.trim() };

    try {
      const res = await fetch("http://localhost:5000/flashcards", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token
        },
        body: JSON.stringify(newCard),
      });

      const data = await res.json();

      if (data._id) {
        fetchCards(); // ✅ re-fetch from DB to sync UI
        setQuestion("");
        setAnswer("");
      } else {
        alert(data.message || "Failed to add card");
      }

    } catch (err) {
      console.error("Error:", err);
      alert("Server error. Try again.");
    }
  };

  return (
    <div className="library-root">

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-pill">
          <span className="stat-value">{currentCards.length}</span>
          <span className="stat-label">{activeSubject}</span>
        </div>
        <div className="stat-pill">
          <span className="stat-value">{totalCards}</span>
          <span className="stat-label">Total cards</span>
        </div>
        <div className="stat-pill">
          <span className="stat-value">{subjects.length}</span>
          <span className="stat-label">Subjects</span>
        </div>
      </div>

      {/* Subject Tabs */}
      <div className="tabs-row">
        {subjects.map((subject) => (
          <button
            key={subject}
            className={`tab-pill${activeSubject === subject ? " active" : ""}`}
            onClick={() => setActiveSubject(subject)}
          >
            {subject}
            <span className="tab-count">{cards[subject].length}</span>
          </button>
        ))}
      </div>

      {/* ✅ Add Card Form - visible to everyone on General tab */}
      {activeSubject === "General" && (
        <div className="add-card-form">
          <h3 className="form-heading">Add a new card</h3>
          <div className="form-row">
            <input
              type="text"
              placeholder="Question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="form-input"
            />
            <input
              type="text"
              placeholder="Answer"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="form-input"
            />
            <button className="add-btn" onClick={handleAdd}>
              Add
            </button>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && activeSubject === "General" && (
        <div className="empty-state">
          <p>Loading cards...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="empty-state">
          <p style={{ color: "red" }}>{error}</p>
        </div>
      )}

      {/* Cards Grid */}
      {!loading && currentCards.length === 0 ? (
        <div className="empty-state">
          <p>No cards yet. Add one above!</p>
        </div>
      ) : (
        <div className="cards-grid">
          {currentCards.map((card) => (
            <FlashCard
              key={card._id || card.id}
              question={card.question}
              answer={card.answer}
            />
          ))}
        </div>
      )}

    </div>
  );
}

