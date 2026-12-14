const
    CACHE_NAME = 'pace-calc-1'
    FILES = [
        '/',
        '/index.html',
        '/script.js',
        '/style.css'
    ];
  
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches
            .open(CACHE_NAME)
            .then(cache => cache.addAll(FILES))
    );
});