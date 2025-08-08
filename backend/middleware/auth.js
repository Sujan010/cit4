import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';


export function authenticate  (req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(403).send('Token required');

  try {
    const decoded = jwt.verify(token, 'secret');
    req.user = decoded;
    next();
  } catch {
    res.status(401).send('Invalid token');
  }
};

export function isAdmin(req, res, next)  {
  if (req.user.role !== 'admin') return res.status(403).send('Admin only');
  next();
};


