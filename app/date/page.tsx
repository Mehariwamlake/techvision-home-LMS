
"use client";

import { useState, useRef } from "react";

export default function DatingRequest() {
  const [accepted, setAccepted] = useState(false);
  const noRef = useRef<HTMLButtonElement>(null);

  const moveNo = (mouseX: number, mouseY: number) => {
    const button = noRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let dx = centerX - mouseX;
    let dy = centerY - mouseY;

    const distance = Math.sqrt(dx * dx + dy * dy) || 1;

    dx /= distance;
    dy /= distance;

    const moveDistance = 150;

    const padding = 15;

    const maxX = window.innerWidth - rect.width - padding;
    const maxY = window.innerHeight - rect.height - padding;

    const currentX = rect.left;
    const currentY = rect.top;

    let nextX = currentX + dx * moveDistance;
    let nextY = currentY + dy * moveDistance;

    nextX = Math.max(padding, Math.min(nextX, maxX));
    nextY = Math.max(padding, Math.min(nextY, maxY));

    button.style.left = `${nextX}px`;
    button.style.top = `${nextY}px`;
  };

  return (
    <main className="dating-page">
      <div className="card">
        <div className="emoji">
          {accepted ? "😍💖" : "🥹❤️"}
        </div>

        <h1>{accepted ? "I KNEW IT!" : "Hey Beautiful!"}</h1>

        {!accepted ? (
          <>
            <p>
              As an IT guy, I've checked all possible options...
              <br /><br />
              My heart has only one valid configuration.
              <br /><br />
              Would you like to be my girlfriend? ❤️
            </p>

            <div className="buttons">
              <button
                className="yes-button"
                onClick={() => setAccepted(true)}
              >
                YES ❤️
              </button>
            </div>
          </>
        ) : (
          <div className="success">
            🎉 Yaaay! ❤️
            <br /><br />
            Best decision ever!
            <br />
            You've successfully deployed love! 🚀
          </div>
        )}
      </div>

      {!accepted && (
        <button
          ref={noRef}
          className="no-button"
          onMouseEnter={(e) =>
            moveNo(e.clientX, e.clientY)
          }
          onTouchStart={(e) => {
            const touch = e.touches[0];
            moveNo(touch.clientX, touch.clientY);
          }}
        >
          NO 💔
        </button>
      )}
    </main>
  );
}
