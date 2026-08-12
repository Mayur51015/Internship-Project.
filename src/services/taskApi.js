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
  // If numeric ID > 200 or string timestamp ID, return null so local state fallback is used
  const numericId = Number(id);
  if (!isNaN(numericId) && numericId > 200) {
    throw new Error('Task not found on server');
  }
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
  const data = await handleResponse(response);
  return {
    ...data,
    id: Date.now(), // Generate unique local ID to avoid ID 201 collision from JSONPlaceholder
  };
}

export async function updateTask(id, data) {
  const numericId = Number(id);
  // Handle locally created tasks (IDs > 200)
  if (!isNaN(numericId) && numericId > 200) {
    return { id, ...data };
  }

  try {
    const response = await fetch(`${BASE_URL}/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return await handleResponse(response);
  } catch {
    // Graceful fallback for local state synchronization
    return { id, ...data };
  }
}

export async function deleteTask(id) {
  const numericId = Number(id);
  // Handle locally created tasks (IDs > 200)
  if (!isNaN(numericId) && numericId > 200) {
    return true;
  }

  try {
    const response = await fetch(`${BASE_URL}/todos/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok && response.status !== 404) {
      throw new Error(`Delete failed (${response.status})`);
    }
    return true;
  } catch {
    return true;
  }
}

