const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json([{ id: 101, item: 'Laptop' }, { id: 102, item: 'Phone' }]);
});
app.get('/detail', (req, res) => {
  res.json({ id: 101, item: 'Laptop' });
});
app.listen(3002, () => console.log('Order Service running on port 3002'));
