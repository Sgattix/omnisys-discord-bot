module.exports = {
    name: 'ping',
    description: 'gioca una partita di ping pong su discord',
    execute(message, args){
        message.channel.send("pong!");
    }
}