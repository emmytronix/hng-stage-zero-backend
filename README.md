# Dynamic Profile Endpoint

A simple RESTful API that returns profile information along with a random cat fact fetched from an external API.

## Features

- GET `/me` endpoint returning profile information
- Dynamic UTC timestamp in ISO 8601 format
- Integration with Cat Facts API
- Error handling for API failures
- Content-Type set to application/json

## Live Demo
https://hng-stage-zero-backend-production-1abf.up.railway.app/me


## Getting Started

### Prerequisites

- Node.js
- npm 

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```
USER_EMAIL=your.email@example.com
USER_NAME=Your Full Name
USER_STACK=Your Technology Stack
PORT=3000  # Or your preferred port
```

## Installation

### For Node.js/Express

1. Clone this repository
```bash
git clone git@github.com:emmytronix/hng-stage-zero-backend.git
```

2. Install dependencies
```bash
npm install express axios cors dotenv
npm install nodemon --save-dev
```

3. Start the server
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```


## Usage

Send a GET request to the `/me` endpoint:

```
curl http://localhost:3000/me
```

Example response:

```json
{
  "status": "success",
  "user": {
    "email": "your.email@example.com",
    "name": "Your Full Name",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-16T10:15:22.789Z",
  "fact": "Cats have 32 muscles in each ear."
}
```

## Deployment

This API can be deployed to various cloud platforms:

### Railway
1. Create a new project on Railway
2. Connect your GitHub repository
3. Add environment variables in Railway's dashboard
4. Deploy the application


## Technologies Used

- Node.js with Express.js
- Axios / Requests for HTTP requests
- dotenv for environment variable management
- CORS middleware for cross-origin requests

