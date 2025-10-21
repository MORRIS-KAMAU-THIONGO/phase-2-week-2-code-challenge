# Bot Battlr

Welcome to **Bot Battlr**, the one and only spot in the known universe where you can custom build your own Bot Army!

## Description

This is a React application that allows users to browse through a list of robots, view their details, and enlist them into their army. Users can also release bots from their army or discharge them permanently.

## Features

- View profiles of all bots in the BotCollection
- Enlist a bot into your army by clicking on it (bots can only be enlisted once)
- Release a bot from your army
- Discharge a bot from service forever (removes from backend and army)

## Setup

1. Clone this repository.
2. Install dependencies: `npm install`
3. Start the JSON server: `json-server --watch db.json -p 8001`
4. In a new terminal, start the React app: `npm start`

## Usage

- Visit `http://localhost:3000` to view the app.
- Click on a bot card in the "All Bots" section to enlist it into your army.
- In the "Your Bot Army" section, click "Release" to remove a bot from your army.
- Click the red "x" button to discharge a bot permanently.

## Technologies Used

- React
- Axios for HTTP requests
- JSON Server for mock backend

## Learning Goals

This project practices:
- React components
- Props and state management
- Event handling
- Data fetching with Axios
