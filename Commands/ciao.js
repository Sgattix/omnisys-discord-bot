/** @format */

const Discord = require('discord.js')

const Command = require("../Structures/Command.js");

module.exports = new Command({
	name: "ciao",
	description: "Ciao!",

	async run(message, args, client) {
		const himsg = new Discord.MessageEmbed()
		.setTitle('CiAo!')
		.setDescription('...')
		.setFooter('Omnisys - mc.omnicraft.it')
		.setColor("#00FFD8")
		message.reply({embeds: [himsg]});
	}
});
