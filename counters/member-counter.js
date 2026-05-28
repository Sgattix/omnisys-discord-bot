module.exports = async (Client) => {
    const guild = Client.guilds.cache.get('843176921495764992')

    setInterval( () => {
        const memberCount = guild.memberCount
        const channel = guild.channels.cache.get('853912258131132446')
        channel.setName(`🧑 Membri totali ${memberCount.toLocaleString()}`)
        console.log('Update del counter dei membri..')
    }, 10000)
    setInterval( () => {
        const botCount = guild.members.cache.filter(member => member.user.bot).size
        const channel = guild.channels.cache.get('886874383858139137')
        channel.setName(`🤖 Bot ${botCount.toLocaleString()}`)
        console.log('Update del counter dei bot..')
    }, 10000)
    setInterval( () => {
        const botCount = guild.members.cache.filter(member => member.user.bot).size
        const usercount = guild.memberCount - botCount
        const channel = guild.channels.cache.get('886875440193634355')
        channel.setName(`🧑 Utenti totali ${usercount.toLocaleString()}`)
        console.log('Update del counter degli utenti..')
    }, 10000)
}