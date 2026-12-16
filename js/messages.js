const showLoadError = () => {
  const message = document.createElement('p');
  message.classList.add('data-error');
  message.setAttribute('role', 'alert');
  document.querySelector('.pictures').prepend(message);
  message.textContent = 'Не удалось загрузить фотографии. Обновите страницу, чтобы повторить попытку.';
};

const showUploadMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const message = template.content.firstElementChild.cloneNode(true);
  const button = message.querySelector('button');
  const previousFocus = document.activeElement;
  message.setAttribute('role', 'alertdialog');
  message.setAttribute('aria-modal', 'true');
  message.setAttribute('aria-label', message.querySelector('h2').textContent);

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onMessageEscape, true);
    previousFocus.focus();
  };

  function onMessageEscape(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closeMessage();
    }
  }

  message.addEventListener('click', (event) => {
    if (event.target === message || event.target === button) {
      closeMessage();
    }
  });
  document.addEventListener('keydown', onMessageEscape, true);
  document.body.append(message);
  button.focus();
};

export {showLoadError, showUploadMessage};
