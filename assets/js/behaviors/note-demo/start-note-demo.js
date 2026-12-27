import { showStep } from './show-step.js';

export function startNoteDemo() {
  document.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => showStep(button.dataset.step));
  });
}
