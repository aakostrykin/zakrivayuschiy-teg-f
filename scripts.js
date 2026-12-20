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

const cards = document.querySelectorAll('.card');

cards.forEach((card) => {
  const icon = card.querySelector('.like-icon');
  const heartButton = card.querySelector('.heart-button');
  const likeButton = card.querySelector('.like');
  const likeText = likeButton ? likeButton.querySelector('.button__text') : null;

  if (!icon) return;

  const toggleLike = () => {
    const liked = icon.classList.toggle('is-liked');

    if (likeText) {
      likeText.textContent = liked ? 'Unlike' : 'Like';
    }
  };

  if (heartButton) {
    heartButton.addEventListener('click', toggleLike);
  }

  if (likeButton) {
    likeButton.addEventListener('click', toggleLike);
  }
});
