import {sendPicture} from './api.js';
import {showUploadMessage} from './messages.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_DESCRIPTION_LENGTH = 140;

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const preview = form.querySelector('.img-upload__preview img');
const effectPreviews = form.querySelectorAll('.effects__preview');
const defaultPreview = preview.getAttribute('src');
const hashtags = form.querySelector('.text__hashtags');
const description = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');
let previewUrl;
const pristine = new window.Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
});

const getTags = (value) => value.trim().toLowerCase().split(/\s+/).filter(Boolean);

pristine.addValidator(hashtags, (value) => getTags(value).every((tag) => /^#[\p{L}\p{N}]{1,19}$/u.test(tag)), 'Хэштег должен начинаться с # и содержать от 1 до 19 букв или цифр');
pristine.addValidator(hashtags, (value) => getTags(value).length <= MAX_HASHTAG_COUNT, 'Можно указать не больше пяти хэштегов');
pristine.addValidator(hashtags, (value) => {
  const tags = getTags(value);
  return new Set(tags).size === tags.length;
}, 'Хэштеги не должны повторяться');
pristine.addValidator(description, (value) => value.length <= MAX_DESCRIPTION_LENGTH, 'Комментарий должен содержать не больше 140 символов');

const closeEditor = () => {
  form.reset();
  pristine.reset();
  preview.src = defaultPreview;
  effectPreviews.forEach((effectPreview) => effectPreview.style.removeProperty('background-image'));
  URL.revokeObjectURL(previewUrl);
  previewUrl = undefined;
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onEscape);
};

function onEscape(event) {
  if (event.key === 'Escape' && event.target !== hashtags && event.target !== description) {
    event.preventDefault();

    if (!submitButton.disabled) {
      closeEditor();
    }
  }
}

fileInput.addEventListener('change', () => {
  const [file] = fileInput.files;

  if (file) {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    previewUrl = URL.createObjectURL(file);
    preview.src = previewUrl;
    effectPreviews.forEach((effectPreview) => {
      effectPreview.style.backgroundImage = `url("${previewUrl}")`;
    });
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onEscape);
  }
});

form.querySelector('.img-upload__cancel').addEventListener('click', (event) => {
  event.preventDefault();

  if (!submitButton.disabled) {
    closeEditor();
  }
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (submitButton.disabled || !pristine.validate()) {
    return;
  }

  const data = new FormData(form);
  submitButton.disabled = true;
  let message;

  try {
    await sendPicture(data);
    message = 'success';
  } catch (error) {
    message = 'error';
  } finally {
    submitButton.disabled = false;
  }

  if (message === 'success') {
    closeEditor();
  }

  showUploadMessage(message);
});
