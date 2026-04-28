const { createClient, startBot } = require('./bot');

const client = createClient();
startBot(client);
