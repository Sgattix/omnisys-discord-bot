import { Client, TextChannel } from "discord.js";
import welcomeSchema from "../Schemas/welcome-schema";

const WelcomeData = {} as {
    [key: string]: [TextChannel, string]
}

export default (client: Client) => {
    client.on('guildMemberAdd', async member => {
        const { guild, id } = member

        let data = WelcomeData[guild.id]

        if (!data) {
            const results = await welcomeSchema.findById(guild.id)
        
        if (!results) {
            return
        }
    
        const { channelID, text } = results
        const channel = guild.channels.cache.get(channelID) as TextChannel
        data = WelcomeData[guild.id] = [channel, text]
        }
        data[0].send({
            content: data[1].replace(/@/g, `<@${id}>`),
            allowedMentions: {
                users: [],
            }
        }) 
    })
}

export const config = {
    displayName: 'Canale dei Benvenuto',
    dbName: 'WELCOME-MESSAGES'
}