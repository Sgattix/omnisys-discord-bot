import DJS from 'discord.js'
import { ICommand } from "wokcommands";
export default {
    category: "Testing",
    description: "...",
    slash: 'both',
    testOnly: false,

    callback: ({ message, interaction }) => {
        if (message) {
        const pingmsg = new DJS.MessageEmbed()
        .setTitle('PoNg!')
        .setDescription('...')
        .setFooter('Omnicraft - mc.omnicraft.it')
        message.reply({ embeds: [pingmsg]})
    
    }
    if (interaction) {
        const pingmsg = new DJS.MessageEmbed()
        .setTitle('PoNg!')
        .setDescription('...')
        .setFooter('Omnicraft - mc.omnicraft.it')
        interaction.reply({ embeds: [pingmsg]})
    }
},
} as ICommand