import {getRandomInteger} from './util.js';

const RANDOM_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';
const filters = document.querySelector('.img-filters');

const getRandomPictures = (pictures) => {
  const shuffledPictures = pictures.slice();
  const count = Math.min(RANDOM_COUNT, shuffledPictures.length);

  for (let index = 0; index < count; index++) {
    const randomIndex = getRandomInteger(index, shuffledPictures.length - 1);
    [shuffledPictures[index], shuffledPictures[randomIndex]] = [shuffledPictures[randomIndex], shuffledPictures[index]];
  }

  return shuffledPictures.slice(0, count);
};

const initPictureFilters = (pictures, render) => {
  const discussedPictures = pictures.slice().sort((first, second) => second.comments.length - first.comments.length);
  const getPicturesByFilter = {
    'filter-default': () => pictures,
    'filter-random': () => getRandomPictures(pictures),
    'filter-discussed': () => discussedPictures,
  };
  let activeButton = filters.querySelector(`.${ACTIVE_CLASS}`);
  let renderTimeout;

  filters.classList.remove('img-filters--inactive');
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('.img-filters__button');

    if (!button || button === activeButton) {
      return;
    }

    activeButton.classList.remove(ACTIVE_CLASS);
    button.classList.add(ACTIVE_CLASS);
    activeButton = button;
    clearTimeout(renderTimeout);
    renderTimeout = setTimeout(() => render(getPicturesByFilter[button.id]()), RENDER_DELAY);
  });
};

export {initPictureFilters};
