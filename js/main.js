import { generatePhotos } from './generate-data.js';
import { renderPicturesList } from './render.js';

const photosData = generatePhotos();
const picturesContainer = document.querySelector('.pictures');

renderPicturesList(picturesContainer, photosData);
