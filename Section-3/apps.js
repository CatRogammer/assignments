// Register service worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('Service Worker registered:', reg))
            .catch(err => console.log('Service Worker registration failed:', err));
    });
}

// Simple notification example (optional)
document.getElementById('notify-btn').addEventListener('click', () => {
    alert('Hello from your PWA!');
});
