class AppManager {
  constructor() {
    this.windows = document.querySelectorAll('.mac-window');
    this.zIndexCounter = 10;
    this.init();
  }

  init() {
    this.updateClock();
    setInterval(() => this.updateClock(), 60000); // update every minute

    this.windows.forEach(win => {
      this.makeDraggable(win);
      win.addEventListener('mousedown', () => this.focusWindow(win));
    });

    // Handle theme toggle initialization
    const savedTheme = localStorage.getItem('solutions-theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);

    // Default window to open
    setTimeout(() => {
      this.openWindow('profile');
    }, 200);
  }

  openWindow(id) {
    const win = document.getElementById(`win-${id}`);
    if (win) {
      win.classList.remove('hidden');
      win.classList.remove('minimized');
      this.focusWindow(win);
    }
  }

  closeWindow(id) {
    const win = document.getElementById(`win-${id}`);
    if (win) {
      win.classList.add('hidden');
      win.classList.remove('minimized');
      win.classList.remove('maximized');
    }
  }

  minimizeWindow(id) {
    const win = document.getElementById(`win-${id}`);
    if (win) {
      win.classList.add('minimized');
    }
  }

  maximizeWindow(id) {
    const win = document.getElementById(`win-${id}`);
    if (win) {
      // Toggle maximized state
      if (win.classList.contains('maximized')) {
        win.classList.remove('maximized');
      } else {
        win.classList.add('maximized');
        win.classList.remove('minimized');
        this.focusWindow(win);
      }
    }
  }

  focusWindow(win) {
    this.zIndexCounter++;
    win.style.zIndex = this.zIndexCounter;
  }

  makeDraggable(win) {
    const header = win.querySelector('.window-header');
    let isDragging = false;
    let startX, startY, initialX, initialY;

    header.addEventListener('mousedown', (e) => {
      // Don't drag if clicking buttons
      if (e.target.closest('.win-btn')) return;

      if (win.classList.contains('maximized')) return; // Disable drag if full screen

      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      initialX = win.offsetLeft;
      initialY = win.offsetTop;
      
      this.focusWindow(win);
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      
      win.style.left = `${initialX + dx}px`;
      win.style.top = `${initialY + dy}px`;
    });

    document.addEventListener('mouseup', () => {
      isDragging = false;
    });
  }

  updateClock() {
    const clock = document.getElementById('clock');
    if (clock) {
      const now = new Date();
      const days = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
      const day = days[now.getDay()];
      let hours = now.getHours();
      let minutes = now.getMinutes();
      minutes = minutes < 10 ? '0' + minutes : minutes;
      clock.innerText = `${day} ${hours}:${minutes}`;
    }
  }

  toggleTheme() {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('solutions-theme', newTheme);
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new AppManager();
});
