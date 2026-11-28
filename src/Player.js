import { Gameboard } from './Gameboard.js';

const Player = (type = 'human') => {
  const gameboard = Gameboard();

  return {
    type,
    gameboard,
  };
};

export { Player };
