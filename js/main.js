import './upload-effects.js';
import './upload-form.js';
import {getPictures} from './api.js';
import {renderPictures} from './pictures.js';
import {openPicture} from './big-picture.js';
import {showLoadError} from './messages.js';
import {initPictureFilters} from './picture-filters.js';

const renderGallery = (pictures) => renderPictures(pictures, openPicture);

getPictures()
  .then((pictures) => {
    renderGallery(pictures);
    initPictureFilters(pictures, renderGallery);
  })
  .catch(showLoadError);
