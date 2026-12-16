const input = document.querySelector('#search');
const message = document.querySelector('#status');
const results = document.querySelector('#results');

let timer;
let controller;

input.addEventListener('input', () => {
  clearTimeout(timer);
  if (controller) controller.abort();

  results.textContent = '';
  message.textContent = '';

  const query = input.value.trim();
  if (!query) return;

  timer = setTimeout(() => searchUsers(query), 350);
});

async function searchUsers(query) {
  controller = new AbortController();
  const signal = controller.signal;
  const url = `https://dummyjson.com/users/search?q=${encodeURIComponent(query)}`;

  try {
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error('HTTP ' + response.status);

    const data = await response.json();
    if (signal.aborted) return;

    if (data.users.length === 0) {
      message.textContent = 'No users found.';
      return;
    }

    data.users.forEach(user => {
      const item = document.createElement('li');
      item.textContent = `${user.firstName} ${user.lastName} — ${user.email}`;
      results.append(item);
    });
  } catch (error) {
    if (error.name === 'AbortError') return;
    message.textContent = 'Could not load users. Please try again.';
  }
}
