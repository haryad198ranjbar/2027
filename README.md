# New Year 2027 — a personal greeting

A self-contained static website built only with HTML5, CSS3 and vanilla JavaScript.
No account, framework, database, tracking, external music, or server is required.

## ١. چۆن وێبسایتەکە بکەمەوە؟

ZIPـەکە Extract بکە، پاشان `index.html` بکەرەوە لە Chrome یان Edge.
بۆ پێشبینینی هەموو بەشەکان پێش ١/١/٢٠٢٧، فایلەکەی `js/config.js` بکەرەوە و
`previewMode: false` بگۆڕە بۆ `previewMode: true`. پاشان پەڕەکە Refresh بکە.

**گرنگ:** پێش بڵاوکردنەوە، `previewMode: false` دابنێوە تاکو تایمەر کار بکات.

## ٢. چۆن نامەکە بگۆڕم؟

هەموو ناوەڕۆکی تایبەت لە **`js/config.js`**ـە.

```js
letter: {
  heading: "A letter for you",
  paragraphs: [
    "لێرە قسەی دڵی خۆت بنووسە.",
    "لێرە پاراگرافی دووەم بنووسە."
  ],
  signature: ""
},
```

- ئەگەر ناتەوێت هیچ ناوێک هەبێت، `signature: ""` بهێڵەوە.
- دەتوانیت پاراگراف زیاد یان کەم بکەیت، تەنها نیشانەی کۆما (,) لە نێوانیان دابنێ.
- بۆ دەقی کوردی، فایلەکە بە UTF-8 پاشەکەوت بکە.
- دەقی ناو نامە و Captionـەکان خۆکارانە RTL دەبن ئەگەر کوردی بن.
- `language: "ckb"` هەموو دوگمە و سەردێڕەکانی UI دەکات بە کوردی. بۆ ئینگلیزی `"en"` دابنێ.

## ٣. چۆن وێنە زیاد بکەم؟

وێنەکانی خۆت بخەرە ناو `assets/images/`.

- ئاسانترین ڕێگا: وێنە نموونەییەکان بە فایلەکانی خۆت جێبەجێ بکە، بە هەمان ناوی `memory-1.jpg`، `memory-2.jpg` و `memory-3.jpg`.
- یان هەر ناوێک دەتەوێت بەکاربهێنە و لە `memories`ـی config.js ڕێڕەوی ڕاستەقینەی فایلەکە بنووسە:

```js
{
  image: "assets/images/my-photo.jpg",
  caption: "یادەوەرییەکی جوان",
  alt: "کورتەی ناوەڕۆکی وێنەکە"
}
```

دەتوانیت وێنەی زیاتر زیاد بکەیت؛ هەر Objectـێک یەک وێنەیە. دۆخی وێنەسازی (Polaroid/Film/Wide) خۆکارانە دەگۆڕدرێت. ئەگەر Caption نەوێت، `caption: ""` بهێڵەوە.
بۆ کرداری خێراتر، JPG/WebP بە قەبارەی 1000–1600 پیکسڵ و نزیکەی 100–500 KB باشە.
لە کاتی کلیککردن، Lightbox وێنەکە بە قەبارەی گەورە دەردەخات؛ Esc و هەردوو تیرە و Swipe کار دەکەن.

## ٤. چۆن ڤیدیۆکە بگۆڕم؟

ڤیدیۆی خۆت وەک MP4 بخەرە ناو `assets/videos/`. بۆ نموونە:

```js
video: {
  source: "assets/videos/my-video.mp4",
  poster: "assets/images/my-video-cover.jpg",
  title: "A moment to remember"
},
```

- `poster` وێنەی بەرگی ڤیدیۆیە، کە پێش کلیککردن دەردەکەوێت.
- ڤیدیۆکە خۆکارانە دەست پێ ناکات؛ تەنها دوای کلیککردنی Play ڤیدیۆ بار دەکرێت.
- بۆ iPhone و Android: MP4 / H.264 + AAC پێشنیار دەکرێت. ڤیدیۆکە کورت و کەم‌قەبارە بهێڵەوە.
- دەتوانیت `source: ""` دابنێیت بۆ لابردنی تەواوی بەشی ڤیدیۆ.
- `demo.mp4` تەنها نموونەیەکی بێدەنگە بۆ تاقیکردنەوە، وێنە یان ڤیدیۆی تایبەتی کەسێک نییە.

## ٥. تایمەر و کات

```js
year: 2027,
unlockAt: "2027-01-01T00:00:00+03:00",
previewMode: false,
```

- `+03:00` کاتی ناوخۆی هەولێر/بەغدایە.
- ئەگەر وەرگر لە وڵاتێکی تر بێت، هەر لە هەمان ساتی کاتی هەولێر وێبسایتەکە دەکرێتەوە.
- تایمەر لە کاتی تەواوبووندا خۆکارانە دەڕواتە بەشی پیرۆزبایی.
- چەند ڕۆژێک دوای ساڵی نوێش لینکەکە بکرێتەوە، تایمەر نیشان نادرێت.
- **ئاگاداری:** ئەمە وێبسایتێکی Staticـە؛ بە کاتی ئامێری وەرگر کار دەکات. ئەگەر کەسێک کاتی ئامێر بگۆڕێت یان source code بپشکنێت، دەتوانێت پێش کات ناوەڕۆک ببینێت. پاراستنی تەواوی نهێنی پێویستی بە backend هەیە. هیچ داتایەکی نهێنی لەم وێبسایتە گشتییە دانەمەزرێنە.

## ٦. چۆن بڵاوی بکەمەوە؟

**Netlify:** فولدەری `new-year-2027` (کە index.html لە سەرەوەیە) لە manual deploy باربکە.

**GitHub Pages:** Repo دروست بکە و ناوەڕۆکی فولدەرەکە باربکە. Settings → Pages → Deploy from a branch → main / root.

**Vercel:** Repoـەکە Import بکە، Framework Preset = Other. Build Command و Output Directory بەبێ هیچ custom build هێڵەوە.

**پێش ناردنی لینک:**
1. Preview mode بە `false` دابنێ.
2. دڵنیابە وێنە و ڤیدیۆ و نامەکەت نوێن.
3. لینکەکە لە Private/Incognito Window تاقی بکەرەوە.
4. بۆ وێنەی Preview لە WhatsApp، لە `index.html` تێگەیشتنەوەی `og:image` بگۆڕە بۆ URLـی تەواوی وێنەکەی بڵاوکراوە، نموونە: `https://example.com/assets/images/share-cover.jpg`. WhatsApp لەوانەیە وێنە و دەق Cache بکات.
5. ئەگەر بە ناوەڕۆکی کەسی کاردەکەیت، ئاگاداربە کە هەرکەسێک لینکەکەی هەبێت دەکرێت بتوانێت بیبینێت؛ هیچ login نییە.

## ٧. شێواز و پەڕگەکان

```text
new-year-2027/
├── index.html                 HTML structure / share preview metadata
├── css/
│   └── style.css              Colors, layout, animation, responsive CSS
├── js/
│   ├── config.js              PERSONALIZE HERE
│   ├── main.js                Scenes, text, envelope, reveal and replay
│   ├── countdown.js           Time calculation and midnight unlock
│   ├── gallery.js             Photos, lightbox, keyboard and swipe
│   └── video.js               Click-to-play video and error handling
├── assets/
│   ├── images/                Replaceable photo placeholders, cover & icon
│   ├── videos/                Put personal MP4 video here
│   ├── fonts/                 Local fonts and their licenses
│   └── textures/              Lightweight decorative textures
└── README.md
```

### Reading or editing the code

- CSS uses numbered comment sections and a central `:root` color palette.
- Each JS file owns a single feature and uses named functions without dependencies.
- User text is inserted via `textContent` so markup is not accidentally executed.
- Change `config.js` first; do not edit animation code to add photographs or messages.
- The included photos are deliberately original graphic placeholders, not personal photographs.
- The site does not import anything from a CDN. Local font license files are included.
- No person’s name appears in the default greeting.
