// // Fake paywall unlock for XYZ
// // Secret name: "XYZDOS" (case-insensitive)

// document.addEventListener("DOMContentLoaded", function () {
//   const input = document.getElementById("subscriberName");
//   const button = document.getElementById("paywallButton");
//   const hint = document.getElementById("paywallHint");
//   const paidContent = document.getElementById("paid-content");

//   function unlockIfValid() {
//     const value = (input.value || "").trim().toLowerCase();

//     if (!value) {
//       hint.textContent = "At least pretend to type something, Harsh!";
//       hint.style.color = "#C46A3A";
//       return;
//     }

//     if (value === "hdoshi") {
//       // Success: hide paywall, show paid content
//       paidContent.classList.remove("hidden");

//       // So the hint doesn’t stay angry
//       hint.textContent = "Access granted. Turns out you’re the main character.";
//       hint.style.color = "#7A7A7A";

//       // Smooth scroll to first unlocked section
//       const firstUnlocked = document.getElementById("recommendations");
//       if (firstUnlocked) {
//         firstUnlocked.scrollIntoView({ behavior: "smooth" });
//       }

//       // Optionally disable the button and input
//       button.disabled = true;
//       input.disabled = true;
//     } else {
//       hint.textContent = "Subscription failed. L behaviour.";
//       hint.style.color = "#C46A3A";
//     }
//   }

//   // Click handler
//   button.addEventListener("click", unlockIfValid);

//   // Allow pressing Enter from the input
//   input.addEventListener("keydown", function (e) {
//     if (e.key === "Enter") {
//       unlockIfValid();
//     }
//   });
// });

// // // --- TRACKER FLIP / ANIMATION LOGIC ---
// // const card = document.getElementById("trackerCard");
// // const pinEnd = document.getElementById("mapEndPin");
// // const typingIndicator = document.getElementById("typingIndicator");
// // const messages = document.querySelectorAll(".whatsapp-thread .msg");

// // let hasRunOnce = false;

// // if (pinEnd) {
// //   pinEnd.addEventListener("click", function () {

// //     // Run animation & typing only the first time
// //     if (!hasRunOnce) {
// //       hasRunOnce = true;

// //       // 1. moving dot
// //       const mapGraphic = document.querySelector(".map-graphic");
// //       const dot = document.createElement("div");
// //       dot.classList.add("moving-dot");
// //       mapGraphic.appendChild(dot);

// //       // 2. flip after dot completes
// //       setTimeout(() => {
// //         card.classList.add("flipped");
// //       }, 2600);

// //       // 3. typing indicator
// //       setTimeout(() => {
// //         typingIndicator.classList.remove("hidden");
// //       }, 2800);

// //       setTimeout(() => {
// //         typingIndicator.classList.add("hidden");
// //       }, 4100);

// //       // 4. reveal messages
// //       messages.forEach((msg, i) => {
// //         msg.style.opacity = 0;
// //         setTimeout(() => {
// //           msg.style.transition = "opacity 0.4s";
// //           msg.style.opacity = 1;
// //         }, 4200 + i * 180);
// //       });

// //     } else {
// //       // On later clicks → simple flip
// //       card.classList.toggle("flipped");
// //     }
// //   });
// // }

// // --- TRACKER FLIP / ANIMATION LOGIC ---
// const card = document.getElementById("trackerCard");
// const pinEnd = document.getElementById("mapEndPin");
// const typingIndicator = document.getElementById("typingIndicator");
// const messages = document.querySelectorAll(".whatsapp-thread .msg");
// const backSide = document.querySelector(".flip-card-back");

// let hasRunOnce = false;

// if (pinEnd) {
//   pinEnd.addEventListener("click", function () {

//     // First-time animation
//     if (!hasRunOnce) {
//       hasRunOnce = true;

//       // 1. moving dot
//       const mapGraphic = document.querySelector(".map-graphic");
//       const dot = document.createElement("div");
//       dot.classList.add("moving-dot");
//       mapGraphic.appendChild(dot);

//       // 2. flip after dot completes
//       setTimeout(() => {
//         card.classList.add("flipped");
//       }, 2600);

//       // 3. typing
//       setTimeout(() => typingIndicator.classList.remove("hidden"), 2800);
//       setTimeout(() => typingIndicator.classList.add("hidden"), 4100);

//       // 4. reveal messages gradually
//       messages.forEach((msg, i) => {
//         msg.style.opacity = 0;
//         setTimeout(() => {
//           msg.style.transition = "opacity 0.4s";
//           msg.style.opacity = 1;
//         }, 4200 + i * 180);
//       });

//     } else {
//       // After first time, card behaves like normal
//       card.classList.toggle("flipped");
//     }
//   });
// }

// // --- Allow flipping BACK by tapping the BACK SIDE ---
// if (backSide) {
//   backSide.addEventListener("click", function () {
//     card.classList.remove("flipped");
//   });
// }

// =====================================================
// MASTER DOM READY WRAPPER
// =====================================================
document.addEventListener("DOMContentLoaded", function () {

  // =====================================================
  // PAYWALL LOGIC
  // =====================================================
  const input = document.getElementById("subscriberName");
  const button = document.getElementById("paywallButton");
  const hint = document.getElementById("paywallHint");
  const paidContent = document.getElementById("paid-content");

  function unlockIfValid() {
    const value = (input.value || "").trim().toLowerCase();

    if (!value) {
      hint.textContent = "At least pretend to type something, Harsh!";
      hint.style.color = "#C46A3A";
      return;
    }

    if (value === "hdoshi") {
      paidContent.classList.remove("hidden");

      hint.textContent = "Access granted. Turns out you’re the main character.";
      hint.style.color = "#7A7A7A";

      const firstUnlocked = document.getElementById("recommendations");
      if (firstUnlocked) {
        firstUnlocked.scrollIntoView({ behavior: "smooth" });
      }

      button.disabled = true;
      input.disabled = true;
    } else {
      hint.textContent = "Incorrect. L behaviour.";
      hint.style.color = "#C46A3A";
    }
  }

  button.addEventListener("click", unlockIfValid);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") unlockIfValid();
  });


  // =====================================================
  // TRACKER FLIP-CARD LOGIC
  // =====================================================
  const card = document.getElementById("trackerCard");
  const pinEnd = document.getElementById("mapEndPin");
  const typingIndicator = document.getElementById("typingIndicator");
  const messages = document.querySelectorAll(".whatsapp-thread .msg");
  const backSide = document.querySelector(".flip-card-back");

  let hasRunOnce = false;

  // -----------------------------------------------------
  // FRONT-SIDE PIN CLICK
  // -----------------------------------------------------
  if (pinEnd) {
    pinEnd.addEventListener("click", function () {

      // FIRST TIME ONLY → play animations
      if (!hasRunOnce) {
        hasRunOnce = true;

        // Moving dot animation
        const mapGraphic = document.querySelector(".map-graphic");
        const dot = document.createElement("div");
        dot.classList.add("moving-dot");
        mapGraphic.appendChild(dot);

        // Flip after animation ends
        setTimeout(() => {
          card.classList.add("flipped");
        }, 2600);

        // Typing indicator
        setTimeout(() => typingIndicator.classList.remove("hidden"), 2800);
        setTimeout(() => typingIndicator.classList.add("hidden"), 4100);

        // Reveal messages in sequence
        messages.forEach((msg, i) => {
          msg.style.opacity = 0;
          setTimeout(() => {
            msg.style.transition = "opacity 0.4s ease";
            msg.style.opacity = 1;
          }, 4200 + i * 180);
        });

      } else {
        // AFTER FIRST TIME → normal toggle flip
        card.classList.add("flipped");
      }
    });
  }

  // -----------------------------------------------------
  // BACK SIDE CLICK → flip back to map
  // -----------------------------------------------------
  if (backSide) {
    backSide.addEventListener("click", function () {
      card.classList.remove("flipped");
    });
  }

}); // END MASTER DOM WRAPPER

// --- Buy Me a Coffee Modal Logic ---
const coffeeButton = document.getElementById("coffeeButton");
const coffeeModal = document.getElementById("coffeeModal");
const closeCoffeeModal = document.getElementById("closeCoffeeModal");
const modalOkButton = document.getElementById("modalOkButton");

// Random sass lines for the close button
const sassLines = [
  "Wow. Geez. Fr?",
  "You really tried to close this? Lol.",
  "Bold of you to assume this button works.",
  "This feature is locked behind affection.",
  "Nope. Try the other button.",
  "Wow… the audacity.",
  "That’s crazy! Anyway, no.",
  "This isn’t a democracy.",
  "Haha. What made you think this would close?"
];


if (coffeeButton) {
  coffeeButton.addEventListener("click", () => {
    coffeeModal.classList.remove("hidden");
  });
}

if (closeCoffeeModal) {
    let sassLevel = 0;

closeCoffeeModal.addEventListener("click", () => {
    sassLevel++;

    const box = document.querySelector(".coffee-modal-content");
    const modalText = document.querySelector(".modal-text");

    const line = sassLines[Math.floor(Math.random() * sassLines.length)];

    let extra = "";
    if (sassLevel >= 3 && sassLevel < 6) {
      extra = "<br><span style='font-size:0.85rem; opacity:0.7;'>Bro relax.</span>";
    }
    if (sassLevel >= 6) {
      extra = "<br><span style='font-size:0.85rem; opacity:0.7;'>At this point I’m convinced you can’t read.</span>";
    }

    modalText.innerHTML = `<strong>${line}</strong>${extra}`;

    box.classList.add("shake");
    setTimeout(() => box.classList.remove("shake"), 500);
  });

}

if (modalOkButton) {
  modalOkButton.addEventListener("click", () => {
    coffeeModal.classList.add("hidden");
  });
}

// Close modal if user clicks outside the box
coffeeModal?.addEventListener("click", (e) => {
  if (e.target === coffeeModal) {
    coffeeModal.classList.add("hidden");
  }
});



