/**
 * game.js
 * Level 2: EcoCraft Punjab — block-based virtual environment builder
 * Players place eco-themed blocks to earn an Eco Score
 */

window.minecraftGame = {
    selectedBlock: 'grass',
    selectedTool: null,
    blockCounts: { grass:0, dirt:0, stone:0, water:0, sand:0, leaf:0, brick:0, wood:0, concrete:0, solar:0, glass:0, special:0 },
    decorations: 0,
    ecoScore: 0,
    blocks: 64
};

const BLOCK_DATA = {
    grass:    { color: '#22c55e', emoji: '🟩', ecoPoints: 2 },
    dirt:     { color: '#a16207', emoji: '🟫', ecoPoints: 1 },
    stone:    { color: '#6b7280', emoji: '⬜', ecoPoints: 1 },
    water:    { color: '#3b82f6', emoji: '🟦', ecoPoints: 3 },
    sand:     { color: '#eab308', emoji: '🟨', ecoPoints: 1 },
    leaf:     { color: '#10b981', emoji: '🟢', ecoPoints: 3 },
    brick:    { color: '#dc2626', emoji: '🟥', ecoPoints: 2 },
    wood:     { color: '#92400e', emoji: '🟤', ecoPoints: 2 },
    concrete: { color: '#374151', emoji: '⬛', ecoPoints: 1 },
    solar:    { color: '#f97316', emoji: '🟧', ecoPoints: 5 },
    glass:    { color: '#06b6d4', emoji: '🔷', ecoPoints: 2 },
    special:  { color: '#7c3aed', emoji: '🟪', ecoPoints: 4 }
};

function initializeMinecraftGrid() {
    const grid = document.getElementById('minecraftGrid');
    if (!grid) return;
    grid.innerHTML = '';
    for (let i = 0; i < 192; i++) {
        const cell = document.createElement('div');
        cell.className = 'w-6 h-6 bg-sky-100 border border-sky-300 cursor-pointer hover:bg-sky-200 transition-colors';
        cell.dataset.index = i;
        cell.onclick = () => placeMinecraftBlock(i);
        grid.appendChild(cell);
    }
    addInitialTerrain();
}

function addInitialTerrain() {
    const cells = document.getElementById('minecraftGrid').children;
    for (let i = 160; i < 192; i++) {
        if (Math.random() > 0.3) {
            cells[i].style.backgroundColor = '#22c55e';
            cells[i].textContent = '🟩';
            cells[i].dataset.blockType = 'grass';
            window.minecraftGame.blockCounts.grass++;
        }
    }
    updateMinecraftStats();
}

function selectBlock(blockType) {
    window.minecraftGame.selectedBlock = blockType;
    window.minecraftGame.selectedTool = null;
    const el = document.getElementById('selectedBlock');
    if (el) el.textContent = blockType.charAt(0).toUpperCase() + blockType.slice(1);
}

function selectTool(toolType) {
    window.minecraftGame.selectedTool = toolType;
    window.minecraftGame.selectedBlock = null;
    const el = document.getElementById('selectedBlock');
    if (el) el.textContent = 'Destroy';
}

function placeMinecraftBlock(index) {
    const grid = document.getElementById('minecraftGrid');
    const cell = grid.children[index];
    const game = window.minecraftGame;

    if (game.selectedTool === 'destroy') {
        if (cell.dataset.blockType) {
            game.blockCounts[cell.dataset.blockType]--;
            cell.style.backgroundColor = '#e0f2fe';
            cell.textContent = '';
            cell.dataset.blockType = '';
            game.blocks++;
            document.getElementById('blockCount').textContent = game.blocks;
            updateMinecraftStats();
        }
        return;
    }

    if (!game.selectedBlock) return;
    const blockType = game.selectedBlock;
    const data = BLOCK_DATA[blockType];

    if (cell.dataset.blockType) {
        game.blockCounts[cell.dataset.blockType]--;
    } else {
        game.blocks--;
        document.getElementById('blockCount').textContent = game.blocks;
    }

    cell.style.backgroundColor = data.color;
    cell.textContent = data.emoji;
    cell.dataset.blockType = blockType;
    game.blockCounts[blockType]++;
    game.ecoScore += data.ecoPoints;
    updateMinecraftStats();
}

function placeDecoration(decorationType) {
    const DECORATIONS = { tree: '🌳', flower: '🌸', sun: '☀️' };
    const grid = document.getElementById('minecraftGrid');
    const emptyCells = Array.from(grid.children).slice(0, 80).filter(c => !c.dataset.blockType);
    if (!emptyCells.length) return;
    const cell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const dec = document.createElement('div');
    dec.className = 'absolute text-2xl animate-bounce';
    dec.textContent = DECORATIONS[decorationType];
    cell.appendChild(dec);
    window.minecraftGame.decorations++;
    window.minecraftGame.ecoScore += 3;
    updateMinecraftStats();
}

function updateMinecraftStats() {
    const g = window.minecraftGame;
    document.getElementById('grassCount').textContent = g.blockCounts.grass + g.blockCounts.leaf;
    document.getElementById('waterCount').textContent = g.blockCounts.water;
    document.getElementById('buildingBlocks').textContent = g.blockCounts.brick + g.blockCounts.wood + g.blockCounts.concrete;
    document.getElementById('decorationCount').textContent = g.decorations;
    document.getElementById('ecoScore').textContent = g.ecoScore;
}

function clearMinecraftWorld() {
    if (confirm('Reset your EcoCraft world?')) {
        Object.keys(window.minecraftGame.blockCounts).forEach(k => window.minecraftGame.blockCounts[k] = 0);
        window.minecraftGame.decorations = 0;
        window.minecraftGame.ecoScore = 0;
        window.minecraftGame.blocks = 64;
        initializeMinecraftGrid();
    }
}

function saveMinecraftWorld() {
    showNotification('💾', 'World saved!');
}

function shareWorld() {
    showNotification('📤', 'Share link copied!');
}

function switchGameMode(mode) {
    ['build', 'challenges', 'multiplayer', 'achievements'].forEach(m => {
        const el = document.getElementById(m + 'Mode');
        if (el) el.style.display = m === mode ? 'block' : 'none';
        const tab = document.getElementById(m + 'Tab');
        if (tab) tab.className = m === mode
            ? 'px-6 py-3 rounded bg-blue-500 text-white font-medium'
            : 'px-6 py-3 rounded text-gray-400 hover:text-white font-medium';
    });
}

function startChallenge(type) {
    showNotification('⚡', `${type} challenge started!`);
}
