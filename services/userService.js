const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json([{ id: 1, name: 'Deepak' }, { id: 2, name: 'Rahul' }]);
});

app.listen(3001, () => console.log('User Service running on port 3001'));
