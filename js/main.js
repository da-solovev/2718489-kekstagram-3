const MIN_COUNT_LIKES = 15;
const MAX_COUNT_LIKES = 200;
const MIN_COUNT_COMMENTS = 0;
const MAX_COUNT_COMMENTS = 30;
const MIN_AVATAR_NUM = 1;
const MAX_AVATAR_NUM = 6;
const BASE_COUNT_PHOTOS = 25;

const PHOTO_DESCRIPTIONS = [
  'Закат над морем',
  'Горы в облаках',
  'Город ночью',
  'Лесная тропинка',
  'Кот на подоконнике',
  'Цветы в саду',
  'Снежные вершины',
  'Кофе и книга',
  'Пляж и пальмы',
  'Осенний парк'
];

const NAMES = [
  'Александр',
  'Мария',
  'Дмитрий',
  'Анна',
  'Сергей',
  'Екатерина',
  'Иван',
  'Ольга',
  'Михаил',
  'Наталья'
];

const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const getRandomInteger = (min, max) => {
  const lower = Math.ceil(Math.min(Math.abs(min), Math.abs(max)));
  const upper = Math.floor(Math.max(Math.abs(min), Math.abs(max)));
  const result = Math.random() * (upper - lower + 1) + lower;

  return Math.floor(result);
};

const getRandomElementFromArray = (arr) => arr[getRandomInteger(0, arr.length - 1)];

const createComment = (id) => (
  {
    id,
    avatar: `img/avatar-${getRandomInteger(MIN_AVATAR_NUM, MAX_AVATAR_NUM)}.svg`,
    message: getRandomElementFromArray(MESSAGES),
    name: getRandomElementFromArray(NAMES),
  }
);

const createPhoto = (id) => ({
  id,
  url: `photos/${id}.jpg`,
  description: getRandomElementFromArray(PHOTO_DESCRIPTIONS),
  likes: getRandomInteger(MIN_COUNT_LIKES, MAX_COUNT_LIKES),
  comments: Array.from({length: getRandomInteger(MIN_COUNT_COMMENTS, MAX_COUNT_COMMENTS)}, (_, index) => createComment(index))
});

const generatePhotos = (countPhotos = BASE_COUNT_PHOTOS) => Array.from({length: countPhotos}, (_, index) => createPhoto(index));
