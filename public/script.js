document.getElementById('feedbackForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const message = document.getElementById('message').value;

  const res = await fetch('http://localhost:3000/feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, message })
  });

  if (res.ok) {
    alert('Feedback submitted!');
    document.getElementById('feedbackForm').reset();
  } else {
    alert('Error submitting feedback.');
  }
  fetch('http://localhost:3000/feedback', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, message })
});
});