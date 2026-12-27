/**
 * Every screenshot, in gallery order.
 * File: assets/images/<group>/<id>.webp    Text: shot.<group>.<id>
 * Phones get assets/images/<group>/small/<id>.webp, which is `smallWidth` wide.
 * `demoIds` are used by the note demo only, not shown in the gallery, and have no text.
 */
export const SCREENSHOTS = {
  app: {
    width: 720,
    height: 1600,
    smallWidth: 360,
    ids: [
      'splash', 'notes', 'note', 'note-menu', 'folders', 'add-folder', 'select', 'search',
      'sort', 'swipe-delete', 'trash', 'trash-settings', 'settings', 'language', 'dark-mode',
      'font-size', 'faq', 'privacy',
    ],
    demoIds: ['empty', 'saved', 'select-menu', 'filter', 'folder-info', 'trash-help'],
  },
};
