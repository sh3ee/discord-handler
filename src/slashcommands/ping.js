const { ApplicationCommandType } = require('discord.js');
/** @type {import('#types').SlashCommand} */

module.exports = {
  name: 'ping',
  description: 'Get information about the bot.',
  type: ApplicationCommandType.ChatInput,

  botPermissions: ['SendMessages'], userPermissions: ['SendMessages'], devOnly: false,

  execute(client, interaction) {
    interaction.reply({ content: `Ping: **${client.ws.ping} ms**`, flags: 'Ephemeral' });
  }
}