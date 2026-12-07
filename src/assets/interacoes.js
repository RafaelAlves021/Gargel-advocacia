const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navegacao');
const narrowScreen = window.matchMedia('(max-width: 59rem)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.hidden = narrowScreen.matches && !open;
}

function updateMenu() {
  menuButton.hidden = !narrowScreen.matches;
  if (narrowScreen.matches && navigation.contains(document.activeElement)) {
    menuButton.focus();
  }
  setMenu(false);
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') === 'false');
});

document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

narrowScreen.addEventListener('change', updateMenu);
updateMenu();

const compactIndex = window.matchMedia('(max-width: 43rem)');

for (const index of document.querySelectorAll('[data-area-index]')) {
  const choices = [...index.querySelectorAll('[data-area-choice]')];
  const panels = [...index.querySelectorAll('[data-area-panel]')];
  const list = index.querySelector('[data-area-choices]');

  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', 'Selecione uma área de atuação');
  const setOrientation = () => {
    list.setAttribute('aria-orientation', compactIndex.matches ? 'horizontal' : 'vertical');
  };
  compactIndex.addEventListener('change', setOrientation);
  setOrientation();

  function select(position, focus = false) {
    choices.forEach((choice, number) => {
      const active = number === position;
      choice.setAttribute('aria-selected', String(active));
      choice.tabIndex = active ? 0 : -1;
      panels[number].hidden = !active;
    });
    if (focus) choices[position].focus();
  }

  choices.forEach((choice, position) => {
    const panel = panels[position];
    choice.setAttribute('role', 'tab');
    choice.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', choice.id);
    panel.tabIndex = 0;
    choice.addEventListener('click', (event) => {
      event.preventDefault();
      select(position);
    });
    choice.addEventListener('keydown', (event) => {
      const length = choices.length;
      const destinations = {
        ArrowDown: (position + 1) % length,
        ArrowRight: (position + 1) % length,
        ArrowUp: (position + length - 1) % length,
        ArrowLeft: (position + length - 1) % length,
        Home: 0,
        End: length - 1,
        ' ': position
      };
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      select(destinations[event.key], true);
    });
  });

  index.classList.add('is-interactive');
  select(0);
}
