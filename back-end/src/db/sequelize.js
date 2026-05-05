/* L’API Rest et la Base de données : Créer un modèle Sequelize */
const { Sequelize, DataTypes } = require('sequelize');
const UserModel = require('../models/user');
const pokemons = require('./mock-pokemon');
const users = require('./mock-users');
const bcrypt = require('bcrypt');

  
const sequelize = new Sequelize(
  'improve',
  'postgres',
  'dgtn09',
  {
    host: 'localhost',
    dialect: 'postgres',
    dialectOptions: {
      timezone: 'Etc/GMT-2'
    },
    logging: true
  }
)

// const Pokemon = PokemonModel(sequelize, DataTypes)
const User = UserModel(sequelize, DataTypes)
  
const initDb = () => {
  return sequelize.sync({force: true}).then(_ => {

    users.map(user => {
      /**
       * Cette méthode prend 2 paramètres. 
       * - Premièrement, le mot de passe 'pikachu' renseigné en dur.
       * - Deuxièmement, un nombre entier.
       */
      bcrypt.hash(user.password, 10)
        .then(hash => {
          User.create({
            firstname: user.firstname,
            lastname: user.lastname,
            username: user.username,
            password: hash,
            email: user.email,
            phone: user.phone,
            location: user.location,
            status: user.status,
            access: user.access
          }).then(u => console.log(u.toJSON()))   
        })
        
    })

    console.log('La base de donnée a bien été initialisée !')
  })
}
  
module.exports = { 
  initDb, User
}