const Discord = require('discord.js')
module.exports = {
    minArgs: 1,
    expectedArgs: '[Tag Canale] testo',
    requiredPermissions: ['ADMINISTRATOR'],
    callback: async ({ message, args }) => {
        const { guild, mentions } = message
        const { channels } = mentions
        const targetChannel = channels.first() || message.channel
        
        if (channels.first()){
            args.shift()
        }
        const text = args.join(' ')

        const newMessage = await targetChannel.send(text)

        if (guild.me.hasPermission('MANAGE_MESSAGES')) {
            message.delete()
        }
        if (!guild.me.hasPermission('MANAGE_ROLES')) {
            const nopermbot = new Discord.MessageEmbed()
            .setColor("#FF0000")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`Devo avere \`MANAGE_ROLES\` per farlo!`)
            .setFooter('Omnicraft © 2021 - mc.omnicraft.it')
            message.channel.send({embed: nopermbot})
            return
        }
    }
}