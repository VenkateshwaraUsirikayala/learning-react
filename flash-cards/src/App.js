import { useState } from "react";

const flashcards = [
  {
    id: 1,
    question: "What is React?",
    answer: "React is a JavaScript library for building user interfaces.",
  },
  {
    id: 2,
    question: "What is a component?",
    answer: "A component is a reusable UI piece that can receive props and manage its own state.",
  },
  {
    id: 3,
    question: "What is state in React?",
    answer: "State is a way to store and update data inside a component.",
  },
  {
    id: 4,
    question: "How do you handle user events in React?",
    answer: "You handle events by passing event handler functions as props to elements.",
  },
];

function App() {
  const [activeId, setActiveId] = useState(null);

  const handleCardClick = (id) => {
    setActiveId((current) => (current === id ? null : id));
  };

  return (
    <div className="flashcards-app">
      <header className="flashcards-header">
        <h1>Flash Cards</h1>
        <p>Click a card to flip it and reveal the answer. Only one card stays open at a time.</p>
      </header>

      <section className="flashcards-grid">
        {flashcards.map((card) => (
          <article
            key={card.id}
            className={`flashcard ${activeId === card.id ? "is-flipped" : ""}`}
            onClick={() => handleCardClick(card.id)}
          >
            <div className="flashcard-inner">
              <div className="flashcard-front">
                <span className="flashcard-label">Question</span>
                <p>{card.question}</p>
              </div>
              <div className="flashcard-back">
                <span className="flashcard-label">Answer</span>
                <p>{card.answer}</p>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default App;
