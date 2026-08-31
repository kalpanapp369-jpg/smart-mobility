export function getBrowserPosition() {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      reject(new Error('This browser cannot read GPS. Use Chrome.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracyM: position.coords.accuracy,
        });
      },
      (error) => {
        if (error?.code === 1) {
          reject(
            new Error('Location permission denied. In Chrome, click the lock icon → Location → Allow, then try again.')
          );
          return;
        }
        if (error?.code === 2) {
          reject(
            new Error('Location unavailable. Turn on Windows Location services, or try on a phone with GPS.')
          );
          return;
        }
        if (error?.code === 3) {
          reject(new Error('Location timed out. Try again near a window, or use a phone.'));
          return;
        }
        reject(new Error('Could not read your current location.'));
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 }
    );
  });
}
