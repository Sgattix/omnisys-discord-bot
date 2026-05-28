const Discord = require('discord.js');
var Scraper = require('images-scraper')
const google = new Scraper({
    puppeteer: {
        headless: true
    }
})
module.exports = {
    name: 'image',
    description: 'manda un immagine da google',
    async execute(message, args) {
        const image_query = args.join(' ');
        const embed1 = new Discord.MessageEmbed()
        .setTitle('❌ | Errore')
        .setDescription('Per favore inserisci un nome di un immagine')
        .setFooter('Omnicraft © 2021 - mc.omnicraft.it')
        if(!image_query) return message.channel.send(embed1)

        const image_results = await google.scrape(image_query, 1)
        message.channel.send(image_results[0].url)
    }
}