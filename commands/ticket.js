module.exports = {
    name: "ticket",
    aliases: [],
    permissions: [],
    description: "apre un ticket!",
    async execute(message, args) {
      const Discord = require('discord.js')
      const channel = await message.guild.channels.create(`ticket-${message.author.tag}`);
      
      channel.setParent("853913344511049758");
  
      channel.updateOverwrite(message.guild.id, {
        SEND_MESSAGE: false,
        VIEW_CHANNEL: false,
      });
      channel.updateOverwrite(message.author, {
        SEND_MESSAGE: true,
        VIEW_CHANNEL: true,
      });
      const msg23 = new Discord.MessageEmbed()
      .setTitle("TICKET DI SUPPORTO")
      .setColor("#78FF00")
      .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
      .setDescription(`**Benvenuto nel tuo ticket di supporto personale, uno staffer sarà da te il prima possibile, NON PINGARE NESSUNO!**`)
      .addFields(
        { name: 'Istruzioni alle reazioni', value: 'Cosa fa ogni determinata reazione' },
        { name: '\u200B', value: '\u200B' },
        { name: 'Questa chiude il ticket', value: '(non ti ci fa più scrivere)', inline: true },
        { name: 'Questa elimina il ticket', value: '(...)', inline: true },
      )
      .setFooter('Omnicraft © 2021')
      const reactionMessage = await channel.send({embed: msg23})
  
      try {
        await reactionMessage.react("🔒");
        await reactionMessage.react("⛔");
      } catch (err) {
        channel.send("si è verificato un errore durante il caricamento delle emoji");
        throw err;
      }
  
      const collector = reactionMessage.createReactionCollector(
        (reaction, user) => message.guild.members.cache.find((member) => member.id === user.id).hasPermission("SEND_MESSAGES"),
        { dispose: true }
      );
  
      collector.on("collect", (reaction, user) => {
        switch (reaction.emoji.name) {
          case "🔒":
            channel.updateOverwrite(message.author, { SEND_MESSAGES: false });
            break;
          case "⛔":
            channel.send("Il ticket verrà chiuso in 5 secondi!");
            setTimeout(() => channel.delete(), 5000);
            break;
        }})}}