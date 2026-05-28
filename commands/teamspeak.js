module.exports = {
    name: 'teamspeak',
    description: 'ip server teamspeak',
    execute(message, args){
        const msg21 = new Discord.MessageEmbed()
        .setColor("#78FF00")
        .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
        .setDescription(`**ts.omnicraft.it*
        
        Comandi suggeriti ***tg**`)
        .setFooter('Omnicraft © 2021')
        message.channel.send({embed: msg21});
    }
}
module.exports = {
    name: 'ts',
    description: 'ip server teamspeak',
    execute(message, args){
        message.channel.send({embed: msg21});
    }
}