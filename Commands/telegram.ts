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
    description: "Manda il link del nostro gruppo telegram",
    minArgs: 0,
    slash: false,
    testOnly: false,
    aliases: ['tg'],
    callback: async ({ message, interaction, channel, args }) => {
        const tsmsg = new DJS.MessageEmbed()
        .setTitle('LINK AL GRUPPO TELEGRAM')
        .setDescription('@OmniCraftChannel oppure https://t.me/omnicraftchannel')
        .setColor('#03b1fc')
        .setTimestamp()
        .setFooter('Omnicraft - mc.omnicraft.it', 'https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png')
        message.reply({ embeds: [tsmsg]})
    }
} as ICommand