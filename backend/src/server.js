const app = require("./app");
const connectDatabase = require("./config/database");
const env = require("./config/env");

async function start() {
  await connectDatabase();
  app.listen(env.PORT, () => console.log(`API running on http://localhost:${env.PORT}`));
}

start().catch((error) => {
  console.error("Unable to start API:", error.message);
  process.exit(1);
});
