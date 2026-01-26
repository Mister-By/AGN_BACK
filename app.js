const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const slowDown = require('express-slow-down');
const hpp = require('hpp');
const compression = require('compression');

require('dotenv').config();

const app = express();
app.use(express.static("public"));
const routes = require('./routes/route.js');


// Sécurise les headers HTTP
app.use(helmet());

// Compression (réduit la taille des réponses → moins de charge)
app.use(compression());


// Empêche la pollution des paramètres HTTP (?id=1&id=2)
app.use(hpp());

/* ======================
   🌐 CORS
====================== */
app.use(cors({
    origin: "*", // 🔴 en prod, mets ton domaine
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

/* ======================
   🚦 ANTI-DDoS / BRUTE FORCE
====================== */

// Limite le nombre de requêtes par IP
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 min
    max: 100, // 100 requêtes / IP
    message: {
        error: "Trop de requêtes, réessayez plus tard."
    }
});

// Ralentit les attaques répétées
const speedLimiter = slowDown({
    windowMs: 15 * 60 * 1000,
    delayAfter: 50, // après 50 requêtes
    delayMs: () => 500 // délai fixe de 500 ms
});

app.use(limiter);
app.use(speedLimiter);

/* ======================
   📦 BODY PARSER
====================== */
app.use(express.json({
    limit: "10kb" // empêche les payloads géants
}));

/* ======================
   🚀 ROUTES
====================== */
app.use("/api", routes);

/* ======================
   ❌ 404 HANDLER
====================== */
app.use((req, res) => {
    res.status(404).json({ error: "Route introuvable" });
});

/* ======================
   💥 ERROR HANDLER
====================== */
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
});

/* ======================
   ▶️ SERVER
====================== */
app.listen(process.env.PORT, () => {
    console.log("🚀 Serveur lancé sur le port " + process.env.PORT);
});
