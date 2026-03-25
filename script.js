document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Create user object
    const user = {
        name: name,
        email: email,
        password: password
    };
    
    // Get existing users from localStorage or create empty array
    let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    
    // Push new user to array
    users.push(user);
    
    // Save back to localStorage
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    
    // Send AJAX POST request
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
        alert('Registration successful! Data posted and stored locally.');
        // Clear form
        document.getElementById('registrationForm').reset();
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Registration stored locally, but POST failed.');
    });
});
