import express from 'express';
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.send('SpendWise API is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
