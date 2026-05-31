const {
    Player
} = require('discord-player');
const {
    Client,
    Intents,
    Collection,
    MessageEmbed
} = require('discord.js');
const {
    readdirSync
} = require('fs');

let client = new Client({
    intents: [
        Intents.FLAGS.GUILDS,
        Intents.FLAGS.GUILD_MEMBERS,
        Intents.FLAGS.GUILD_MESSAGES,
        Intents.FLAGS.GUILD_VOICE_STATES
    ],
    disableMentions: 'everyone',
});

client.config = require('./config');
client.player = new Player(client, client.config.opt.discordPlayer);
client.commands = new Collection();
const player = client.player

const events = readdirSync('./events/').filter(file => file.endsWith('.js'));
for (const file of events) {
    const event = require(`./events/${file}`);
    console.log(`-> Loaded event ${file.split('.')[0]}`);
    client.on(file.split('.')[0], event.bind(null, client));
    delete require.cache[require.resolve(`./events/${file}`)];
};
console.log(`-> Loaded commands...`);
readdirSync('./commands/').forEach(dirs => {
    const commands = readdirSync(`./commands/${dirs}`).filter(files => files.endsWith('.js'));
    for (const file of commands) {
        const command = require(`./commands/${dirs}/${file}`);
        console.log(`${command.name.toLowerCase()} Load Command!`);
        client.commands.set(command.name.toLowerCase(), command);
        delete require.cache[require.resolve(`./commands/${dirs}/${file}`)];
    };
});

player.on('error', (queue, error) => {
    console.log(`Si è verificato un errore con la musica => ${error.message}`);
});

player.on('connectionError', (queue, error) => {
    console.log(`Si è verificato un errore durante la connessione => ${error.message}`);
});

player.on('trackStart', (queue, track) => {
    if (!client.config.opt.loopMessage && queue.repeatMode !== 0) return;
    let successMusic = new MessageEmbed()
        .setTitle(':white_check_mark: | SUCCESSO')
        .setDescription(`🎵 Musica iniziata: **${track.title}** -> Canale: **${queue.connection.channel.name}**`)
        .setFooter({
            text: 'Omnisys - mc.omnicraft.it',
            avatarURL: client.user.avatarURL()
        })
        .setColor("RANDOM")

    queue.metadata.send({
        embeds: [successMusic]
    });
});

player.on('trackAdd', (queue, track) => {
    let successPlaylistAdd = new MessageEmbed()
        .setTitle(':white_check_mark: | SUCCESSO')
        .setDescription(`**${track.title}** aggiunta alla playlist. ✅`)
        .setFooter({
            text: 'Omnisys - mc.omnicraft.it',
            avatarURL: client.user.avatarURL()
        })
        .setColor("RANDOM")

    queue.metadata.send({
        embeds: [successPlaylistAdd]
    });
});

player.on('botDisconnect', (queue) => {
    let kickedOut = new MessageEmbed()
        .setTitle('❌ | ERRORE')
        .setDescription(`Qualcuno mi ha kickato dal canale vocale in cui ero connesso, la playlist è stata rimossa :middle_finger:`)
        .setFooter({
            text: 'Omnisys - mc.omnicraft.it',
            avatarURL: client.user.avatarURL()
        })
        .setColor("RANDOM")

    queue.metadata.send({
        embeds: [kickedOut]
    });
});

player.on('channelEmpty', (queue) => {
    let quit = new MessageEmbed()
        .setTitle(':information_source:  | INFO')
        .setDescription(`Sono uscito dal canale vocale perchè non c'era più nessuno`)
        .setFooter({
            text: 'Omnisys - mc.omnicraft.it',
            avatarURL: client.user.avatarURL()
        })
        .setColor("RANDOM")
    queue.metadata.send({
        embeds: [quit]
    });
});

player.on('queueEnd', (queue) => {
    let finished = new MessageEmbed()
        .setTitle(':information_source:  | INFO')
        .setDescription('Coda terminata, chiedimi se ti serve altra musica :wave:.')
        .setFooter({
            text: 'Omnisys - mc.omnicraft.it',
            avatarURL: client.user.avatarURL()
        })
    queue.metadata.send({
        embeds: [finished]
    });
});



if (client.config.TOKEN) {
    client.login(client.config.TOKEN).catch(e => {
        console.log("Il token che hai inserito potrebbe essere non valido, oppure hai disabilitato gli intents!")
    })
} else {
    console.log("Per favore inserisci un token nella config")
}