import { ICommand } from "wokcommands";

export default {
    category: 'Moderazione',
    description: 'cleara quanti messaggi specificati',
    permissions: ['MANAGE_MESSAGES'],
    minArgs: 1,
    expectedArgs: '<amount>',
    slash: 'both',
    testOnly: false,

    callback: async ({ message, interaction, channel, args }) => {
        const amount = args.length ? parseInt(args.shift()!) : 10

        if (message) {
            await message.delete()
        }

        const { size } = await channel.bulkDelete(amount, true)

        const reply = `${size} messaggi(o) eliminati`

        if(interaction) {
            return reply
        }
        channel.send(reply)
    }
} as ICommand