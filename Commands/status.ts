import { ICommand } from "wokcommands";
import { MessageEmbed } from "discord.js";

export default {
    category: 'Configurazione',
    description: 'setta lo status del bot',
    minArgs: 1,
    expectedArgs: '<status>',
    slash: 'both',
    testOnly: false,
    ownerOnly: true,

    callback: ({ client, text }) => {
        client.user?.setPresence({
            status: 'online',
            activities: [
                {
                    name: text
                }
            ]
        })
        const statusupdate = new MessageEmbed()
        .setTitle('STATUS UPDATE')
        .setDescription('Status cambiato')
        .setColor('AQUA')
        .setTimestamp()
        .setFooter('Omnicraft - mc.omnicraft.it', 'https://imgur.com/a/W1rG1Ym')
    }
} as ICommand