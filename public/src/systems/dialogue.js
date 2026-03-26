// systems/dialogue.js
// Enhanced DialogueSystem with typewriter effect, keyboard shortcuts, and skip functionality.
// It uses the configurable control mapping from window.controlConfig (loaded via loadControls.js).

class DialogueSystem {
  constructor() {
    this.active = false;
    this.queue = [];
    this.currentNode = null;
    this.onComplete = null;
    this.container = document.getElementById('dialogue-container');
    this.speakerEl = document.getElementById('dialogue-speaker');
    this.textEl = document.getElementById('dialogue-text');
    this.choicesEl = document.getElementById('dialogue-choices');
    this.continueEl = document.getElementById('dialogue-continue');

    // Click to advance (ignores clicks on choices)
    document.getElementById('dialogue-box').addEventListener('click', (e) => {
      if (e.target.classList.contains('dialogue-choice')) return;
      if (this.active && this.choicesEl.children.length === 0) {
        this.advance();
      }
    });

    // Keyboard shortcuts – SPACE to advance, ENTER to pick first choice, ESC to skip/close.
    window.addEventListener('keydown', (e) => {
      if (!this.active) return;
      const cfg = (window && window.controlConfig) ? window.controlConfig : {};
      const spaceKey = cfg.interact || 'SPACE'; // default advance key
      const enterKey = cfg.heavyAttack || 'ENTER'; // default select key (reuse heavyAttack mapping)
      const escKey = cfg.pause || 'ESC'; // default skip/close key

      // Normalize to event.code values
      const code = e.code;
      if (code === 'Space' && spaceKey.toUpperCase() === 'SPACE') {
        if (this.choicesEl.children.length === 0) this.advance();
      } else if (code === 'Enter' && enterKey.toUpperCase() === 'ENTER') {
        if (this.choicesEl.children.length > 0) {
          // Trigger the first choice automatically
          this.choicesEl.children[0].click();
        }
      } else if (code === 'Escape' && escKey.toUpperCase() === 'ESC') {
        this.end();
      }
    });
  }

  // Public API: start a dialogue sequence.
  // `lines` is an array of objects: { speaker, text, choices? }
  start(lines, onComplete) {
    this.queue = [...lines];
    this.onComplete = onComplete || null;
    this.active = true;
    this.container.style.display = 'block';
    if (window.game) window.game.pauseInput = true;
    this.showNext();
  }

  // Internal: typewriter effect for a given text.
  _typeWriter(text, element, callback) {
    let i = 0;
    const speed = 30; // ms per character – tweak for feel
    element.textContent = '';
    const interval = setInterval(() => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(interval);
        if (callback) callback();
      }
    }, speed);
  }

  // Show the next node in the queue.
  showNext() {
    if (this.queue.length === 0) {
      this.end();
      return;
    }
    const node = this.queue.shift();
    this.currentNode = node;
    this.speakerEl.textContent = node.speaker || '';
    this.choicesEl.innerHTML = '';
    // Type out the dialogue text, then handle choices.
    this._typeWriter(node.text || '', this.textEl, () => {
      if (node.choices && node.choices.length > 0) {
        this.continueEl.style.display = 'none';
        node.choices.forEach((c) => {
          const btn = document.createElement('button');
          btn.className = 'dialogue-choice';
          btn.textContent = c.text;
          btn.addEventListener('click', () => {
            if (c.action) c.action();
            if (c.next) {
              this.queue = [...c.next, ...this.queue];
            }
            this.showNext();
          });
          this.choicesEl.appendChild(btn);
        });
      } else {
        this.continueEl.style.display = 'block';
      }
    });
  }

  // Advance to the next node (used by click/space).
  advance() {
    if (!this.active) return;
    this.showNext();
  }

  // End the dialogue sequence.
  end() {
    this.active = false;
    this.container.style.display = 'none';
    if (window.game) window.game.pauseInput = false;
    if (this.onComplete) {
      const cb = this.onComplete;
      this.onComplete = null;
      cb();
    }
  }

  isActive() { return this.active; }
}
