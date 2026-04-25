# **App Name**: QueueSmart

## Core Features:

- Citizen Authentication & Onboarding: Secure Google Sign-In for citizens and staff, redirecting users to appropriate dashboards based on their assigned role in Firestore.
- Center Discovery & Information: Interactive map display showing nearby public service centers with real-time queue status (green, amber, red markers) using Google Maps and Places API. Provides detailed center information and an option to join the queue.
- Virtual Token Booking: Allows citizens to select a service type, book a unique digital token, and receive a QR code for their turn, saved in Firestore. Supports Aadhaar-style token numbering.
- Live Queue Tracking & Notifications: Real-time updates on a user's position in the queue, including an estimated wait time calculated by a Gemini API-powered tool. Sends Firebase Cloud Messaging push notifications and Gmail API email notifications when a user's turn is approaching (3 positions away).
- Smart Visit Planner: A Gemini API-powered tool that provides personalized recommendations for the best time to visit a center, expected crowd levels, and lists necessary documents based on historical data.
- AI Chatbot: A floating chat button opening a Gemini API-powered tool that acts as a QueueSmart assistant for Indian citizens, providing information on queue status, required documents, best visit times, and general public service guidance in English or Hinglish, with voice input support.
- My Tokens: Provides a history of all past and current tokens with status badges. Allows cancellation of waiting tokens, updating Firestore and reshuffling the queue.
- Admin Counter Panel: For staff to manage queues, showing the current token being served at each counter. Includes a 'Call Next' button that updates Firestore, sends FCM to the next user, and a feature to mark 'No Show' tokens (auto-skip after 5 minutes).
- Admin Queue Overview: Provides staff with a live list of all waiting tokens, displaying user names, service types, wait times, and a priority badge for senior citizens (age > 60) or differently-abled users, with sorting by priority.
- Analytics Dashboard: Displays key metrics and trends using BigQuery or Firestore aggregations, including tokens served today, average wait time, peak hour charts, and 7-day trend lines, with PDF export functionality.
- Center Management: Allows administrators to add/edit service types, set maximum daily tokens per service, configure operating hours, and enable/disable queues for their respective centers.
- Assisted Token Booking (Staff): A feature in the Staff Dashboard allowing staff to create tokens on behalf of non-smartphone users, automatically detecting and marking priority for senior citizens (>60) or differently-abled users.
- Family Booking Feature: Enables logged-in users to book tokens for themselves or family members, capturing name, age, and relation, and automatically applying priority logic for eligible family members.
- SMS-Based Booking Simulation: A UI feature to simulate SMS token booking, where users input command-like strings (e.g., 'QUEUE BLR HOSPITAL OPD'), and the system processes it to generate a token and provide a simulated response.
- IVR Booking Concept Simulation: A UI mock-up demonstrating a step-based IVR (Interactive Voice Response) booking flow, allowing users to simulate language, center, and service selection via keypad inputs to generate a token.
- Self-Service Kiosk Mode: A dedicated full-screen UI mode for self-service kiosks, featuring large buttons, minimal text, English/Kannada toggle, and a simplified flow for service selection and token generation, including a 'Senior Citizen' quick button.
- Role-Based Footer Access: Consolidates all privileged login links (Admin, Staff, Super Admin) within a dedicated footer section. Clicking these links opens a modal Google Sign-In dialog, redirecting users to the appropriate dashboard based on their role authenticated via Firebase.

## Style Guidelines:

- Primary color: Sophisticated deep blue-grey (#324A75) for reliability and professional efficiency. HSL: (220, 45%, 35%).
- Background color: Near-white with a very subtle cool tone (#F7F8F9) for clarity and cleanliness. HSL: (220, 10%, 97%).
- Accent color: Vibrant clear violet (#7342F5) for key actions and highlights, evoking innovation. HSL: (250, 70%, 55%).
- Footer color scheme: Dark theme with soft gradients, incorporating subtle Bangalore city lights inspired colors.
- Body and headline font: 'Inter' (sans-serif) for its modern, objective, and highly legible appearance, suitable for both headlines and detailed information displays, aligning with Material Design 3.
- Clean, outlined Material Symbols icons that visually represent queues, tokens, maps, and services, ensuring instant recognition and a modern aesthetic.
- Responsive layout leveraging Material Design 3 components. Landing page features a full-screen looping video of Bangalore cityscape with a dark overlay and a centrally placed glassmorphism hero card. Content areas are clean and organized for easy navigation.
- Professional, responsive footer inspired by Bangalore, incorporating glassmorphism and blur effects, with sections for branding, quick links, subtle admin access, team info, Bangalore identity, contact, and copyright.
- Subtle and functional animations on state changes, token updates, and navigation transitions to provide visual feedback and enhance the user experience without being distracting. Progressive loading animations for map data.
- Smooth hover animations for interactive elements, particularly within the footer, to enhance user feedback and aesthetic appeal.
- Incorporate some 3D motion animation and effects to enhance visual engagement and interactivity.