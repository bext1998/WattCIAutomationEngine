function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }

  const fallback = document.createElement('textarea');
  fallback.value = text;
  fallback.setAttribute('readonly', '');
  fallback.style.position = 'fixed';
  fallback.style.opacity = '0';
  document.body.append(fallback);
  fallback.select();
  const copied = document.execCommand('copy');
  fallback.remove();
  return copied ? Promise.resolve() : Promise.reject(new Error('copy failed'));
}

function copyCode(button) {
  const code = button.closest('.code-block').querySelector('pre').innerText;
  const original = button.textContent;
  button.textContent = '已複製';
  copyText(code).catch(() => { button.textContent = '請手動複製'; });
  window.setTimeout(() => { button.textContent = original; }, 1600);
}

function startTerminal() {
  const terminal = document.querySelector('[data-terminal]');
  if (!terminal) return;
  const output = terminal.querySelector('[data-terminal-output]');
  const template = terminal.querySelector('template').content.textContent.trim();
  const PROMPT = 'PS C:\\project> ';

  // 把範本文字拆成一連串「指令 + 對應輸出」的步驟，讓提示字元、打字、
  // 執行停頓、輸出可以分開控制節奏，而不是整段文字一路打字機下去。
  const steps = template.split('\n').reduce((acc, line) => {
    if (line.startsWith(PROMPT)) {
      acc.push({ command: line.slice(PROMPT.length), output: [] });
    } else if (acc.length) {
      acc[acc.length - 1].output.push(line);
    }
    return acc;
  }, []);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    output.textContent = `${template}\n${PROMPT}`;
    return;
  }

  const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
  const randomBetween = (min, max) => min + Math.random() * (max - min);

  async function typeCommand(command) {
    for (const char of command) {
      output.textContent += char;
      await sleep(randomBetween(40, 60));
    }
  }

  async function playOnce() {
    output.textContent = '';
    for (const step of steps) {
      output.textContent += PROMPT;
      await typeCommand(step.command);
      output.textContent += '\n';
      await sleep(randomBetween(250, 400)); // 模擬命令執行時間
      if (step.output.length) output.textContent += `${step.output.join('\n')}\n`;
    }
    output.textContent += PROMPT; // 播完回到提示字元，游標自然停在後面
  }

  async function loop() {
    for (;;) {
      await playOnce();
      await sleep(5000);
    }
  }

  if (!('IntersectionObserver' in window)) { loop(); return; }
  const observer = new IntersectionObserver((entries, obs) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      obs.disconnect();
      loop();
    }
  }, { threshold: 0.3 });
  observer.observe(terminal);
}

document.querySelectorAll('[data-copy]').forEach((button) => button.addEventListener('click', () => copyCode(button)));
startTerminal();
