# Priyanshu Soni Portfolio

यह React + Vite पर बनी responsive portfolio website है।

## चलाने का तरीका
1. ZIP को extract करें।
2. कंप्यूटर में Node.js install होना चाहिए।
3. इस folder में terminal खोलें।
4. ये commands चलाएँ:

```bash
npm install
npm run dev
```

Production build के लिए:

```bash
npm run build
```

## Background video कैसे लगाएँ
अपनी इस्तेमाल करने की अनुमति वाली MP4 वीडियो को `public` folder में रखें और उसका नाम `hero.mp4` रखें। वेबसाइट में वीडियो muted, autoplay, loop और mobile-friendly inline playback के लिए सेट है। वीडियो न होने पर `hero-poster.svg` fallback background दिखेगा।

वीडियो को हल्का रखें (बेहतर है 5–12 MB के आसपास), ताकि मोबाइल पर वेबसाइट धीमी न हो।

## Contact details
फोन/WhatsApp और ईमेल `src/main.jsx` में ऊपर दिए गए हैं। जरूरत हो तो वहाँ बदलें।

## Cloudflare Pages build settings
- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`

## ध्यान दें
- Portfolio में वही client work और services रखी गई हैं जो Priyanshu ने बताई हैं।
- कोई fabricated campaign results, testimonials या client logos नहीं जोड़े गए।
- `4 years experience` user-provided detail है; publish करने से पहले सुनिश्चित करें कि यह सही और supportable है।
