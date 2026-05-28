const Discord = require('discord.js')
const Command = require("../Structures/Command.js");
module.exports = new Command({
	name: "ip",
	description: "Ip network",
    async run(message, args, client) {
    const ipmsg = new Discord.MessageEmbed()
    .setTitle('IP NETWORK')
    .setDescription('mc.omnicraft.it')
    .setFooter('Omnisys - mc.omnicraft.it')
    .setColor("#00FFD8")
    message.reply({embeds: [ipmsg]})
    }
})
