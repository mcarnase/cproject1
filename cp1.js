const feedbackForm = document.getElementById('feedback');
const feedbackDisplay = document.getElementById('feedbackdisplay');
const charCount = document.getElementById('char-count');
const formContainer = document.getElementById('formcontainer');

formContainer.addEventListener('click', (e)=> {
    e.stopPropagation();
});
feedbackForm.addEventListener('input', (e)=> {
    if (e.target.id === 'comments') {
        charCount.textContent = 'Characters: ${e.targetvalue.length}';

    };
});

feedbackForm.addEventListener('mouseover', (e)=> {
    if (e.target.hasattribute('data-tooltip')) {
        const tooltipText = e.target.getattribute('data-tooltip');
        e.target.title = tooltipText;
    };
});

feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const comment = document.getElementById('comments').value.trim();

    if (!name || !email || !comment) {
        alert("Please fill out all fields before submitting.");
        return;
    }
    const entry = document.createElement('div');
    entry.className = 'feedback-entry';
    entry.innerHTML = `
        <strong>${name}</strong> <small>(${email})</small>
        <p>${comment}</p>
    `;
    
    feedbackDisplay.appendChild(entry);

    feedbackForm.reset();
    charCount.textContent = "Characters: 0";
});