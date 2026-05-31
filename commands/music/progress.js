const { MessageEmbed } = require('discord.js');

module.exports = {
    name: 'progress',
    aliases: ["time"],
    utilisation: '{prefix}progress',
    voiceChannel: true,

    async execute(client, message) {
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

        const progress = queue.createProgressBar();
        const timestamp = queue.getPlayerTimestamp();

        let noDuration = new MessageEmbed()
            .setTitle(':x: | ERRORE')
            .setDescription(`${message.author}, Questa canzone è una live, nessuna durata da mostrare!`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                avatarURL: client.user.avatarURL()
            })
            .setColor("RANDOM")

        if (timestamp.progress == 'Infinity') return message.channel.send({
            embeds: [noDuration]
        });

        message.channel.send(`${progress} (**${timestamp.progress}**%)`);
    },
};