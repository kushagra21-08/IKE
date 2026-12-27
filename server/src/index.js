import { createApp } from './app.js';
import { loadConfig } from './config.js';
import { createPool } from './db.js';
import { createGoogleClient } from './google.js';

const config = loadConfig();
const app = createApp({
  config,
  pool: createPool(),
  google: createGoogleClient(config.google),
});

app.listen(config.port, (err) => {
  if (err) throw err;
  console.log(`API listening on port ${config.port}`);
});
