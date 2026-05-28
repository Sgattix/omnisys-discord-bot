module.exports = {
    name: 'telegram',
    description: 'link gruppo telegram',
    execute(message, args){
        const msg22 = new Discord.MessageEmbed()
        .setColor("#78FF00")
        .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
        .setDescription(`**@OmnicraftChannel oppure <https://t.me/OmniCraftChannel>**
        
        Comandi suggeriti ***ts**`)
        .setFooter('Omnicraft © 2021')
        message.channel.send({embed: msg22});
    }
}
module.exports = {
    name: 'tg',
    description: 'link gruppo telegram',
    execute(message, args){
        const msg22 = new Discord.MessageEmbed()
        .setColor("#78FF00")
        .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
        .setDescription(`**@OmnicraftChannel oppure <https://t.me/OmniCraftChannel>**
        
        Comandi suggeriti ***ts**`)
        .setFooter('Omnicraft © 2021')
        message.channel.send("@OmnicraftChannel oppure <https://t.me/OmniCraftChannel>");
    }
}