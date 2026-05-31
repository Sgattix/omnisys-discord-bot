const { MessageEmbed } = require('discord.js');

module.exports = {
    name: 'clear',
    aliases: [],
    utilisation: '{prefix}clear',
    voiceChannel: true,

    async execute(client, message) {
        const queue = client.player.getQueue(message.guild.id);

        let success = new MessageEmbed()
            .setTitle('✅ | SUCCESSO')
            .setDescription(`La coda è stata pulita... 🗑️`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                avatarURL: client.user.avatarURL()
            })
        let noMusic = new MessageEmbed()
            .setTitle('❌ | ERRORE')
            .setDescription(`${message.author}, Non c'è nessuna musica in riproduzione...`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                avatarURL: client.user.avatarURL()
            })
        let noMusicAfter = new MessageEmbed()
            .setTitle('❌ | ERRORE')
            .setDescription(`${message.author}, Non c'è nessuna musica dopo di questa!`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                avatarURL: client.user.avatarURL()
            })


        if (!queue || !queue.playing) return message.channel.send({
            embeds: [noMusic]
        });

        if (!queue.tracks[0]) return message.channel.send({
            embeds: [noMusicAfter]
        });

        await queue.clear();

        message.channel.send({
            embeds: [success]
        });
    },
};