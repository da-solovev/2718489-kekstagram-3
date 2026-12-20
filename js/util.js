const getRandomInteger = (min, max) => {
  const lower = Math.ceil(Math.min(Math.abs(min), Math.abs(max)));
  const upper = Math.floor(Math.max(Math.abs(min), Math.abs(max)));
  const result = Math.random() * (upper - lower + 1) + lower;

  return Math.floor(result);
};

const getRandomElementFromArray = (arr) => arr[getRandomInteger(0, arr.length - 1)];

const isEscapeKey = (event) => event.key === 'Escape';

export { getRandomInteger, getRandomElementFromArray, isEscapeKey };
