module.exports = {
    name: 'clear',
    description: 'chat clear',
    execute(message, args) {
        const Discord = require('discord.js')
        if(message.member.permissions.has('MANAGE_MESSAGES')) {
        const msg12 = new Discord.MessageEmbed()
            .setColor("#78FF00")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setTitle('❌ |  Errore')
            .setDescription(`**Devi specificare il numero di messaggi da clearare**
            
            Comandi suggeriti ***mute**`)
            .setFooter('Omnicraft © 2021')
        if(!args[0]) return message.channel.send({embed: msg12})
        const msg13 = new Discord.MessageEmbed()
            .setColor("#78FF00")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setTitle('❌ |  Errore')
            .setDescription(`**Inserisci un numero valido**
            
            Comandi suggeriti ***mute**`)
            .setFooter('Omnicraft © 2021')
        if(isNaN(args[0])) return message.channel.send({embed: msg13})
        const msg14 = new Discord.MessageEmbed()
            .setColor("#78FF00")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setTitle('❌ |  Errore')
            .setDescription(`**non puoi eliminare più di 100 messaggi**
            
            Comandi suggeriti ***mute**`)
            .setFooter('Omnicraft © 2021')
        if(args[0] > 100) return message.channel.send({embed: msg14})
        const msg15 = new Discord.MessageEmbed()
            .setColor("#78FF00")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setTitle('❌ |  Errore')
            .setDescription(`**Devi clearare almeno 1 messaggio**
            
            Comandi suggeriti ***mute**`)
            .setFooter('Omnicraft © 2021')
        if(args[0] < 1) return message.channel.send({embed: msg15})
        message.channel.messages.fetch({limit: args[0]}).then(messages =>{
            message.channel.bulkDelete(messages);
        });} else {
            !message.member.permissions.has('MANAGE_MESSAGES')
            const nopermsg = new Discord.MessageEmbed()
            .setColor("#FF0000")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setTitle('❌ |  Errore')
            .setDescription(`Non hai il permesso per farlo!`)
            .setFooter('Omnicraft © 2021 - mc.omnicraft.it')
            message.channel.send(nopermsg)
        }
}}