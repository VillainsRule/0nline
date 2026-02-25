<div align='center'>
    <h2>0nline</h2>
    <h3 align='center'>keeps your Discord tokens 0nline!</h3>
</div>

<br><br>

setup:
1. install bun from https://bun.sh
2. clone this repo
3. run `bun install`
4. add your tokens to `tokens.txt` (one per line)
5. run `bun run main.ts`

optionally, you can also add a `src/status.ts` file that does (something like) this:

```js
import { Client, CustomStatus, RichPresence, SpotifyRPC } from 'discord.js-selfbot-v13';

export const getStatus = (client: Client): (SpotifyRPC | CustomStatus | RichPresence)[] => {
    return [
        new SpotifyRPC(client)
            .setAssetsLargeImage('spotify:ab67616d00001e0295e2fd1accb339fa14878190') // Album Cover ID
            .setAssetsSmallImage('spotify:ab6761670000ecd4034a6ed285a8880047320a06') // Artist ID
            .setAssetsLargeText('Lust for Life') // Album Name
            .setState('Lana Del Ray & The Weeknd') // Artists
            .setDetails('Lust for Life') // Song name
            .setStartTimestamp(Date.now())
            .setEndTimestamp(Date.now() + 1_000 * (4 * 60 + 24)) // Song length = 4m 24s
            .setSongId('0mt02gJ425Xjm7c3jYkOBn') // Song ID
            .setAlbumId('7xYiTrbTL57QO0bb4hXIKo') // Album ID
            .setArtistIds('00FQb4jTyendYWaN8pK0wa', '1Xyo4u8uXC1ZmMpatF05PJ'), // Artist IDs
    ]
}
```

you can reference things like `client.user.username` to add conditionals for multiple tokens. spotify songs will just display as one song, on loop, forever.

<br><br>
<h5 align='center'>made with ❤️ by VillainsRule</h5>