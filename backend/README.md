# Backend for Multi-Server Sample Project

This backend is built using Node.js and Express, and it connects to a MongoDB database. It serves as the API for the multi-server sample project.

## Project Structure

```
backend
├── src
│   ├── app.js               # Entry point of the application
│   ├── controllers          # Contains business logic for routes
│   │   └── index.js
│   ├── models               # Defines Mongoose models
│   │   └── index.js
│   ├── routes               # Sets up Express routes
│   │   └── index.js
│   └── config               # Database configuration
│       └── db.js
├── package.json             # NPM configuration file
├── .env                     # Environment variables
└── README.md                # Project documentation
```

## Getting Started

### Prerequisites

- Node.js (version x.x.x)
- MongoDB (version x.x.x)

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/microsoft/vscode-extension-samples.git
   ```

2. Navigate to the backend directory:
   ```
   cd backend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

### Configuration

1. Create a `.env` file in the backend directory and add your MongoDB connection string:
   ```
   MONGODB_URI=your_mongodb_connection_string
   ```

### Running the Application

To start the server, run:
```
npm start
```

The server will be running on `http://localhost:3000`.

### API Endpoints

- `GET /items` - Retrieve all items
- `POST /items` - Create a new item

### Contributing

Feel free to submit issues and pull requests. 

### License

This project is licensed under the MIT License.