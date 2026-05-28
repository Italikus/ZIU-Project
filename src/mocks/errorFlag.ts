const KEY = 'ziu-task-manager.simulateError';

/** When enabled, the mock API responds with 500 to every request so the UI's
 *  network-error handling (error toast + retry) can be demonstrated. */
export function getSimulateError(): boolean {
  return localStorage.getItem(KEY) === 'true';
}

export function setSimulateError(value: boolean): void {
  localStorage.setItem(KEY, String(value));
}
