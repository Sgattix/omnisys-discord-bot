module.exports = {
    name: 'unmute',
    description: 'smuta un utente',
    execute(message, args) {
        const target = message.mentions.users.first();
        if(target){
            let mainRole = message.guild.roles.cache.find(role => role.name === "Membro")
            let muteRole = message.guild.roles.cache.find(role => role.name === "Mutato")
            let memberTarget = message.guild.members.cache.get(target.id);
             
            memberTarget.roles.remove(muteRole.id);
            memberTarget.roles.add(mainRole.id);
            message.channel.send(`<@${memberTarget.user.id}> è stato smutato`)
        }else{
            message.channel.send('Utente non trovato');
        }
        }
    }