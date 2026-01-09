const spotifyClientId = process.env.SPOTIFY_CLIENT_ID;
const spotifySecret = process.env.SPOTIFY_CLIENT_SECRET;

// type validation
if (!spotifyClientId || !spotifySecret) {
  throw new Error("Missing Spotify environment variables");
}

import NextAuth from "next-auth"
import "next-auth/jwt"
import Spotify from "next-auth/providers/spotify"

const handler = NextAuth({
    providers: [
        Spotify({
            clientId: spotifyClientId,
            clientSecret: spotifySecret,
            }),
        // can add more providers here later
    ],
})

export { handler as GET, handler as POST }