/** @type {import('#types').MessageCommand} */

module.exports = {
    alias: ['ping'],
    desc: 'Get info about bot',

    botPermissions: ['SendMessages'], userPermissions: ['SendMessages'], devOnly: false,

    execute(client, message, args) {
        message.channel.send({ content: `Ping: **${client.ws.ping} ms**` });
    }
}