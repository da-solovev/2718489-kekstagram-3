import { isEscapeKey } from './util.js';

const COMMENTS_STEP = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsShownCount = bigPicture.querySelector('.social__comment-shown-count');
const commentsTotalCount = bigPicture.querySelector('.social__comment-total-count');
const commentsList = bigPicture.querySelector('.social__comments');
const caption = bigPicture.querySelector('.social__caption');
const pictureCloseBtn = bigPicture.querySelector('.big-picture__cancel');
const loadMoreBtn = bigPicture.querySelector('.comments-loader');

let shownCommentsCount = COMMENTS_STEP;
let curCommentsList = [];

const onDocumentEscKeydown = (e) => {
  if (isEscapeKey(e)) {
    closeBigPicture();
  }
};

const onCloseBtnClick = () => {
  closeBigPicture();
};

const hideLoadMoreBtn = () => {
  loadMoreBtn.classList.add('hidden');
};

const showLoadMoreBtn = () => {
  loadMoreBtn.classList.remove('hidden');
};

const openBigPicture = (picture) => {
  const { url, description, likes, comments } = picture;

  curCommentsList = comments;

  document.body.classList.add('modal-open');
  bigPicture.classList.remove('hidden');

  bigPictureImg.src = url;
  caption.textContent = description;
  likesCount.textContent = likes;
  commentsTotalCount.textContent = comments.length;

  hideLoadMoreBtn();

  document.addEventListener('keydown', onDocumentEscKeydown);
};

function closeBigPicture () {
  shownCommentsCount = COMMENTS_STEP;

  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentEscKeydown);
}

const createComment = (comment) => {
  const { avatar, message, name } = comment;

  const li = document.createElement('li');
  li.classList.add('social__comment');

  const img = document.createElement('img');
  img.classList.add('social__picture');
  img.src = avatar;
  img.alt = name;
  img.width = '35';
  img.height = '35';

  const p = document.createElement('p');
  p.classList.add('social__text');
  p.textContent = message;

  li.append(img);
  li.append(p);

  return li;
};

const renderComments = () => {
  commentsList.innerHTML = '';

  const fragment = document.createDocumentFragment();

  shownCommentsCount = shownCommentsCount > curCommentsList.length ? curCommentsList.length : shownCommentsCount;
  commentsShownCount.textContent = shownCommentsCount;

  if (curCommentsList.length > shownCommentsCount) {
    showLoadMoreBtn();
  } else {
    hideLoadMoreBtn();
  }

  curCommentsList.slice(0, shownCommentsCount).forEach((comment) => fragment.append(createComment(comment)));
  commentsList.append(fragment);
};

const onLoadMoreBtnClick = () => {
  shownCommentsCount += COMMENTS_STEP;
  renderComments();
};

const showBigPicture = (picture) => {
  openBigPicture(picture);
  renderComments();
};

pictureCloseBtn.addEventListener('click', onCloseBtnClick);
loadMoreBtn.addEventListener('click', onLoadMoreBtnClick);

export { showBigPicture };
