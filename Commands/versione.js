const Discord = require('discord.js')
const Command = require("../Structures/Command.js");
module.exports = new Command({
	name: "versione",
	description: "Manda la versione client da utilizzare per il network",
    async run(message, args, client) {
    const tgmsg = new Discord.MessageEmbed()
    .setTitle('VERSIONE NETWORK')
    .setDescription('dalla 1.8 alla 1.16.5')
    .setFooter('Omnisys - mc.omnicraft.it')
    .setColor("#00FFD8") 
    message.reply({embeds: [tgmsg]})
    }
})
