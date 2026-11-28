import { GameController } from './GameController.js';
import { Ship } from './Ship.js';

const startGame = () => {
  const content = document.querySelector('#content');

  const fleet = [
    { name: 'Portaaviones', length: 5 },
    { name: 'Acorazado', length: 4 },
    { name: 'Crucero', length: 3 },
    { name: 'Submarino', length: 3 },
    { name: 'Destructor', length: 2 },
  ];

  let game;
  let gameFinished = false;
  let selectedShipIndex = 0;
  let horizontal = true;
  let placedShips = [];
  let previewCoordinates = [];

  content.innerHTML = `
    <header class="header">
      <p class="eyebrow">NAVAL COMBAT</p>
      <h1>BATTLESHIP<span>.</span></h1>
      <p class="subtitle">Una batalla estratégica en alta mar.</p>
    </header>

    <main>
      <section id="setup" class="setup">
        <div class="setup-heading">
          <p class="board-label">FASE 01 / PREPARACIÓN</p>
          <h2>Prepará tu flota</h2>
          <p>Elegí un barco y seleccioná sus posiciones en el tablero.</p>
        </div>

        <div class="setup-controls">
          <div id="fleet-list" class="fleet-list"></div>

          <button id="rotate-button" class="secondary-button">
            ↻ Girar orientación
          </button>

          <button id="random-button" class="secondary-button">
            Colocar flota automáticamente
          </button>
        </div>

        <div class="setup-board-wrapper">
          <div id="setup-board" class="board setup-board"></div>
        </div>

        <p id="setup-status" class="setup-status">
          Seleccioná un barco para comenzar.
        </p>

        <button id="start-battle" class="new-game-button" disabled>
          Comenzar batalla
        </button>
      </section>

      <section id="battle" hidden>
        <section class="game-info">
          <p id="status">Preparando la batalla...</p>
          <button id="new-game" class="new-game-button">
            Nueva partida
          </button>
        </section>

        <section class="boards">
          <div class="board-section">
            <div class="board-heading">
              <div>
                <p class="board-label">FLOTA ALIADA</p>
                <h2>Tu tablero</h2>
              </div>
              <span class="player-tag">JUGADOR</span>
            </div>
            <div id="player-board" class="board"></div>
          </div>

          <div class="board-section">
            <div class="board-heading">
              <div>
                <p class="board-label">FLOTA ENEMIGA</p>
                <h2>Tablero rival</h2>
              </div>
              <span class="enemy-tag">COMPUTADORA</span>
            </div>
            <div id="computer-board" class="board"></div>
          </div>
        </section>

        <section class="legend">
          <span><i class="legend-box ship-legend"></i> Tu barco</span>
          <span><i class="legend-box hit-legend"></i> Impacto</span>
          <span><i class="legend-box miss-legend"></i> Agua</span>
        </section>

        <p class="instructions">
          Seleccioná una casilla del tablero rival para atacar.
        </p>
      </section>
    </main>

    <footer>
      <p>BATTLESHIP · THE ODIN PROJECT</p>
    </footer>
  `;

  const setupElement = document.querySelector('#setup');
  const battleElement = document.querySelector('#battle');
  const setupBoard = document.querySelector('#setup-board');
  const fleetList = document.querySelector('#fleet-list');
  const setupStatus = document.querySelector('#setup-status');
  const rotateButton = document.querySelector('#rotate-button');
  const randomButton = document.querySelector('#random-button');
  const startBattleButton = document.querySelector('#start-battle');

  const status = document.querySelector('#status');
  const playerBoardElement = document.querySelector('#player-board');
  const computerBoardElement = document.querySelector('#computer-board');
  const newGameButton = document.querySelector('#new-game');

  const isInsideBoard = ([row, column]) =>
    row >= 0 && row < 10 && column >= 0 && column < 10;

  const coordinatesFor = (row, column, length) => {
    return Array.from({ length }, (_, index) =>
      horizontal ? [row, column + index] : [row + index, column],
    );
  };

  const overlaps = (coordinates) => {
    return placedShips.some((entry) =>
      entry.coordinates.some(([r, c]) =>
        coordinates.some(([row, column]) => r === row && c === column),
      ),
    );
  };

  const renderFleetList = () => {
    fleetList.innerHTML = '';

    fleet.forEach((ship, index) => {
      const item = document.createElement('button');
      item.className = 'fleet-item';
      item.type = 'button';

      if (placedShips.some((entry) => entry.index === index)) {
        item.classList.add('placed');
      }

      if (selectedShipIndex === index) {
        item.classList.add('selected');
      }

      item.textContent = `${ship.name} · ${ship.length} casillas`;

      item.disabled = placedShips.some((entry) => entry.index === index);

      item.addEventListener('click', () => {
        selectedShipIndex = index;
        previewCoordinates = [];
        renderSetup();
      });

      fleetList.appendChild(item);
    });
  };

  const renderSetup = () => {
    renderFleetList();
    setupBoard.innerHTML = '';

    const selectedShip = fleet[selectedShipIndex];

    for (let row = 0; row < 10; row++) {
      for (let column = 0; column < 10; column++) {
        const cell = document.createElement('button');
        cell.dataset.row = row;
        cell.dataset.column = column;
        cell.type = 'button';
        cell.className = 'cell';

        const coordinates = [row, column];

        const existingShip = placedShips.some((entry) =>
          entry.coordinates.some(([r, c]) => r === row && c === column),
        );

        const isPreview = previewCoordinates.some(
          ([r, c]) => r === row && c === column,
        );

        if (existingShip) cell.classList.add('ship');
        if (isPreview) cell.classList.add('preview');

        cell.addEventListener('click', () => {
          if (!selectedShip) return;

          const positions = coordinatesFor(row, column, selectedShip.length);

          if (!positions.every(isInsideBoard)) {
            setupStatus.textContent =
              'El barco no puede salir de los límites del tablero.';
            return;
          }

          if (overlaps(positions)) {
            setupStatus.textContent =
              'Esa posición se superpone con otro barco.';
            return;
          }

          placedShips.push({
            index: selectedShipIndex,
            coordinates: positions,
          });

          previewCoordinates = [];

          const nextShip = fleet.findIndex(
            (_, index) => !placedShips.some((entry) => entry.index === index),
          );

          selectedShipIndex = nextShip;
          setupStatus.textContent = `${fleet[placedShips[placedShips.length - 1].index].name} colocado correctamente.`;

          renderSetup();
        });

        setupBoard.appendChild(cell);
      }
    }

    const complete = placedShips.length === fleet.length;

    startBattleButton.disabled = !complete;

    if (complete) {
      setupStatus.textContent =
        '¡Tu flota está lista! Ya podés comenzar la batalla.';
    } else if (selectedShip) {
      setupStatus.textContent = `Colocá ${selectedShip.name} (${selectedShip.length} casillas).`;
    }
  };

  setupBoard.addEventListener('pointerover', (event) => {
    const cell = event.target.closest('.cell');

    if (!cell) return;

    const selectedShip = fleet[selectedShipIndex];

    if (!selectedShip) return;

    const row = Number(cell.dataset.row);
    const column = Number(cell.dataset.column);

    const coordinates = coordinatesFor(row, column, selectedShip.length);

    const valid = coordinates.every(isInsideBoard) && !overlaps(coordinates);

    setupBoard.querySelectorAll('.cell').forEach((item) => {
      item.classList.remove('preview', 'invalid-preview');
    });

    coordinates.forEach(([r, c]) => {
      const target = setupBoard.querySelector(
        `[data-row="${r}"][data-column="${c}"]`,
      );

      if (target) {
        target.classList.add(valid ? 'preview' : 'invalid-preview');
      }
    });
  });

  const placeRandomFleet = (board) => {
    fleet.forEach((shipInfo) => {
      let placed = false;

      while (!placed) {
        const horizontalPlacement = Math.random() < 0.5;
        const row = Math.floor(Math.random() * 10);
        const column = Math.floor(Math.random() * 10);

        const coordinates = Array.from(
          { length: shipInfo.length },
          (_, index) =>
            horizontalPlacement ? [row, column + index] : [row + index, column],
        );

        if (!coordinates.every(isInsideBoard)) continue;

        try {
          board.placeShip(Ship(shipInfo.length), coordinates);
          placed = true;
        } catch {
          // Se intenta otra posición.
        }
      }
    });
  };

  const isShipAt = (board, row, column) =>
    board.ships.some((entry) =>
      entry.coordinates.some(([r, c]) => r === row && c === column),
    );

  const wasAttacked = (board, row, column) =>
    board.attackedCoordinates.some(([r, c]) => r === row && c === column);

  const createBoard = (board, element, showShips, clickable) => {
    element.innerHTML = '';

    for (let row = 0; row < 10; row++) {
      for (let column = 0; column < 10; column++) {
        const cell = document.createElement('button');
        cell.className = 'cell';
        cell.type = 'button';
        cell.dataset.row = row;
        cell.dataset.column = column;

        const attacked = wasAttacked(board, row, column);
        const ship = isShipAt(board, row, column);

        if (showShips && ship) cell.classList.add('ship');

        if (attacked && ship) {
          cell.classList.add('hit');
          cell.textContent = '✕';
        } else if (attacked) {
          cell.classList.add('miss');
          cell.textContent = '•';
        }

        if (clickable && !attacked && !gameFinished) {
          cell.classList.add('target');
        } else {
          cell.disabled = true;
        }

        element.appendChild(cell);
      }
    }
  };

  const renderBattle = () => {
    createBoard(game.player.gameboard, playerBoardElement, true, false);

    createBoard(game.computer.gameboard, computerBoardElement, false, true);
  };

  const newGame = () => {
    game = GameController();
    gameFinished = false;
    placedShips = [];
    selectedShipIndex = 0;
    horizontal = true;
    previewCoordinates = [];

    setupElement.hidden = false;
    battleElement.hidden = true;

    renderSetup();
  };

  const beginBattle = () => {
    game = GameController();

    placedShips.forEach((entry) => {
      const shipInfo = fleet[entry.index];

      game.player.gameboard.placeShip(Ship(shipInfo.length), entry.coordinates);
    });

    placeRandomFleet(game.computer.gameboard);

    gameFinished = false;
    setupElement.hidden = true;
    battleElement.hidden = false;

    status.textContent = '¡Batalla iniciada! Es tu turno.';

    renderBattle();
  };

  computerBoardElement.addEventListener('click', (event) => {
    const cell = event.target.closest('.cell');

    if (!cell || gameFinished) return;

    const row = Number(cell.dataset.row);
    const column = Number(cell.dataset.column);

    const successfulAttack = game.playTurn([row, column]);

    if (!successfulAttack) return;

    renderBattle();

    if (game.isGameOver()) {
      gameFinished = true;

      status.textContent =
        game.getWinner() === 'human'
          ? '¡Victoria! Hundiste toda la flota enemiga.'
          : 'Derrota. La computadora hundió tu flota.';

      renderBattle();
      return;
    }

    status.textContent = 'Tu turno. Elegí una casilla enemiga.';
  });

  rotateButton.addEventListener('click', () => {
    horizontal = !horizontal;
    previewCoordinates = [];
    setupStatus.textContent = horizontal
      ? 'Orientación horizontal.'
      : 'Orientación vertical.';
    renderSetup();
  });

  randomButton.addEventListener('click', () => {
    placedShips = [];

    const temporaryBoard = GameController().player.gameboard;

    fleet.forEach((shipInfo, index) => {
      let placed = false;

      while (!placed) {
        const horizontalPlacement = Math.random() < 0.5;
        const row = Math.floor(Math.random() * 10);
        const column = Math.floor(Math.random() * 10);

        const coordinates = Array.from({ length: shipInfo.length }, (_, i) =>
          horizontalPlacement ? [row, column + i] : [row + i, column],
        );

        if (!coordinates.every(isInsideBoard)) continue;

        try {
          temporaryBoard.placeShip(Ship(shipInfo.length), coordinates);

          placedShips.push({ index, coordinates });
          placed = true;
        } catch {
          // Se vuelve a intentar.
        }
      }
    });

    selectedShipIndex = -1;
    previewCoordinates = [];
    renderSetup();
    setupStatus.textContent =
      'Flota colocada aleatoriamente. ¡Lista para combatir!';
  });

  startBattleButton.addEventListener('click', beginBattle);
  newGameButton.addEventListener('click', newGame);

  newGame();
};

export { startGame };
