/*
 * YOUR PERSONALIZATION FILE
 * Only edit this file and replace the media in assets/.
 * No sender or recipient names are required.
 * Save this file in UTF-8 to preserve Kurdish text.
 */
window.GREETING_CONFIG = {
  // 1. General settings
  year: 2027,
  language: "en", // "en" = English; "ckb" = Kurdish Sorani
  unlockAt: "2027-01-01T00:15:00+03:00", // Midnight, Erbil/Baghdad (UTC+3).
  previewMode: false, // Set true ONLY while editing; restore false before publishing.

  // 2. Personal letter — write your own paragraphs here.
  letter: {
    heading: "A letter for you",
    paragraphs: [
      "ساڵی نوێت پیرۆز بێت، حەیاتم ♥️",
      "نازانم ساڵی نوێ چی لۆمان هەڵگرتووە، بەس دەمەوێت بزانیت کە لە هەموو ئاواتەکانمدا، ئارامی و خۆشی توو باشی توو لۆمن هەموو شتێکە حەیاتی من.",
      "ساڵێکی تر تێدەپەڕێت و من هێشتا هەمان کەسم کە لە دڵەوە بۆ خۆشی توو دوعا دەکات. دەزانم ڕۆژەکانمان هەمیشە ئاسان نەبوون، بەڵام هەندێک کەس هەن کە تەنانەت دوورییش ناتوانێت شوێنیان لە دڵت بگۆڕێت ئەتووش ئەو کەسەی لۆمن کە قەت لە دڵم ناگۆری رۆژ بە رۆژ خۆشەویستر دەبیت لە دڵم هەموو ژیانم",
      "ئاواتەخوازم ئەم ساڵە هیچ فرمێسکێک لە چاوە جوانەکانت نەبێت جگە لە فرمێسکی خۆشی، هیچ ئازارێک دڵت نەشکێنێت و هەمیشە پێبکەنیت.",
      "من نازانم داهاتوو چی دەهێنێت، بەڵام ئەوە دەزانم کە خۆشەویستی تۆ لە دڵمدا شتێکی ئاسایی نەبوو لەخودا داوا کارام ساڵی نوێ ببێتە خۆشترین ساڵی ئێمە بەیەک بگەین سوپاس بۆ ئەوەی لە ژیانمدا بوویت و بوویتە بەشێک لە جوانترین بیرەوەرییەکانم..",
      "ساڵی نوێت پیرۆز بێت، ئەی ئەو کەسەی هەرچەندە دنیا بگۆڕێت، شوێنی لە دڵمدا ناگۆڕێت",
      "زۆرم خۆش دەوێی هەموو کەسی من♥️"
    ],
    signature: "" // Optional. Leave empty to show no signature.
  },

  // 3. Memories — add or remove entries; the layout adjusts automatically.
  // Put images in assets/images/ and adjust each path to its exact filename.
  // alt describes the image for screen readers.
  memories: [
    {
      image: "assets/images/memory-1.PNG",
      caption: "",
      alt: "Photo placeholder — replace with your own photograph."
    },
    {
      image: "assets/images/memory-2.PNG",
      caption: "",
      alt: "Photo placeholder — replace with your own photograph."
    },
    {
      image: "assets/images/memory-3.PNG",
      caption: "",
      alt: "Photo placeholder — replace with your own photograph."
    }
  ],

  // 4. A personal video. Use an MP4 with H.264 video and AAC audio for
  // the best mobile compatibility. The bundled demo is intentionally silent.
  video: {
    source: "assets/videos/demo.MP4",
    poster: "assets/images/video-poster.jpg",
    title: "A moment to remember"
  },

  // 5. Closing message.
  closing: {
    paragraphs: [
      "[خۆشمدەوێی]"
    ]
  }
};
