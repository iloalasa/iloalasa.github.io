const searchInput = document.getElementById('terms');
const listItems = document.querySelectorAll('#links li');

searchInput.addEventListener('input', (event) => {
  const query = event.target.value.toLowerCase().trim();

  listItems.forEach((item) => {
    item.hidden = !item.textContent.toLowerCase().includes(query);
  });
});
