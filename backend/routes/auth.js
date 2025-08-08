import express from 'express';

import jwt from 'jsonwebtoken';
import db from '../db.js'; // Add .js extension for local files
import bcrypt from 'bcrypt';


const router = express.Router();

router.post('/register', async (req, res) => {
  const { username, password, role } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  db.run(`INSERT INTO users (username, password, role) VALUES (?, ?, ?)`,
    [username, hashed, role || 'user'],
    function(err) {
      if (err) return res.status(400).send('User exists');
      res.send({ id: this.lastID, username, role: role || 'user' });
    });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  db.get(`SELECT * FROM users WHERE username = ?`, [username], async (err, user) => {
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).send('Invalid credentials');
    }

    const token = jwt.sign({ id: user.id, role: user.role }, 'secret');
    res.send({ token });
  });
});
export default router;

