const renderPictures = (rootElement, data) => {
  const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
  const picturesFragment = document.createDocumentFragment();

  data.forEach(({ url, description, likes, comments }) => {
    const newPicture = pictureTemplate.cloneNode(true);

    const pictureImg = newPicture.querySelector('.picture__img');
    pictureImg.src = url;
    pictureImg.alt = description;
    newPicture.querySelector('.picture__likes').textContent = likes;
    newPicture.querySelector('.picture__comments').textContent = comments.length;

    picturesFragment.append(newPicture);
  });

  rootElement.append(picturesFragment);
};

export { renderPictures };
