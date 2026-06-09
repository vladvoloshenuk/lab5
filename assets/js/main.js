const menuButton = document.querySelector('[data-menu-button]');
const menu = document.querySelector('[data-menu]');

if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '×' : '☰';
  });
}

const filterButtons = document.querySelectorAll('[data-filter]');
const galleryCards = document.querySelectorAll('[data-category]');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const currentFilter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    galleryCards.forEach((card) => {
      const cardCategory = card.dataset.category;
      const shouldShow = currentFilter === 'all' || currentFilter === cardCategory;
      card.hidden = !shouldShow;
    });
  });
});

const phoneInputs = document.querySelectorAll('input[type="tel"]');

phoneInputs.forEach((input) => {
  input.addEventListener('input', () => {
    input.value = input.value.replace(/[^0-9+()\-\s]/g, '');
  });
});
