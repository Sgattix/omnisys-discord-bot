const { MessageEmbed } = require('discord.js');

module.exports = {
    name: 'filter',
    aliases: [],
    utilisation: '{prefix}filter [filter name]',
    voiceChannel: true,

    async execute(client, message, args) {
        const queue = client.player.getQueue(message.guild.id);

        let noPlaying = new MessageEmbed()
            .setTitle(':x: | ERRORE')
            .setDescription(`${message.author}, Non c'è nessuna musica in riproduzione!`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                avatarURL: client.user.avatarURL()
            })
        let noArgs = new MessageEmbed()
            .setTitle(':x: | ERRORE')
            .setDescription(`${message.author}, Per favore inserisci un filtro valido. \n\`bassboost, 8D, nightcore\``)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                avatarURL: client.user.avatarURL()
            })
        let noPlayingCurrent = new MessageEmbed()
            .setTitle(':x: | ERRORE')
            .setDescription(`${message.author}, Non c'è nessuna musica in riproduzione!`)
            .setFooter({
                text: 'Omnisys - mc.omnicraft.it',
                avatarURL: client.user.avatarURL()
            })

        if (!queue || !queue.playing) return message.channel.send({
            embeds: [noPlaying]
        });

        const actualFilter = queue.getFiltersEnabled()[0];

        if (!args[0]) return message.channel.send({
            embeds: [noArgs]
        });

        const filters = [];
        queue.getFiltersEnabled().map(x => filters.push(x));
        queue.getFiltersDisabled().map(x => filters.push(x));

        const filter = filters.find((x) => x.toLowerCase() === args[0].toLowerCase());



        if (!filter) return message.channel.send({
            embeds: [noArgs]
        });

        const filtersUpdated = {};

        filtersUpdated[filter] = queue.getFiltersEnabled().includes(filter) ? false : true;

        await queue.setFilters(filtersUpdated);

        message.channel.send(`Applcato: **${filter}**, Stato del filtro: **${queue.getFiltersEnabled().includes(filter) ? 'Attivo' : 'Inattivo'}** ✅\n **Ricorda, se la musica è lunga, il filtro potrebbe non funzionare tutto il tempo!**`);
    },
};