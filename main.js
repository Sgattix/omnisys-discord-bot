/** @format */

const Discord = require('discord.js') //MODUILI DISCORD.JS

const Client = require("./Structures/Client.js"); //CLIENT BASICO

const Command = require("./Structures/Command.js"); //UTILITIES COMANDI

const config = require("./Data/config.json"); //CONFIG

const client = new Client(); //CLIENT DISCORD

const fs = require("fs"); //MODULI CERCA FILE

const mongoose = require('mongoose')
const testSchema = require('./test-schema.js')


fs.readdirSync("./Commands") //COMANDI
	.filter(file => file.endsWith(".js"))
	.forEach(file => {
		/**
		 * @type {Command}
		 */
		setTimeout(() => {

		
		const command = require(`./Commands/${file}`);
		console.log(`Comando ${command.name} caricato`);
		client.commands.set(command.name, command);
	});
}, 1000)
//STARTUP
client.on("ready", async () => {
await mongoose.connect(config.MONGO_URI || '',{keepAlive: true}),

console.log(`
 /$$$$$$  /$$      /$$ /$$   /$$ /$$$$$$  /$$$$$$  /$$$$$$$   /$$$$$$  /$$$$$$$$ /$$$$$$$$
/$$__  $$| $$$    /$$$| $$$ | $$|_  $$_/ /$$__  $$| $$__  $$ /$$__  $$| $$_____/|__  $$__/
| $$  \ $$| $$$$  /$$$$| $$$$| $$  | $$  | $$  \__/| $$  \ $$| $$  \ $$| $$         | $$   
| $$  | $$| $$ $$/$$ $$| $$ $$ $$  | $$  | $$      | $$$$$$$/| $$$$$$$$| $$$$$      | $$   
| $$  | $$| $$  $$$| $$| $$  $$$$  | $$  | $$      | $$__  $$| $$__  $$| $$__/      | $$   
| $$  | $$| $$\  $ | $$| $$\  $$$  | $$  | $$    $$| $$  \ $$| $$  | $$| $$         | $$   
|  $$$$$$/| $$ \/  | $$| $$ \  $$ /$$$$$$|  $$$$$$/| $$  | $$| $$  | $$| $$         | $$   
\______/ |__/     |__/|__/  \__/|______/ \______/ |__/  |__/|__/  |__/|__/         |__/   `
);
//STATUS
const activities = [
	"Core bot in 3 servers",
	"mc.omnicraft.it.",
	"ts.omnicraft.it.",
	"discord.omnicraft.it."
];
setInterval(() => {
	const randomIndex = Math.floor(Math.random() * (activities.length - 1) + 1);
	const newActivity = activities[randomIndex];
	client.user.setActivity(newActivity);
}, 10000);

setTimeout(async () => {
	await new testSchema({
		message: "Bot Online con " + client.ws.ping + "ms",
	}).save()
}, 1000)
})

//LISTENER COMANDI
client.on("messageCreate", message => {
	if (message.author.bot) return;

	const args = message.content.substring(config.prefix.length).split(/ +/);

	const command = client.commands.find(cmd => cmd.name == args[0]);
	const notvalidmsg = new Discord.MessageEmbed()
	.setTitle('❌ | Errore')
	.setDescription(`!${args[0]} non è un comando valido`)
	.setColor('RED')
	.setFooter('Omnisys - mc.omnicraft.it')
	if (!command) return message.reply({embeds: [notvalidmsg]});

	command.run(message, args, client);
});
//TOKEN
client.login(config.token);

