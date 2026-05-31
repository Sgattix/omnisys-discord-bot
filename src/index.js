/**
 * Omnicraft Discord Tickets
 * Copyright (C) 2021 Omnicraft Network 
 */

/*------------------------------------------------------------------- BOT NAME -------------------------------------------------------------------*/

process.title = 'Omnisys Tickets';

/*------------------------------------------------------------------- START VARIABLES -------------------------------------------------------------------*/
const min_node_version = '16.6.0';
const semver = require('semver');
const leeks = require('leeks.js');
const fs = require('fs');
const {
	path
} = require('./utils/fs');

const color = require('./utils/colortranslator')

const DiscordUtils = require('./utils/discord');
const Cryptr = require('cryptr');
const I18n = require('@eartharoid/i18n');
const ListenerLoader = require('./modules/listeners/loader');
const CommandManager = require('./modules/commands/manager');
const PluginManager = require('./modules/plugins/manager');
const TicketManager = require('./modules/tickets/manager');

const fetch = require('node-fetch');

const {
	Client,
	Intents
} = require('discord.js');

// eslint-disable-next-line no-unused-vars
const Logger = require('leekslazylogger');

const file = path('./.env');
const crypto = require('crypto');

const key = 'ENCRYPTION_KEY=';
const value = crypto
	.randomBytes(24)
	.toString('hex');

let data = fs.readFileSync(file, {
	encoding: 'utf-8'
});

const log = require('./logger');

const {
	version
} = require('../package.json');
process.on('unhandledRejection', error => {
	log.notice(color.BgRed + color.FgWhite + color.Underscore + 'PER FAVORE INCLUDI QUESTE INFORMAZIONI NEL SUPPORTO RIGUARDANTE GLI ERRORI:' + color.Reset);
	log.notice(`Omnisys Tickets v${version}, Node v${process.versions.node} su ${process.platform}`);
	log.warn('Nessun errore rilevato');
	if (error instanceof Error) log.warn(`Non rilevato ${error.name}`);
	log.error(error);
});

/*------------------------------------------------------------------- END VARIABLES -------------------------------------------------------------------*/

/*------------------------------------------------------------------- NODE ERROR -------------------------------------------------------------------*/

if (semver.lt(process.versions.node, min_node_version)) return console.log(color.BgRed + color.FgWhite + color.Underscore + `\x07Errore: Omnisys Tickets non funziona su Node v${process.versions.node}; per favore aggiornalo alla v${min_node_version} o superiori.` + color.Reset);



/*------------------------------------------------------------------- CHECKING FILES -------------------------------------------------------------------*/

const checkFile = (file, example) => {
	if (fs.existsSync(path(file))) return true;
	if (!fs.existsSync(path(example))) {
		console.log(color.BgRed + color.FgWhite + color.Underscore + `\x07Errore: "${file}" non trovato e non riesco a crearlo per manacanza di "${example}".` + color.Reset);
		return process.exit();
	}
	console.log(color.BgGreen + color.FgWhite + color.Underscore + `Sto copiando "${example}" a "${file}"...` + color.Reset);
	fs.copyFileSync(path(example), path(file));
	return false;
};

checkFile('./user/config.js', './user/example.config.js');

if (!checkFile('./.env', './example.env')) {
	console.log(color.BgGreen + color.FgWhite + color.Underscore + 'Sto generando la chiave di criptaggio per i database...' + color.Reset);

	data = data.replace(key, key + value);

	fs.writeFileSync(file, data);

	console.log(color.BgGreen + color.FgWhite + color.Underscore + 'Salvato.' + color.Reset);
	console.log(leeks.colours.yellow("ATTENZIONE: Non perdere la chiave di criptaggio; Perderai l'accesso al database." + color.Reset));
	console.log(color.BgRed + color.FgWhite + color.Underscore + '\x07Per favore setta "DISCORD_TOKEN" in "./.env".' + color.Reset);

	process.exit();
}

require('dotenv').config({
	path: path('./.env')
});

require('./banner')();



/**
 * The Discord client
 * @typedef {Bot} Bot
 * @extends {Client}
 */

/*------------------------------------------------------------------- BOT DEFINING -------------------------------------------------------------------*/

class Bot extends Client {
	constructor() {
		super({
			intents: [
				Intents.FLAGS.GUILDS,
				Intents.FLAGS.GUILD_MEMBERS,
				Intents.FLAGS.GUILD_MESSAGES,
				Intents.FLAGS.GUILD_MESSAGE_REACTIONS
			],
			partials: [
				'CHANNEL',
				'MESSAGE',
				'REACTION'
			],
			presence: DiscordUtils.selectPresence()
		});

		(async () => {
			this.version = version;

			/*------------------------------------------------------------------- CONFIG -------------------------------------------------------------------*/
			this.config = require('../user/config');
			this.log = log;

			/*------------------------------------------------------------------- CRIPTING KEY -------------------------------------------------------------------*/
			this.cryptr = new Cryptr(process.env.ENCRYPTION_KEY);


			/*------------------------------------------------------------------- START LOCAL VARIABLES -------------------------------------------------------------------*/
			const locales = {};
			fs.readdirSync(path('./src/locales'))
				.filter(file => file.endsWith('.json'))
				.forEach(file => {
					const data = fs.readFileSync(path(`./src/locales/${file}`), {
						encoding: 'utf8'
					});
					const name = file.slice(0, file.length - 5);
					locales[name] = JSON.parse(data);
				});

			/*------------------------------------------------------------------- DEFAULT LANG -------------------------------------------------------------------*/
			this.i18n = new I18n('it-IT', locales);

			/*------------------------------------------------------------------- INSTANCE -------------------------------------------------------------------*/
			this.db = await require('./database')(this), // this.db.models.Ticket...

				this.setMaxListeners(this.config.max_listeners); // MAX LISTERS PER EVENT

			require('./update/notifier')(this); // UPDATE CHECK

			const listeners = new ListenerLoader(this);
			listeners.load(); // LOAD LISTENERS

			/*------------------------------------------------------------------- TICKET MANAGER -------------------------------------------------------------------*/
			this.tickets = new TicketManager(this);

			/*------------------------------------------------------------------- COMMAND MANAGER -------------------------------------------------------------------*/
			this.commands = new CommandManager(this);

			/*------------------------------------------------------------------- PLUGIN MANAGER -------------------------------------------------------------------*/
			this.plugins = new PluginManager(this);
			this.plugins.load();


			/*------------------------------------------------------------------- UTILIS -------------------------------------------------------------------*/
			this.utils = new DiscordUtils(this);

			this.log.info('Mi sto connettendo alle API di Discord...');

			this.login();
		})();
	}

	async postStats() {
		if (this.config.super_secret_setting) {
			const data = {
				client: this.user.id,
				guilds: this.guilds.cache.size,
				members: await this.guilds.cache.reduce(async (acc, guild) => await acc + (await guild.fetch()).approximateMemberCount, 0),
				tickets: await this.db.models.Ticket.count(),
				version: this.version
			};
			this.log.debug('Stats', data);
			await fetch('https://stats.discordtickets.app/v2', {
					body: JSON.stringify(data),
					headers: {
						'Content-Type': 'application/json'
					},
					method: 'POST'
				})
				.catch(error => {
					this.log.warn('Non riesco ad inviare le stats');
					this.log.debug(error);
				});
		}
	}

}

new Bot();