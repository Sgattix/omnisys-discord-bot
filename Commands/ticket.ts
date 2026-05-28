import { ICommand } from "wokcommands";

export default {
    description: 'ticket system basic',
    category: 'Support',
    minArgs: 0,
    slash: false,
    testOnly: false,

    callback: async ({ message, args}) => {
        message.guild?.channels.create(`ticket-${message.author.tag}`)
        const channel = await message.guild?.channels.create(`ticket-${message.author.tag}`)
        if(message.guild?.id == '843176921495764992') {
            channel?.setParent('853913344511049758')
        } else {
            return;
        }
        channel?.permissionOverwrites.create(message.author, {
            VIEW_CHANNEL: true,
            SEND_MESSAGES: true,
        })
        channel?.permissionOverwrites.set([
            {
                id: message.guild.id,
                deny: ["SEND_MESSAGES"]
        }])
        
    }

} as ICommand