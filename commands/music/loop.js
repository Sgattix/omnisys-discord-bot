const {
    QueueRepeatMode
} = require('discord-player');

const {
    MessageEmbed
} = require('discord.js')

module.exports = {
    name: 'loop',
    aliases: ['lp'],
    utilisation: '{prefix}loop <queue>',
    voiceChannel: true,

    execute(client, message, args) {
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

        let disableLoop = new MessageEmbed()
            .setTitle(':x: | ERRORE')
            .setDescription(`${message.author}, dovresti disabilitare la modalità loop per la musica attuale **(${client.config.px}loop)**`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                avatarURL: client.user.avatarURL()
            })
            .setColor("RANDOM")

        if (args.join('').toLowerCase() === 'queue') {
            if (queue.repeatMode === 1) return message.channel.send({
                embeds: [disableLoop]
            });

            const repeat = queue.setRepeatMode(queue.repeatMode === 0 ? QueueRepeatMode.QUEUE : QueueRepeatMode.OFF);

            let success = new MessageEmbed()
                .setTitle('✅ | SUCCESSO')
                .setDescription(repeat ? `Modalità loop: **${queue.repeatMode === 0 ? 'Disattivata' : 'Attivata'}**, l'intera coda verrà ripetuta in loop` : `${message.author}, Qualcosa è andato storto`)
                .setFooter({
                    text: 'Omnisys - mc.omnicraft.it',
                    avatarURL: client.user.avatarURL()
                })
                .setColor("RANDOM")

            return message.channel.send({
                embeds: [success]
            });


        } else {
            let disableQueue = new MessageEmbed()
                .setTitle(':x: | ERRORE')
                .setDescription(`${message.author}, In modalità loop devi prima disabilitare la coda esistente **(${client.config.px}loop queue)**`)
                .setFooter({
                    text: 'Omnisys - mc.omnicraft.it',
                    avatarURL: client.user.avatarURL()
                })
                .setColor("RANDOM")

            if (queue.repeatMode === 2) return message.channel.send({
                embeds: [disableQueue]
            });

            const success = queue.setRepeatMode(queue.repeatMode === 0 ? QueueRepeatMode.TRACK : QueueRepeatMode.OFF);

            return message.channel.send({
                embeds: [success]
            });
        };
    },
};