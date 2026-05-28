const Discord = require('discord.js')
const Command = require("../Structures/Command.js");
module.exports = new Command({
	name: "telegram",
	description: "Link al gruppo telegram",
    async run(message, args, client) {
    const tgmsg = new Discord.MessageEmbed()
    .setTitle('LINK AL GRUPPO TELEGRAM')
    .setDescription('@OmniCraftChannel oppure https://t.me/OmniCraftChannel')
    .setFooter('Omnisys - mc.omnicraft.it')
    .setColor("#00FFD8") 
    message.reply({embeds: [tgmsg]})
    }
})
