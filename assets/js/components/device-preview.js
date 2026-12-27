import {
  DEVICE_STEPS, END_SCREENS, FIRST_STEP, MAIN_SCREENS, START_SCREENS,
} from '../data/note-demo.js';
import { html } from '../utils/html.js';
import { screenshotImage } from './screenshot-image.js';

/** Shown width: narrow screens first, then the two-column layout. */
const MAIN_SIZES = '(max-width: 60rem) 36vw, 18vw';
const SIDE_SIZES = '(max-width: 60rem) 25vw, 13vw';

const phoneScreen = (sizes) => ({ screenshot, steps }) => {
  const hidden = steps.includes(FIRST_STEP) ? '' : 'hidden';
  return screenshotImage({
    group: 'app',
    id: screenshot,
    sizes,
    attributes: `data-steps="${steps.join(' ')}" ${hidden}`,
  });
};

const device = (modifier, steps, content) => {
  const active = steps.includes(FIRST_STEP) ? ' is-active' : '';
  return html`
    <div class="device device--phone ${modifier}${active}" data-active-steps="${steps.join(' ')}">
      ${content}
    </div>
  `;
};

/** Three phones: the note in the middle, folders and search at the sides. */
export function devicePreview() {
  return html`
    <div class="devices" id="note-demo-devices" aria-hidden="true">
      ${device('device--phone-start', DEVICE_STEPS.start, START_SCREENS.map(phoneScreen(SIDE_SIZES)))}
      ${device('device--phone-end', DEVICE_STEPS.end, END_SCREENS.map(phoneScreen(SIDE_SIZES)))}
      ${device('device--phone-main', DEVICE_STEPS.main, MAIN_SCREENS.map(phoneScreen(MAIN_SIZES)))}
    </div>
  `;
}
