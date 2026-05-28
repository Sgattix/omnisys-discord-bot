const Discord = require('discord.js')

module.exports = {
    name: 'userinfo',
    description: 'info utente',
    execute(message, args) {
        var utente = message.mentions.members.first();

        if(!utente){
            const msg12 = new Discord.MessageEmbed()
            .setColor("#00FFD8")
            .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
            .setDescription(`**Devi specificare un __secondo argomento__**
            
            Comandi suggeriti ***kick**`)
            .setFooter('Omnicraft © 2021')
            message.channel.send({embed: msg12})
            return
        }
        var elencoPermessi = "";
        if (utente.hasPermission("ADMINISTRATOR")) {
            elencoPermessi = "👑 ADMINISTRATOR";
        }
        else {
            var permessi = ["CREATE_INSTANT_INVITE", "KICK_MEMBERS", "BAN_MEMBERS", "MANAGE_CHANNELS", "MANAGE_GUILD", "ADD_REACTIONS", "VIEW_AUDIT_LOG", "PRIORITY_SPEAKER", "STREAM", "VIEW_CHANNEL", "SEND_MESSAGES", "SEND_TTS_MESSAGES", "MANAGE_MESSAGES", "EMBED_LINKS", "ATTACH_FILES", "READ_MESSAGE_HISTORY", "MENTION_EVERYONE", "USE_EXTERNAL_EMOJIS", "VIEW_GUILD_INSIGHTS", "CONNECT", "SPEAK", "MUTE_MEMBERS", "DEAFEN_MEMBERS", "MOVE_MEMBERS", "USE_VAD", "CHANGE_NICKNAME", "MANAGE_NICKNAMES", "MANAGE_ROLES", "MANAGE_WEBHOOKS", "MANAGE_EMOJIS"]

            for (var i = 0; i < permessi.length; i++) {
                if (utente.hasPermission(permessi[i])) {
                    elencoPermessi += "- " + permessi[i] + "\r";
                }
            }
        }
        const msg = new Discord.MessageEmbed()
        .setTitle(utente.user.tag)
        .setDescription('Tutte le informazioni su ' + utente.user.tag)
        .setThumbnail(utente.user.avatarURL())
        .addField("User ID", utente.user.id, true)
        .addField("Status", utente.user.presence.status, true)
        .addField("E' un bot?", utente.user.bot ? "Sì" : "No", true)
        .addField('Account creato il', utente.user.createdAt.toDateString(), true)
        .addField('Unito al server il', utente.joinedAt.toDateString(), true)
        .addField("Roles", "```" + utente.roles.cache.map(ruolo => ruolo.name).join("\r") + "```", false)

        message.channel.send(msg)
    }
}