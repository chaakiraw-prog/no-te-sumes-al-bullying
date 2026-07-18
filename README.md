# 🎧 No Te Sumes al Bullying - Plataforma de Podcasts

Una plataforma web donde los estudiantes pueden escanear un código QR para acceder y escuchar podcasts educativos sobre bullying, sus consecuencias y cómo prevenirlo.

## 🎯 Características

- ✅ Acceso mediante código QR
- ✅ Reproductor de podcasts integrado
- ✅ Interfaz amigable para estudiantes
- ✅ Gestión de múltiples episodios
- ✅ Responsive (funciona en móviles)
- ✅ Sin necesidad de crear cuenta (acceso directo)

## 🚀 Tecnología

- **Frontend**: HTML5, CSS3, JavaScript Vanilla
- **Backend**: Node.js + Express
- **Base de datos**: JSON (MongoDB opcional después)
- **Escaneo QR**: Librería QRCode.js y jsQR

## 📋 Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/chaakiraw-prog/no-te-sumes-al-bullying.git
cd no-te-sumes-al-bullying
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Iniciar el servidor
```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## 📱 Uso

1. Los estudiantes abren el navegador y escanean el código QR
2. Se redirigen automáticamente a la plataforma
3. Pueden ver y reproducir los podcasts disponibles
4. Interfaz intuitiva sin complicaciones

## 📁 Estructura del Proyecto

```
no-te-sumes-al-bullying/
├── public/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── app.js
│   │   ├── qr-scanner.js
│   │   └── player.js
│   └── images/
├── server/
│   ├── server.js
│   └── data/
│       └── podcasts.json
├── package.json
└── README.md
```

## 🎬 Próximos Pasos

1. Agregar podcasts (archivos MP3)
2. Generar código QR único
3. Desplegar en producción
4. Agregar estadísticas de escucha

## 📧 Contacto

Para más información o reportar problemas, abre un issue en el repositorio.

---

**Desarrollado para promover la conciencia contra el bullying** 🙏