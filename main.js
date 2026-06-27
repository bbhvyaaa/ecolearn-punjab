/**
 * main.js
 * Core app logic: user stats, notifications, tasks, quiz, EcoStore,
 * tree planting guide, and level routing.
 */

// ─── State ────────────────────────────────────────────────────────────────────
let userStats = { ecocash: 84.50, points: 8450, streak: 7, treesPlanted: 0 };

// ─── Notifications ────────────────────────────────────────────────────────────
function showNotification(icon, message, type = 'success') {
    const el = document.getElementById('notification');
    document.getElementById('notificationIcon').textContent = icon;
    document.getElementById('notificationText').textContent = message;
    const colours = { success: 'bg-green-500 text-white', warning: 'bg-yellow-500 text-black', error: 'bg-red-500 text-white', info: 'bg-blue-500 text-white' };
    el.querySelector('div').className = `px-6 py-3 rounded-lg shadow-lg ${colours[type] || colours.success}`;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 3000);
}

// ─── Achievements ─────────────────────────────────────────────────────────────
function showAchievement(icon, title, description, reward) {
    document.getElementById('achievementIcon').textContent = icon;
    document.getElementById('achievementTitle').textContent = title;
    document.getElementById('achievementDesc').textContent = description;
    document.getElementById('achievementReward').textContent = reward;
    document.getElementById('achievementModal').classList.add('show');
}

function closeAchievement() {
    document.getElementById('achievementModal').classList.remove('show');
}

// ─── Stats & Progress ─────────────────────────────────────────────────────────
function updateStats() {
    document.getElementById('ecocashAmount').textContent = userStats.ecocash.toFixed(2);
    document.getElementById('dashboardEcocash').textContent = userStats.ecocash.toFixed(2);
    document.getElementById('totalPoints').textContent = userStats.points.toLocaleString();
    document.getElementById('currentProgress').textContent = userStats.points.toLocaleString();
    document.getElementById('treeProgress').textContent = userStats.points.toLocaleString();
    document.getElementById('streakCount').textContent = userStats.streak;
    document.getElementById('dayStreak').textContent = userStats.streak;
    document.getElementById('treesPlanted').textContent = userStats.treesPlanted;
}

function updateProgressBars() {
    const pct = Math.min((userStats.points / 10000) * 100, 100);
    document.getElementById('levelProgress').style.width = pct + '%';
    document.getElementById('treeProgressBar').style.width = pct + '%';
}

// ─── Tasks ────────────────────────────────────────────────────────────────────
const TASKS = {
    water: { icon: '💧', message: 'Water a plant to earn 50 points!', points: 50 },
    tree:  { icon: '🌱', message: 'Plant a tree to earn 100 points!', points: 100 },
    waste: { icon: '♻️', message: 'Demonstrate waste segregation for 75 points!', points: 75 }
};

function startTask(taskType) {
    const task = TASKS[taskType];
    showNotification(task.icon, task.message);
    setTimeout(() => completeTask(taskType, task.points), 2500);
}

function completeTask(taskType, points) {
    userStats.points += points;
    userStats.ecocash += points * 0.01;
    updateStats();
    updateProgressBars();
    showAchievement('🏆', 'Task Completed!', `You completed the ${taskType} task!`, `+${points} points  +₹${(points * 0.01).toFixed(2)} EcoCash`);
}

// ─── EcoStore ─────────────────────────────────────────────────────────────────
function switchCategory(category) {
    document.querySelectorAll('[data-category]').forEach(el => {
        el.style.display = (category === 'all' || el.dataset.category === category) ? 'block' : 'none';
    });
    ['all', 'bottles', 'seeds', 'books'].forEach(c => {
        const tab = document.getElementById(c + 'Tab');
        tab.className = c === category
            ? 'px-4 py-2 rounded bg-green-500 text-white'
            : 'px-4 py-2 rounded text-gray-400 hover:text-white';
    });
}

function buyProduct(name, cost) {
    if (userStats.ecocash >= cost) {
        userStats.ecocash -= cost;
        updateStats();
        showNotification('🛒', `Purchased ${name}! Spent ₹${cost} EcoCash.`);
    } else {
        showNotification('❌', 'Not enough EcoCash!', 'error');
    }
}

// ─── Daily Quiz ───────────────────────────────────────────────────────────────
const QUIZ_QUESTIONS = [
    { q: 'Which gas is primarily responsible for global warming?', options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'], correct: 1 },
    { q: 'Which of the following is a renewable energy source?',  options: ['Coal', 'Petroleum', 'Solar Energy', 'Natural Gas'], correct: 2 },
    { q: 'What is the state tree of Punjab?', options: ['Neem', 'Shisham (Tali)', 'Banyan', 'Peepal'], correct: 1 }
];
let quizIndex = 0;

function showQuiz() {
    const section = document.getElementById('quiz-section');
    section.style.display = 'block';
    section.scrollIntoView({ behavior: 'smooth' });
}

function selectAnswer(answerIndex) {
    const current = QUIZ_QUESTIONS[quizIndex];
    if (answerIndex === current.correct) {
        userStats.points += 50;
        userStats.ecocash += 0.50;
        showNotification('🎉', 'Correct! +50 points');
    } else {
        showNotification('❌', `Wrong! Answer: ${current.options[current.correct]}`, 'error');
    }
    quizIndex = (quizIndex + 1) % QUIZ_QUESTIONS.length;
    const next = QUIZ_QUESTIONS[quizIndex];
    document.getElementById('questionText').textContent = next.q;
    document.querySelectorAll('#quizContent button').forEach((btn, i) => {
        btn.textContent = `${String.fromCharCode(65 + i)}) ${next.options[i]}`;
    });
    updateStats();
    updateProgressBars();
}

// ─── Tree Planting Guide ──────────────────────────────────────────────────────
const TREE_DATABASE = [
    { name: 'Neem', emoji: '🌳', soils: ['alluvial','sandy','loamy'], seasons: ['monsoon','winter'], spaces: ['medium','large'], care: 'Low maintenance, drought tolerant', growth: '15–20 ft in 5 years', benefits: ['Air purifying','Medicinal'] },
    { name: 'Shisham (Tali)', emoji: '🌳', soils: ['alluvial','loamy'], seasons: ['monsoon'], spaces: ['large'], care: 'Water weekly', growth: '20–25 ft in 6 years', benefits: ['Timber','Shade'] },
    { name: 'Amaltas', emoji: '🌼', soils: ['sandy','loamy'], seasons: ['spring','monsoon'], spaces: ['small','medium'], care: 'Low watering', growth: '10–12 ft in 4 years', benefits: ['Yellow blooms','Medicinal'] },
    { name: 'Peepal', emoji: '🌳', soils: ['alluvial','clay','loamy'], seasons: ['monsoon'], spaces: ['large'], care: 'Minimal once established', growth: '20+ ft in 5 years', benefits: ['Oxygen','Cultural significance'] },
    { name: 'Arjuna', emoji: '🌲', soils: ['alluvial','loamy'], seasons: ['monsoon'], spaces: ['medium','large'], care: 'Regular watering first year', growth: '15 ft in 4 years', benefits: ['Medicinal','Riverbank stabilisation'] }
];

function openTreePlantingGuide() {
    document.getElementById('treePlantingModal').classList.add('show');
}

function closeTreePlantingGuide() {
    document.getElementById('treePlantingModal').classList.remove('show');
}

function updateTreeRecommendations() {
    const soil   = document.getElementById('soilSelect').value;
    const season = document.getElementById('seasonSelect').value;
    const space  = document.getElementById('spaceSelect').value;
    if (!soil) return;

    const matches = TREE_DATABASE.filter(t =>
        t.soils.includes(soil) && t.seasons.includes(season) && t.spaces.includes(space)
    );

    const container = document.getElementById('recommendedTreesList');
    if (!matches.length) {
        container.innerHTML = '<p class="text-gray-400">No specific matches — Neem is a great all-rounder for your conditions.</p>';
        return;
    }
    container.innerHTML = matches.map(t => `
        <div class="bg-slate-600/50 rounded-lg p-4 mb-3">
            <div class="flex items-center space-x-3 mb-2">
                <span class="text-3xl">${t.emoji}</span>
                <div>
                    <h5 class="font-semibold text-green-400">${t.name}</h5>
                    <p class="text-xs text-gray-400">Growth: ${t.growth}</p>
                </div>
            </div>
            <p class="text-sm text-gray-300 mb-1">Care: ${t.care}</p>
            <div class="flex flex-wrap gap-1">${t.benefits.map(b => `<span class="bg-green-500/20 text-green-400 px-2 py-0.5 rounded text-xs">${b}</span>`).join('')}</div>
        </div>
    `).join('');
}

function startTreePlantingTask() {
    closeTreePlantingGuide();
    startTask('tree');
}

// ─── Leaderboard ──────────────────────────────────────────────────────────────
function switchLeaderboard(tab) {
    ['students', 'schools', 'districts'].forEach(t => {
        const el = document.getElementById(t + 'Tab');
        el.className = t === tab
            ? 'px-4 py-2 rounded bg-green-500 text-white'
            : 'px-4 py-2 rounded text-gray-400 hover:text-white';
    });
}

// ─── Level Routing ────────────────────────────────────────────────────────────
function enterLevel2() {
    document.body.innerHTML = `
        <div class="gradient-bg min-h-screen text-white p-6">
            <div class="max-w-6xl mx-auto">
                <div class="flex justify-between items-center mb-8 border-b border-green-500/20 pb-4">
                    <h1 class="text-3xl font-bold text-green-400">🎮 Level 2: EcoCraft Punjab</h1>
                    <div class="flex items-center space-x-4">
                        <span class="bg-green-500/20 px-3 py-1 rounded-full text-green-400">💰 ₹${userStats.ecocash.toFixed(2)} EcoCash</span>
                        <span class="bg-yellow-500/20 px-3 py-1 rounded-full text-yellow-400">📦 Blocks: <span id="blockCount">64</span></span>
                    </div>
                </div>
                <div class="flex justify-center space-x-4 mb-8">
                    <button class="px-6 py-3 rounded bg-blue-500 text-white font-medium" onclick="switchGameMode('build')" id="buildTab">🏗️ Build Mode</button>
                    <button class="px-6 py-3 rounded text-gray-400 hover:text-white font-medium" onclick="switchGameMode('challenges')" id="challengesTab">⚡ Challenges</button>
                </div>
                <div id="buildMode">
                    <div class="grid lg:grid-cols-4 gap-8">
                        <div class="lg:col-span-1">
                            <div class="bg-slate-800/50 rounded-2xl p-6 border border-green-500/20 space-y-4">
                                <h3 class="text-lg font-bold text-green-400">Blocks Palette</h3>
                                <div class="bg-slate-700/50 rounded-lg p-4">
                                    <h4 class="font-semibold text-green-400 mb-3">🌿 Natural</h4>
                                    <div class="grid grid-cols-3 gap-2">
                                        <button class="bg-green-600 p-3 rounded text-center" onclick="selectBlock('grass')">🟩<div class="text-xs">Grass</div></button>
                                        <button class="bg-blue-500 p-3 rounded text-center" onclick="selectBlock('water')">🟦<div class="text-xs">Water</div></button>
                                        <button class="bg-emerald-500 p-3 rounded text-center" onclick="selectBlock('leaf')">🟢<div class="text-xs">Leaves</div></button>
                                    </div>
                                </div>
                                <div class="bg-slate-700/50 rounded-lg p-4">
                                    <h4 class="font-semibold text-yellow-400 mb-3">🌱 Decorations</h4>
                                    <div class="grid grid-cols-3 gap-2">
                                        <button class="bg-green-500/30 p-3 rounded text-center border border-green-400" onclick="placeDecoration('tree')">🌳<div class="text-xs">Tree</div></button>
                                        <button class="bg-pink-500/30 p-3 rounded text-center border border-pink-400" onclick="placeDecoration('flower')">🌸<div class="text-xs">Flower</div></button>
                                    </div>
                                </div>
                                <div class="bg-slate-700/50 rounded-lg p-4">
                                    <h4 class="font-semibold text-red-400 mb-3">🛠️ Tools</h4>
                                    <div class="grid grid-cols-2 gap-2">
                                        <button class="bg-red-500/30 p-3 rounded text-center border border-red-400" onclick="selectTool('destroy')">⛏️<div class="text-xs">Destroy</div></button>
                                        <button class="bg-blue-500/30 p-3 rounded text-center border border-blue-400" onclick="clearMinecraftWorld()">🧹<div class="text-xs">Clear</div></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="lg:col-span-3">
                            <div class="bg-slate-800/50 rounded-2xl p-6 border border-green-500/20">
                                <div class="flex justify-between items-center mb-4">
                                    <h3 class="text-xl font-bold text-green-400">🌍 EcoCraft World</h3>
                                    <div class="text-green-400 text-sm">Selected: <span id="selectedBlock">Grass</span></div>
                                </div>
                                <div id="minecraftGrid" class="grid grid-cols-16 gap-1 bg-sky-200 p-4 rounded-lg border-4 border-green-500/30 max-h-96 overflow-auto" style="display:grid;grid-template-columns:repeat(16,1.5rem);"></div>
                                <div class="grid grid-cols-5 gap-4 mt-4 text-center">
                                    <div class="bg-green-500/20 p-3 rounded"><div class="text-xl font-bold text-green-400" id="grassCount">0</div><div class="text-xs text-gray-300">Green</div></div>
                                    <div class="bg-blue-500/20 p-3 rounded"><div class="text-xl font-bold text-blue-400" id="waterCount">0</div><div class="text-xs text-gray-300">Water</div></div>
                                    <div class="bg-red-500/20 p-3 rounded"><div class="text-xl font-bold text-red-400" id="buildingBlocks">0</div><div class="text-xs text-gray-300">Buildings</div></div>
                                    <div class="bg-yellow-500/20 p-3 rounded"><div class="text-xl font-bold text-yellow-400" id="decorationCount">0</div><div class="text-xs text-gray-300">Decos</div></div>
                                    <div class="bg-purple-500/20 p-3 rounded"><div class="text-xl font-bold text-purple-400" id="ecoScore">0</div><div class="text-xs text-gray-300">Eco Score</div></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="challengesMode" style="display:none;">
                    <div class="bg-slate-800/50 rounded-2xl p-6 border border-yellow-500/20 text-center max-w-sm mx-auto">
                        <h3 class="font-bold text-yellow-400 mb-2">Speed Builder</h3>
                        <p class="text-gray-300 text-sm mb-4">Build 10 trees in 60 seconds!</p>
                        <button class="w-full bg-yellow-500 hover:bg-yellow-600 py-2 rounded-lg" onclick="startChallenge('speed')">Start Challenge</button>
                    </div>
                </div>
                <div class="text-center mt-8">
                    <button class="bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-lg" onclick="location.reload()">← Back to Dashboard</button>
                </div>
            </div>
        </div>
    `;
    initializeMinecraftGrid();
}

function enterLevel3() {
    if (userStats.points < 10000) {
        showNotification('🔒', `Unlock at 10,000 pts — you need ${10000 - userStats.points} more!`, 'warning');
    } else {
        showNotification('🎉', 'Level 3 unlocked! Coming soon.', 'info');
    }
}

// ─── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    updateStats();
    updateProgressBars();
    document.getElementById('languageSelector').addEventListener('change', function () {
        switchLanguage(this.value);
    });
    showNotification('🌱', 'Welcome to EcoLearn Punjab!');
});
