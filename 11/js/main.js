import './upload-effects.js';
import './upload-form.js';
import {getPictures} from './api.js';
import {renderPictures} from './pictures.js';
import {openPicture} from './big-picture.js';
import {showLoadError} from './messages.js';

getPictures()
  .then((pictures) => renderPictures(pictures, openPicture))
  .catch(showLoadError);
