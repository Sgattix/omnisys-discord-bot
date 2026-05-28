module.exports = {
    name: 'ip',
    description: 'ip server minecraft',
    execute(message, args){
        const Discord = require('discord.js')
        const msg10 = new Discord.MessageEmbed()
        .setColor("#00FFD8")
        .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
        .setDescription(`**mc.omnicraft.it**
        
        Comandi suggeriti ***versione**`)
        .setFooter('Omnicraft © 2021')
        message.channel.send({embed: msg10})
    }
}