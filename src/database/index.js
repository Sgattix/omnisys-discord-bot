const { Sequelize } = require('sequelize');
const fs = require('fs');
const { path } = require('../utils/fs');
const types = require('./dialects');
const color = require('../utils/colortranslator')

module.exports = async client => {

	const {
		DB_TYPE,
		DB_HOST,
		DB_PORT,
		DB_USER,
		DB_PASS,
		DB_NAME
	} = process.env;

	const type = (DB_TYPE || 'sqlite').toLowerCase();

	const supported = Object.keys(types);
	if (!supported.includes(type)) {
		client.log.error(new Error(color.BgRed + color.FgWhite + `DB_TYPE (${type}) non valido` + color.Reset));
		return process.exit();
	}

	try {
		types[type].packages.forEach(pkg => require(pkg));
	} catch {
		const required = types[type].packages.map(i => `"${i}"`).join(' and ');
		client.log.error(new Error(`Per favore installa i pacchetti necessari: ${required}`));
		return process.exit();
	}

	let sequelize;

	if (type === 'sqlite') {
		client.log.info('Sto usando SQLite');
		sequelize = new Sequelize({
			dialect: types[type].dialect,
			logging: text => client.log.debug(text),
			storage: path('./user/database.sqlite')
		});
		client.config.defaults.log_messages = false;
		client.log.warn('Database insufficiente per il logging dei messaggi');
	} else {
		client.log.info(`Mi sto connettendo al database ${types[type].name}...`);
		sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
			dialect: types[type].dialect,
			host: DB_HOST,
			logging: text => client.log.debug(text),
			port: DB_PORT
		});
	}

	try {
		await sequelize.authenticate();
		client.log.success('Connesso al database!');
	} catch (error) {
		client.log.warn('Non riesco a connettermi al database');
		client.log.error(error);
		return process.exit();
	}

	const models = fs.readdirSync(path('./src/database/models'))
		.filter(filename => filename.endsWith('.model.js'));

	for (const model of models) {
		require(`./models/${model}`)(client, sequelize);
	}

	await sequelize.sync({ alter: false });

	return sequelize;
};