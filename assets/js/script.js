// Dark Mode Toggle
const toggle = document.getElementById('darkModeToggle');
toggle.addEventListener('click', () => { document.body.classList.toggle('dark-mode'); });

// Dark Mode Styles
const style = document.createElement('style');
style.innerHTML = `
.dark-mode{background:#121212;color:#f1f1f1;}
.dark-mode .navbar{background:#1e1e1e;}
.dark-mode .post-card{background:#1e1e1e;color:#f1f1f1;}
.dark-mode .categories button{background:#444;}
.dark-mode .categories button:hover{background:#666;}
.dark-mode .newsletter button{background:#444;}
.dark-mode .newsletter button:hover{background:#666;}
`;
document.head.appendChild(style);

// Navbar Toggle for Mobile
const navLinks = document.querySelector('.nav-links');
toggle.addEventListener('click',()=>{navLinks.classList.toggle('active');});