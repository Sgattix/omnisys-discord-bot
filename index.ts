import DJS, { Intents } from 'discord.js'
import dotenv from 'dotenv'
import path from 'path'
import Commands from 'wokcommands'
import mongoose from 'mongoose'
import startupSchema from './Schemas/startup-schema'

dotenv.config()
const client = new DJS.Client({
    intents: [
        Intents.FLAGS.GUILDS,
        Intents.FLAGS.GUILD_MESSAGES
    ]
})

client.on('ready', async() => {

    //await mongoose.connect(
    //    process.env.MONGO_URI || '', 
    //    {
    //        keepAlive: true
    //    }
    //   )

setTimeout(async () => {
    await new startupSchema({
        message: 'Omnisys bot Online con ' + client.ws.ping + 'ms'
    }).save()
}, 1000)



    console.log(` 
     $$$$$$\  $$\      $$\ $$\   $$\ $$$$$$\  $$$$$$\  $$$$$$$\   $$$$$$\  $$$$$$$$\ $$$$$$$$\ 
    $$  __$$\ $$$\    $$$ |$$$\  $$ |\_$$  _|$$  __$$\ $$  __$$\ $$  __$$\ $$  _____|\__$$  __|
    $$ /  $$ |$$$$\  $$$$ |$$$$\ $$ |  $$ |  $$ /  \__|$$ |  $$ |$$ /  $$ |$$ |         $$ |   
    $$ |  $$ |$$\$$\$$ $$ |$$ $$\$$ |  $$ |  $$ |      $$$$$$$  |$$$$$$$$ |$$$$$\       $$ |   
    $$ |  $$ |$$ \$$$  $$ |$$ \$$$$ |  $$ |  $$ |      $$  __$$< $$  __$$ |$$  __|      $$ |   
    $$ |  $$ |$$ |\$  /$$ |$$ |\$$$ |  $$ |  $$ |  $$\ $$ |  $$ |$$ |  $$ |$$ |         $$ |   
     $$$$$$  |$$ | \_/ $$ |$$ | \$$ |$$$$$$\ \$$$$$$  |$$ |  $$ |$$ |  $$ |$$ |         $$ |   
     \______/ \__|     \__|\__|  \__|\______| \______/ \__|  \__|\__|  \__|\__|         \__|   `)

     const guildID = "843176921495764992"
     const guild = client.guilds.cache.get(guildID)
     let commands 

     if (guild) {
         commands = guild.commands
     } else {
         commands = client.application?.commands
     }

     commands?.create({
         name: 'ping',
         description: '...'
     })
     commands?.create({
        name: 'add',
        description: 'Somma 2 numeri',
        options: [
            {
                name: 'num1',
                description: 'Il primo numero',
                required: true,
                type: 'NUMBER'
            },
            {
            name: 'num2',
            description: 'Il secondo numero',
            required: true,
            type: 'NUMBER'
        }
        ]
    })
    new Commands(client, {
        commandDir: path.join(__dirname, 'Commands'),
        featureDir: path.join(__dirname, 'events'),
        typeScript: true,
        botOwners: '581122431968739329',
        testServers: ['843176921495764992'],
        mongoUri: process.env.MONGO_URI
    })
})
client.on('interactionCreate', async(interaction) => {
    if(!interaction.isCommand()){
        return
    }

    const { commandName, options } = interaction
    if(commandName === 'add') {
        const num1 = options.getNumber('num1')!
        const num2 = options.getNumber('num2')!
        const pingmsg = new DJS.MessageEmbed()
        .setTitle('SOMMA')
        .setDescription(`La somma è ${num1 + num2}`)
        .setFooter('Omnicraft - mc.omnicraft.it')
        interaction.reply({embeds: [pingmsg]})
    }
})

client.login(process.env.TOKEN)