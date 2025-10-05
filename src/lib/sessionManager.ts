export function getSessionId(): string {
  let sessionId = localStorage.getItem('aurora-session-id');

  if (!sessionId) {
    sessionId = `session-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
    localStorage.setItem('aurora-session-id', sessionId);
  }

  return sessionId;
}
