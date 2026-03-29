import app from './app';
import fs = require('fs');

import * as dotenv from "dotenv";
dotenv.config();

// const PORT = 3001;
const PORT = 8081; //UAT & PROD

app.listen(PORT, () => {
    console.log('Server start listening on port ' + PORT);
})