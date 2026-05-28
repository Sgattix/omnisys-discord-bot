import { Client } from "discord.js";

export default (client: Client) => {
    const statusoptions = [
        'mc.omnicraft.it',
        'discord.omnicraft.it',
        'ts.omnicraft.it',
        'www.omnicraft.it'
    ]
    let counter = 0
    client.user?.setPresence({
        activities: [
            {
                name: statusoptions[counter],
            },
        ],
    })

    if(++counter >= statusoptions.length) {
        counter = 0
    }
    const updateStatus = () => {
        setTimeout(updateStatus, 1000)
    }
 updateStatus()
}

export const config = {
    dbName: 'STATUS_CHANGER',
    displayName: 'Status Changer'
}