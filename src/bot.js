const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { handleMessage } = require('./commands/roll');

/**
 * Create and configure the WhatsApp client.
 *
 * @returns {Client}
 */
function createClient() {
  return new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    },
  });
}

/**
 * Attach event listeners and start the bot.
 *
 * @param {Client} client
 */
function startBot(client) {
  client.on('qr', (qr) => {
    console.log('Scan the QR code below with WhatsApp to log in:\n');
    qrcode.generate(qr, { small: true });
  });

  client.on('authenticated', () => {
    console.log('✅ Authenticated successfully.');
  });

  client.on('ready', () => {
    console.log('🏈 WhatsRobbl is ready! Listening for Blood Bowl commands…');
  });

  client.on('message', async (msg) => {
    const reply = handleMessage(msg.body);
    if (reply) {
      await msg.reply(reply);
    }
  });

  client.on('auth_failure', (err) => {
    console.error('Authentication failed:', err);
    process.exit(1);
  });

  client.on('disconnected', (reason) => {
    console.warn('Client disconnected:', reason);
  });

  client.initialize();
}

module.exports = { createClient, startBot };
