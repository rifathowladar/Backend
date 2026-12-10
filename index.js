require('dotenv').config()
const express = require('express')
const app = express()
const cors = require('cors')
const database = require("./src/config/db");

app.use(express.json())
app.use(cors())

let port = process.env.PORT || 8000
database()



app.get('/', (req, res) => {
  res.send('Hello World')
})

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})