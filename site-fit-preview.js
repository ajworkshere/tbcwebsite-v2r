// Interactive website sample; this does not run a Fit Check or keep answers.
(() => {
  const preview = document.querySelector('[data-fit-preview]');
  if (!preview) return;

  const questions = {
    heel: {question: 'What happens at the back?', options: ['It lifts or slips out as I walk', 'It rubs or catches at the back', 'My whole foot slides forward']},
    forefoot: {question: 'What happens at the front?', options: ['Squeezed or cramped across the toes', 'Rubbing on the outer edge or little toe', 'Narrow across the widest part']},
    top: {question: 'What does the top of the foot feel like?', options: ['Pressure or tightness', 'Numbness or tingling']},
  };
  const areas = [...preview.querySelectorAll('[data-area]')];
  const heading = preview.querySelector('[data-preview-question]');
  const options = preview.querySelector('[data-preview-options]');
  const status = preview.querySelector('[data-preview-answer-status]');
  if (!heading || !options || !status) return;

  function showArea(button) {
    const selected = questions[button.dataset.area];
    if (!selected) return;
    areas.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.area === button.dataset.area)));
    heading.textContent = selected.question;
    status.textContent = 'Tap an answer to see it selected.';
    options.replaceChildren(...selected.options.map((text, index) => {
      const option = document.createElement('label');
      option.className = 'bf-demo-answer';
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'badgerfit-preview-answer';
      radio.value = String(index);
      radio.addEventListener('change', () => {
        if (radio.checked) status.textContent = `Selected: ${text}. Nothing is saved.`;
      });
      const words = document.createElement('span');
      words.textContent = text;
      option.append(radio, words);
      return option;
    }));
  }
  areas.forEach(button => {
    const select = () => {
      if (button.getAttribute('aria-pressed') !== 'true') showArea(button);
    };
    button.addEventListener('click', select);
    if (button.matches('path')) {
      button.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        if (!event.repeat) select();
      });
    }
  });
  const map = preview.querySelector('[data-preview-map]');
  const mapHint = preview.querySelector('[data-preview-map-instruction]');
  if (map) map.hidden = false;
  if (mapHint) mapHint.hidden = false;
  const initial = areas.find(button => button.getAttribute('aria-pressed') === 'true');
  if (initial) showArea(initial);
})();
