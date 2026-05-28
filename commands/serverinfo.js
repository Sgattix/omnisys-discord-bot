module.exports = {
    name: 'serverinfo',
    description: 'info server',
    execute(message, args) {
    var server = message.member.guild
    const botCount = server.members.cache.filter(member => member.user.bot).size
    const usercount = server.memberCount - botCount
    const Discord = require('discord.js')
    const msg1 = new Discord.MessageEmbed()
    .setTitle(server.name)
    .setDescription('Info sul server')
    .setThumbnail(server.iconURL())
    .addField("Owner", server.owner.user.username, true)
    .addField('Server id', server.id, true)
    .addField('Server Region', server.region, true)
    .addField('Members', "Total " + server.memberCount + " - Users " + usercount + " - Bots" + botCount, true)
    .addField('Server Created', server.createdAt.toDateString(), true)
    .addField('Boost Level', "level " + server.premiumTier + "(Boost " + server.permiumSubscriptionCount + ")", true)
    message.channel.send(msg1)
    }
}