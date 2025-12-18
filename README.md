Life Visualizer is an interactive web experience that transforms personal text moments into calming, mood-based visual scenes.
Users describe a moment from their life, and the system detects the emotional tone (mood) and visualizes it using cinematic background videos.

✨ Features

📝 Text-based input for personal moments

🧠 AI-powered mood detection

🎥 Dynamic background video changes based on mood

🌈 Calm, dreamy, aesthetic UI

🔁 Go Back option (no page reload required)

⚡ Fast frontend-only experience with a lightweight backend

🎭 Supported Moods

The system currently detects and visualizes the following moods:

Calm

Happy

Sad

Dreamy

Intense

Each mood maps to a unique background video for immersive visualization.

🛠️ Tech Stack
Frontend

HTML5

CSS3 (modular styles)

Vanilla JavaScript

Video backgrounds (<video>)

Backend

Node.js

Express.js

AI API (DeepSeek / Gemini / OpenAI compatible)

REST API (/analyze endpoint)


🚀 How to Run the Project
1️⃣ Start Backend Server
cd backend
npm install
npm start


Server will run on:

http://localhost:5000

2️⃣ Open Frontend

Simply open:

frontend/index.html


or use Live Server / local hosting (127.0.0.1:5500).

🧪 Sample Prompts to Test
I am sitting quietly near the ocean feeling calm

I am laughing with my friends in a sunny park

I am thinking deeply while watching the stars

I feel lonely while watching the rain at night

I am running with full energy chasing my goals

🔄 User Flow

User enters a life moment

Clicks Visualize

AI detects mood

Background video updates

Detected mood is displayed

User can click Go Back to try again

🎯 Project Purpose

Life Visualizer explores how text, emotion, and visuals can merge to create a calming, reflective digital experience.
It demonstrates concepts from:

Human–Computer Interaction

AI + UI integration

Emotional design

Multimedia visualization

🌱 Future Enhancements

🎭 Action-based animations (run / walk / sleep)

🎶 Mood-based background music

🎙️ Voice input

🌈 Animated transitions

📱 Mobile optimization
