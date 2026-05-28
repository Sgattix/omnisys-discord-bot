import DJS, { GuildMember } from "discord.js";
import { ICommand } from "wokcommands";

export default {
    category: 'Moderazione',
    description: 'kicka un utente',
    permissions: ['KICK_MEMBERS'],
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
        .setDescription('Per favore specifica un membro **valido** da kickare')
        .setColor('RED')
        .setFooter('Omnicraft - mc.omnicraft.it')
        if(!target) {
            return nottargetmsg
        }
        if(!target.kickable) {
            const unkickable = new DJS.MessageEmbed()
            .setTitle('❌ | Errore')
            .setDescription('Non puoi kickare questo membro')
            .setColor('RED')
            .setFooter('Omnicraft - mc.omnicraft.it')
            return unkickable
        }
        args.shift()
        const motivo = args.join(' ')
        target.kick(motivo)
        const kicked = new DJS.MessageEmbed()
        .setTitle('❌ | Errore')
        .setDescription(`Hai kickato <@${target.id}>`)
        .setColor('GREEN')
        .setFooter('Omnicraft - mc.omnicraft.it')
        return kicked
    }
} as ICommand