require('dotenv').config();
const express = require('express');
const { db } = require('./config/db');
const { router } = require('./routes/router');
const { usermodle } = require('./models/usermodle');
const { FORCE } = require('sequelize/lib/index-hints');
const { authrouter } = require('./routes/authrouter');
const app = express()
const port = process.env.PORT || 3000

app.use(express.json());
app.use('/',router)
app.use('/api',authrouter)


usermodle.sync({force:true})

app.listen(port, async() => {
  console.log(`server is listening on port ${port}`)
   await db()
})
