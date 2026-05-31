const { MessageEmbed } = require('discord.js');

module.exports = {
    name: 'pause',
    aliases: [],
    utilisation: '{prefix}pause',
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

        if (!queue || !queue.playing) return message.channel.send({
            embeds: [noMusic]
        });

        const success = queue.setPaused(true);

        let pauseSuccess = new MessageEmbed()
            .setTitle(':white_check_mark: | SUCCESSO')
            .setDescription(success ? `Attualmente sta riproducendo **${queue.current.title}**, la ho messa in pausa` : `${message.author}, Qualcosa è andato storto. ❌`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                avatarURL: client.user.avatarURL()
            })
            .setColor("RANDOM")

        return message.channel.send({
            embeds: [pauseSuccess]
        });
    },
};