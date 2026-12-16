import {openWorkspace,setupWorkspaces} from './workspaces.mjs';
const $ = id => document.getElementById(id);
const focusable = root => [...root.querySelectorAll('a[href],button,input,select,textarea,summary,[tabindex]')]
  .filter(node => node.tabIndex >= 0 && !node.disabled && node.getClientRects().length);

// A committed cell edit replaces the table. Native Tab would otherwise continue
// from a detached input and lose its position in the keyboard sequence.
export function retainTableTabOrder(input, index) {
  input.addEventListener('keydown', event => {
    if (event.key !== 'Tab' || event.ctrlKey || event.altKey || event.metaKey) return;
    event.preventDefault();
    input.blur(); // Commit through the ordinary change handler, including validation.
    const current = $('parameter-table').querySelectorAll('input,select')[index];
    const controls = focusable(document);
    const position = controls.indexOf(current);
    if (position < 0) return;
    const next = controls[position + (event.shiftKey ? -1 : 1)];
    (next ?? current).focus();
  });
}

export function showMessage(text) {
  $('message').textContent = text;
  $('message-dismiss').hidden = !text;
}

export function setupNavigation() {
  setupWorkspaces();
  for (const button of document.querySelectorAll('[data-workspace-target]')) {
    button.addEventListener('click', () => {
      const target = $(button.dataset.workspaceTarget);
      const page = target?.closest('[data-workspace]');
      if (page) openWorkspace(page.dataset.workspace, target.id, false);
      if (!target || !target.getClientRects().length) return;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    });
  }
  $('message-dismiss').onclick = () => {
    showMessage('');
    $('nav-open').focus({ preventScroll: true });
  };
  // Keep keyboard-focused controls and section headings below the sticky tools,
  // including when text wraps at a smaller window size or higher display scale.
  const tools = $('workspace-tools');
  const feedback = $('message-row');
  const root = document.documentElement;
  const main = $('main-content');
  const narrow = window.matchMedia('(max-width: 920px)');
  let top = 0;
  let pending = false;
  // Native Tab can stop as soon as one edge is visible. Check after the
  // browser's scroll and after a new status message has changed the layout.
  // Keep the caret in place. Only pan a wide table if the focused control
  // itself crosses its edge, leaving the rest of the page at the same width.
  function revealFocus() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const target = document.activeElement;
      // A pointer can navigate to a heading before the sticky bars resize.
      // Its programmatic focus need not match :focus-visible.
      if (!main.contains(target) || feedback.contains(target) ||
          !target.matches(':focus-visible, h1[tabindex="-1"], h2[tabindex="-1"]')) return;
      const rect = target.getBoundingClientRect();
      const scroller = target.parentElement.closest('.scroll');
      if (scroller && rect.width <= scroller.clientWidth - 16) {
        const left = scroller.getBoundingClientRect().left + scroller.clientLeft;
        const right = left + scroller.clientWidth;
        if (rect.left < left + 8) scroller.scrollLeft += Math.floor(rect.left - left - 8);
        else if (rect.right > right - 8) scroller.scrollLeft += Math.ceil(rect.right - right + 8);
      }
      const bottom = root.clientHeight - 8;
      if (!rect.height || rect.height > bottom - top) return;
      if (rect.top < top) window.scrollBy(0, Math.floor(rect.top - top));
      else if (rect.bottom > bottom) window.scrollBy(0, Math.ceil(rect.bottom - bottom));
    });
  }
  function measureBars() {
    const toolsBottom = narrow.matches ? tools.getBoundingClientRect().height + 12 : 0;
    const messageHeight = feedback.getBoundingClientRect().height;
    top = toolsBottom + messageHeight + 8;
    root.style.setProperty('--tools-height', `${toolsBottom}px`);
    root.style.setProperty('--scroll-offset', `${top}px`);
    revealFocus();
  }
  const observer = new ResizeObserver(measureBars);
  observer.observe(tools, {box:'border-box'});
  observer.observe(feedback, {box:'border-box'});
  window.addEventListener('resize', measureBars);
  main.addEventListener('focusin', revealFocus);
  measureBars();
}
