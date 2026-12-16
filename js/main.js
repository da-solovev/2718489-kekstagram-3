import { generatePhotos } from './generate-data.js';
import { renderPictures } from './render.js';

const photosData = generatePhotos();
const picturesContainer = document.querySelector('.pictures');

renderPictures(picturesContainer, photosData);
