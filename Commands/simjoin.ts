import { ICommand } from "wokcommands";

export default {
    category: 'Testing',
    description: 'simula un join',
    slash: 'both',
    testOnly: true,

    callback: ({ member, client}) => {
        client.emit('guildMemberAdd', member)
        return 'Join Simulato con Successo!'
    }
} as ICommand