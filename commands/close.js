module.exports = {
    name: 'close',
    description: 'chiude un ticket',
    execute(message, args) {
        var name = message.channel.name;
        if(!name) {
            const Discord = require("discord.js")
            const msg26 = new Discord.MessageEmbed()
            .setColor("#FF0000")
            .setDescription("Non puoi utilizzare questo comando qui!")
            .setFooter("Omnicraft © 2021 - mc.omnicraft.it")
            message.channel.send({embed: msg26});
            return
        }
        if (name.startsWith("ticket-")){
            message.channel.delete();
        }
    }
}