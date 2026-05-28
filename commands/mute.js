const ms = require('ms');
module.exports = {
    name: 'mute',
    description: 'muta un utente',
    execute(message, args) {
        const Discord = require ('discord.js')
        const target = message.mentions.users.first();
        if (target) {
            let mainRole = message.guild.roles.cache.find(role => role.name === "Membro")
            let muteRole = message.guild.roles.cache.find(role => role.name === "Mutato")
            let memberTarget = message.guild.members.cache.get(target.id);
            const msg18 = new Discord.MessageEmbed()
            .setColor("#78FF00")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`**<@${memberTarget.id}> è stato mutato**
            
            Comandi suggeriti ***kick**`)
            .setFooter('Omnicraft © 2021')
            memberTarget.roles.remove(mainRole.id);
            memberTarget.roles.add(muteRole.id);
            const msg19 = new Discord.MessageEmbed()
            .setColor("#78FF00")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`**<@${memberTarget.id}> è stato mutato**
            
            Comandi suggeriti ***kick**`)
            .setFooter('Omnicraft © 2021')
            message.channel.send({embed: msg19})
        } else {
            const msg20 = new Discord.MessageEmbed()
            .setColor("#78FF00")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`**Utente non trovato e/o non specificato**
            
            Comandi suggeriti ***kick**`)
            .setFooter('Omnicraft © 2021')
            message.channel.send({embed: msg20});
        }}}