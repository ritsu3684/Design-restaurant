const loading = document.querySelector('#loading');
window.addEventListener('load', () => {
    loading.classList.add('loaded');
});


const btn = document.querySelector('#btn');
btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});