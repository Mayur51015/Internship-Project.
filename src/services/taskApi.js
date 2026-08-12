const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function handleResponse(response) {
  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Unknown error');
    throw new Error(`API Error (${response.status}): ${errorText}`);
  }
  return response.json();
}

export async function getTasks() {
  const response = await fetch(`${BASE_URL}/todos?_limit=10`);
  return handleResponse(response);
}

export async function getTask(id) {
  const response = await fetch(`${BASE_URL}/todos/${id}`);
  return handleResponse(response);
}

export async function createTask(title) {
  const response = await fetch(`${BASE_URL}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title,
      completed: false,
      userId: 1,
    }),
  });
  return handleResponse(response);
}

export async function updateTask(id, data) {
  const response = await fetch(`${BASE_URL}/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

export async function deleteTask(id) {
  const response = await fetch(`${BASE_URL}/todos/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error(`Delete failed (${response.status})`);
  }
  return true;
}
