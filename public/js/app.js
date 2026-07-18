// Estado de la aplicación
let podcasts = [];
let currentPodcastIndex = 0;
const API_URL = '/api';

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    loadPodcasts();
});

// Cargar podcasts desde el servidor
async function loadPodcasts() {
    try {
        const response = await fetch(`${API_URL}/podcasts`);
        if (!response.ok) throw new Error('Error al cargar podcasts');
        
        podcasts = await response.json();
        renderPodcastList();
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('podcast-list').innerHTML = 
            '<p style="color: red; padding: 20px;">Error al cargar los podcasts. Intenta más tarde.</p>';
    }
}

// Renderizar lista de podcasts
function renderPodcastList() {
    const podcastList = document.getElementById('podcast-list');
    
    if (podcasts.length === 0) {
        podcastList.innerHTML = '<p style="padding: 20px; text-align: center;">No hay podcasts disponibles aún.</p>';
        return;
    }

    podcastList.innerHTML = podcasts.map((podcast, index) => `
        <div class="podcast-card" onclick="playPodcast(${index})">
            <div class="podcast-icon">${podcast.icon || '🎙️'}</div>
            <h3>${podcast.title}</h3>
            <p>${podcast.description}</p>
            <div class="podcast-duration">⏱️ ${podcast.duration || 'Duración desconocida'}</div>
            <button class="btn btn-play" onclick="event.stopPropagation(); playPodcast(${index})">▶️ Reproducir</button>
        </div>
    `).join('');
}

// Reproducir un podcast
function playPodcast(index) {
    currentPodcastIndex = index;
    const podcast = podcasts[index];
    
    if (!podcast.url) {
        alert('El archivo de audio no está disponible aún.');
        return;
    }

    // Actualizar información del reproductor
    document.getElementById('player-title').textContent = podcast.title;
    document.getElementById('player-description').textContent = podcast.description;
    
    // Configurar el audio
    const audioPlayer = document.getElementById('audio-player');
    audioPlayer.src = podcast.url;
    audioPlayer.play();
    
    // Mostrar la sección del reproductor
    showSection('player');
}

// Navegar al siguiente podcast
function playNext() {
    if (currentPodcastIndex < podcasts.length - 1) {
        playPodcast(currentPodcastIndex + 1);
    } else {
        alert('Este es el último podcast');
    }
}

// Navegar al podcast anterior
function playPrevious() {
    if (currentPodcastIndex > 0) {
        playPodcast(currentPodcastIndex - 1);
    } else {
        alert('Este es el primer podcast');
    }
}

// Cerrar reproductor
function closePlayer() {
    document.getElementById('audio-player').pause();
    goToPodcasts();
}

// Navegar a la sección de podcasts
function goToPodcasts() {
    showSection('podcasts');
}

// Mostrar una sección
function showSection(sectionId) {
    // Ocultar todas las secciones
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostrar la sección especificada
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
    }
}

// Función para generar código QR (opcional)
function generateQRCode() {
    const url = window.location.href;
    console.log('URL del QR:', url);
    // Aquí se puede integrar una librería de QR si es necesario
}
