module.exports = {
    name: 'kick',
    description: 'kicka un utente',
    execute(message, args) {
    const Discord = require('discord.js')
    const member = message.mentions.users.first();
    if(member){
        const memberTarger = message.guild.members.cache.get(member.id)
        memberTarger.kick();
        const msg16 = new Discord.MessageEmbed()
            .setColor("#78FF00")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`**<@${memberTarger.id}> è stato kickato**
            
            Comandi suggeriti ***mute**`)
            .setFooter('Omnicraft © 2021')
        message.channel.send({embed: msg16})
    }else{
        const msg17 = new Discord.MessageEmbed()
            .setColor("#78FF00")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`**${message.author} Inserisci un __secondo argomento__**
            
            Comandi suggeriti ***mute**`)
            .setFooter('Omnicraft © 2021')
        message.channel.send({embed: msg17})
    }
    }
}