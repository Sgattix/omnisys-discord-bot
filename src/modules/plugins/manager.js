// eslint-disable-next-line no-unused-vars
const { Collection } = require('discord.js');
// eslint-disable-next-line no-unused-vars
const Plugin = require('./plugin');

/**
 * Manages the loading of plugins
 */
module.exports = class PluginManager {
	/**
	 * Create a PluginManager instance
	 * @param {import('../..').Bot} client
	 */
	constructor(client) {
		/** The Discord Client */
		this.client = client;

		/**
		 * A discord.js Collection (Map) of loaded plugins
		 * @type {Collection<string, import('./plugin')>}
		 */
		this.plugins = new Collection();

		/** Array of official plugins to be used to check if a plugin is official */
		this.official = [
			'dsctickets.settings-server',
			'dsctickets.portal',
			'dsctickets.text-transcripts'
		];
	}

	handleError(id) {
		if (!this.official.includes(id)) this.client.log.notice(`"${id}" non è un plugin UFFICIALE, pper favore non chiedere aiuto con esso nel server di supporto di Omnisys Tickets, chiedi invece aiuto all'autore del plugin.`);
	}

	/**
	 * Register and load a plugin
	 * @param {Plugin} plugin - the Plugin class
	 * @param {Object} pkg - contents of package.json
	 */
	register(plugin, pkg) {
		let {
			name: id,
			version,
			author,
			description
		} = pkg;

		if (this.plugins.has(id)) {
			this.client.log.warn(`(PLUGINS) Un plugin con id "${id}" è stato già caricato!`);
			return;
		}

		if (typeof author === 'object') {
			author = author.name ?? 'unknown';
		}

		const about = {
			author,
			description,
			id,
			version
		};

		try {
			plugin = new (plugin(Plugin))(this.client, about);
			this.plugins.set(id, plugin);
			this.client.log.plugins(`Caricamento di "${plugin.name}" v${version} by ${author}`);
			plugin.preload();
		} catch (e) {
			this.handleError(id);
			this.client.log.warn(`Si è verificato un errore caricando il plugin "${id}"`);
			this.client.log.error(e);
			process.exit();
		}
	}

	/** Automatically register and load plugins */
	load() {
		this.client.config.plugins.forEach(plugin => {
			try {
				const main = require(plugin);
				const pkg = require(`${plugin}/package.json`);
				this.register(main, pkg);
			} catch (e) {
				this.handleError(plugin);
				this.client.log.warn(`Si è verificato un errore caricando ${plugin}; Lo hai installato?`);
				this.client.log.error(e);
				process.exit();
			}
		});
	}

};
