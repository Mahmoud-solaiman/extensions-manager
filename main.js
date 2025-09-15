fetch('./data/data.json')
.then(res => res.json())
.then(data => {
  renderExtensions(data);
  toggleState(data);
  removeExtension(data);
  showAllExtensions(data);
  showActiveExtensions(data);
  showInctiveExtensions(data);
});

toggleMode();

function renderExtensions(extensions) {
  const extensionsContainer = document.getElementById('extensions');
  extensionsContainer.innerHTML = '';
  
  extensions.forEach(extension => {
    const id = Math.random();
    extension.id = id;
    
    const extensionElem = document.createElement('div');
    extensionElem.classList = 'extension';
    extensionElem.innerHTML = `
      <div class="extension-info">
        <div class="extension-image-container">
          <img src="${extension.logo}" alt="${extension.name}">
        </div>
        <div class="extension-details">
          <h2 class="extension-name">${extension.name}</h2>
          <p class="extension-description">
            ${extension.description}
          </p>
        </div>
      </div>

      <div class="extension-controls">
        <button class="remove-btn" data-id="${id}">Remove</button>
        <div class="toggle-container ${toggle(extension)}" tabindex="0" data-id="${id}">
          <div class="toggle-circle"></div>
        </div>
      </div>
      </div>
    `;

    extensionsContainer.appendChild(extensionElem);
  });
}

function toggle(extension) {
  if(extension.isActive) {
    return 'toggled';
  }
}

function toggleState(extensions) {
  const toggleBtns = document.querySelectorAll('.toggle-container');

  toggleBtns.forEach(toggleBtn => {
    toggleBtn.addEventListener('pointerup', () => {
      toggleBtn.classList.toggle('toggled');

      const id = toggleBtn.dataset.id;
      
      extensions.forEach(extension => {
        if(extension.id == id) {
          if(extension.isActive) {
            extension.isActive = false;

           } else {
            extension.isActive = true;
           }
        }
      });
    });
  });
}

function removeExtension(extensions) {
  const removeBtns = document.querySelectorAll('.remove-btn');

  removeBtns.forEach((removeBtn) => {
    removeBtn.addEventListener('pointerup', () => {
      extensions.forEach((extension, index) => {
        if(extension.id == removeBtn.dataset.id) {
          extensions.splice(index, 1);
        }
      });
      const extension = removeBtn.closest('.extension');
      extension.remove();
    });
  });
}

function showAllExtensions(extensions) {
  const allBtn = document.querySelector('.all');

  allBtn.addEventListener('pointerup', () => {
    checkState();
    allBtn.classList.add('selected');
    renderExtensions(extensions);
    toggleState(extensions);
    removeExtension(extensions);
  });
}

function showActiveExtensions(extensions) {
  const activeBtn = document.querySelector('.active');

  activeBtn.addEventListener('pointerup', () => {
    checkState();
    activeBtn.classList.add('selected');
    const active = extensions.filter(extension => {
      return extension.isActive === true;
    });

    renderExtensions(active);
    toggleState(active);
    removeExtension(extensions);
  });
}

function showInctiveExtensions(extensions) {
  const inactiveBtn = document.querySelector('.inactive');

  inactiveBtn.addEventListener('pointerup', () => {
    checkState();
    inactiveBtn.classList.add('selected');
    const inactive = extensions.filter(extension => {
      return !extension.isActive === true;
    });

    renderExtensions(inactive);
    toggleState(inactive);
    removeExtension(extensions);
  });
}

function checkState() {
  const stateBtns = document.querySelectorAll('.states-buttons-container button');

  stateBtns.forEach(stateBtn => {
    stateBtn.classList.remove('selected');
  });
}

function toggleMode() {
  const toggler = document.querySelector('.dark-light-modes');
  const modeImage = document.querySelector('.dark-light-modes img');

  toggler.addEventListener('pointerup', () => {
    const container = document.querySelector('.container');
    const header = document.getElementById('header');
    const statesContainer = document.getElementById('states-container');
    const extensions = document.querySelectorAll('.extension');

    if(toggler.classList.contains('light-mode')) {
      modeImage.src = './images/icon-sun.svg';
      toggler.classList.remove('light-mode');
      container.classList.remove('light-container');
      header.classList.remove('light-header');
      statesContainer.classList.remove('states-container-light');
      extensions.forEach(extension => {
        extension.classList.remove('extension-light');
      });

    } else {
      toggler.classList.add('light-mode');
      modeImage.src = './images/icon-moon.svg';
      container.classList.add('light-container');
      header.classList.add('light-header');
      statesContainer.classList.add('states-container-light');
      extensions.forEach(extension => {
        extension.classList.add('extension-light');
      });
    }
  });
}