const Discord = require('discord.js')
const Command = require("../Structures/Command.js");
module.exports = new Command({
	name: "teamspeak",
	description: "Ip server teamspeak",
    async run(message, args, client) {
    const tgmsg = new Discord.MessageEmbed()
    .setTitle('IP SERVER TEAMSPEAK')
    .setDescription('ts.omnicraft.it')
    .setFooter('Omnisys - mc.omnicraft.it')
    .setColor("#00FFD8") 
    message.reply({embeds: [tgmsg]})
    }
})
