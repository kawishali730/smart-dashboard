document.addEventListener('DOMContentLoaded', () => {
    // --- Theme Management ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');

    const savedTheme = localStorage.getItem('theme') || 'light-mode';
    body.className = savedTheme;
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.className = 'dark-mode';
            localStorage.setItem('theme', 'dark-mode');
            updateThemeIcon('dark-mode');
        } else {
            body.className = 'light-mode';
            localStorage.setItem('theme', 'light-mode');
            updateThemeIcon('light-mode');
        }
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark-mode') {
            themeIcon.className = 'fas fa-sun';
        } else {
            themeIcon.className = 'fas fa-moon';
        }
    }

    // --- Digital Clock ---
    const clockElement = document.getElementById('clock');
    const dateElement = document.getElementById('current-date');

    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour12: false });
        clockElement.textContent = timeString;

        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = now.toLocaleDateString(undefined, options);
    }
    setInterval(updateClock, 1000);
    updateClock();

    // --- Tabs Logic ---
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;

            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });

    // --- Tool: Age Calculator ---
    const birthDateInput = document.getElementById('birth-date');
    const calculateAgeBtn = document.getElementById('calculate-age');
    const ageResult = document.getElementById('age-result');

    calculateAgeBtn.addEventListener('click', () => {
        const birthDate = new Date(birthDateInput.value);
        if (isNaN(birthDate)) {
            ageResult.textContent = "Please select a valid date.";
            return;
        }

        const today = new Date();
        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        if (months < 0 || (months === 0 && days < 0)) {
            years--;
            months += 12;
        }
        if (days < 0) {
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
            months--;
        }

        ageResult.textContent = `You are ${years} years, ${months} months, and ${days} days old.`;
    });

    // --- Tool: Password Generator ---
    const passwordOutput = document.getElementById('password-output');
    const passwordLength = document.getElementById('password-length');
    const lengthVal = document.getElementById('length-val');
    const generatePwBtn = document.getElementById('generate-password');
    const copyPwBtn = document.getElementById('copy-password');

    passwordLength.addEventListener('input', (e) => {
        lengthVal.textContent = e.target.value;
    });

    generatePwBtn.addEventListener('click', () => {
        const length = passwordLength.value;
        const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
        let password = "";
        for (let i = 0; i < length; i++) {
            password += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        passwordOutput.value = password;
    });

    copyPwBtn.addEventListener('click', () => {
        if (!passwordOutput.value) return;
        passwordOutput.select();
        document.execCommand('copy');
        alert("Password copied to clipboard!");
    });

    // --- Tool: Quote Generator ---
    const quotes = [
        { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
        { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
        { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
        { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
        { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
        { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
        { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
        { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" }
    ];

    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const newQuoteBtn = document.getElementById('new-quote');

    newQuoteBtn.addEventListener('click', () => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        const quote = quotes[randomIndex];
        quoteText.textContent = `"${quote.text}"`;
        quoteAuthor.textContent = `- ${quote.author}`;
    });

    // --- Notes Management ---
    const noteTitle = document.getElementById('note-title');
    const noteContent = document.getElementById('note-content');
    const saveNoteBtn = document.getElementById('save-note');
    const notesList = document.getElementById('notes-list');

    let notes = JSON.parse(localStorage.getItem('dashboard-notes')) || [];

    function renderNotes() {
        notesList.innerHTML = '';
        notes.forEach((note, index) => {
            const noteCard = document.createElement('div');
            noteCard.className = 'note-card';
            noteCard.innerHTML = `
                <h3>${note.title || 'No Title'}</h3>
                <p>${note.content}</p>
                <button class="delete-note" data-index="${index}" title="Delete Note">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            notesList.appendChild(noteCard);
        });

        // Add delete listeners
        document.querySelectorAll('.delete-note').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.currentTarget.dataset.index;
                deleteNote(index);
            });
        });
    }

    function saveNote() {
        const title = noteTitle.value.trim();
        const content = noteContent.value.trim();

        if (!content) {
            alert("Note content cannot be empty!");
            return;
        }

        const newNote = {
            title: title,
            content: content,
            date: new Date().toISOString()
        };

        notes.unshift(newNote); // Add to beginning
        localStorage.setItem('dashboard-notes', JSON.stringify(notes));
        
        noteTitle.value = '';
        noteContent.value = '';
        renderNotes();
    }

    function deleteNote(index) {
        notes.splice(index, 1);
        localStorage.setItem('dashboard-notes', JSON.stringify(notes));
        renderNotes();
    }

    saveNoteBtn.addEventListener('click', saveNote);
    renderNotes();
});
