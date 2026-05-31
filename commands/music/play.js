const { MessageEmbed } = require('discord.js');

const {
    QueryType
} = require('discord-player');
const DJS = require('discord.js')

module.exports = {
    name: 'play',
    aliases: ['p'],
    utilisation: '{prefix}play [song name/URL]',
    voiceChannel: true,

    async execute(client, message, args) {
        let noSong = new DJS.MessageEmbed()
            .setTitle('❌ | ERRORE')
            .setDescription(`${message.author}, Scrivi il nome della musica che desideri cercare.`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                avatarURL: client.user.avatarURL()
            })
            .setColor("RANDOM")

        if (!args[0]) return message.channel.send({
            embeds: [noSong]
        });

        const res = await client.player.search(args.join(' '), {
            requestedBy: message.member,
            searchEngine: QueryType.AUTO
        });

        let notFound = new DJS.MessageEmbed()
            .setTitle('❌ | ERRORE')
            .setDescription(`${message.author}, Nessun risultato.`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                iconURL: client.user.avatarURL()
            })
            .setColor("RANDOM")

        if (!res || !res.tracks.length) return message.channel.send({
            embeds: [notFound]
        });

        const queue = await client.player.createQueue(message.guild, {
            metadata: message.channel
        });

        try {
            if (!queue.connection) await queue.connect(message.member.voice.channel);
        } catch {
            await client.player.deleteQueue(message.guild.id);

            let cantJoin = new DJS.MessageEmbed()
                .setTitle('❌ | ERRORE')
                .setDescription(`${message.author}, Non riesco ad entrare nel canale audio.`)
                .setFooter({
                    text: 'Omnisys - mc.omnicraft.it',
                    iconURL: client.user.avatarURL()
                })
                .setColor("RANDOM")

            return message.channel.send({
                embeds: [cantJoin]
            });
        }

        let success = new DJS.MessageEmbed()
            .setTitle('✅ | SUCCESSO')
            .setDescription(`${res.playlist ? 'La tua playlist' : 'La tua traccia'} è in caricamento... 🎧`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                iconURL: client.user.avatarURL()
            })

        await message.channel.send({
            embeds: [success]
        });

        res.playlist ? queue.addTracks(res.tracks) : queue.addTrack(res.tracks[0]);

        if (!queue.playing) await queue.play();
    },
};