const { where } = require('sequelize');
const { User } = require('../db/sequelize');
const express = require('express');
const bcrypt = require('bcrypt');
const router = express.Router();

/**
 * 
 */
router.get('/users', (req, res) => {
  User.findAll()
    .then(users => {
      const message = 'La liste des utilisateurs';
      res.json({
        message,
        data: users
      });
    });
})

/**
 * 
 */
router.get('/users/:id', (req, res) => {
  const id = req.params.id.toString()
  User.findByPk(id)
    .then(user => {
      if (!user) {
        const message = 'Aucun utilisateur trouvé';
        res.status(404).send({
          message,
          data: {},
          error: true,
        })
      }

        const message = 'L\'utilisateur à bien été trouvé !';
      res.status(200).send({
        message,
        data: user,
        error: false,
      })
    })
    .catch(error => {
      console.log(error)
    })
})

/**
 * 
 */
router.post('/user', async (req, res) => {
  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  User.create({
      ...req.body,
      password: hashedPassword
    })
    .then(user => {
      res.status(200).json({
        message: 'Utilisateur ajouté !',
        data: user
      })
    })
    .catch(error => {
      res.status(404).json({
        message: 'Utilisateur non trouvé',
        data: error
      })
    })
})

/**
 * 
 */
router.put('/users/:id', (req, res) => {
  const id = req.params.id
  User.update(req.body, {
    where: { id: id }
  })
    .then(_ => {
      return User.findByPk(id).then(user => {
        if (!user) {
          res.status(404).json({
            message: 'non',
            data: null
          })
        }
        
        res.json({
          message: 'ok',
          data: user
        })
      })
    })
    .catch(error => {
      res.status(500).json({message: "lol", data: error})
    })
})

module.exports = router