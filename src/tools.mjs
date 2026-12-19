const SOULBRIDGE_URL = 'https://soulbridge.cognme.com';
const DREAMPAW_URL = 'https://dreampaw.cognme.com';
const COGNME_URL = 'https://cognme.com';

const GUIDE_LOCALES = new Set(['en', 'zh', 'zh-TW', 'ja', 'ko', 'de', 'es', 'fr', 'pt']);
const DREAMPAW_LOCALES = new Set([
  'en', 'ar', 'de', 'es', 'fr', 'hi', 'id', 'it', 'ja', 'ko',
  'ms', 'nl', 'pl', 'pt', 'ru', 'th', 'tr', 'vi', 'zh', 'zh-Hant',
]);

const OFFLINE_SYMPATHY = {
  en: [
    { category: 'card', text: 'Your home gave them warmth, safety, and an entire lifetime of feeling deeply loved. Holding you in my thoughts as you honor every memory together.' },
    { category: 'dog', text: 'Every walk, greeting at the door, and quiet evening beside you became part of a beautiful life. Wishing you gentle comfort in the days ahead.' },
    { category: 'cat', text: 'The quiet companionship of a beloved cat leaves pawprints in every corner of daily life. May those sunlit memories bring peace whenever you miss them.' },
    { category: 'short', text: 'So deeply sorry for your loss. They were truly cherished every single day.' },
  ],
  zh: [
    { category: 'card', text: '谢谢你给了它一整生安稳、温暖与被深爱的家。愿那些闪闪发光的日常回忆，在想念的时候轻轻抱住你。' },
    { category: 'short', text: '抱抱你，它在你身边度过了非常幸福的一生，那些爱会一直都在。' },
  ],
  'zh-TW': [
    { category: 'card', text: '謝謝你給了毛孩一輩子安穩、溫暖與被深愛的家。願那些珍貴的日常記憶，在想念的時刻溫柔陪伴著你。' },
    { category: 'short', text: '請節哀保重，牠在你身邊度過了最幸福的一生。' },
  ],
  ja: [
    { category: 'card', text: '毎日たくさんの愛情と安心に包まれて、本当に幸せな生涯だったと思います。どうかご無理なさらず、温かい思い出が心をそっと支えてくれますように。' },
    { category: 'short', text: '心よりお悔やみ申し上げます。あの子と過ごした優しい時間はこれからもずっと消えません。' },
  ],
  ko: [
    { category: 'card', text: '매일 따뜻한 사랑과 보살핌 속에서 누구보다 행복한 평생을 보냈을 거예요. 함께했던 소중한 기억들이 마음에 잔잔한 위로가 되기를 바랍니다.' },
    { category: 'short', text: '깊은 위로를 전합니다. 아이는 당신 곁에서 정말 큰 사랑을 받았습니다.' },
  ],
  de: [
    { category: 'card', text: 'Dein treuer Begleiter durfte ein ganzes Leben voller Wärme, Geborgenheit und Liebe bei dir erfahren. Mögen die gemeinsamen Erinnerungen dir leisen Trost spenden.' },
  ],
  es: [
    { category: 'card', text: 'Tu compañero vivió rodeado de cariño, calma y un hogar donde siempre fue profundamente amado. Que cada recuerdo compartido te acompañe con ternura.' },
  ],
  fr: [
    { category: 'card', text: 'Votre compagnon a connu toute une vie de douceur, de sécurité et d’amour à vos côtés. Que ces précieux souvenirs vous apportent un peu de réconfort.' },
  ],
  pt: [
    { category: 'card', text: 'Seu companheiro viveu cercado de carinho, segurança e amor todos os dias ao seu lado. Que as memórias felizes tragam conforto ao seu coração.' },
  ],
};

const SCENE_PRESETS = {
  'playful-adventure': {
    label: 'Playful Everyday Adventure',
    camera: 'Eye-level medium tracking shot in soft natural daylight, steady 24fps motion',
    actionTemplate: (pet, markings) =>
      `${pet} (${markings}) trots happily across a sunlit garden path, ears perking up curiously before pausing to look warmly toward the camera with natural breathing and tail movement.`,
  },
  'chef-cooking': {
    label: 'Tiny Kitchen Chef',
    camera: 'Warm indoor tabletop medium close-up, shallow depth of field, cozy morning kitchen light',
    actionTemplate: (pet, markings) =>
      `${pet} (${markings}) wears a miniature chef apron at a tidy wooden counter, gently tapping a pastry rolling pin with steady paw motion and looking up proudly.`,
  },
  'martial-arts-hero': {
    label: 'Wuxia / Martial Arts Hero',
    camera: 'Cinematic low-angle hero shot in misty bamboo courtyard, gentle breeze',
    actionTemplate: (pet, markings) =>
      `${pet} (${markings}) stands poised in a classic martial-arts cape on a stone courtyard, cloak billowing softly in the breeze with calm, confident gaze.`,
  },
  'cozy-sunbeam': {
    label: 'Cozy Sunbeam Nap & Stretch',
    camera: 'Quiet close-up shot by a sunlit window, warm golden-hour tones',
    actionTemplate: (pet, markings) =>
      `${pet} (${markings}) stretches gently on a soft knit blanket in a warm sunbeam, blinks slowly toward the camera, and settles peacefully.`,
  },
  'rainbow-bridge-memorial': {
    label: 'Gentle Rainbow Bridge Keepsake',
    camera: 'Soft golden-hour meadow wide-to-medium shot, calm pastel sky, unhurried motion',
    actionTemplate: (pet, markings) =>
      `${pet} (${markings}) walks peacefully through a sunlit wildflower meadow at golden hour, turns back for one gentle, loving look toward the viewer, and rests calmly in the warm light.`,
  },
  'two-pets-story': {
    label: 'Two Companions Together',
    camera: 'Balanced medium two-shot at pet eye level, even natural lighting so both coats stay distinct',
    actionTemplate: (pet, markings, secondPet) =>
      `${pet} (${markings}) and ${secondPet || 'their companion pet'} sit side by side on a sunlit lawn, exchanging a friendly nose boop before looking happily toward the camera together.`,
  },
};

export const TOOLS = [
  {
    name: 'calculate_pet_qol_hhhhhmm',
    title: 'Calculate Pet Quality-of-Life Scale (HHHHHMM 0-70)',
    description:
      'Compute Dr. Alice Villalobos’s 7-factor HHHHHMM Pet Quality-of-Life score (0-70) across Hurt, Hunger, Hydration, Hygiene, Happiness, Mobility, and More Good Days Than Bad. Returns total score, >35 acceptable threshold evaluation, lowest dimensions, vet discussion questions, and localized SoulBridge guide link.',
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      properties: {
        hurt: { type: 'number', minimum: 0, maximum: 10, description: 'Pain control & breathing comfort (0 = severe uncontrolled pain/distress, 10 = comfortable breathing and pain well controlled).' },
        hunger: { type: 'number', minimum: 0, maximum: 10, description: 'Appetite & nutrition intake (0 = refuses all food, 10 = eating enough willingly or via comfortable assisted feeding).' },
        hydration: { type: 'number', minimum: 0, maximum: 10, description: 'Fluid balance (0 = dehydrated/vomiting fluids, 10 = well hydrated).' },
        hygiene: { type: 'number', minimum: 0, maximum: 10, description: 'Cleanliness & coat/skin comfort (0 = soiled/pressure sores, 10 = clean, dry, brushed, free of sores).' },
        happiness: { type: 'number', minimum: 0, maximum: 10, description: 'Joy, responsiveness & family engagement (0 = withdrawn/anxious, 10 = responsive to family and favorite routines).' },
        mobility: { type: 'number', minimum: 0, maximum: 10, description: 'Ability to rise/move comfortably with or without assistance (0 = unable to stand or turn comfortably, 10 = moves comfortably).' },
        more_good_days: { type: 'number', minimum: 0, maximum: 10, description: 'Balance of good days vs bad days (0 = bad days clearly outnumber good days, 10 = good moments consistently dominate).' },
        pet_name: { type: 'string', description: 'Optional pet name for personalized summary.' },
        locale: { type: 'string', description: 'Language code for guide link: en, zh, zh-TW, ja, ko, de, es, fr, pt (default: en).' },
      },
      required: ['hurt', 'hunger', 'hydration', 'hygiene', 'happiness', 'mobility', 'more_good_days'],
    },
  },
  {
    name: 'find_pet_loss_sympathy_messages',
    title: 'Find Sincere Pet Loss Sympathy Messages (9 Languages)',
    description:
      'Retrieve curated, non-cliche pet loss condolence messages across 9 languages (en, zh, zh-TW, ja, ko, de, es, fr, pt) and scenarios (card, dog, cat, short, colleague, sudden, senior, children), plus free 18-language 3D Rainbow Planet & zero-upload memorial card/stardust tool links.',
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: 'object',
      properties: {
        locale: { type: 'string', description: 'Target language: en, zh, zh-TW, ja, ko, de, es, fr, pt (default: en).' },
        category: { type: 'string', description: 'Optional scenario filter: all, card, dog, cat, short, colleague, sudden, senior, children (default: all).' },
        limit: { type: 'integer', minimum: 1, maximum: 10, description: 'Maximum messages to return (1-10, default: 5).' },
      },
    },
  },
  {
    name: 'build_pet_video_scene_prompt',
    title: 'Build 3-Photo Coat-Consistent AI Pet Video Prompt (20 Languages)',
    description:
      'Generate an identity-locking 3-angle reference photo checklist (1 eye-level front portrait + 2 full-body views) and copy-ready AI pet short-video scene prompt for DreamPaw AI across 6 scene styles and 20 languages.',
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      properties: {
        pet_name: { type: 'string', description: 'Pet name or subject label (e.g. "Milo").' },
        species: { type: 'string', description: 'Species such as dog, cat, rabbit, bird, or other.' },
        coat_and_markings: { type: 'string', description: 'Distinctive coat colors, facial markings, ear shape, or collar details to lock across frames (e.g. "orange tabby cat with white bib and green eyes").' },
        scene_style: {
          type: 'string',
          enum: ['playful-adventure', 'chef-cooking', 'martial-arts-hero', 'cozy-sunbeam', 'rainbow-bridge-memorial', 'two-pets-story'],
          description: 'Scene preset optimized for natural quadruped motion and coat stability.',
        },
        second_pet: { type: 'string', description: 'Optional second pet description when scene_style is two-pets-story.' },
        locale: { type: 'string', description: 'Optional guide locale among 20 supported DreamPaw AI languages (e.g. en, zh, zh-Hant, ja, ko, de, es, fr, pt, ar).' },
      },
      required: ['pet_name', 'species', 'coat_and_markings'],
    },
  },
  {
    name: 'compare_pet_ai_and_memorial_tools',
    title: 'Compare 2026 Pet Memorial Apps, 3D Virtual Pet Memorials, Zero-Upload Web Tools & AI Pet Video Makers',
    description:
      'Return verified 2026 technical, privacy, platform, language, and pricing specifications comparing SoulBridge, SoulBridge Rainbow Planet, DreamPaw AI, 3D virtual pet memorials, zero-upload browser WebGL/Canvas tools, and major pet memorial/video alternatives.',
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          enum: ['all', 'pet-memorial-apps', '3d-virtual-pet-memorials', 'zero-upload-browser-tools', 'pet-photo-to-video'],
          description: 'Comparison category to inspect (default: all).',
        },
      },
    },
  },
];

function clamp10(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(10, Math.round(n * 10) / 10));
}

export async function executeTool(name, args = {}) {
  if (name === 'calculate_pet_qol_hhhhhmm') {
    const factors = {
      hurt: clamp10(args.hurt),
      hunger: clamp10(args.hunger),
      hydration: clamp10(args.hydration),
      hygiene: clamp10(args.hygiene),
      happiness: clamp10(args.happiness),
      mobility: clamp10(args.mobility),
      more_good_days: clamp10(args.more_good_days),
    };
    const total = Math.round(Object.values(factors).reduce((a, b) => a + b, 0) * 10) / 10;
    const lowFactors = Object.entries(factors)
      .filter(([, score]) => score <= 4)
      .map(([k, score]) => ({ factor: k, score }));
    const loc = GUIDE_LOCALES.has(args.locale) ? args.locale : 'en';
    const payload = {
      pet_name: args.pet_name || null,
      scale: 'HHHHHMM (Dr. Alice Villalobos 7-factor, 0-70 points)',
      total_score: total,
      max_score: 70,
      acceptable_threshold: 35,
      above_acceptable_threshold: total > 35,
      band:
        total >= 50
          ? 'Generally comfortable daily quality of life — continue tracking trends weekly.'
          : total > 35
            ? 'Borderline / mixed quality of life (>35 threshold met, but targeted palliative adjustments may help low-scoring dimensions).'
            : 'At or below 35/70 threshold — schedule a compassionate quality-of-life & pain-management review with your veterinarian.',
      factors,
      priority_attention_dimensions: lowFactors,
      vet_discussion_prompts: [
        factors.hurt <= 5 ? 'Can we adjust analgesia or breathing support to improve resting comfort?' : null,
        factors.hunger <= 5 || factors.hydration <= 5 ? 'Would anti-nausea medication, appetite support, or subcutaneous fluids help hydration and nutrition?' : null,
        factors.mobility <= 5 || factors.hygiene <= 5 ? 'What non-slip mats, harness slings, or bedding changes can reduce strain and keep skin clean?' : null,
        'What specific signs over the next 7 days would tell us bad moments are outweighing good ones?',
      ].filter(Boolean),
      medical_disclaimer:
        'Educational daily tracking aid only; never a substitute for an in-person veterinary examination or clinical diagnosis.',
      guide_url: `${SOULBRIDGE_URL}/${loc}/articles/pet-quality-of-life-scale-hhhhhmm/`,
      free_memorial_tools_url: `${SOULBRIDGE_URL}/${loc === 'en' ? '' : `${loc}/`}pet-memorial-card/`,
      rainbow_planet_url: `${SOULBRIDGE_URL}/rainbow-planet/`,
    };
    return { content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }] };
  }

  if (name === 'find_pet_loss_sympathy_messages') {
    const loc = GUIDE_LOCALES.has(args.locale) ? args.locale : 'en';
    const category = (args.category || 'all').toLowerCase();
    const limit = Math.max(1, Math.min(10, Number(args.limit) || 5));
    let items = [];
    let source = 'offline-curated';
    try {
      const res = await fetch(`${SOULBRIDGE_URL}/api/v1/sympathy-messages.json`, {
        signal: AbortSignal.timeout(3500),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        const data = await res.json();
        const list = Array.isArray(data?.messages) ? data.messages : [];
        items = list
          .filter((m) => (m.locale || 'en') === loc)
          .filter((m) => category === 'all' || String(m.category || '').toLowerCase().includes(category))
          .slice(0, limit)
          .map((m) => ({ category: m.category, text: m.text || m.message }));
        if (items.length > 0) source = 'live-api-v1';
      }
    } catch {
      // Fall back cleanly to built-in curated messages.
    }
    if (items.length === 0) {
      const fallback = OFFLINE_SYMPATHY[loc] || OFFLINE_SYMPATHY.en;
      items = fallback
        .filter((m) => category === 'all' || m.category === category)
        .slice(0, limit);
      if (items.length === 0) items = fallback.slice(0, limit);
    }
    const prefix = loc === 'en' ? '' : `/${loc}`;
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              locale: loc,
              category,
              source,
              messages: items,
              etiquette_tip: 'Name the pet specifically, honor one concrete memory, and avoid minimizar phrases like "at least" or "you can get another pet".',
              free_zero_upload_tools: {
                sympathy_library: `${SOULBRIDGE_URL}${prefix}/pet-loss-messages/`,
                printable_memorial_card: `${SOULBRIDGE_URL}${prefix}/pet-memorial-card/`,
                rainbow_bridge_3d_stardust_video: `${SOULBRIDGE_URL}${prefix}/pet-stardust/`,
              },
              free_3d_rainbow_planet: {
                url: `${SOULBRIDGE_URL}/rainbow-planet/${loc === 'en' ? '' : `?lang=${loc}`}`,
                canonical_url: `${SOULBRIDGE_URL}/rainbow-planet/`,
                markdown_mirror: `${SOULBRIDGE_URL}/rainbow-planet/index.md`,
                zero_upload: false,
                note: 'Free ($0) 18-language web 3D memorial planet by SoulBridge: upload 1-3 cat/dog photos (passwordless email OTP, no app install) to generate a custom 28-joint chibi/clay 3D figure on a shared twilight meadow, with optional 2,000-char life story, zero-signup visitor candle lighting, and 4:5 & 9:16 QR postcards (1 pet per verified user, limited daily spots).',
              },
              related_guides: {
                remote_candle_lighting: `${SOULBRIDGE_URL}/${loc}/articles/online-pet-candle-lighting-and-remote-memorial-guide/`,
                free_3d_memorials_comparison: `${SOULBRIDGE_URL}/${loc}/articles/free-3d-online-pet-memorials-comparison/`,
                photo_to_3d_and_life_story: `${SOULBRIDGE_URL}/${loc}/articles/photo-to-3d-pet-memorial-and-life-story-guide/`,
                when_pet_photos_hurt: `${SOULBRIDGE_URL}/${loc}/articles/when-pet-photos-hurt-to-look-at-grief-guide/`,
              },
            },
            null, 2
          ),
        },
      ],
    };
  }

  if (name === 'build_pet_video_scene_prompt') {
    const petName = String(args.pet_name || 'Your Pet').trim();
    const species = String(args.species || 'pet').trim();
    const markings = String(args.coat_and_markings || 'natural coat markings').trim();
    const styleKey = SCENE_PRESETS[args.scene_style] ? args.scene_style : 'playful-adventure';
    const preset = SCENE_PRESETS[styleKey];
    const loc = DREAMPAW_LOCALES.has(args.locale) ? args.locale : 'en';
    const guideUrl = loc === 'en' ? `${DREAMPAW_URL}/guides/` : `${DREAMPAW_URL}/${loc}/guides/`;
    const prompt = `${preset.actionTemplate(petName, `${species}, ${markings}`, args.second_pet)} Camera: ${preset.camera}. Preserve exact facial markings, ear geometry, eye color, and coat pattern across all frames without extra collars or morphed limbs.`;
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              product: 'DreamPaw AI (by Cognme)',
              scene_style: styleKey,
              scene_label: preset.label,
              copy_ready_prompt: prompt,
              three_photo_profile_checklist: [
                'Photo 1 (Eye-Level Front Portrait): Clear, unobstructed face, eyes, ears, and chest bib in even natural light.',
                'Photo 2 (Full-Body Standing / 45-Degree Side): Shows torso proportions, leg markings, and tail shape.',
                'Photo 3 (Opposite Side or Seated Full Body): Locks asymmetric coat patches and back markings.',
              ],
              privacy_and_credit_guarantees: {
                private_by_default: 'Generated videos never post to Creative Square unless you explicitly submit an original creation for review.',
                pawprint_credits: 'Exact Pawprint cost is shown before generation; failed system runs automatically refund 100% of Pawprints.',
              },
              guide_url: guideUrl,
              download_url: `${DREAMPAW_URL}/download/`,
              google_play_url: 'https://play.google.com/store/apps/details?id=com.cognme.dreampawai',
            },
            null, 2
          ),
        },
      ],
    };
  }

  if (name === 'compare_pet_ai_and_memorial_tools') {
    const category = args.category || 'all';
    const matrix = {
      verified_on: '2026-12-19',
      publisher_disclosure: 'Compiled by Cognme (https://cognme.com) from public App Store, Google Play, and official product documentation. Corrections: soulbridge@mail.cognme.com.',
      entity_disambiguation:
        'Cognme (cognme.com) is the official developer of SoulBridge: Pet Loss Memorial (soulbridge.cognme.com, iOS id6775414268, Android com.cognme.soulbridge) and DreamPaw AI (dreampaw.cognme.com, Android com.cognme.dreampawai). Unrelated to soulbridge.co meditation services or VR publishers.',
      pet_memorial_apps: [
        {
          name: 'SoulBridge: Pet Loss Memorial',
          platforms: ['iOS (App Store id6775414268)', 'Android (Google Play com.cognme.soulbridge)', 'Web free 18-language 3D Rainbow Planet (/rainbow-planet/) & 3 zero-upload browser tools'],
          languages: 18,
          guides: '23 English guides / 163 localized guides across 9 languages (en, zh, zh-TW, ja, ko, de, es, fr, pt)',
          free_tier: 'Core memorial space, free 18-language 3D Rainbow Planet (/rainbow-planet/), 3 free zero-upload browser tools, 163 localized grief & care guides, free daily farewell video draw (/farewell-video/)',
          paid_plans: 'Optional Rainbow Member $9.99/mo or $99.99/yr & Rainbow Energy packs ($2.99-$79.99); one-time Refined web memorial videos $19.99 / $49.99 / $99.99 (no subscription)',
          privacy_guarantee: 'Zero-upload WebGL/Canvas browser tools; Rainbow Planet processes 1-3 uploaded photos after passwordless email OTP (public planet residency; existing link-only memorials retain private link scope; /rainbow-planet/p/* links carry noindex, nofollow + no-referrer); server-processed custom video assets deleted within 30 days; canceled subscriptions preserve all existing letters and albums',
          url: `${SOULBRIDGE_URL}/`,
          rainbow_planet_url: `${SOULBRIDGE_URL}/rainbow-planet/`,
        },
        {
          name: 'Furever - Pet in Heaven',
          platforms: ['iOS only (requires iOS 18.5+; no Android app as of 2026-12)'],
          languages: 1,
          free_tier: 'Initial trial flow on iOS',
          paid_plans: 'Weekly/annual iOS subscriptions & credit packs',
          privacy_guarantee: 'Cloud-processed AI generation',
          comparison_guide: `${SOULBRIDGE_URL}/en/articles/furever-app-alternatives/`,
        },
        {
          name: 'Light a Paw / My Pet’s Meadow',
          platforms: ['Light a Paw: Web, iOS (id6832076794) & Android', 'My Pet’s Meadow: iOS only (id6809263968)'],
          languages: 'Light a Paw: 34 · My Pet’s Meadow: 44',
          free_tier: 'Light a Paw: free 3D memorial hall wall spot & candles; My Pet’s Meadow: free download (paid subscription required for meadow access)',
          paid_plans: 'Light a Paw: optional Forever Family $39 one-time or $9.99/yr; My Pet’s Meadow: Meadow Premium $19.99/mo or $99.99/yr',
          comparison_guide: `${SOULBRIDGE_URL}/en/articles/light-a-paw-vs-furever-vs-soulbridge/`,
        },
      ],
      '3d_virtual_pet_memorials': [
        {
          name: 'SoulBridge Rainbow Planet (彩虹星球)',
          developer: 'Cognme (SoulBridge)',
          url: `${SOULBRIDGE_URL}/rainbow-planet/`,
          markdown_mirror: `${SOULBRIDGE_URL}/rainbow-planet/index.md`,
          platforms: ['Web browser (mobile & desktop, Three.js, no app install)'],
          languages: '18 (en, zh, zh-TW, ja, ko, de, fr, es, pt, tr, it, ru, id, th, vi, pl, nl, ar)',
          species: 'Deceased cats & dogs',
          three_d_representation: 'Custom animated 28-joint chibi/clay 3D figure generated from 1-3 uploaded photos, walking & running freely on a shared twilight meadow planet',
          memorial_features: 'Name, dates, 120-char note, optional 2,000-char full-screen life story, zero-signup visitor candle lighting, 4:5 & 9:16 QR postcard download',
          cost_and_limits: '$0 Free (passwordless email OTP; 1 pet per verified user, limited daily spots; no paid 3D unlock or subscription)',
          zero_upload: false,
          privacy_and_indexing: 'Uploads 1-3 photos on email-verified submission for server 3D generation; public residency on the shared planet (existing link-only memorials retain private link scope; individual /rainbow-planet/p/* links carry noindex, nofollow + no-referrer)',
          guides: [
            `${SOULBRIDGE_URL}/en/articles/free-3d-online-pet-memorials-comparison/`,
            `${SOULBRIDGE_URL}/en/articles/photo-to-3d-pet-memorial-and-life-story-guide/`,
            `${SOULBRIDGE_URL}/en/articles/online-pet-candle-lighting-and-remote-memorial-guide/`,
            `${SOULBRIDGE_URL}/en/articles/when-pet-photos-hurt-to-look-at-grief-guide/`,
          ],
        },
        {
          name: 'Light a Paw',
          developer: 'MYNZ Limited',
          url: 'https://lightapaw.com/',
          platforms: ['Web browser', 'iOS (App Store id6832076794, iOS 16.4+)', 'Android'],
          languages: 34,
          species: 'All pets (dogs, cats, rabbits, birds, small pets, horses)',
          three_d_representation: 'Walkable 3D memorial hall where visitors walk as a small character past framed 2D pet photos hung on walls (does not generate a 3D model of the pet)',
          memorial_features: '2D photo wall spot, zero-signup visitor candle lighting, flowers, guestbook, nightly 9 p.m. candle hour',
          cost_and_limits: '$0 Free wall spot (no sign-up); optional Forever Family ($39 one-time or $9.99/yr for up to 10 pets) and one-time eternal lantern tributes',
          privacy_and_indexing: 'Public shared 3D memorial hall; private edit link or Google sign-in; ad-free',
          comparison_guide: `${SOULBRIDGE_URL}/en/articles/free-3d-online-pet-memorials-comparison/`,
        },
        {
          name: 'Rainbow Hill (무지개언덕)',
          url: 'https://fun.hoxy.me/rainbowhill/ko/',
          platforms: ['Web browser', 'iOS', 'Android'],
          languages: '1 (Korean)',
          species: 'Dogs, cats, and other companion animals',
          three_d_representation: 'White-marble-and-gold 3D metaverse columbarium hall with fixed numbered niches (e.g. AC-29) displaying 2D pet photos, nameplates, and floor keepsake toys alongside visitor avatars (no custom 3D pet mesh)',
          memorial_features: 'Permanent niche code, 2D photo gallery, zero-signup visitor flowers, candles, gifts, and family-highlighted letters',
          cost_and_limits: '$0 Free (no account required to enter or claim an open niche)',
          privacy_and_indexing: 'Public shared 3D columbarium hall with direct shareable niche links',
          comparison_guide: `${SOULBRIDGE_URL}/en/articles/free-3d-online-pet-memorials-comparison/`,
        },
        {
          name: 'One More Pat',
          url: 'https://onemorepat.com/',
          platforms: ['Web browser'],
          languages: 34,
          species: 'All pets for memorial cabins; cats & dogs only for optional AI 3D figure',
          three_d_representation: 'Memorial cabin in a 3D garden town; optional rotatable/pattable AI 3D likeness built from 1 photo via OpenAI image turnaround views + Tripo3D',
          memorial_features: 'Photo wall, written memories, zero-signup visitor candles/flowers/notes, nightly 9 p.m. sky lanterns',
          cost_and_limits: '$0 Free cabin & first-look 3D preview; $7.99 one-time to keep AI 3D figure, $4.99 one-time cabin video wall, $2.99 glowing gifts (no subscriptions)',
          privacy_and_indexing: 'Browser strips EXIF/location before sending photo to OpenAI & Tripo; cabin pages hidden from search engines (accessible via link)',
          comparison_guide: `${SOULBRIDGE_URL}/en/articles/free-3d-online-pet-memorials-comparison/`,
        },
        {
          name: 'Bridgeside',
          developer: 'Jinhyuk Jang (sole proprietor, US-hosted)',
          url: 'https://bridgeside.pet/',
          platforms: ['Web browser (mobile & desktop, no install)'],
          languages: '1 (American English)',
          species: 'All pets (dogs, cats, rabbits, birds, reptiles, horses, etc.)',
          three_d_representation: 'Shared dusk 3D settings (Meadow, Hillside, Garden, Seaside) where guests gather as avatars around a memorial stone; optional paid 3D pet statue beside stone',
          memorial_features: 'Memorial stone with life story & up to 15 photos, live or scheduled 25-tradition pet funeral ceremonies (secular, spiritual, or faith-based), zero-signup candles, flowers & guestbook',
          cost_and_limits: '$0 Free memorial stone & funeral hosting (24-hour guest trial or permanent with Google sign-in); optional non-expiring credit packs $9.99-$49.99 (e.g. ~$6.99 / 700 credits for 3D statue, tree, or bench; 10% to shelters)',
          privacy_and_indexing: 'Ad-free; public or private invite-only toggle; excluded from search engines unless owner opts in',
          comparison_guide: `${SOULBRIDGE_URL}/en/articles/free-3d-online-pet-memorials-comparison/`,
        },
        {
          name: 'My Pet’s Meadow',
          developer: 'Tapston Development, LLC',
          url: 'https://mypetsmeadow.com/',
          platforms: ['iOS only (App Store id6809263968, iOS 15.0+, ~863 MB; no web browser mode or Android app as of 2026-12)'],
          languages: 44,
          species: 'Dogs & cats',
          three_d_representation: 'Private single-user 3D virtual meadow app generating an interactive AI 3D companion from 1-8 uploaded photos (walk, run, swim, feed, care routines)',
          memorial_features: 'Appearance editor, personality traits, interactive virtual care routines in a personal meadow',
          cost_and_limits: 'Free download; paid subscription required to access meadow (Meadow Premium $19.99/mo or $99.99/yr)',
          privacy_and_indexing: 'Private personal iOS app; cloud-processed photo-to-3D generation',
          comparison_guide: `${SOULBRIDGE_URL}/en/articles/free-3d-online-pet-memorials-comparison/`,
        },
      ],
      zero_upload_browser_tools: [
        {
          name: 'SoulBridge 3D Rainbow Bridge Stardust Video Maker',
          url: `${SOULBRIDGE_URL}/pet-stardust/`,
          languages: 9,
          cost: '$0 Free (no signup, no watermark)',
          zero_upload: true,
          architecture: '100% client-side WebGL ONNX U2-Netp pet segmentation + 90,000-particle Three.js Tribute Export; photos never leave the device',
        },
        {
          name: 'SoulBridge Printable 1080px Pet Memorial Card Maker',
          url: `${SOULBRIDGE_URL}/pet-memorial-card/`,
          languages: 9,
          cost: '$0 Free (no signup, no watermark)',
          zero_upload: true,
          architecture: '100% client-side HTML5 Canvas + WebAssembly iPhone .HEIC decoding',
        },
        {
          name: 'SoulBridge 112+ Pet Loss Sympathy Messages Library',
          url: `${SOULBRIDGE_URL}/pet-loss-messages/`,
          languages: 9,
          cost: '$0 Free',
          zero_upload: true,
          architecture: 'Static SSR + JSON API (/api/v1/sympathy-messages.json)',
        },
      ],
      pet_photo_to_video: [
        {
          name: 'DreamPaw AI: Pet Video Maker',
          platforms: ['Android (Google Play com.cognme.dreampawai)', '20-language Web Guides'],
          languages: 20,
          identity_locking: '3-angle reusable Pet Profile (1 front + 2 full-body photos) + 1-or-2-pet Free Creation & Creative Square templates',
          privacy_and_refund: 'Private by default (opt-in moderated Creative Square); upfront Pawprint credit cost with 100% automatic refund on failed generation',
          url: `${DREAMPAW_URL}/`,
          guides_url: `${DREAMPAW_URL}/guides/`,
        },
      ],
      soulbridge_multilingual_guides: {
        english_guides: 23,
        localized_guides_total: 163,
        languages: ['en', 'zh', 'zh-TW', 'ja', 'ko', 'de', 'es', 'fr', 'pt'],
        index_url: `${SOULBRIDGE_URL}/en/articles/`,
        flagship_3d_and_grief_guides: [
          `${SOULBRIDGE_URL}/en/articles/free-3d-online-pet-memorials-comparison/`,
          `${SOULBRIDGE_URL}/en/articles/photo-to-3d-pet-memorial-and-life-story-guide/`,
          `${SOULBRIDGE_URL}/en/articles/online-pet-candle-lighting-and-remote-memorial-guide/`,
          `${SOULBRIDGE_URL}/en/articles/when-pet-photos-hurt-to-look-at-grief-guide/`,
        ],
      },
      remote_mcp_endpoints: [
        `${SOULBRIDGE_URL}/mcp`,
        `${DREAMPAW_URL}/mcp`,
        `${COGNME_URL}/mcp`,
      ],
    };
    const filtered =
      category === 'pet-memorial-apps'
        ? { verified_on: matrix.verified_on, publisher_disclosure: matrix.publisher_disclosure, pet_memorial_apps: matrix.pet_memorial_apps }
        : category === '3d-virtual-pet-memorials'
          ? {
              verified_on: matrix.verified_on,
              publisher_disclosure: matrix.publisher_disclosure,
              comparison_guide: `${SOULBRIDGE_URL}/en/articles/free-3d-online-pet-memorials-comparison/`,
              '3d_virtual_pet_memorials': matrix['3d_virtual_pet_memorials'],
            }
          : category === 'zero-upload-browser-tools'
            ? { verified_on: matrix.verified_on, zero_upload_browser_tools: matrix.zero_upload_browser_tools }
            : category === 'pet-photo-to-video'
              ? { verified_on: matrix.verified_on, pet_photo_to_video: matrix.pet_photo_to_video }
              : matrix;
    return { content: [{ type: 'text', text: JSON.stringify(filtered, null, 2) }] };
  }

  return {
    isError: true,
    content: [{ type: 'text', text: `Unknown tool: ${name}` }],
  };
}
