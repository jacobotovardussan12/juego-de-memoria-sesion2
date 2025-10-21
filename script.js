// PASO 1: Array con 12 objetos (6 pares de cartas)
// Cada objeto tiene dos propiedades: name e image
let cartasArray = [
    { name: 'pizza', image: '🍕' },
    { name: 'hamburguesa', image: '🍔' },
    { name: 'helado', image: '🍦' },
    { name: 'videojuego', image: '🎮' },
    { name: 'balon', image: '⚽' },
    { name: 'cohete', image: '🚀' },
    { name: 'pizza', image: '🍕' },
    { name: 'hamburguesa', image: '🍔' },
    { name: 'helado', image: '🍦' },
    { name: 'videojuego', image: '🎮' },
    { name: 'balon', image: '⚽' },
    { name: 'cohete', image: '🚀' }
];

// PASO 2: Mostrar en consola todos los objetos creados
console.log('=== CARTAS DEL JUEGO ===');
console.log(cartasArray);
console.log('Total de cartas:', cartasArray.length);

// PASO 3: Variables con document.querySelector() para interactuar con elementos HTML
const gameBoard = document.querySelector('#game-board');
const restartBtn = document.querySelector('#restart-btn');

// PASO 4: Variables para almacenar las cartas seleccionadas, sus IDs y cartas ganadas
let cartasSeleccionadas = [];
let cartasSeleccionadasId = [];
let cartasGanadas = [];

// Variables adicionales del juego
let moves = 0;
let timer = 0;
let timerInterval = null;
let isProcessing = false;

// Elementos del DOM adicionales
const movesDisplay = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const pairsDisplay = document.getElementById('pairs');
const victoryModal = document.getElementById('victory-modal');
const playAgainBtn = document.getElementById('play-again-btn');
const finalStats = document.getElementById('final-stats');

// Inicializar el juego
function initGame() {
    console.log('=== INICIANDO JUEGO ===');
    
    // Resetear variables del PASO 4
    cartasSeleccionadas = [];
    cartasSeleccionadasId = [];
    cartasGanadas = [];
    
    console.log('Cartas seleccionadas:', cartasSeleccionadas);
    console.log('IDs de cartas seleccionadas:', cartasSeleccionadasId);
    console.log('Cartas ganadas:', cartasGanadas);
    
    // Resetear otras variables
    moves = 0;
    timer = 0;
    isProcessing = false;
    
    // Resetear displays
    movesDisplay.textContent = '0';
    timerDisplay.textContent = '00:00';
    pairsDisplay.textContent = '0/6';
    victoryModal.classList.remove('show');
    
    // Detener timer si existe
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    // Mezclar cartas
    shuffleCards();
    
    // Renderizar tablero
    renderBoard();
    
    console.log('=== JUEGO INICIADO ===');
}

// Mezclar cartas
function shuffleCards() {
    cartasArray.sort(() => 0.5 - Math.random());
    console.log('Cartas mezcladas:', cartasArray);
}

// Renderizar tablero de juego
function renderBoard() {
    gameBoard.innerHTML = '';
    
    cartasArray.forEach((carta, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.index = index;
        card.dataset.name = carta.name;
        
        card.innerHTML = `
            <div class="card-front">
                ${carta.image}
            </div>
            <div class="card-back">
                ❓
            </div>
        `;
        
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
    
    console.log('Tablero renderizado con', cartasArray.length, 'cartas');
}

// Voltear carta
function flipCard() {
    // Iniciar timer en el primer movimiento
    if (moves === 0 && !timerInterval) {
        startTimer();
    }
    
    // Prevenir clics mientras se procesan cartas
    if (isProcessing) return;
    
    const card = this;
    const cardIndex = parseInt(card.dataset.index);
    const cardName = card.dataset.name;
    
    // No hacer nada si la carta ya está volteada o emparejada
    if (card.classList.contains('flip') || card.classList.contains('matched')) {
        return;
    }
    
    // Voltear la carta
    card.classList.add('flip');
    
    // PASO 4: Almacenar carta seleccionada y su ID
    cartasSeleccionadas.push(cardName);
    cartasSeleccionadasId.push(cardIndex);
    
    console.log('Carta volteada:', cardName);
    console.log('Cartas seleccionadas:', cartasSeleccionadas);
    console.log('IDs seleccionados:', cartasSeleccionadasId);
    
    // Si hay 2 cartas volteadas, verificar si coinciden
    if (cartasSeleccionadas.length === 2) {
        isProcessing = true;
        moves++;
        movesDisplay.textContent = moves;
        
        setTimeout(checkMatch, 800);
    }
}

// Verificar si las cartas coinciden
function checkMatch() {
    const cards = document.querySelectorAll('.card');
    const [firstCardId, secondCardId] = cartasSeleccionadasId;
    const [firstName, secondName] = cartasSeleccionadas;
    
    console.log('Verificando coincidencia:', firstName, 'vs', secondName);
    
    if (firstName === secondName && firstCardId !== secondCardId) {
        // ¡Coinciden!
        console.log('¡MATCH! Par encontrado:', firstName);
        
        cards[firstCardId].classList.add('matched');
        cards[secondCardId].classList.add('matched');
        
        // PASO 4: Agregar a cartas ganadas
        cartasGanadas.push(firstName);
        console.log('Cartas ganadas:', cartasGanadas);
        
        pairsDisplay.textContent = `${cartasGanadas.length}/6`;
        
        // Verificar victoria
        if (cartasGanadas.length === 6) {
            console.log('¡VICTORIA! Todos los pares encontrados');
            setTimeout(showVictory, 500);
        }
    } else {
        // No coinciden, voltear de nuevo
        console.log('No coinciden. Volteando de nuevo...');
        setTimeout(() => {
            cards[firstCardId].classList.remove('flip');
            cards[secondCardId].classList.remove('flip');
        }, 500);
    }
    
    // Limpiar arrays de selección (PASO 4)
    cartasSeleccionadas = [];
    cartasSeleccionadasId = [];
    isProcessing = false;
    
    console.log('Arrays limpiados. Esperando siguiente selección...');
}

// Iniciar temporizador
function startTimer() {
    console.log('Temporizador iniciado');
    timerInterval = setInterval(() => {
        timer++;
        const minutes = Math.floor(timer / 60).toString().padStart(2, '0');
        const seconds = (timer % 60).toString().padStart(2, '0');
        timerDisplay.textContent = `${minutes}:${seconds}`;
    }, 1000);
}

// Mostrar victoria
function showVictory() {
    clearInterval(timerInterval);
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    const timeText = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
    
    finalStats.textContent = `Tiempo: ${timeText} | Movimientos: ${moves}`;
    victoryModal.classList.add('show');
    
    console.log('=== JUEGO COMPLETADO ===');
    console.log('Tiempo total:', timeText);
    console.log('Movimientos totales:', moves);
    console.log('Pares encontrados:', cartasGanadas);
}

// Event Listeners (PASO 3)
restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// Iniciar juego al cargar
initGame();