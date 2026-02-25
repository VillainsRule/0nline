import fs from 'node:fs';
import path from 'node:path';

import { Client, CustomStatus, RichPresence, SpotifyRPC } from 'discord.js-selfbot-v13';

const statusTSExists = fs.existsSync(path.join(import.meta.dirname, 'status.ts'));

const tokens = fs.readFileSync(path.join(import.meta.dirname, '..', 'tokens.txt'), 'utf-8')
    .split('\n').map(t => t.trim()).filter(t => t.length > 0);

const setPresence = async (client: Client) => {
    const file = (await import(path.join(import.meta.dirname, 'status.ts'))).getStatus as (client: Client) => (SpotifyRPC | CustomStatus | RichPresence)[];
    const activities = file(client);

    client.user!.setStatus('dnd');
    client.user!.setPresence({ activities });

    const spotify = activities.find((e: any) => e instanceof SpotifyRPC) as SpotifyRPC | undefined;
    if (spotify) {
        const duration = spotify.timestamps!.end! - Date.now();
        setTimeout(() => setPresence(client), duration);
    }
};

tokens.forEach((token) => {
    const client = new Client();

    client.on('ready', async () => {
        console.log(`logged in as @${client.user!.tag}`);
        if (statusTSExists) await setPresence(client);
    });

    client.login(token).catch(err => console.error(`failed to login with token ${token}:`, err));
});