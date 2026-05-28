const Discord = require('discord.js');
require('dotenv').config();

const Client = new Discord.Client({ intents: [Discord.Intents.FLAGS.GUILDS, Discord.Intents.FLAGS.GUILD_MESSAGES] });

const prefix = '!';

const fs = require('fs');
const ms = require('ms');

const memberCounter = require('./counters/member-counter')

Client.commands = new Discord.Collection();
Client.events = new Discord.Collection();

['command_handler', 'event_handler'].forEach(handler =>{
    require(`./handlers/${handler}`)
})

const commandFiles = fs.readdirSync("./commands/").filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const command = require(`./commands/${file}`)

    Client.commands.set(command.name, command);
}

const ytch = require('yt-channel-info')

setInterval(function(){
     var subchannel = Client.channels.cache.get("886863070679404554")
     ytch.getChannelInfo('UCBAcUMEwPDaWGXo2L20gl_g')
     .then(response => {
         subchannel.setName(`🧑 Iscritti ${response.subscriberCount}`)
         console.log('Update del counter degli iscritti di ric')
     })
}, 1000 * 5)

Client.login('ODc1MzIzMDk0NjY1OTUzMzMw.YRT2KA.GcZVPMXJffO2yWzXhZdWaMxQLJU');
Client.on('ready', () => {
    setTimeout(function(){ 
        console.log("Omnisys pronto all'azione")
        console.log("   ____  __  __ _   _ _____  _______     _______ ")
        console.log("  / __ \|  \/  | \ | |_   _|/ ____\ \   / / ____|")
        console.log(" | |  | | \  / |  \| | | | | (___  \ \_/ / (___  ")
        console.log(" | |  | | |\/| | . ` | | |  \___ \  \   / \___ \ ")
        console.log(" | |__| | |  | | |\  |_| |_ ____) |  | |  ____) |")
        console.log("  \____/|_|  |_|_| \_|_____|_____/   |_| |_____/ ")
        console.log(`loggato come ${Client.user.tag}`);
     }, 5000);
    memberCounter(Client)
    const activities = [
        "Core bot in 2 servers",
        "mc.omnicraft.it.",
        "ts.omnicraft.it.",
        "discord.omnicraft.it."
    ];
    setInterval(() => {
        const randomIndex = Math.floor(Math.random() * (activities.length - 1) + 1);
        const newActivity = activities[randomIndex];
        Client.user.setActivity(newActivity);
    }, 10000);
});


Client.on('message', message => {
    console.log(`${message.author.tag} » ${message.content}` || message.author.bot)
    if (!message.content.startsWith(prefix) || message.author.bot) return;
 
    const args = message.content.slice(prefix.length).split(/ +/)
    const command = args.shift().toLowerCase()
    if (command === 'ping') {
        Client.commands.get('ping').execute(message, args);
    } else if (command == 'telegram') {
        Client.commands.get('telegram').execute(message, args);
    } else if (command == 'tg') {
        Client.commands.get('tg').execute(message, args);
    } else if (command == "teamspeak") {
        Client.commands.get('teamspeak').execute(message, args);
    } else if (command == "ts") {
        Client.commands.get('ts').execute(message, args);
    } else if (command == "ip") {
        Client.commands.get('ip').execute(message, args);
    } else if (command == "versione") {
        Client.commands.get('versione').execute(message, args);
    } else if (command == "clear") {
        Client.commands.get('clear').execute(message, args);
    } else if (command == "kick") {
        Client.commands.get('kick').execute(message, args);
    } else if (command == "ban") {
        Client.commands.get('ban').execute(message, args);
    } else if (command == "mute") {
        Client.commands.get('mute').execute(message, args);
    } else if (command == "tempmute") {
        Client.commands.get('tempmute').execute(message, args);
    } else if (command == "unmute") {
        Client.commands.get('unmute').execute(message, args);
    } else if (command == "play") {
        Client.commands.get('play').execute(message, args);
    } else if (command == "leave") {
        Client.commands.get('leave').execute(message, args);
    } else if (command == "ticket") {
        Client.commands.get('ticket').execute(message, args);
    } else if (command == "ticketmsg") {
        Client.commands.get('ticketmsg').execute(message, args);
    } else if (command == "close") {
        Client.commands.get('close').execute(message, args);
    } else if (command == "add") {
        Client.commands.get('add').execute(message, args);
    } else if (command == "image") {
        Client.commands.get('image').execute(message, args);
    } else if (command == "serverinfo") {
        Client.commands.get('serverinfo').execute(message, args);
    } else if (command == "userinfo") {
        Client.commands.get('userinfo').execute(message, args);
    } else if (command == "help") {
        Client.commands.get('help').execute(message, args);
    }
    Client.on('messageDelete', messageDelete => {
        console.log(`${message.author.tag} ha eliminato un messaggio in ${message.channel}`)
    })
})
Client.on("messageReactionAdd", async function (messageReaction, user) {
    if (user.bot) return

    if (messageReaction.message.partial) await messageReaction.message.fetch();

    if (messageReaction._emoji.name == "🎫") {
        if (messageReaction.message.channel.id == "877841535054520350") {
            messageReaction.users.remove(user);
            var server = messageReaction.message.channel.guild;
        }
        server.channels.create('ticket-' + mem, {
            type: "TEXT"
        }).then(canale => {
            canale.setParent("853913344511049758")
            canale.overwritePermissions([
                {
                    id: server.id,
                    deny: ["VIEW_CHANNEL"]
                },
                {
                    id: user.id,
                    allow: ["VIEW_CHANNEL"]
                }
            ])
            const ticketmsg = new Discord.MessageEmbed()
                .setTitle("TICKET DI SUPPORTO")
                .setColor("#78FF00")
                .setThumbnail('https://cdn.discordapp.com/app-icons/875323094665953330/aac7b98dcb7aa96d93dfe2cb94ce3a41.png?size32')
                .setDescription(`**Benvenuto nel tuo ticket di supporto personale, uno staffer sarà da te il prima possibile, NON PINGARE NESSUNO!**
        
        Per chiudere il ticket digita *close`)
                .setFooter('Omnicrcaft © 2021')
            canale.send({ embed: ticketmsg })
            Client.on('guildMemberAdd', member => {
                let WelcomeMsg = new Discord.MessageEmbed()
                .setColor('#FF0061')
                .setTitle('Benvenuto!')
                .setURL('https://www.omnicraft.it')
                .setDescription(`Ciao, ${member} benvenuto in Omnicraft, server discord ufficiale del Network!`)
                setFooter('Omnicrcaft ©️ 2021')
                let welcomeRole = member.guild.roles.cache.find(role => role.id == "843212897785085992")
                member.roles.add(welcomeRole)
                Client.channels.cache.get('843229736133722123').send({ embeds: [WelcomeMsg] })
                console.log(member.user.tag)
            })  
            
        },
        )
    }
    Client.on('guildMemberRemove', (guildMember, user, member) => {
        const GoodByeMsg = new Discord.MessageEmbed()
            .setColor('#FF0061')
            .setTitle('Benvenuto!')
            .setURL('https://www.omnicraft.it')
            .setDescription(`Alla prossima, <@${guildMember.user.id}> Speriamo di esserti stato d'aiuto!`)
            .setImage('./files/OMNICRAFT-LOGO.png')
            .setFooter('Omnicrcaft © 2021')
            Client.channels.cache.get('843229825693909092').send({ embed: GoodByeMsg })
})})
