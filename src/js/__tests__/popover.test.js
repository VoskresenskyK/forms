import Popover from '../popover';

describe('Popover widget', () => {
  let popoverFactory;
  let button;

  beforeEach(() => {
    // Создаем кнопку в виртуальном DOM перед каждым тестом
    document.body.innerHTML = `
      <button class="btn" data-title="Title" data-content="Content">Click me</button>
    `;
    button = document.querySelector('.btn');
    popoverFactory = new Popover();
  });

  test('should create popover element in DOM', () => {
    popoverFactory.showPopover('Title', 'Content', button);
    const popover = document.querySelector('.popover');
    expect(popover).not.toBeNull();
    expect(popover.querySelector('.popover-header').textContent).toBe('Title');
  });

  test('should remove popover element from DOM', () => {
    const id = popoverFactory.showPopover('Title', 'Content', button);
    popoverFactory.removePopover(id);
    const popover = document.querySelector('.popover');
    expect(popover).toBeNull();
  });
});
