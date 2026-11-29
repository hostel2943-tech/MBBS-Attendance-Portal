import { App } from '@capacitor/app';

App.addListener('backButton', () => {
  // Close the topmost open popup first.
  const popupClosed = window.__mbbsCloseTopModal?.();

  // Exit only when no popup is open.
  if (!popupClosed) {
    App.exitApp();
  }
});
