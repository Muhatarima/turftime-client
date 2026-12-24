// Example: /login?next=/dashboard/admin/users opens the users page after login
export function goAfterLogin() {
  const next = new URLSearchParams(window.location.search).get('next') || '/dashboard';
  window.location.href = window.location.origin + next;
}
