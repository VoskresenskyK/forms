export default class Popover {
  constructor() {
    this.popovers = [];
  }

  showPopover(title, content, element) {
    const popoverElement = document.createElement('div');
    popoverElement.classList.add('popover');

    popoverElement.innerHTML = `
            <h3 class="popover-header">${title}</h3>
            <div class="popover-body">${content}</div>
            <div class="arrow"></div>
        `;

    document.body.appendChild(popoverElement);

    const { left, top } = element.getBoundingClientRect();

    const popoverHeight = popoverElement.offsetHeight;
    const popoverWidth = popoverElement.offsetWidth;
    const elementWidth = element.offsetWidth;

    // Расчет: от верхнего края кнопки отнимаем высоту поповера и небольшой отступ (10px)
    popoverElement.style.top = `${window.scrollY + top - popoverHeight - 10}px`;

    // Центрируем по горизонтали
    popoverElement.style.left = `${window.scrollX + left - (popoverWidth - elementWidth) / 2}px`;

    const id = performance.now();
    this.popovers.push({ id, element: popoverElement });
    return id;
  }

  removePopover(id) {
    const popoverIndex = this.popovers.findIndex((p) => p.id === id);
    if (popoverIndex !== -1) {
      this.popovers[popoverIndex].element.remove();
      this.popovers.splice(popoverIndex, 1);
    }
  }
}
