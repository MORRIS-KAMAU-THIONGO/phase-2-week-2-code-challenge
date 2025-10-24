# Bot Battlr

**Author:** Morris Thiong’o

## Description
Bot Battlr is a React web application that allows users to build their own Bot Army. Users can view available bots, enlist them into their army, release them, and permanently delete bots from both the frontend and backend.

## Setup Instructions
1. Clone the repository and navigate to the project directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the JSON server:
   ```
   npx json-server --watch db.json --port 8001
   ```
4. In a new terminal, start the React app:
   ```
   npm start
   ```
5. Open [http://localhost:3000](http://localhost:3000) to view the app in your browser.

## Features
- View all available bots in a collection
- Enlist bots into your army (one per bot)
- Release bots from your army
- Permanently delete bots using the red "X" button
- Responsive design with hover effects

## Technologies Used
- React
- JSON Server
- CSS

## License
Educational use
