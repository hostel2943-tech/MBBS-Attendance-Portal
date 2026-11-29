import { App } from '@capacitor/app';

App.addListener('backButton', () => {
  // Attempt to close the topmost popup/modal first
  const closePopup = window.__mbbsCloseTopModal;

  if (typeof closePopup === 'function' && closePopup()) {
    return;
  }

  // Safety check: if any popup remains open, do not exit the app
  const openPopups = [
    'reportPreviewOverlay',
    'featureModal',
    'reviewBackdrop'
  ];

  const popupStillOpen = openPopups.some(id => {
    const element = document.getElementById(id);
    return element?.classList.contains('open');
  });

  if (popupStillOpen) {
    return;
  }

  // Exit the app only when no popup/modal is open
  App.exitApp();
});
