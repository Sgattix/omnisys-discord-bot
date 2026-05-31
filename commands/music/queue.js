const {
    MessageEmbed
} = require('discord.js');

module.exports = {
    name: 'queue',
    aliases: ['q'],
    utilisation: '{prefix}queue',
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

        if (!queue.tracks[0]) return message.channel.send({
            embed: [noMusic].setDescription('Nessuna musica in coda')
        });

        const embed = new MessageEmbed();
        const methods = ['🔁', '🔂'];

        embed.setColor('RED');
        embed.setThumbnail(message.guild.iconURL({
            size: 2048,
            dynamic: true
        }));
        embed.setTitle(`Server Music List - ${message.guild.name} ${methods[queue.repeatMode]}`);

        const tracks = queue.tracks.map((track, i) => `**${i + 1}** - ${track.title} | ${track.author} (Richiesta da <@${track.requestedBy.id}>)`);

        const songs = queue.tracks.length;
        const nextSongs = songs > 5 ? `E **${songs - 5}** Altre...` : `Ci sono **${songs}** musiche in lista in the List.`;

        embed.setDescription(`Attualmente in riproduzione: \`${queue.current.title}\`\n\n${tracks.slice(0, 5).join('\n')}\n\n${nextSongs }`);

        embed.setTimestamp();
        embed.setFooter({
            text: 'Edited by Sgattix ❤️',
            inconURL: message.author.avatarURL({
                dynamic: true
            })
        });

        message.channel.send({
            embeds: [embed]
        });
    },
};