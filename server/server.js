const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Datos de ejemplo de podcasts
const podcasts = [
    {
        id: 1,
        title: 'Entendiendo el Bullying',
        description: 'En este episodio exploramos qué es el bullying, sus tipos y cómo identificarlo en nuestro entorno.',
        icon: '📚',
        duration: '15 min',
        url: '/podcasts/episodio-1.mp3'
    },
    {
        id: 2,
        title: 'Consecuencias del Acoso Escolar',
        description: 'Descubre cómo el bullying afecta la salud mental y emocional de las víctimas.',
        icon: '💔',
        duration: '12 min',
        url: '/podcasts/episodio-2.mp3'
    },
    {
        id: 3,
        title: 'Cómo Ayudar a una Víctima',
        description: 'Aprende estrategias para apoyar a compañeros que están siendo acosados.',
        icon: '🤝',
        duration: '14 min',
        url: '/podcasts/episodio-3.mp3'
    },
    {
        id: 4,
        title: 'Prevención del Bullying',
        description: 'Descubre cómo crear un ambiente seguro y respetuoso en la escuela.',
        icon: '🛡️',
        duration: '16 min',
        url: '/podcasts/episodio-4.mp3'
    },
    {
        id: 5,
        title: 'Reportar sin Miedo',
        description: 'Conoce los recursos disponibles para reportar acoso sin temor a represalias.',
        icon: '📞',
        duration: '10 min',
        url: '/podcasts/episodio-5.mp3'
    },
    {
        id: 6,
        title: 'Empatía: La Clave contra el Bullying',
        description: 'Exploramos cómo la empatía puede transformar nuestras relaciones escolares.',
        icon: '❤️',
        duration: '13 min',
        url: '/podcasts/episodio-6.mp3'
    }
];

// Rutas API

// Obtener todos los podcasts
app.get('/api/podcasts', (req, res) => {
    res.json(podcasts);
});

// Obtener un podcast específico
app.get('/api/podcasts/:id', (req, res) => {
    const podcast = podcasts.find(p => p.id === parseInt(req.params.id));
    
    if (!podcast) {
        return res.status(404).json({ error: 'Podcast no encontrado' });
    }
    
    res.json(podcast);
});

// Agregar un nuevo podcast
app.post('/api/podcasts', (req, res) => {
    const { title, description, icon, duration, url } = req.body;
    
    if (!title || !url) {
        return res.status(400).json({ error: 'Título y URL son requeridos' });
    }
    
    const newPodcast = {
        id: Math.max(...podcasts.map(p => p.id), 0) + 1,
        title,
        description: description || '',
        icon: icon || '🎙️',
        duration: duration || 'Duración desconocida',
        url
    };
    
    podcasts.push(newPodcast);
    res.status(201).json(newPodcast);
});

// Actualizar un podcast
app.put('/api/podcasts/:id', (req, res) => {
    const podcast = podcasts.find(p => p.id === parseInt(req.params.id));
    
    if (!podcast) {
        return res.status(404).json({ error: 'Podcast no encontrado' });
    }
    
    const { title, description, icon, duration, url } = req.body;
    
    if (title) podcast.title = title;
    if (description) podcast.description = description;
    if (icon) podcast.icon = icon;
    if (duration) podcast.duration = duration;
    if (url) podcast.url = url;
    
    res.json(podcast);
});

// Eliminar un podcast
app.delete('/api/podcasts/:id', (req, res) => {
    const index = podcasts.findIndex(p => p.id === parseInt(req.params.id));
    
    if (index === -1) {
        return res.status(404).json({ error: 'Podcast no encontrado' });
    }
    
    const deletedPodcast = podcasts.splice(index, 1);
    res.json(deletedPodcast[0]);
});

// Ruta raíz
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
    console.log(`📻 Plataforma de podcasts: No Te Sumes al Bullying`);
});
