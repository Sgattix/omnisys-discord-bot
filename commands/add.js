module.exports = {
    name: 'add',
    description: 'aggiunge una persona al ticket',
    execute(message, args) {
        var utente = message.mentions.member.first()
        if(!utente){
            const Discord = require("discord.js")
            const msg25 = new Discord.MessageEmbed()
            .setColor("#FF0000")
            .setDescription("Per favore inserisci un utente valido")
            .setFooter("Omnicraft © 2021 - mc.omnicraft.it")
            message.channel.send({embed: msg25})
        }
        var hasperm = message.channel.permissionFor(utente).has("VIEW_CHANNEL", true)

        if(hasperm){
            const msg27 = new Discord.MessageEmbed()
            .setColor("#00FFFF")
            .setDescription("Questo utente ha già accesso al ticket")
            .setFooter("Omnicraft © 2021 - mc.omnicraft.it")
            message.channel.send({embed: msg27})
        }
        message.channel.updateOverwrite(utente, {
            VIEW_CHANNEL: true
        })
        const msg28 = new Discord.MessageEmbed()
            .setColor("#00FFFF")
            .setDescription(`${utente.toString()} è stato aggiunto al ticket`)
            .setFooter("Omnicraft © 2021 - mc.omnicraft.it")
        message.channel.send({embed: msg28})
    }
}