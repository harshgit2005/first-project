document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('magicButton');
    const messageElement = document.getElementById('message');
    
    button.addEventListener('click', function() {
        // Change background color to a random color
        const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16); // Generates a random hex color
        document.body.style.background = `linear-gradient(to right, ${randomColor}, #9013fe)`;
        
        // Display a fun message
        messageElement.textContent = "Great job! You just made the page more colorful!";
    });
});