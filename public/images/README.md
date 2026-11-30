# Product photos (optional)

Photos load from Unsplash's CDN by default, so this folder can stay empty.
The mapping from file name to Unsplash photo is in `src/lib/photos.ts`.

To self-host instead (e.g. for offline demos), save each photo here under the
`file` name listed in `src/lib/photos.ts` and set `USE_LOCAL_PHOTOS = true`.
