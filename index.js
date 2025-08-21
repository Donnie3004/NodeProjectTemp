const express = require('express');
const {serverConfig, loggerConfig} = require("./src/config"); // sinnce using index.js file hence no need to mention index.js
const apiRoutes = require('./src/routes');

const app = express();


app.use('/api', apiRoutes);

app.listen(serverConfig.PORT, (err)=>{
  console.log(`Server Started`);
  loggerConfig.info(`Application started at port : ${serverConfig.PORT}`, 'RootIndex.js');
})