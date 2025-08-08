

import express from 'express';
import db from '../db.js'; // Add `.js` at the end for local files



import { authenticate, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, (req, res) => {
  db.all(`SELECT * FROM issues`, [], (err, rows) => {
    if (err) return res.status(500).send(err);
    res.send(rows);
  });
});

router.post('/', authenticate, (req, res) => {
  const { title, description } = req.body;
  db.run(`INSERT INTO issues (title, description, created_by) VALUES (?, ?, ?)`,
    [title, description, req.user.id],
    function(err) {
      if (err) return res.status(500).send(err);
      res.send({ id: this.lastID, title, description });
    });
});

router.put('/:id', authenticate, isAdmin, (req, res) => {
  const { status } = req.body;
  db.run(`UPDATE issues SET status = ? WHERE id = ?`, [status, req.params.id], function(err) {
    if (err) return res.status(500).send(err);
    res.send({ updated: this.changes });
  });
});

router.delete('/:id', authenticate, isAdmin, (req, res) => {
  db.run(`DELETE FROM issues WHERE id = ?`, [req.params.id], function(err) {
    if (err) return res.status(500).send(err);
    res.send({ deleted: this.changes });
  });
});

export default router;