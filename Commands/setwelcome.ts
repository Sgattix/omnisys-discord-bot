import { ICommand } from "wokcommands";
import welcomeSchema from '../Schemas/welcome-schema';

export default {
    category: 'Configurazione',
    description: 'setta il canale dei benvenuto',

    permission: ['ADMINISTRATOR'],
    minArgs: 2,
    expectedArgs: '<channel> <text>',
    slash: 'both',
    testOnly: false,
    options: [
        {
            name: 'channel',
            description: 'Canale Target',
            required: true,
            type: 'CHANNEL'
        },
        {
            name: 'messaggio',
            description: 'messaggio di benvenuto',
            required: true,
            type: 'STRING'
        }
    ],

    callback: async ({ guild, message, interaction, args}) => {
        const target = message ? message.mentions.channels.first() : interaction.options.getChannel('channel')
        if (!guild) {
            return 'Per favore usa questo comando in un server'
        }


        if(!target || target.type !== 'GUILD_TEXT') {
            return 'Per favore fornire un canale valido'
        }
        let text = interaction?.options.getString('messaggio')

        if(message) {
            args.shift()
            text = args.join(' ')
        }
        await welcomeSchema.findOneAndUpdate({
            _id: guild.id
        }, {
            _id: guild.id,
            text,
            channelID: target.id, 
        }, {
            upsert: true
        })
    return 'Canale dei benvenuto settato con successo!'
    }
    
    
} as ICommand