const {
    MessageEmbed
} = require('discord.js')

module.exports = {
    name: 'back',
    aliases: [],
    utilisation: '{prefix}back',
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

        let noMusicBefore = new MessageEmbed()
            .setTitle(':x: | ERRORE')
            .setDescription(`${message.author}, Non c'era musica in riproduzione precedentemente!`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                avatarURL: client.user.avatarURL()
            })
            .setColor("RANDOM")

        let success = new MessageEmbed()
            .setTitle('✅ | SUCCESSO')
            .setDescription(`La musica precedente ha iniziato a partire... ✅`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                avatarURL: client.user.avatarURL()
            })
            .setColor("RANDOM")

        if (!queue || !queue.playing) return message.channel.send({
            embeds: [noMusic]
        });

        if (!queue.previousTracks[1]) return message.channel.send({
            embeds: [noMusicBefore]
        });

        await queue.back();

        message.channel.send({
            embeds: [success]
        });
    },
};