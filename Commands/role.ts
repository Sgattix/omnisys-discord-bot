import { ICommand } from "wokcommands"
import DJS from 'discord.js'

const actions = ['give', 'remove', 'has']

export default {
    category: 'Config',
    description: 'da un ruolo ad un utente',
    permissions: ['MANAGE_ROLES'],
    minArgs: 3,
    expectedArgs: `<"${actions.join('", "')}"> <user @> <role @>`,
    slash: "both",
    testOnly: false,
    guildOnly: true,

    options: [
        {
        name: 'action',
        description: `L'azione da fare. Una tra: ${actions.join(', ')}`,
        type: 'STRING',
        required: true,
        choices: actions.map((action) => ({
            name: action,
            value: action
        })),
    },
    {
        name: 'user',
        description: "L'utente su cui eseguire il comando",
        type: 'USER',
        required: true
    },
    {
        name: 'role',
        description: 'Il ruolo su cui eseguire il comando',
        type: 'ROLE',
        required: true
    },
    ],

    callback: ({ guild, args }) => {
        const action = args.shift()
        if(!action || !action.includes(action)) {
            const Uknownmsg = new DJS.MessageEmbed()
            .setTitle('❌ | Errore')
            .setDescription(`Azione non valida! Per favore usa una delle seguenti: ${actions.join(', ')}`)
            .setFooter('Omnicraft - mc.omnicraft.it', './files/SERVERICON-2000x2000.png')
            .setColor('RED')
            .setTimestamp()
            return Uknownmsg
        }

        const memberID = args.shift()!.replace(/[<@!&>]/g, '')
        const roleID = args.shift()!.replace(/[<@!&>]/g, '')

        const member = guild!.members.cache.get(memberID)
        const role = guild!.roles.cache.get(roleID)

        if(!member) {
            const MemberNotFound = new DJS.MessageEmbed()
            .setTitle('❌ | Errore')
            .setDescription(`Non sono riuscito a trovare un membro con id ${memberID}`)
            .setFooter('Omnicraft - mc.omnicraft.it', 'https://imgur.com/a/W1rG1Ym')
            .setColor('RED')
            .setTimestamp()
            return MemberNotFound
        }
        if(!member) {
            const RoleNotFound = new DJS.MessageEmbed()
            .setTitle('❌ | Errore')
            .setDescription(`Non sono riuscito a trovare un membro con id ${roleID}`)
            .setFooter('Omnicraft - mc.omnicraft.it', 'https://imgur.com/a/W1rG1Ym')
            .setColor('RED')
            .setTimestamp()
            return RoleNotFound
        }

        if (action === 'has') {
                const ListRoles = new DJS.MessageEmbed()
                .setTitle('HA O NON HA IL RUOLO?')
                .setDescription(`L'utente ha` + member.roles.cache.has(roleID))
                .setFooter('Omnicraft - mc.omnicraft.it', 'https://imgur.com/a/W1rG1Ym')
                .setColor('RED')
                .setTimestamp()
                return ListRoles

                ? `Ha <@${role}>`
                : `Non ha <@${role}>`
        }
        if (action === 'give') {
            member.roles.add(roleID)
            return 'Ruolo dato!'
        }
        if (action === 'remove') {
            member.roles.remove(roleID)
            return 'Ruolo rimosso!'
        }
    }, 
} as ICommand