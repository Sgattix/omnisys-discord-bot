module.exports = {
    name: 'ban',
    description: 'banna un utente',
    execute(message, args) {
        const Discord = require('discord.js')
        if(message.member.permissions.has('BAN_MEMBERS')) {
        const member = message.mentions.users.first();
        if(member){
            const memberTarger = message.guild.members.cache.get(member.id)
            memberTarger.ban();
            const msg11 = new Discord.MessageEmbed()
        .setColor("#00FFD8")
        .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
        .setDescription(`**<@${memberTarger.id}> è stato bannato**
        
        Comandi suggeriti ***kick**`)
        .setFooter('Omnicrcaft © 2021')
            message.channel.send({embed: msg11})
        }else{
            const msg12 = new Discord.MessageEmbed()
            .setColor("#00FFD8")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`**Devi specificare un __secondo argomento__**
            
            Comandi suggeriti ***kick**`)
            .setFooter('Omnicraft © 2021')
            message.channel.send({embed: msg12})
        }} else {
            const nopermsg = new Discord.MessageEmbed()
            .setColor("#FF0000")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setTitle('❌ |  Errore')
            .setDescription(`Non hai il permesso per farlo!`)
            .setFooter('Omnicrcaft © 2021 - mc.omnicraft.it')
            message.channel.send(nopermsg)
        }}  
    }