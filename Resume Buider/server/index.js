const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// Save portfolio data
app.post('/api/save', (req, res) => {
  const userData = req.body;
  const filePath = path.join(__dirname, 'data.json');

  let data = [];
  if (fs.existsSync(filePath)) {
    data = JSON.parse(fs.readFileSync(filePath));
  }

  data.push(userData);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.status(200).json({ message: 'Portfolio saved!' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
