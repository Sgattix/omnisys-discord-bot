const { MessageEmbed } = require('discord.js');
module.exports = {
    name: 'skip',
    aliases: [],
    utilisation: '{prefix}skip',
    voiceChannel: true,

    execute(client, message) {
        const queue = client.player.getQueue(message.guild.id);
 
        if (!queue || !queue.playing) return message.channel.send(`${message.author}, Nessuna musica è in corso!. ❌`);

        const success = queue.skip();

        return message.channel.send(success ? `**${queue.current.title}**, Canzone skippata! ✅` : `${message.author}, Qualcosa è andato storto. ❌`);
    },
};