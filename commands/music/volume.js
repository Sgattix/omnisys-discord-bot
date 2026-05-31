const { MessageEmbed } = require('discord.js');
const maxVol = require("../../config.js").opt.maxVol;

module.exports = {
    name: 'volume',
    aliases: ['vol'],
    utilisation: `{prefix}volume [1-${maxVol}]`,
    voiceChannel: true,

    execute(client, message, args) {
        const queue = client.player.getQueue(message.guild.id);

       if (!queue || !queue.playing) return message.channel.send(`${message.author}, Non c'è musica attualmente in riproduzione!. ❌`);

        const vol = parseInt(args[0]);

        if (!vol) return message.channel.send(`Volume corrente: **${queue.volume}** 🔊 n**Per modificare il volume, con '1' in '${maxVol}' Digitare un numero compreso tra.**`);

        if (queue.volume === vol) return message.channel.send(`${message.author}, The volume you want to change is already the current volume ❌`);

        if (vol < 0 || vol > maxVol) return message.channel.send(`${message.author}, **Type a number from \`1\` to \`${maxVol}\` Per modificare il volume .** ❌`);

        const success = queue.setVolume(vol);

        return message.channel.send(success ? `Volume cambiato: **%${vol}**/**${maxVol}** 🔊` : `${message.author}, Something went wrong. ❌`) ;
    },
};