// Fake authentication function for demo, replace with real auth logic
export function isAuthenticated() {
  return !!localStorage.getItem('token');
}
