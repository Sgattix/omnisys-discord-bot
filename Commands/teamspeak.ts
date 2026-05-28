import { ICommand } from "wokcommands";
import DJS, { Client, Intents } from 'discord.js'
const client = new DJS.Client({
    intents: [
        Intents.FLAGS.GUILDS,
        Intents.FLAGS.GUILD_MESSAGES
    ]
})

export default {
    category: 'Generale',
    description: "Manda l'ip del nostro server teamspeak",
    minArgs: 0,
    slash: false,
    testOnly: false,
    aliases: ['ts'],
    callback: async ({ message, interaction, channel, args }) => {
        const tsmsg = new DJS.MessageEmbed()
        .setTitle('IP DEL NOSTRO TEAMSPEAK')
        .setDescription('ts.omnicraft.it')
        .setColor('#036ffc')
        .setTimestamp()
        .setFooter('Omnicraft - mc.omnicraft.it', 'https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png')
        message.reply({ embeds: [tsmsg]})
    }
} as ICommand