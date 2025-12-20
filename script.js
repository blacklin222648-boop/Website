// Back To Top Botton
const backToTopBtn = document.getElementById('backToTop');

// Scroll to show/hide buttons
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.style.display = 'flex';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

const playButtons = document.querySelectorAll('.play-btn');

playButtons.forEach(btn => {
    const audio = btn.nextElementSibling; 
    btn.addEventListener('click', () => {
        if (!audio.paused) {
            audio.pause();
            btn.innerHTML = "&#9658;"; 
        } else {
            // Pause Other Music
            document.querySelectorAll('audio').forEach(a => {
                a.pause();
                a.previousElementSibling.innerHTML = "&#9658;";
            });
            audio.play();
            btn.innerHTML = "&#10074;&#10074;"; //
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submit');
    const nameInput = document.getElementById('name');
    const messageInput = document.getElementById('message');
    const commentsContainer = document.getElementById('comments-container');

    // Read messages from localStorage
    let comments = JSON.parse(localStorage.getItem('comments')) || [];

    function renderComments() {
        commentsContainer.innerHTML = '';
        comments.forEach((comment, index) => {
            const div = document.createElement('div');
            div.classList.add('comment');
            div.innerHTML = `
                <div class="comment-name">${comment.name}</div>
                <div class="comment-text">${comment.text}</div>
                <button class="delete-btn" data-index="${index}">Delete</button>
            `;
            commentsContainer.appendChild(div);
        });

        // Delete Botton
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.getAttribute('data-index');
                comments.splice(idx, 1);           
                localStorage.setItem('comments', JSON.stringify(comments)); 
                renderComments();                   
            });
        });
    }

    renderComments();

    submitBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        const text = messageInput.value.trim();
        if(name && text){
            comments.push({ name, text });
            localStorage.setItem('comments', JSON.stringify(comments)); 
            renderComments();
            nameInput.value = '';
            messageInput.value = '';
        } else {
            alert('Please fill in both name and comment.');
        }
    });
});
