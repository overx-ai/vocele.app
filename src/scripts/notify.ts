import { NOTIFIED, NOTIFY_FAILED, NOTIFY_POPOVER } from '../server/notify.mjs';

const SHOWN_KEY = 'vocele.notify.shown';
const DELAY_MS = 8000;

const pop = document.getElementById(NOTIFY_POPOVER);
const consent = document.getElementById('consent');

// Storage off (private mode, blocked): treat as shown, so a visitor who can't be remembered is never nagged.
const wasShown = () => {
  try {
    return localStorage.getItem(SHOWN_KEY) === '1';
  } catch {
    return true;
  }
};
const remember = () => {
  try {
    localStorage.setItem(SHOWN_KEY, '1');
  } catch {}
};

if (pop) {
  pop.addEventListener('toggle', (event) => {
    if ((event as ToggleEvent).newState === 'open') remember();
  });
  if ([`#${NOTIFIED}`, `#${NOTIFY_FAILED}`].includes(location.hash)) pop.showPopover();
  else if (!wasShown()) {
    // Never on top of the cookie banner: wait until it has been answered.
    const open = () => {
      if (consent && !consent.hidden) setTimeout(open, DELAY_MS);
      else if (!pop.matches(':popover-open')) pop.showPopover();
    };
    setTimeout(open, DELAY_MS);
  }
}
