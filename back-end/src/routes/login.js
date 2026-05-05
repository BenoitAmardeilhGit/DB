/* Authentification : Créer un modèle User avec Sequelize */
const { User } = require('../db/sequelize');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const privateKey = require('../auth/private_key');
  
module.exports = (app) => {
  app.post('/api/login', (req, res) => {
  
    User.findOne({ where: { username: req.body.username } }).then(user => {

      if (!user) {
        const message = 'L\'utilisateur n\' pas pu être trouvé';
        return res.status(404).json({message})
      }

      /**
       * Compare le mdp saisie par l'utilisateur avec le mdp encrypté dans notre BDD.
       */
      bcrypt.compare(req.body.password, user.password)
        .then(isPasswordValid => {
          if (!isPasswordValid) {
            message = 'Le mot de passe n\'est pas n\'est pas valide';
            res.status(401).json({message})
          }

          /**
           * JWT (Gé&nérer un jeton JWT)
           * - Les informations de l'utilisateur
           * - Une clé secrète
           * - Une durée de validité
           */
          const token = jwt.sign(
            { userId: user.id },
            privateKey,
            {expiresIn: '24h'}
          )

          const message = `L'utilisateur a été connecté avec succès`;
          return res.json({ message, data: user, token })
        })
        .catch(error => {
          const message = 'L\'utilisateur n\'a pas pu être connecté. Réésayez dans quelques instants.';
          return res.json({message, data: user})
        })
    })
  })
}