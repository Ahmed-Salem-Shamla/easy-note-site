/** The four steps of one note. Text: route.<id>.title and route.<id>.text */
export const NOTE_STEPS = ['write', 'organize', 'find', 'restore'];

export const FIRST_STEP = 1;

/** The steps during which each phone is in focus. */
export const DEVICE_STEPS = {
  main: [1, 4],
  start: [2],
  end: [3],
};

/** What each phone shows during each step (screenshots of the app group). */
export const MAIN_SCREENS = [
  { screenshot: 'note', steps: [1] },
  { screenshot: 'saved', steps: [2, 3] },
  { screenshot: 'trash', steps: [4] },
];

export const START_SCREENS = [
  { screenshot: 'folders', steps: [1, 2, 3, 4] },
];

export const END_SCREENS = [
  { screenshot: 'search', steps: [1, 2, 3, 4] },
];
