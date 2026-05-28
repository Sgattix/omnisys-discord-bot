module.exports = (Discord, Client, message) => {
    const prefix = '*'
    if (!message.content.startsWith(prefix) || message.author.bot) return;
 
    const args = message.content.slice(prefix.length).split(/ +/)
    const command = args.shift().toLowerCase()
    if(command) command.execute(Client, message, args, Discord)
}