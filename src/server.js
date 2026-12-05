'use strict';

const createApp = require('./app');

// The cloud host chooses the port and passes it in PORT; 3000 is for local runs.
const port = Number(process.env.PORT) || 3000;
const app = createApp({ sessionSecret: process.env.SESSION_SECRET });

app.listen(port, () => {
  console.log(`Campus Study Group Finder is running on port ${port}`);
});
