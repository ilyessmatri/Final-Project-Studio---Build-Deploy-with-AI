# 🎯 Daily Task Manager

A comprehensive web-based daily task management system with difficulty levels, rewards, and punishments to help you stay motivated and track your progress!

## ✨ Features

### 🎮 Difficulty Levels
- **Easy** 🟢 - Simple tasks with basic rewards
- **Normal** 🔵 - Standard tasks with moderate rewards  
- **Medium** 🟡 - Challenging tasks with good rewards
- **Hard** 🟠 - Difficult tasks with high rewards
- **Very Hard** 🔴 - Extreme tasks with excellent rewards
- **Hell Hard** ⚫ - Ultimate challenges with maximum rewards

### 🎁 Reward System
- **Money** 💰 - Earn coins for completing tasks
- **Experience** ⭐ - Gain XP to level up
- **Items** 🎒 - Collect rare items
- **Products** 📦 - Unlock premium products
- **Badges** 🏆 - Earn exclusive achievement badges

### ⚠️ Punishment System
- **Money Penalty** - Lose coins for failing tasks
- **Experience Penalty** - Lose XP for incomplete tasks
- **Streak Penalty** - Break your completion streak
- **Item/Product Loss** - Lose collected items for higher difficulties

### 📊 Progress Tracking
- **Streak System** 🔥 - Build and maintain completion streaks
- **Statistics** 📈 - Track money, XP, items, and achievements
- **Task History** 📋 - View all completed and pending tasks
- **Data Persistence** 💾 - Your progress is automatically saved

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server or installation required!

### Installation
1. Download all files to a folder
2. Open `index.html` in your web browser
3. Start creating and managing your tasks!

### Running the Application
Simply open `index.html` in any modern web browser. The application runs entirely in your browser with no server required!

## 🎮 How to Use

### Creating Tasks
1. **Manual Creation**: Enter title, description, and select difficulty
2. **Quick Tasks**: Choose from predefined task templates
3. **Custom Tasks**: Create your own personalized challenges

### Task Management
- **Complete Tasks**: Mark tasks as done to earn rewards
- **Fail Tasks**: Mark tasks as failed (applies punishments)
- **View Progress**: Check your statistics and achievements
- **Filter Tasks**: View tasks by difficulty or status

### Difficulty Scaling
- **Easy**: 1x rewards, 0.5x punishments
- **Normal**: 1.5x rewards, 0.8x punishments  
- **Medium**: 2x rewards, 1.2x punishments
- **Hard**: 3x rewards, 1.8x punishments
- **Very Hard**: 5x rewards, 2.5x punishments
- **Hell Hard**: 10x rewards, 5x punishments

### Streak Bonuses
- Complete tasks consecutively to build streaks
- Streaks provide bonus multipliers on rewards
- Higher streaks = better rewards!

## 📁 File Structure

```
Daily Task Manager/
├── index.html          # Main HTML file
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎯 Example Tasks

### Easy Tasks
- Morning exercise (30 minutes)
- Read for 1 hour
- Meditate for 15 minutes

### Normal Tasks  
- Learn a new skill for 2 hours
- Complete a work project
- Practice an instrument for 1 hour

### Medium Tasks
- Study for 3 hours straight
- Complete a fitness challenge
- Write a detailed report

### Hard Tasks
- Master a difficult skill
- Complete a major project
- Take on a leadership role

### Very Hard Tasks
- Extreme physical challenge
- Complex problem solving
- High-stakes decision making

### Hell Hard Tasks
- Ultimate mastery challenges
- Extreme endurance tasks
- Legendary achievements

## 🔧 Customization

### Adding New Reward Types
Edit `script.js` and modify the `generateRewards()` method to add new reward types.

### Modifying Difficulty Scaling
Adjust the `difficultyConfig` object in the `TaskManager` class to change reward/punishment multipliers.

### Custom Task Templates
Add new quick tasks in the `quick-task-grid` section of `index.html` and update the corresponding JavaScript event handlers.

## 💾 Data Storage

Your progress is automatically saved to your browser's localStorage. This includes:
- All your tasks (completed and pending)
- Your statistics (money, XP, items, etc.)
- Your streak information
- Achievement history

## 🎨 Web Interface Features

### Modern Web Design
- Responsive design that works on desktop, tablet, and mobile
- Beautiful gradient backgrounds and smooth animations
- Color-coded difficulty levels with intuitive icons
- Interactive task management with modal dialogs
- Real-time statistics dashboard
- Quick task creation buttons
- Task filtering and sorting
- Achievement notifications
- Smooth transitions and hover effects

## 🏆 Tips for Success

1. **Start Small**: Begin with Easy tasks to build momentum
2. **Build Streaks**: Complete tasks daily to maximize rewards
3. **Challenge Yourself**: Gradually increase difficulty for better rewards
4. **Track Progress**: Regularly check your statistics and achievements
5. **Stay Consistent**: Use the streak system to maintain motivation

## 🐛 Troubleshooting

### Common Issues
- **Data not saving**: Ensure your browser allows localStorage
- **Interface not loading**: Make sure you're using a modern web browser
- **Tasks not appearing**: Check browser console for JavaScript errors

### Reset Data
To start fresh, open browser developer tools (F12), go to Application/Storage tab, find localStorage, and delete the 'taskManagerData' entry.

## 🤝 Contributing

Feel free to enhance this system by:
- Adding new reward types
- Creating custom difficulty levels
- Implementing new features
- Improving the user interface
- Adding data visualization

## 📄 License

This project is open source and available under the MIT License.

---

**Happy tasking! 🎯✨**

Remember: The journey of a thousand miles begins with a single step. Start with Easy tasks and work your way up to Hell Hard challenges!
