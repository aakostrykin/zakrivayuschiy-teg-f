const openButton = document.getElementById('open-save-dialog');
const modal = document.getElementById('save-modal');

if (openButton && modal) {
  openButton.addEventListener('click', () => {
    modal.showModal();
  });
}
