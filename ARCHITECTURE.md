# Architecture

Browser UI → Express API → in-memory demo menu.

`public/` holds the frontend. `src/server.js` serves static assets and JSON endpoints. Menu data currently lives in memory and resets on restart.

Before real ordering, design persistence, authentication, input validation, rate limits, privacy controls, and server-side price calculations. Do not collect real payment details in this demo.
