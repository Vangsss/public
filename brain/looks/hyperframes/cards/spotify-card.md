---
slug: spotify-card
name: Spotify Now Playing
category: Social Overlays / -
kind: block
install: npx hyperframes add spotify-card
duration_s: 5.0
aspect: 9:16 1080x1920
tech: [gsap]
mood: [music, sleek, dark, vertical]
energy: low
pace: medium
tags: [spotify, now-playing, album-art, music-card, overlay, green, vertical, progress-bar]
---
## Look
A vertical dark navy frame with a Spotify-style now-playing card: a slate card holding a large green gradient album tile with a faint music-note icon, and below it the title 'HyperFrames', artist 'HeyGen' and a tiny Spotify mark. The card eases in, the text fades in beneath the art, and near the end the whole card dims and fades. Dark navy, slate, Spotify green #1db954.

## How it's built
- DOM + GSAP, 1080x1920, 5 s, Inter; inline SVG icons.
- No variables; edit title, artist and the album art (gradient placeholder) in the source.
- Source includes a progress bar element; the sheet shows the card and text only.
- Transparent-friendly for overlay on video.

## Use it for
- Music credit or 'now playing' tag in a vlog or montage.
- Podcast/Spotify promo for a new episode.
- Playlist reveal in a lifestyle or study video.
- Branded 'soundtrack' lower-third in a short.

## Avoid when
- Videos with licensed-music disclaimers; do not imply an unlicensed track.
- Landscape edits without resizing.

## Pairs with
- SFX: soft vinyl/UI pop as the card enters, short musical stinger or note, gentle fade swish on exit.
- Looks: tiktok-follow, instagram-follow, yt-lower-third
