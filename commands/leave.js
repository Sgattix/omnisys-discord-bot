const ytdl = require('ytdl-core');
const ytSearch = require('yt-search');

module.exports = {
    name: 'leave',
    description: 'STACCA STACCA CI STANNO TRACCIANDO',
    async execute(message, args) {
        const voiceChannel = message.member.voice.channel;
        const Discord = require('discord.js')
        const msg8 = new Discord.MessageEmbed()
        .setColor("#00FFD8")
        .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
        .setDescription(`**Devi essere in un canale vocale per farlo**
        
        Comandi suggeriti ***leave**`)
        .setFooter('Omnicraft © 2021')
        if(!voiceChannel) return message.channel.send({embed: msg8})
        voiceChannel.leave();
        const msg9 = new Discord.MessageEmbed()
            .setColor("#00FFD8")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`**:smiling_face_with_tear: Fuga in corso :smiling_face_with_tear:**
            
            Comandi suggeriti ***play**`)
            .setFooter('Omnicraft © 2021')
        await message.channel.send({embed: msg9})
 
    }
}
