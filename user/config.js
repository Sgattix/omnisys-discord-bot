/**
 * ###############################################################################################
 * 
 *  ______   .___  ___. .__   __.  __       _______.____    ____  _______.
 *  /  __  \  |   \/   | |  \ |  | |  |     /       |\   \  /   / /       |
 * |  |  |  | |  \  /  | |   \|  | |  |    |   (----` \   \/   / |   (----`
 * |  |  |  | |  |\/|  | |  . `  | |  |     \   \      \_    _/   \   \    
 * |  `--'  | |  |  |  | |  |\   | |  | .----)   |       |  | .----)   |   
 *  \______/  |__|  |__| |__| \__| |__| |_______/        |__| |_______/    
 *
 * ---------------------
 *       Supporto
 * ---------------------
 *
 * Discord: Sgattix#5086
 *
 * ###############################################################################################
 */


module.exports = {
	defaults: {
		colour: '#009999',
		log_messages: true,
		name_format: 'ticket-{number}',
		opening_message: 'Ciao {name}, Grazie per aver creato questo ticket. Un membro dello staff sarà qui a breve.\n\n__Tutti i messaggi in questo canale sono registrati.__'
	},
	developer: {
		debug: false
	},
	locale: 'en-GB',
	logs: {
		enabled: true,
		keep_for: 30,
		split: true
	},
	max_listeners: 10,
	plugins: [],
	presence: {
		duration: 60,
		presences: [{
				activity: '/new',
				type: 'LISTENING'
			},
			{
				activity: 'con i ticket',
				type: 'PLAYING'
			},
			{
				activity: 'tickets',
				type: 'WATCHING'
			}
		],
		randomise: true
	},
	super_secret_setting: true,
	update_notice: true
};