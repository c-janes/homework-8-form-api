document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('feedback-form');
  const nameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email-input');
  const topicInput = document.getElementById('topic-input');
  const messageInput = document.getElementById('message-input');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const topicError = document.getElementById('topic-error');
  const messageError = document.getElementById('message-error');
  const formStatus = document.getElementById('form-status');

  function setError(input, errorEl, msg) {
    if (msg) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = msg;
    } else {
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  }

  function validateRequired(input, errorEl, labelText) {
    if (input.value.trim() === '') {
      setError(input, errorEl, `${labelText} is required.`);
      return false;
    }
    setError(input, errorEl, '');
    return true;
  }

  function validateEmailField() {
    const val = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (val === '') {
      setError(emailInput, emailError, 'Email address is required.');
      return false;
    }
    if (!emailRegex.test(val)) {
      setError(emailInput, emailError, 'Please enter a valid email address (must include @ and domain).');
      return false;
    }
    setError(emailInput, emailError, '');
    return true;
  }

  // Clear or re-validate error as the user edits each field
  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim() !== '') {
      setError(nameInput, nameError, '');
    }
  });

  emailInput.addEventListener('input', () => {
    if (emailInput.value.trim() !== '') {
      validateEmailField();
    } else {
      setError(emailInput, emailError, '');
    }
  });

  topicInput.addEventListener('input', () => {
    if (topicInput.value.trim() !== '') {
      setError(topicInput, topicError, '');
    }
  });

  messageInput.addEventListener('input', () => {
    if (messageInput.value.trim() !== '') {
      setError(messageInput, messageError, '');
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = '';

    const isNameOk = validateRequired(nameInput, nameError, 'Full name');
    const isEmailOk = validateEmailField();
    const isTopicOk = validateRequired(topicInput, topicError, 'Topic');
    const isMessageOk = validateRequired(messageInput, messageError, 'Message');

    if (isNameOk && isEmailOk && isTopicOk && isMessageOk) {
      formStatus.textContent = 'Form validated and submitted successfully.';
      form.reset();
    }
  });

  // Bonus: fetch() from a public API with response.ok and .catch() handling
  const loadApiBtn = document.getElementById('load-api-btn');
  const apiResult = document.getElementById('api-result');

  loadApiBtn.addEventListener('click', () => {
    apiResult.innerHTML = '<p>Loading API data...</p>';

    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        apiResult.innerHTML = `
          <h3>${data.title}</h3>
          <p>${data.body}</p>
        `;
      })
      .catch((error) => {
        apiResult.innerHTML = `<p>Could not load API data: ${error.message}</p>`;
      });
  });
});
