const openButton = document.getElementById('open-save-dialog');
const modal = document.getElementById('save-modal');
const closeButton = document.getElementById('close-save-dialog');

if (openButton && modal) {
  openButton.addEventListener('click', () => {
    modal.showModal();
  });
}

if (closeButton && modal) {
  closeButton.addEventListener('click', () => {
    modal.close();
  });
}
