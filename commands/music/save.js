const { MessageEmbed } = require('discord.js');
module.exports = {
    name: 'save',
    aliases: [],
    utilisation: '{prefix}save',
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

        message.author.send(`Traccia registrata: **${queue.current.title}** | ${queue.current.author}, Server salvato: **${message.guild.name}** ✅`).then(() => {
            message.channel.send(`Ti ho inviato la musica in privato. ✅`);
        }).catch(error => {
            message.channel.send(`${message.author}, Non riesco ad inviarti la musica. ❌`);
        });
    },
};