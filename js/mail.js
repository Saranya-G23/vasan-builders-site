
<script src="https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js"></script>

    // Initialize EmailJS with your user ID
    (function() {
        emailjs.init("qwerty_12345"); // Replace with your actual EmailJS user ID
    })();

    document.getElementById('contactForm').addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validate fields
        if (!name || !email || !phone || !subject) {
            alert('Please fill all required fields');
            return;
        }
        
        // Validate email (must be Gmail)
        if (!email.endsWith('@gmail.com')) {
            alert('Please enter a valid Gmail address');
            return;
        }
        
        // Validate phone (must be 10 digits)
        if (!/^\d{10}$/.test(phone)) {
            alert('Phone number must be exactly 10 digits');
            return;
        }
        
        // Prepare the email parameters
        const templateParams = {
            to_email: 'vaasanbuilders2020@gmail.com',
            from_name: name,
            from_email: email,
            phone: phone,
            subject: subject,
            message: message
        };
        
        // Send the email using EmailJS
        emailjs.send('service_123', 'qwerty_987', templateParams)
            .then(function(response) {
                alert('Message sent successfully!');
                document.getElementById('contactForm').reset();
            }, function(error) {
                alert('Failed to send message. Please try again later.');
                console.error('EmailJS Error:', error);
            });
    });
