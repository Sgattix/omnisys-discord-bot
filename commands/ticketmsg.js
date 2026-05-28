module.exports = {
    name: 'ticketmsg',
    description: 'manda il messaggio dei ticket',
    execute(message, args) {
    const Discord = require('discord.js')
    const msg24 = new Discord.MessageEmbed()
    .setColor("#78FF00")
    .setTitle('TICKETING SUPPORT')
    .setDescription(`Se hai bisogno di supporto generale o di uno specifico sotto elencato, hai la possibilità di aprire un ticket reagendo al messaggio qui sotto. Mi raccomando leggi prima il #regolamento !`)
    .addFields(
        { name: 'Candidature', value: "Se vuoi candidarti devi aprire un ticket, per ricevere l'esito o semplicemente ricevere istruzioni su come fare. Ricordati di leggere #candidature", inline: true },
        { name: 'Problemi relativi a Discord', value: 'Se trovi un bug, vuoi un chiarimento con un altro utente, o vuoi aiutarci a migliorare apri subito un ticket!', inline: true },
        { name: 'Problemi relativi a Minecraft', value: 'Se trovi un bug, vuoi un chiarimento con un altro utente, vuoi aiutarci a migliorare, o hai subito un ingiustizia (grief, furti ecc.) apri subito un ticket!', inline: true },
      )
    .setFooter('Omnicraft © 2021 - mc.omnicraft.it')
    message.channel.send({embed: msg24})
    .then(msg => msg.react("🎫"))
    }
}