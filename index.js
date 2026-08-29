const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const database = require('./database'); // Import the database connection function
const port =  process.env.PORT || 3000; // Use the PORT from .env or default to 3000


async function startServer() {
try{
  await database();

}
catch(err){
    console.error('Failed to start the server:', err);
}
}
startServer();
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
