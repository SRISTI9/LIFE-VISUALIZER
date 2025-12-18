const visualizeBtn = document.getElementById("visualizeBtn");
const backBtn = document.getElementById("backBtn");

const inputScreen = document.getElementById("inputScreen");
const visualScreen = document.getElementById("visualScreen");

const textarea = document.querySelector("textarea");
const moodText = document.getElementById("moodText");
const bgVideo = document.getElementById("bgVideo");

visualizeBtn.addEventListener("click", async () => {
  const text = textarea.value.trim();
  if (!text) return;

  // Switch screens
  inputScreen.classList.remove("active");
  visualScreen.classList.add("active");

  // Temporary loading text
  moodText.innerText = "Visualizing your moment...";
  moodText.style.opacity = "0.8";

  try {
    const res = await fetch("http://localhost:5000/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });

    const data = await res.json();
    const mood = data.mood || "calm";

    console.log("MOOD:", mood);

    // Update background video
    bgVideo.src = `assets/video/${mood}.mp4`;
    bgVideo.load();
    bgVideo.play();

    // Show detected mood
    moodText.innerText = `Mood detected: ${mood.toUpperCase()}`;
    moodText.style.opacity = "1";

  } catch (err) {
    console.error(err);
    moodText.innerText = "Something went wrong 😢";
  }
});

// GO BACK
backBtn.addEventListener("click", () => {
  visualScreen.classList.remove("active");
  inputScreen.classList.add("active");

  textarea.value = "";

  // Reset UI
  moodText.innerText = "";
  bgVideo.src = "assets/video/bg.mp4";
  bgVideo.load();
});
