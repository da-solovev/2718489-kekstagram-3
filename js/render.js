import { showBigPicture } from './big-picture.js';

const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

const renderPhoto = (picture) => {
  const { url, description, likes, comments } = picture;

  const newPicture = pictureTemplate.cloneNode(true);

  const pictureImg = newPicture.querySelector('.picture__img');
  pictureImg.src = url;
  pictureImg.alt = description;
  newPicture.querySelector('.picture__likes').textContent = likes;
  newPicture.querySelector('.picture__comments').textContent = comments.length;

  const onPictureClick = (e) => {
    e.preventDefault();
    showBigPicture(picture);
  };

  newPicture.addEventListener('click', onPictureClick);

  return newPicture;
};

const renderPicturesList = (rootElement, pictureList) => {
  const fragment = document.createDocumentFragment();

  pictureList.forEach((picture) => {
    fragment.append(renderPhoto(picture));
  });

  rootElement.append(fragment);
};

export { renderPicturesList };
