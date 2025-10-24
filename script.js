// Simple Daily Task Manager - JavaScript Implementation

class TaskManager {
    constructor() {
        this.tasks = [];
        this.userStats = {
            totalMoney: 0,
            totalXP: 0,
            items: [],
            products: [],
            badges: [],
            currentStreak: 0,
            longestStreak: 0
        };
        
        this.difficultyConfig = {
            easy: {
                baseRewardMultiplier: 1.0,
                basePunishmentMultiplier: 0.5,
                streakBonus: 1.1,
                timeLimitHours: 24
            },
            normal: {
                baseRewardMultiplier: 1.5,
                basePunishmentMultiplier: 0.8,
                streakBonus: 1.2,
                timeLimitHours: 24
            },
            medium: {
                baseRewardMultiplier: 2.0,
                basePunishmentMultiplier: 1.2,
                streakBonus: 1.3,
                timeLimitHours: 24
            },
            hard: {
                baseRewardMultiplier: 3.0,
                basePunishmentMultiplier: 1.8,
                streakBonus: 1.5,
                timeLimitHours: 24
            },
            very_hard: {
                baseRewardMultiplier: 5.0,
                basePunishmentMultiplier: 2.5,
                streakBonus: 2.0,
                timeLimitHours: 24
            },
            hell_hard: {
                baseRewardMultiplier: 10.0,
                basePunishmentMultiplier: 5.0,
                streakBonus: 3.0,
                timeLimitHours: 24
            }
        };
        
        this.currentTaskId = null;
        this.loadData();
        this.initializeEventListeners();
        this.updateStats();
        this.renderTasks();
    }
    
    initializeEventListeners() {
        console.log('Setting up event listeners...');
        
        // Task form submission
        const taskForm = document.getElementById('taskForm');
        if (taskForm) {
            taskForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.createTask();
            });
            console.log('Task form listener added');
        }
        
        // Quick task buttons
        document.querySelectorAll('.quick-task-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const title = e.currentTarget.dataset.title;
                const difficulty = e.currentTarget.dataset.difficulty;
                const description = e.currentTarget.dataset.description;
                this.createQuickTask(title, difficulty, description);
            });
        });
        console.log('Quick task buttons listeners added');
        
        // Filter change
        const taskFilter = document.getElementById('taskFilter');
        if (taskFilter) {
            taskFilter.addEventListener('change', () => {
                this.renderTasks();
            });
            console.log('Task filter listener added');
        }
        
        // Refresh button
        const refreshBtn = document.getElementById('refreshBtn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.renderTasks();
            });
            console.log('Refresh button listener added');
        }
        
        // Modal close
        const closeBtn = document.querySelector('.close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closeModal();
            });
            console.log('Modal close listener added');
        }
        
        // Task modal actions
        const completeTaskBtn = document.getElementById('completeTaskBtn');
        if (completeTaskBtn) {
            completeTaskBtn.addEventListener('click', () => {
                this.completeTask();
            });
            console.log('Complete task button listener added');
        }
        
        const failTaskBtn = document.getElementById('failTaskBtn');
        if (failTaskBtn) {
            failTaskBtn.addEventListener('click', () => {
                this.failTask();
            });
            console.log('Fail task button listener added');
        }
        
        const deleteTaskBtn = document.getElementById('deleteTaskBtn');
        if (deleteTaskBtn) {
            deleteTaskBtn.addEventListener('click', () => {
                this.deleteTask();
            });
            console.log('Delete task button listener added');
        }
        
        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('taskModal');
            if (e.target === modal) {
                this.closeModal();
            }
        });
        
        console.log('All event listeners set up successfully');
    }
    
    createTask() {
        console.log('Creating new task...');
        const title = document.getElementById('taskTitle').value.trim();
        const description = document.getElementById('taskDescription').value.trim();
        const difficulty = document.querySelector('input[name="difficulty"]:checked').value;
        const timeLimit = parseInt(document.getElementById('timeLimit').value);
        
        if (!title || !description) {
            this.showNotification('Please fill in all fields!', 'error');
            return;
        }
        
        const task = this.generateTask(title, description, difficulty, timeLimit);
        this.tasks.push(task);
        
        this.saveData();
        this.updateStats();
        this.renderTasks();
        this.clearForm();
        
        this.showNotification(`Task "${title}" created successfully!`, 'success');
    }
    
    createQuickTask(title, difficulty, description) {
        console.log('Creating quick task:', title);
        const timeLimit = 24; // Default time limit for quick tasks
        const task = this.generateTask(title, description, difficulty, timeLimit);
        this.tasks.push(task);
        
        this.saveData();
        this.updateStats();
        this.renderTasks();
        
        this.showNotification(`Quick task "${title}" created!`, 'success');
    }
    
    generateTask(title, description, difficulty, timeLimit) {
        const taskId = `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const rewards = this.generateRewards(difficulty);
        const punishments = this.generatePunishments(difficulty);
        const deadline = new Date(Date.now() + timeLimit * 60 * 60 * 1000);
        
        return {
            id: taskId,
            title: title,
            description: description,
            difficulty: difficulty,
            timeLimit: timeLimit,
            deadline: deadline.toISOString(),
            rewards: rewards,
            punishments: punishments,
            completed: false,
            createdDate: new Date().toISOString(),
            completedDate: null,
            streakCount: 0
        };
    }
    
    generateRewards(difficulty) {
        const config = this.difficultyConfig[difficulty];
        const baseMultiplier = config.baseRewardMultiplier;
        const rewards = [];
        
        // Money reward
        const moneyAmount = Math.floor(100 * baseMultiplier);
        rewards.push({
            type: 'money',
            name: 'Money',
            value: moneyAmount,
            description: `Earn ${moneyAmount} coins`
        });
        
        // Experience reward
        const expAmount = Math.floor(50 * baseMultiplier);
        rewards.push({
            type: 'experience',
            name: 'Experience',
            value: expAmount,
            description: `Gain ${expAmount} XP`
        });
        
        // Item rewards for higher difficulties
        if (['hard', 'very_hard', 'hell_hard'].includes(difficulty)) {
            const itemValue = Math.floor(25 * baseMultiplier);
            rewards.push({
                type: 'item',
                name: 'Rare Item',
                value: itemValue,
                description: `Obtain a rare item worth ${itemValue} points`
            });
        }
        
        // Product rewards for very hard and hell hard
        if (['very_hard', 'hell_hard'].includes(difficulty)) {
            const productValue = Math.floor(50 * baseMultiplier);
            rewards.push({
                type: 'product',
                name: 'Premium Product',
                value: productValue,
                description: `Unlock premium product worth ${productValue} points`
            });
        }
        
        // Badge for hell hard
        if (difficulty === 'hell_hard') {
            rewards.push({
                type: 'badge',
                name: 'Hell Master Badge',
                value: 1000,
                description: 'Exclusive badge for completing Hell Hard tasks'
            });
        }
        
        return rewards;
    }
    
    generatePunishments(difficulty) {
        const config = this.difficultyConfig[difficulty];
        const baseMultiplier = config.basePunishmentMultiplier;
        const punishments = [];
        
        // Money penalty
        const moneyPenalty = Math.floor(50 * baseMultiplier);
        punishments.push({
            type: 'money_penalty',
            name: 'Money Penalty',
            value: moneyPenalty,
            description: `Lose ${moneyPenalty} coins`
        });
        
        // Experience penalty
        const expPenalty = Math.floor(25 * baseMultiplier);
        punishments.push({
            type: 'experience_penalty',
            name: 'Experience Penalty',
            value: expPenalty,
            description: `Lose ${expPenalty} XP`
        });
        
        // Streak penalty
        const streakPenalty = Math.floor(5 * baseMultiplier);
        punishments.push({
            type: 'streak_penalty',
            name: 'Streak Penalty',
            value: streakPenalty,
            description: `Lose ${streakPenalty} streak points`
        });
        
        // Additional penalties for higher difficulties
        if (['hard', 'very_hard', 'hell_hard'].includes(difficulty)) {
            const itemPenalty = Math.floor(10 * baseMultiplier);
            punishments.push({
                type: 'item_penalty',
                name: 'Item Penalty',
                value: itemPenalty,
                description: `Lose items worth ${itemPenalty} points`
            });
        }
        
        if (['very_hard', 'hell_hard'].includes(difficulty)) {
            const productPenalty = Math.floor(20 * baseMultiplier);
            punishments.push({
                type: 'product_penalty',
                name: 'Product Penalty',
                value: productPenalty,
                description: `Lose products worth ${productPenalty} points`
            });
        }
        
        return punishments;
    }
    
    completeTask() {
        if (!this.currentTaskId) return;
        
        const task = this.tasks.find(t => t.id === this.currentTaskId);
        if (!task || task.completed) {
            this.showNotification('Task not found or already completed!', 'error');
            return;
        }
        
        // Apply rewards
        task.rewards.forEach(reward => {
            this.applyReward(reward, task.difficulty);
        });
        
        // Mark as completed
        task.completed = true;
        task.completedDate = new Date().toISOString();
        
        // Update streak
        this.userStats.currentStreak += 1;
        if (this.userStats.currentStreak > this.userStats.longestStreak) {
            this.userStats.longestStreak = this.userStats.currentStreak;
        }
        
        this.saveData();
        this.updateStats();
        this.renderTasks();
        this.closeModal();
        
        this.showNotification(`Task "${task.title}" completed! Rewards applied!`, 'success');
        this.showAchievement('Task Completed!', '🎉');
    }
    
    failTask() {
        if (!this.currentTaskId) return;
        
        const task = this.tasks.find(t => t.id === this.currentTaskId);
        if (!task || task.completed) {
            this.showNotification('Task not found or already completed!', 'error');
            return;
        }
        
        // Apply punishments
        task.punishments.forEach(punishment => {
            this.applyPunishment(punishment);
        });
        
        // Reset streak
        this.userStats.currentStreak = 0;
        
        this.saveData();
        this.updateStats();
        this.renderTasks();
        this.closeModal();
        
        this.showNotification(`Task "${task.title}" marked as failed! Punishments applied!`, 'warning');
    }
    
    deleteTask() {
        if (!this.currentTaskId) return;
        
        if (confirm('Are you sure you want to delete this task?')) {
            this.tasks = this.tasks.filter(t => t.id !== this.currentTaskId);
            this.saveData();
            this.renderTasks();
            this.closeModal();
            
            this.showNotification('Task deleted!', 'info');
        }
    }
    
    applyReward(reward, difficulty) {
        const config = this.difficultyConfig[difficulty];
        const streakBonus = 1 + (this.userStats.currentStreak * 0.1);
        const finalValue = Math.floor(reward.value * streakBonus);
        
        switch (reward.type) {
            case 'money':
                this.userStats.totalMoney += finalValue;
                break;
            case 'experience':
                this.userStats.totalXP += finalValue;
                break;
            case 'item':
                this.userStats.items.push({
                    name: reward.name,
                    value: finalValue,
                    date: new Date().toISOString()
                });
                break;
            case 'product':
                this.userStats.products.push({
                    name: reward.name,
                    value: finalValue,
                    date: new Date().toISOString()
                });
                break;
            case 'badge':
                this.userStats.badges.push({
                    name: reward.name,
                    value: finalValue,
                    date: new Date().toISOString()
                });
                break;
        }
    }
    
    applyPunishment(punishment) {
        switch (punishment.type) {
            case 'money_penalty':
                this.userStats.totalMoney = Math.max(0, this.userStats.totalMoney - punishment.value);
                break;
            case 'experience_penalty':
                this.userStats.totalXP = Math.max(0, this.userStats.totalXP - punishment.value);
                break;
            case 'streak_penalty':
                this.userStats.currentStreak = Math.max(0, this.userStats.currentStreak - punishment.value);
                break;
            case 'item_penalty':
                let itemsToRemove = punishment.value;
                while (itemsToRemove > 0 && this.userStats.items.length > 0) {
                    const item = this.userStats.items.pop();
                    itemsToRemove -= item.value;
                }
                break;
            case 'product_penalty':
                let productsToRemove = punishment.value;
                while (productsToRemove > 0 && this.userStats.products.length > 0) {
                    const product = this.userStats.products.pop();
                    productsToRemove -= product.value;
                }
                break;
        }
    }
    
    openTaskModal(task) {
        this.currentTaskId = task.id;
        
        document.getElementById('modalTitle').textContent = task.title;
        
        const modalContent = document.getElementById('modalContent');
        const timeRemaining = this.getTimeRemaining(task.deadline);
        
        modalContent.innerHTML = `
            <div class="task-details">
                <p><strong>Description:</strong> ${task.description}</p>
                <p><strong>Difficulty:</strong> <span class="task-difficulty ${task.difficulty}">${task.difficulty.replace('_', ' ').toUpperCase()}</span></p>
                <p><strong>Status:</strong> <span class="task-status ${task.completed ? 'completed' : 'pending'}">${task.completed ? 'Completed' : 'Pending'}</span></p>
                <p><strong>Time Limit:</strong> ${task.timeLimit} hours</p>
                <p><strong>Time Remaining:</strong> <span class="time-remaining ${timeRemaining.urgent ? 'urgent' : ''}">${timeRemaining.text}</span></p>
                
                <div class="rewards-section">
                    <h4>🎁 Rewards (${task.rewards.length})</h4>
                    <div class="task-rewards">
                        ${task.rewards.map(reward => `
                            <div class="reward-badge">
                                <i class="fas fa-gift"></i>
                                ${reward.name}: ${reward.value}
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="punishments-section">
                    <h4>⚠️ Punishments (${task.punishments.length})</h4>
                    <div class="task-rewards">
                        ${task.punishments.map(punishment => `
                            <div class="punishment-badge">
                                <i class="fas fa-exclamation-triangle"></i>
                                ${punishment.name}: -${punishment.value}
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        // Show/hide action buttons based on task status
        const completeBtn = document.getElementById('completeTaskBtn');
        const failBtn = document.getElementById('failTaskBtn');
        
        if (task.completed) {
            completeBtn.style.display = 'none';
            failBtn.style.display = 'none';
        } else {
            completeBtn.style.display = 'inline-flex';
            failBtn.style.display = 'inline-flex';
        }
        
        document.getElementById('taskModal').style.display = 'block';
    }
    
    getTimeRemaining(deadline) {
        const now = new Date();
        const deadlineDate = new Date(deadline);
        const diff = deadlineDate - now;
        
        if (diff <= 0) {
            return { text: 'EXPIRED', urgent: true };
        }
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        if (hours > 0) {
            return { text: `${hours}h ${minutes}m`, urgent: hours < 2 };
        } else {
            return { text: `${minutes}m`, urgent: true };
        }
    }
    
    closeModal() {
        document.getElementById('taskModal').style.display = 'none';
        this.currentTaskId = null;
    }
    
    renderTasks() {
        const taskList = document.getElementById('taskList');
        const filter = document.getElementById('taskFilter').value;
        
        let filteredTasks = this.tasks;
        
        if (filter === 'pending') {
            filteredTasks = this.tasks.filter(task => !task.completed);
        } else if (filter === 'completed') {
            filteredTasks = this.tasks.filter(task => task.completed);
        } else if (filter !== 'all') {
            filteredTasks = this.tasks.filter(task => task.difficulty === filter);
        }
        
        if (filteredTasks.length === 0) {
            taskList.innerHTML = `
                <div class="no-tasks">
                    <i class="fas fa-inbox"></i>
                    <p>No tasks found. Create your first task!</p>
                </div>
            `;
            return;
        }
        
        taskList.innerHTML = filteredTasks.map(task => {
            const timeRemaining = this.getTimeRemaining(task.deadline);
            return `
                <div class="task-item ${task.difficulty} ${task.completed ? 'completed' : ''}" onclick="taskManager.openTaskModal(${JSON.stringify(task).replace(/"/g, '&quot;')})">
                    <div class="task-header">
                        <div>
                            <div class="task-title">${task.title}</div>
                            <div class="task-difficulty ${task.difficulty}">
                                ${this.getDifficultyIcon(task.difficulty)} ${task.difficulty.replace('_', ' ').toUpperCase()}
                            </div>
                            <div class="time-info ${timeRemaining.urgent ? 'urgent' : ''}">
                                <i class="fas fa-clock"></i> ${timeRemaining.text}
                            </div>
                        </div>
                        <div class="task-status ${task.completed ? 'completed' : 'pending'}">
                            ${task.completed ? '✅ Completed' : '⏳ Pending'}
                        </div>
                    </div>
                    <div class="task-description">${task.description}</div>
                    <div class="task-rewards">
                        <div class="reward-badge">
                            <i class="fas fa-gift"></i>
                            ${task.rewards.length} rewards
                        </div>
                        <div class="punishment-badge">
                            <i class="fas fa-exclamation-triangle"></i>
                            ${task.punishments.length} penalties
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    getDifficultyIcon(difficulty) {
        const icons = {
            easy: '🟢',
            normal: '🔵',
            medium: '🟡',
            hard: '🟠',
            very_hard: '🔴',
            hell_hard: '⚫'
        };
        return icons[difficulty] || '🔵';
    }
    
    updateStats() {
        document.getElementById('totalMoney').textContent = this.userStats.totalMoney;
        document.getElementById('totalXP').textContent = this.userStats.totalXP;
        document.getElementById('currentStreak').textContent = this.userStats.currentStreak;
        document.getElementById('totalItems').textContent = this.userStats.items.length;
        document.getElementById('totalProducts').textContent = this.userStats.products.length;
        document.getElementById('totalBadges').textContent = this.userStats.badges.length;
    }
    
    clearForm() {
        document.getElementById('taskTitle').value = '';
        document.getElementById('taskDescription').value = '';
        document.getElementById('easy').checked = true;
        document.getElementById('timeLimit').value = '24';
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${this.getNotificationIcon(type)}"></i>
            <span>${message}</span>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.2);
            z-index: 1002;
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 600;
            transform: translateX(400px);
            transition: transform 0.5s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 3000);
    }
    
    showAchievement(title, icon) {
        const notification = document.getElementById('achievementNotification');
        const text = document.getElementById('achievementText');
        
        text.textContent = title;
        notification.querySelector('i').textContent = icon;
        
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
    
    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }
    
    getNotificationColor(type) {
        const colors = {
            success: 'linear-gradient(135deg, #27ae60, #229954)',
            error: 'linear-gradient(135deg, #e74c3c, #c0392b)',
            warning: 'linear-gradient(135deg, #f39c12, #e67e22)',
            info: 'linear-gradient(135deg, #3498db, #2980b9)'
        };
        return colors[type] || colors.info;
    }
    
    saveData() {
        const data = {
            tasks: this.tasks,
            userStats: this.userStats
        };
        localStorage.setItem('taskManagerData', JSON.stringify(data));
    }
    
    loadData() {
        const data = localStorage.getItem('taskManagerData');
        if (data) {
            try {
                const parsed = JSON.parse(data);
                this.tasks = parsed.tasks || [];
                this.userStats = parsed.userStats || {
                    totalMoney: 0,
                    totalXP: 0,
                    items: [],
                    products: [],
                    badges: [],
                    currentStreak: 0,
                    longestStreak: 0
                };
            } catch (e) {
                console.error('Error loading data:', e);
                this.tasks = [];
                this.userStats = {
                    totalMoney: 0,
                    totalXP: 0,
                    items: [],
                    products: [],
                    badges: [],
                    currentStreak: 0,
                    longestStreak: 0
                };
            }
        }
    }
}

// Initialize the application
let taskManager;

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing task manager...');
    try {
        taskManager = new TaskManager();
        console.log('Task manager initialized successfully');
    } catch (error) {
        console.error('Error initializing task manager:', error);
    }
});

// Global function for task modal (called from HTML)
function openTaskModal(task) {
    if (taskManager) {
        taskManager.openTaskModal(task);
    } else {
        console.error('Task manager not initialized');
    }
}