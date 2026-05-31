const { MessageEmbed } = require('discord.js');
module.exports = {
    name: 'resume',
    aliases: [],
    utilisation: '{prefix}resume',
    voiceChannel: true,

    execute(client, message) {
        const queue = client.player.getQueue(message.guild.id);

        let noMusic = new MessageEmbed()
            .setTitle(':x: | ERRORE')
            .setDescription(`${message.author}, Non c'è musica attualmente in riproduzione!`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                avatarURL: client.user.avatarURL()
            })
            .setColor("RANDOM")

        if (!queue) return message.channel.send({
            embeds: [noMusic]
        });

        const success = queue.setPaused(false);

        return message.channel.send(success ? `**${queue.current.title}**, tornata ad andare. ✅` : `${message.author}, Qualcosa è andato storto. ❌`);
    },
};