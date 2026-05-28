const Discord = require('discord.js')
const Command = require("../Structures/Command.js");
module.exports = new Command({
	name: "help",
	description: "Lista di comandi disponibili",
    async run(message, args, client) {
    const helpmsg = new Discord.MessageEmbed()
    .setTitle('LISTA DI COMANDI')
    .setDescription('Se hai bisogno di aiuto, o vuoi semplicemente sapere quali sono i comandi disponibili: ecco a te!', true)
    .addFields({name: '!ticket', value: 'Apre un ticket', inline: true})
    .addFields({name: '!close', value: 'Chiude un ticket aperto', inline: true})
    .addFields({name: '!image <nome>', value: 'Cerca un immagine da google e la manda qui', inline: true})
    .addFields({name: '!ip', value: "Manda l'ip del server", inline: true})
    .addFields({name: '!versione', value: 'Manda la versione del server', inline: true})
    .addFields({name: '!serverinfo', value: 'Manda le informazioni sul server', inline: true})
    .addFields({name: '!ping', value: '...', inline: true})
    .addFields({name: '!play', value: 'Tutti in discotecaaaaaaaaa', inline: true})
    .addFields({name: '!leave', value: 'Stoppa la musica', inline: true})
    .addFields({name: '!userinfo <user>', value: 'Manda le informazioni su un utente', inline: true})
    .addFields({name: '!ts (o teamspeak)', value: 'Manda il link del nostro server teamspeak', inline: true})
    .addFields({name: '!tg (o telegram)', value: 'Manda il link del nostro gruppo telegram', inline: true})
    .setColor('#03fc5e')
    message.reply({embeds: [helpmsg]})
    }
})
