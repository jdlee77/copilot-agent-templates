// Saves ticks on this device and tracks progress. Nothing is sent anywhere.
(() => {
  const KEY = 'copilot-setup-checklist-v1';
  const steps = [...document.querySelectorAll('.step')];
  const groups = [...document.querySelectorAll('.step, .agent')];
  const boxes = [...document.querySelectorAll('.checks input')];
  const $ = id => document.getElementById(id);

  let saved = {};
  let canSave = true;
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { canSave = false; }
  // Read again before writing, so checklists open in other tabs keep their ticks.
  const save = list => {
    try {
      saved = JSON.parse(localStorage.getItem(KEY)) || {};
      list.forEach(b => { if (b.checked) saved[b.id] = 1; else delete saved[b.id]; });
      localStorage.setItem(KEY, JSON.stringify(saved));
    } catch { canSave = false; }
    if (!canSave) $('saved').textContent = 'This browser is not saving your ticks. Keep this page open until you finish.';
  };

  const tally = group => {
    const all = group.querySelectorAll('.checks input');
    return { done: [...all].filter(b => b.checked).length, total: all.length };
  };

  const update = () => {
    let done = 0, total = 0, current = null;
    for (const group of groups) {
      const t = tally(group);
      group.querySelector('.count').textContent = `${t.done}/${t.total}`;
      group.classList.toggle('complete', t.done === t.total);
      if (group.matches('.step')) {
        done += t.done; total += t.total;
        if (!current && t.done < t.total) current = group;
      }
    }
    const percent = Math.round(done / total * 100);
    $('fill').style.width = percent + '%';
    $('track').setAttribute('aria-valuenow', percent);
    const n = steps.indexOf(current);
    $('now').textContent = !current ? 'All done' : n === 0 ? 'Before you start' : `Step ${n} of ${steps.length - 1}`;
    $('finish').hidden = !!current;
    return current;
  };

  for (const box of boxes) {
    box.checked = !!saved[box.id];
    box.addEventListener('change', () => {
      save([box]); update();
    });
  }

  const show = target => {
    if (target.matches('.step')) steps.forEach(s => { s.open = s === target; });
    else if (target.matches('.agent')) target.open = true;
    target.scrollIntoView();
  };
  document.querySelectorAll('.next[href^="#"]').forEach(link => link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.hash);
    show(target);
    (target.querySelector('summary') || target).focus({ preventScroll: true });
  }));

  const current = update();
  steps.forEach(s => { s.open = s === (current || null); });
  const linked = location.hash && document.getElementById(location.hash.slice(1));
  if (linked) show(linked);
  else if (current && current !== steps[0]) current.scrollIntoView();

  // Send the project link to the PC, with the phone's own share menu if it has one.
  const link = 'https://github.com/jdlee77/copilot-agent-templates';
  const share = document.querySelector('.share');
  if (share) share.hidden = false;
  share?.addEventListener('click', async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'Copilot Agent Templates', url: link });
      else { await navigator.clipboard.writeText(link); share.textContent = 'Link copied. Paste it into an email to yourself.'; }
    } catch (err) {
      if (err.name !== 'AbortError') share.textContent = 'Could not share. Type the address below on your PC.';
    }
  });

  // Keep the screen on while the person works on their PC.
  if ('wakeLock' in navigator) {
    const toggle = $('awake');
    $('awakewrap').hidden = false;
    let lock = null;
    const apply = async () => {
      try {
        if (toggle.checked) lock = await navigator.wakeLock.request('screen');
        else if (lock) { await lock.release(); lock = null; }
      } catch { toggle.checked = false; }
    };
    toggle.addEventListener('change', apply);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && toggle.checked) apply();
    });
  }

  const theme = $('theme');
  $('themewrap').hidden = false;
  theme.value = document.documentElement.dataset.theme || '';
  theme.addEventListener('change', () => {
    if (theme.value) document.documentElement.dataset.theme = theme.value;
    else delete document.documentElement.dataset.theme;
    try {
      if (theme.value) localStorage.setItem('copilot-setup-theme', theme.value);
      else localStorage.removeItem('copilot-setup-theme');
    } catch { /* The theme still changes for this visit. */ }
  });

  // Steps people repeat, such as a batch or a week, can be cleared on their own.
  document.querySelectorAll('.repeat').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      const group = button.closest('.step');
      const list = [...group.querySelectorAll('.checks input')];
      list.forEach(b => { b.checked = false; });
      save(list); update(); show(group);
    });
  });

  const reset = $('reset');
  reset.hidden = false;
  reset.addEventListener('click', () => {
    if (!confirm('Clear every tick on this page and start again?')) return;
    boxes.forEach(b => { b.checked = false; });
    save(boxes); update(); show(steps[0]);
    window.scrollTo(0, 0);
  });
})();
