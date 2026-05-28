import DJS, { GuildMember } from "discord.js";
import { ICommand } from "wokcommands";

export default {
    category: 'Moderazione',
    description: 'banna un utente',
    permissions: ['BAN_MEMBERS'],
    slash: 'both',
    testOnly: false,
    guildOnly: true,
    minArgs: 2,
    expectedArgs: '<user> <motivo>',
    expectedArgsTypes: ['USER', 'STRING'],

    callback: ({ message, interaction, args}) => {
        const target = message ? message.mentions.members?.first() : interaction.options.getMember('user') as GuildMember
        const nottargetmsg = new DJS.MessageEmbed()
        .setTitle('❌ | Errore')
        .setDescription('Per favore specifica un membro **valido** da bannare')
        .setColor('RED')
        .setFooter('Omnicraft - mc.omnicraft.it')
        if(!target) {
            return nottargetmsg
        }
        if(!target.bannable) {
            const unbannable = new DJS.MessageEmbed()
            .setTitle('❌ | Errore')
            .setDescription('Non puoi bannare questo membro')
            .setColor('RED')
            .setTimestamp()
            .setFooter('Omnicraft - mc.omnicraft.it', 'https://imgur.com/a/W1rG1Ym')
            return unbannable
        }
        args.shift()
        const reason = args.join(' ')

        target.ban({
            reason,
            days: 7
        })
        const kicked = new DJS.MessageEmbed()
        .setTitle('❌ | Errore')
        .setDescription(`Hai bannato <@${target.id}>`)
        .setColor('GREEN')
        .setFooter('Omnicraft - mc.omnicraft.it')
        return kicked
    }
} as ICommand