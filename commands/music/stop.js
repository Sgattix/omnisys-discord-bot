const { MessageEmbed } = require('discord.js');
module.exports = {
    name: 'stop',
    aliases: ['st'],
    utilisation: '{prefix}stop',
    voiceChannel: true,

    execute(client, message) {
        const queue = client.player.getQueue(message.guild.id);

        if (!queue || !queue.playing) return message.channel.send(`${message.author}, Nessuna musica è in corso!. ❌`);

        queue.destroy();

        message.channel.send(`La musica riprodotta su questo server è stata disattivata, alla prossima ✅`);
    },
};