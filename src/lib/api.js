// Get data from our server
export async function getData(path) {
  const res = await fetch(`/api${path}`);
  return res.json();
}

// Send data to our server as JSON
export function sendData(path, method, body) {
  return fetch(`/api${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

// For buttons in lists: show the server's message if it says no
export async function sendChange(path, method, body) {
  const res = await sendData(path, method, body);
  if (!res.ok) {
    const data = await res.json();
    alert(data.message);
  }
}
