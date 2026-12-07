# nodebb-plugin-cloudron-community-appstore

Links forum accounts to the Cloudron Community Appstore. When a forum user and an appstore maintainer use the same confirmed email:

- the appstore shows the maintainer's forum reputation, join date, last online time and a link to the forum profile
- the appstore takes the maintainer's social profile links (Mastodon, X, LinkedIn, Bluesky) from the forum profile
- the forum profile lists the user's community apps

Requires NodeBB 4.14 or newer. NodeBB 3.x and older are not supported.

## Setup

1. Install and activate the plugin, then rebuild NodeBB.
2. Open **ACP > Plugins > Community Appstore**, enter the appstore URL and click **Generate** for the API secret. Save.
3. Set the same secret as `FORUM_API_SECRET` in the appstore's `env.sh` and restart it.
4. Open **ACP > Extend > Widgets**, pick the `account/profile.tpl` template and drop the **Community Appstore apps** widget into **About me (after)**. With the Harmony theme the "Community Apps" section is shown below the profile stats.

## Privacy

Only confirmed emails are matched. Emails never leave the forum: the appstore sends emails it already knows and receives the username, avatar, reputation, join date, last online time and the profile links that are public on the forum profile. Banned users are not returned.
