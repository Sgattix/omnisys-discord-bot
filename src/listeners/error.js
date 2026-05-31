const EventListener = require('../modules/listeners/listener');

module.exports = class ErrorEventListener extends EventListener {
	constructor(client) {
		super(client, { event: 'error' });
	}

	async execute(error) {
		this.client.log.warn('Si è verificato un errore client');
		this.client.log.error(error);
	}
};