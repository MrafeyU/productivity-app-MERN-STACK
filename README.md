# Productivity App - MERN Stack

A comprehensive productivity management application built with the MERN stack (MongoDB, Express.js, React, Node.js). This application helps users manage their tasks, goals, reminders, meetings, and team communication in one centralized platform.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure JWT-based authentication with registration and login
- **Task Management**: Create, update, delete, and track task progress
- **Goal Tracking**: Set and monitor personal and professional goals
- **Reminders**: Schedule and manage important reminders
- **Meeting Management**: Organize and track meetings
- **Messaging System**: Real-time communication between team members
- **Dashboard**: Comprehensive overview with statistics and charts

### UI/UX Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dark/Light Mode**: Toggle between themes for better user experience
- **Modern UI**: Clean, intuitive interface built with Tailwind CSS
- **Animations**: Smooth transitions and micro-interactions with Framer Motion
- **Real-time Updates**: Live data synchronization across the application

## 🛠️ Tech Stack

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: Authentication tokens
- **bcryptjs**: Password hashing
- **CORS**: Cross-origin resource sharing

### Frontend
- **React 18**: UI library
- **Vite**: Build tool and development server
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Lucide React**: Icon library
- **Recharts**: Chart library for data visualization

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- Git

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/MrafeyU/productivity-app-MERN-STACK.git
   cd productivity-app-MERN-STACK
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the server directory:
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database
   JWT_SECRET=your-super-secret-jwt-key-here
   CLIENT_ORIGIN=http://localhost:5173
   PORT=5001
   ```

4. **Start the server**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Install client dependencies**
   ```bash
   cd client
   npm install
   ```

2. **Environment Configuration**
   Create a `.env` file in the client directory:
   ```env
   VITE_API_URL=http://localhost:5001
   VITE_SOCKET_URL=http://localhost:5001
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

## 🏃‍♂️ Running the Application

1. **Start the backend server** (from server directory):
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5001`

2. **Start the frontend client** (from client directory):
   ```bash
   npm run dev
   ```
   Client will run on `http://localhost:5173`

3. **Access the application**:
   Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
productivity-app-MERN-STACK/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context providers
│   │   ├── api/          # API configuration
│   │   └── styles/       # CSS and styling
│   ├── public/           # Static assets
│   └── package.json
├── server/               # Node.js backend
│   ├── controllers/      # Route controllers
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── socket/          # Socket.io configuration
│   └── server.js        # Main server file
└── README.md
```

## 🔐 Security Features

- **Password Hashing**: All passwords are hashed using bcryptjs
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation for all user inputs
- **CORS Protection**: Configured for secure cross-origin requests
- **Environment Variables**: Sensitive data stored in environment variables
- **User Authorization**: Protected routes with authentication middleware

## 🎨 UI Components

### Dashboard
- Task statistics with visual cards
- Progress charts and goal tracking
- Recent tasks and reminders
- Calendar widget
- Meeting schedule

### Task Management
- Create, edit, and delete tasks
- Task status tracking (pending, in-progress, completed, closed)
- Progress percentage tracking
- Due date management
- Task filtering and sorting

### Goal Tracking
- Set and monitor goals
- Progress visualization with donut charts
- Goal categorization

### Messaging
- Real-time messaging between users
- User directory
- Message history

## 🚀 Deployment

### Backend Deployment (Heroku)
1. Create a Heroku app
2. Set environment variables in Heroku dashboard
3. Connect GitHub repository
4. Enable automatic deployments

### Frontend Deployment (Vercel/Netlify)
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Configure environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Muhammad Rafey Umar**
- GitHub: [@MrafeyU](https://github.com/MrafeyU)

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for the flexible database
- Tailwind CSS for the utility-first approach
- All open-source contributors

## 📞 Support

If you have any questions or need help with the application, please open an issue on GitHub or contact the author.

---

**Happy Coding! 🎉**