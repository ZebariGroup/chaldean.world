// Browser daily reminder notifications

export const requestNotificationPermission = async (): Promise<boolean> => {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
};

export const showNotification = (title: string, body: string) => {
  if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
    new Notification(title, {
      body,
      icon: '/pwa-192x192.png',
      badge: '/pwa-192x192.png',
      tag: 'chaldean-reminder',
    });
  }
};

function getTodayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const setupDailyReminders = () => {
  if (typeof window === 'undefined') return;

  window.setInterval(() => {
    const now = new Date();
    if (now.getHours() !== 19) return;

    try {
      const saved = localStorage.getItem('chaldean-v2-progress');
      if (!saved) return;
      const parsed = JSON.parse(saved);
      if (!parsed.preferences?.notificationsEnabled) return;

      const today = getTodayIso();
      if (parsed.lastStudyDate !== today) {
        showNotification(
          'Shlama! Time to practice Sureth',
          `Complete ${parsed.preferences.dailyGoal || 3} quick lessons to keep your streak alive.`
        );
      }
    } catch {
      // ignore storage errors
    }
  }, 3600000);
};
