const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5500';

const students = [
  { id: 1, name: 'Rahul', course: 'MERN', status: 'Active' },
  { id: 2, name: 'Priya', course: 'Java', status: 'Active' },
  { id: 3, name: 'Aman', course: 'MERN', status: 'Inactive' },
  { id: 4, name: 'Sneha', course: 'Python', status: 'Active' },
];

app.use(cors({ origin: FRONTEND_ORIGIN }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.get('/api/students', (_req, res) => {
  res.status(200).json(students);
});

app.get('/api/students/active', (_req, res) => {
  res.status(200).json(students.filter((student) => student.status === 'Active'));
});

app.get('/api/students/inactive', (_req, res) => {
  res.status(200).json(students.filter((student) => student.status === 'Inactive'));
});

app.get('/api/students/count', (_req, res) => {
  res.status(200).json({ count: students.length });
});

app.listen(PORT, () => {
  console.log(`Student API listening at http://localhost:${PORT}`);
  console.log(`CORS allowed origin: ${FRONTEND_ORIGIN}`);
});


