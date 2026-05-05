const { Pokemon } = require('../db/sequelize');
const auth = require('../auth/auth');
const express = require('express');
const router = express.Router();

/**
 * 
 */
router.get('/pokemons/:id', auth, (req, res) => {
  Pokemon.findByPk(req.params.id)
    .then(pokemon => {
      const message = 'Un pokémon a bien été trouvé.';
      res.json({ message, data: pokemon });
    })
})

/**
 * 
 */
router.get('/pokemons', auth, (req, res) => {
  if (req.query.name) {
    const name = req.query.name;
    return Pokemon.findAll({
      where: {
        name: {
          [Op.like]: `%${name}%` 
        }
      },
      limit: 5
      // where: {
      //   name: { // 'name' est la propriété du modèle pokémon
      //     [Op.eq]: name  // 'name' est le critère de la recherche
      //   }
      // }
    })
      .then(pokemons => {
        const message = `Il y a  ${pokemons.length} pokémons qui correspond au terme de recherche ${name}`;
        res.json({message, data: pokemons})
      })
  } else {
    Pokemon.findAll()
      .then(pokemons => {
        const message = 'La liste des pokémons a bien été récupérée.'
        res.json({ message, data: pokemons })
      })
      .catch(error => {
        const message = 'La liste des pokémons n\'a pas pu être récupérée'
        res.status(500).json({message, data: error})
    })
  }

})

/**
 * 
 */
router.post('/pokemons', auth,  (req, res) => {
  Pokemon.create(req.body)
    .then(pokemon => {
      const message = `Le pokémon ${req.body.name} a bien été crée.`
      res.json({ message, data: pokemon })
    })
    .catch(error => {
      const message = 'La pokémon n\'a pas pu être ajouté'
      res.status(500).json({message, data: error})
  })
})

/**
 * 
 */
router.delete('/pokemons/:id', auth, (req, res) => {
  Pokemon.findByPk(req.params.id)
    .then(pokemon => {
      const pokemonDeleted = pokemon;

      if (pokemon === null) {
        const message = 'Le pokémon demandé n\'existe pas';
        res.status(404).json({message})        
      }

      return Pokemon.destroy({
        where: { id: pokemon.id }
      })
      .then(_ => {
        const message = `Le pokémon avec l'identifiant n°${pokemonDeleted.id} a bien été supprimé.`
        res.json({message, data: pokemonDeleted })
      })
    })
    .catch(error => {
      const message = 'La pokémon n\'a pas pu être modifié'
      res.status(500).json({message, data: error})        
    })
})

/**
 * 
 */
router.put('/pokemons/:id', auth, (req, res) => {
  const id = req.params.id
  Pokemon.update(req.body, {
    where: { id: id }
  })
    .then(_ => {
    /**
     * Le return évite l'ajout d'un autre catch() en retournant l'erreur évantuelle au catch() suivant.
     */
    return Pokemon.findByPk(id).then(pokemon => {
      if (pokemon === null) {
        const message = 'Le pokémon demandé n\'existe pas';
        res.status(404).json({message})
      }
      const message = `Le pokémon ${pokemon.name} a bien été modifié.`
      res.json({message, data: pokemon })
    })
  })
  .catch(error => {
    const message = 'La pokémon n\'a pas pu être modifié'
    res.status(500).json({message, data: error})
  })
})

module.exports = router