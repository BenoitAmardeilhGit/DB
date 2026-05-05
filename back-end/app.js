let pokemons = require('./src/db/mock-pokemon');
const favicon = require('serve-favicon');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const sequelize = require('./src/db/sequelize');

// Routes
const usersRoutes = require('./src/routes/users');

// Récupération du paquet express
const express = require('express');

// Création d'une instance d'une application express.
const app = express();
const port = 3000;

app
  .use(morgan('dev'))
  .use(favicon(__dirname + '/favicon.ico'))
  .use(bodyParser.json()) // Parse toutes les données entrantes en données JSON

sequelize.initDb()

require('./src/routes/login')(app)

app.use('/api', usersRoutes);

// On ajoute la gestion des erreurs

app.use(({res}) => {
  const message = 'Inpossible de trouver la ressource demandée';
  res.status(404).json({message})
})

// Démarrage de l'api sur le port 3000
app.listen(port, () => console.log(`Notre application Node est démarrée sur http://localhost:${port}`))