module.exports = async (client) => {
    console.log(`${client.user.username} Loggato!`);

    client.user.setActivity(client.config.playing);
};