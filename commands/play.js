const ytdl = require('ytdl-core');
const ytSearch = require('yt-search');
const Discord = require('discord.js');
const queue = new Map();
 
module.exports = {
    name: 'play',
    description: 'tutti in discotecaaaaaaaaaa',
    async execute(message, args) {
        const voiceChannel = message.member.voice.channel;
        const Discord = require('discord.js')
        const msg1 = new Discord.MessageEmbed()
        .setColor("#00FFD8")
        .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
        .setDescription(`**Devi essere in un canale vocale per farlo!**
        
        Comandi suggeriti ***leave**`)
        .setFooter('Omnicraft © 2021')
        if (!voiceChannel) return         message.channel.send({embed: msg1}) 
            const msg2 = new Discord.MessageEmbed()
            .setColor("#00FFD8")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`**Non hai il permesso per farlo!**
            
            Comandi suggeriti ***leave**`)
            .setFooter('Omnicraft © 2021')
            const permissions = voiceChannel.permissionsFor(message.client.user);
        if (!permissions.has('CONNECT')) return         message.channel.send({embed: msg2})

        const msg3 = new Discord.MessageEmbed()
        .setColor("#00FFD8")
        .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
        .setDescription(`**Non hai il permesso per farlo!**
        
        Comandi suggeriti ***leave**`)
        .setFooter('Omnicraft © 2021')
        if (!permissions.has('SPEAK')) return message.channel.send({embed: msg3})
            const msg4 = new Discord.MessageEmbed()
            .setColor("#00FFD8")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`**Devi inserire un secondo argomento**
            
            Comandi suggeriti ***leave**`)
            .setFooter('Omnicraft © 2021')
            if (!args.length) return         message.channel.send({embed: msg4})
        const validURL = (str) =>{
            var regex = /(http|https):\/\/(\w+:{0,1}\w*)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%!\-\/]))?/;
            if(!regex.test(str)){
                return false;
            } else {
                return true;
            }
        }
 
        if(validURL(args[0])){
 
            const  connection = await voiceChannel.join();
            const stream  = ytdl(args[0], {filter: 'audioonly'});
 
            connection.play(stream, {seek: 0, volume: 1})
            .on('finish', () =>{
                voiceChannel.leave();
                const exitmsg = new Discord.MessageEmbed()
                .setColor("#00FFD8")
                .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
                .setDescription(`**:smiling_face_with_tear: Fuga in corso :smiling_face_with_tear:**
                
                Comandi suggeriti ***play**`)
                .setFooter('Omnicraft © 2021')
                message.channel.send(exitmsg);
            });
            const videoFinder = async (query) => {
                const videoResult = await ytSearch(query);
                return (videoResult.videos.length > 1) ? videoResult.videos[0] : null;
     
            }
            
            const video = await videoFinder(args.join(' '));
            const msg5 = new Discord.MessageEmbed()
            .setColor("#00FFD8")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`:thumbsup: **In riproduzione __${video.title}__ :thumbsup:**
            
            Comandi suggeriti ***leave**`)
            .setFooter('Omnicraft © 2021')
            await message.channel.send({embed: msg5})

 
            return
        }
        const videoFinder = async (query) => {
            const videoResult = await ytSearch(query);
 
            return (videoResult.videos.length > 1) ? videoResult.videos[0] : null;
 
        }
        const  connection = await voiceChannel.join();
        
        const video = await videoFinder(args.join(' '));

        if(video){
            const stream  = ytdl(video.url, {filter: 'audioonly'});
            connection.play(stream, {seek: 0, volume: 1})
            .on('finish', () =>{
                voiceChannel.leave();
            });
            const msg6 = new Discord.MessageEmbed()
            .setColor("#00FFD8")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`**:thumbsup: In riproduzione** __**${video.title}**__**:thumbsup:**
            
            Comandi suggeriti ***leave**`)
            .setFooter('Omnicraft © 2021')
            await message.channel.send({embed: msg6})
        } else {
            const msg7 = new Discord.MessageEmbed()
            .setColor("#00FFD8")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`**VIDEO NON TROVATO**
            
            Comandi suggeriti ***leave**`)
            .setFooter('Omnicraft © 2021')
            message.channel.send({embed: msg7});
        }
}}