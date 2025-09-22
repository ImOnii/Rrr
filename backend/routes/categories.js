const express = require('express');
const router = express.Router();
const db = require('../models/category');

router.get('/', (req, res) => {
  db.all('SELECT * FROM categories', (err, rows) => {
    if(err) return res.status(500).json(err);
    res.json(rows);
  });
});

router.post('/', (req, res) => {
  const { name, description } = req.body;
  db.run('INSERT INTO categories(name, description) VALUES (?,?)', [name, description], function(err){
    if(err) return res.status(500).json(err);
    res.json({ id: this.lastID, name, description });
  });
});

router.put('/:id', (req, res) => {
  const { name, description } = req.body;
  db.run('UPDATE categories SET name=?, description=? WHERE id=?', [name, description, req.params.id], function(err){
    if(err) return res.status(500).json(err);
    res.json({ id: req.params.id, name, description });
  });
});

router.delete('/:id', (req, res) => {
  db.run('DELETE FROM categories WHERE id=?', [req.params.id], function(err){
    if(err) return res.status(500).json(err);
    res.json({ message: 'Deleted' });
  });
});

module.exports = router;