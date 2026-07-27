// Daily Notification Helper

export const DAILY_MOTIVATIONS = [
  '🔥 ¡Mantén tu racha activa! Practica 5 verbos en inglés hoy.',
  '💡 Tip del día: Para dar órdenes directas usa el verbo base sin "you". Ej: "Open the box".',
  '🎧 ¡Escucha y pronuncia! La repetición auditiva acelera tu aprendizaje.',
  '⭐ ¿Sabías que "set up" y "figure out" son verbos frasales clave en inglés?',
  '🏆 Escribe tu propio tutorial en VerbMaster y recibe corrección en vivo con IA.',
];

export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) {
    alert('Las notificaciones del navegador no están soportadas en este navegador.');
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
}

export function sendLocalNotification(title: string, body: string) {
  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(title, {
        body,
        icon: '/favicon.ico',
      });
    } catch (e) {
      console.warn('Could not trigger notification:', e);
    }
  }
}

export function scheduleDailyCheck(onReminderTriggered?: (message: string) => void) {
  // Check once when function is registered
  const randomMsg = DAILY_MOTIVATIONS[Math.floor(Math.random() * DAILY_MOTIVATIONS.length)];
  
  // Set up periodic interval check (every 1 hour in background or active tab)
  const intervalId = setInterval(() => {
    const lastNotified = localStorage.getItem('verbmaster_last_notified');
    const today = new Date().toISOString().slice(0, 10);
    
    if (lastNotified !== today) {
      if ('Notification' in window && Notification.permission === 'granted') {
        sendLocalNotification('VerbMaster - Recordatorio Diario', randomMsg);
        localStorage.setItem('verbmaster_last_notified', today);
        if (onReminderTriggered) onReminderTriggered(randomMsg);
      }
    }
  }, 1000 * 60 * 30); // Every 30 mins

  return () => clearInterval(intervalId);
}
