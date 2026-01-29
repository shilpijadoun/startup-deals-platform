## Technology

- **front:** Next, React
- **Server:** Node, Express
- MongoDB

## Run Locally

- MongoDB 8
- Node.js 22
- Visual Studio Code (VS Code) IDE

### Clone

Clone the project

```bash
  git clone  https://github.com/shilpijadoun/startup-deals-platform.git
```

Go to the project directory

```bash
cd startup-deals-platform
```


## Client .env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api


## Install Frontend Dependencies
cd front
npm install
npm run dev

## Backend .env
JWT_SECRET=your_secret_key

## Install Backend Dependencies
cd server
npm install
npm start

## User Script
node scripts/createUsers.js