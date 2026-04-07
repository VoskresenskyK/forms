// TODO: write code here
import '../css/style.css';
import Popover from './popover';

const popoverFactory = new Popover();
const btn = document.querySelector('.btn-popover');
let currentPopoverId = null;

btn.addEventListener('click', (e) => {
  e.preventDefault(); // На всякий случай

  if (currentPopoverId) {
    popoverFactory.removePopover(currentPopoverId);
    currentPopoverId = null;
  } else {
    currentPopoverId = popoverFactory.showPopover(
      btn.getAttribute('data-title'),
      btn.getAttribute('data-content'),
      btn,
    );
  }
});
