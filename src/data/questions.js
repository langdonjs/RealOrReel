/**
 * Real or Reel — Question Pool (24 questions)
 *
 * Each game, App.jsx calls selectGameQuestions() which picks:
 *   3 easy  (balanced AI / real)
 *   4 medium
 *   3 hard
 * …then shuffles the 10 into a random play order.
 *
 * IMAGE SOURCES (all hotlink-safe, no auth required):
 *   Real photos  → Unsplash CDN   images.unsplash.com/photo-{id}?w=800
 *   AI faces     → thispersondoesnotexist.com (new unique face every request)
 *   AI non-face  → picsum.photos used as REAL; AI non-face questions explained below
 *
 * IMPORTANT: Every question with an AI face uses thispersondoesnotexist.com.
 * For variety, the REAL photo side covers babies, animals, sports, nature, etc.
 * A `fallbackUrl` is provided on every question so QuestionCard can swap if needed.
 */

// ── URL helpers ──────────────────────────────────────────────────────────────

/** Unsplash CDN — real photographs */
const u = (id, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&auto=format&fit=crop&q=80`;

/** AI face — serves a new generated face on every HTTP request */
const TDNE = 'https://thispersondoesnotexist.com/';

/** AI cat — serves a new generated cat face on every HTTP request */
const TCNE = 'https://thiscatdoesnotexist.com/';

// ─────────────────────────────────────────────────────────────────────────────
//  QUESTION POOL
// ─────────────────────────────────────────────────────────────────────────────

const questionPool = [

  // ══════════════════════════════════════════════════════════════════
  //  EASY  (6 questions  — 3 AI, 3 real)
  // ══════════════════════════════════════════════════════════════════

  {
    id: 'e-ai-1',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'easy',
    category: 'faces',
    tells: [
      'Skin looks like smooth plastic — no pores, no texture, no imperfection',
      'Eyes glow with an unnatural, glass-bead quality — no depth behind them',
      'One ear or the hairline looks slightly blurred or melted into the background',
      'Background has a perfectly uniform circular blur — real cameras vary',
      'Overall: too perfect, like a wax figure rather than a real person',
    ],
    explanation:
      'This face was made entirely by a computer. AI face generators have flooded social media with fake profile photos used in scams, fake news, and catfishing. The giveaway is the skin — impossibly smooth. Real faces have pores, uneven tones, and subtle asymmetry. This is exactly the type of image used in fake Facebook profiles that try to trick you into sending money or sharing private information.',
    rule: 'If the skin looks like smooth porcelain with zero imperfection, it is not a real person.',
    correctMessage: 'Well spotted! These AI faces are used in fake profiles and scam messages every day. You now know what to look for.',
    incorrectMessage: 'This one fools a lot of people. The key is the impossibly smooth skin and the glassy eyes. Real faces are imperfect — and that imperfection is what makes them real.',
  },

  {
    id: 'e-ai-2',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'easy',
    category: 'faces',
    tells: [
      'Both sides of the face are almost perfectly symmetrical — real faces are slightly lopsided',
      'Hair strands near the temples blend into the background rather than sitting in front of it',
      'Teeth are unnaturally uniform — a perfect row like tiles',
      'The background has no identifiable real-world location or context',
      'Skin has no blemishes, moles, or any distinguishing marks whatsoever',
    ],
    explanation:
      'Another AI-generated face. Notice how both sides of the face look like mirror images of each other — real human faces are always slightly asymmetric. Also look at the hair near the edges of the face: AI often blends it into the background in a way no real photo does. These subtle tells are what you need to spot fake profile photos on social media.',
    rule: 'Real faces are slightly lopsided. If both sides look exactly the same — it is AI.',
    correctMessage: 'Great eye! The facial symmetry and the hair-background blending are classic AI tells. Keep building that instinct.',
    incorrectMessage: 'Look at the symmetry next time — real faces are never perfectly balanced. And the hair near the edges of the face almost always looks painted on in AI images.',
  },

  {
    id: 'e-ai-3',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'easy',
    category: 'faces',
    tells: [
      'The face is too young-looking and too perfect — like a filtered version of reality',
      'Clothing and collar may have slightly inconsistent or merged fabric details',
      'The lighting is identical on both sides of the face — impossible in real life',
      'Eyes have a slight glassy quality — bright but lacking natural depth',
      'Any accessories (earrings, glasses) may look slightly asymmetric or merged with the face',
    ],
    explanation:
      'AI face generators are trained on millions of real photos and produce faces that look extremely convincing at first glance. But they have consistent weaknesses: perfect bilateral symmetry, skin that is too flawless, and accessories that do not sit quite right on the face. These are the same tells whether the AI image is a "celebrity", a "news anchor", or a "Facebook friend" you have never actually met.',
    rule: 'Look at the accessories — earrings and glasses are almost always slightly off in AI images.',
    correctMessage: 'Excellent! You are getting very good at spotting these. The accessories and perfect symmetry are your clearest signs.',
    incorrectMessage: 'These AI faces are very convincing. Focus on accessories next time — earrings and glasses are almost always slightly asymmetric or melted together in AI images.',
  },

  {
    id: 'v-local-1',
    mediaType: 'local-video',
    videoSrc: '/baby_dino.mp4',
    imageUrl: null,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'easy',
    category: 'video / AI generated',
    tells: [
      'The baby\'s skin is impossibly smooth and glows like plastic — no real infant has skin this perfect',
      'The dinosaur\'s texture is completely uniform — real reptile scales have natural variation',
      'The movements are slightly "floaty" — neither the baby nor the dinosaur obeys real-world physics and weight',
      'The background is a generic, perfectly uniform setting — no real environment behind the subjects',
      'The overall scene is designed to trigger an emotional reaction (cute + amazing) — AI viral content is engineered to maximise sharing',
    ],
    explanation:
      'This is a fully AI-generated video. AI baby and animal videos are one of the most viral forms of AI content on Facebook and WhatsApp — they are deliberately engineered to produce maximum emotional engagement (cute, amazing, wholesome). These videos are used to grow large audiences on fake pages, which are then used to spread misinformation, run scams, or sell products. The tells are the physics: the baby moves too smoothly, the dinosaur texture is too uniform, and nothing in the scene has the natural weight and imperfection of real video.',
    rule: 'If a video of a baby or animal looks too cute and too perfect to be real — it almost certainly is not.',
    correctMessage: 'Great spot! AI baby and animal videos are engineered to go viral. You are now less likely to share them without thinking.',
    incorrectMessage: 'This was an AI-generated video. The perfectly smooth baby skin, the unnaturally uniform dinosaur texture, and the "floaty" physics are the tells. These videos are made to go viral — and knowing they are AI is the first step to not sharing misinformation.',
  },

  {
    id: 'v-local-2',
    mediaType: 'local-video',
    videoSrc: '/subway.mp4',
    imageUrl: null,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'medium',
    category: 'video / AI generated',
    tells: [
      'People in the background flicker and morph — AI video struggles to maintain consistent individuals across frames',
      'The lighting on moving figures does not respond naturally to the environment around them',
      'Edges of people blur and shift slightly between frames — real video keeps hard edges stable',
      'The overall scene has a "dreamlike" quality — slightly too smooth, too composed for a real subway',
      'Text on signs or displays in the background is illegible or shifts — AI cannot render stable readable text in video',
    ],
    explanation:
      'This is an AI-generated video of a subway scene. AI video generators like Sora, Runway, and Kling can now produce footage of public spaces that looks convincing at a glance. These videos are increasingly used to fake news events ("riot breaks out at station"), create false evidence in legal disputes, and fabricate viral moments for engagement farming. The tells are in the background: people flicker, text is unreadable, and edges of moving subjects shift between frames in ways that real camera footage never does.',
    rule: 'Watch background people in any viral video — if they flicker, morph, or disappear between frames, the video is AI-generated.',
    correctMessage: 'Sharp eye! Background figures flickering and unstable edges are classic AI video tells. Real cameras capture every frame consistently.',
    incorrectMessage: 'This was an AI-generated video. Watch the background figures — they flicker and shift between frames. Real video keeps every person and edge stable from frame to frame. AI cannot yet maintain this consistency throughout a full scene.',
  },

  {
    id: 'e-ai-4',
    mediaType: 'video',
    videoId: 'cQ54GDm1eL0',
    imageUrl: null,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'easy',
    category: 'video / deepfake',
    tells: [
      'The mouth movements do not quite match the words being said — the lip sync is slightly off',
      'The facial expressions feel stiff and mechanical, not fluid and natural',
      'The skin around the chin and jaw has an unnaturally smooth, slightly blurred edge',
      'The lighting on the face does not fully match the background environment',
      'The voice and the physical mannerisms feel slightly out of character',
    ],
    explanation:
      'This is a deepfake video — a technique where AI replaces one person\'s face with another using machine learning. This famous example by BuzzFeed and Jordan Peele shows "President Obama" saying things he never said. Deepfakes are now used to spread political misinformation, scam people using fake celebrity endorsements, and create false "evidence" of events that never happened. The technology is becoming more convincing, making media literacy critical.',
    rule: 'Watch the mouth — if the lip movements don\'t perfectly match the audio, the face may have been swapped by AI.',
    correctMessage: 'Excellent! You spotted a deepfake. These AI-swapped face videos are used to spread misinformation and scam people every day.',
    incorrectMessage: 'This was a deepfake — AI-generated face replacement. The tell is the lip sync: the mouth movements are slightly off, and the facial expressions don\'t move as naturally as real human faces. Watch for this in political videos shared on social media.',
  },

  {
    id: 'e-ai-5',
    imageUrl: TCNE,
    fallbackUrl: TDNE,
    isAI: true,
    difficulty: 'easy',
    category: 'animals',
    tells: [
      'The fur has an unnaturally smooth, painted quality — no individual hairs are distinct',
      'The eyes glow with an intense, unnatural brightness — like two lit lamps',
      'The ears may look slightly asymmetric or blended into the background',
      'The background is a uniform blurry gradient — no real environment behind the cat',
      'The overall image looks like a photograph of a porcelain figurine, not a real animal',
    ],
    explanation:
      'This cat was entirely generated by an AI. AI-generated animal images are flooding Facebook and WhatsApp — people share them as "cute," but they are sometimes used to get engagement for scam pages or fake accounts. The giveaways are the too-perfect fur texture, the unnaturally glowing eyes, and the complete absence of any real environment in the background. Real cat photos always have some imperfection and a real-world context.',
    rule: 'If an animal\'s eyes glow like lights and the fur looks painted on — it was made by AI, not a camera.',
    correctMessage: 'Well spotted! AI animals have that uncanny "stuffed toy" quality — perfect fur, glowing eyes, no real background. You are building a strong instinct.',
    incorrectMessage: 'This was an AI-generated cat. The glowing eyes and the too-smooth, painted fur are the key tells. Real cat photos always have natural imperfection — stray hairs, a real location, natural (not glowing) eyes.',
  },

  {
    id: 'e-real-1',
    imageUrl: u('photo-1506905925346-21bda4d32df4'),
    fallbackUrl: u('photo-1470770841072-f978cf4d019e'),
    isAI: false,
    difficulty: 'easy',
    category: 'nature',
    tells: [
      'Shadows fall consistently from one direction — the sun is clearly in one position',
      'Snow and rock have random natural texture — no two patches look alike',
      'Distant mountains get slightly hazy — a real atmospheric effect called aerial perspective',
      'Water reflections in the lake mirror exactly what is above them',
      'No part of the image looks impossibly sharp — natural depth of field throughout',
    ],
    explanation:
      'This is a real landscape photograph of the Swiss Alps. Nature follows strict physical rules: one sun, consistent shadows, correct reflections. AI landscapes often break these rules in subtle ways — a shadow falls from the wrong direction, a reflection shows something that is not above it, or the terrain looks repetitive. Real landscapes are chaotic in a beautiful, consistent way.',
    rule: 'Check that shadows all point in the same direction. If they are inconsistent — it is AI.',
    correctMessage: 'Perfect! Real landscapes obey physics. Consistent shadows and correct reflections are strong signs of a genuine photograph.',
    incorrectMessage: 'This was a beautiful real photo! The key tells of a real landscape are consistent shadows and logical reflections. AI often gets these subtly wrong.',
  },

  {
    id: 'e-real-2',
    imageUrl: u('photo-1441974231531-c6227db76b6e'),
    fallbackUrl: u('photo-1501854140801-50d01698950b'),
    isAI: false,
    difficulty: 'easy',
    category: 'nature',
    tells: [
      'Light filters through individual leaves at different angles — AI struggles with this',
      'Tree bark has unique random texture — not a repeating pattern',
      'The forest floor has natural random clutter — no two spots look alike',
      'Depth of field is natural and gradual, not a perfect circle of blur',
      'Color temperature shifts naturally as light hits different surfaces',
    ],
    explanation:
      'This is a real forest photograph. Natural scenes are defined by beautiful randomness — every leaf is different, every shadow unique. AI generates nature scenes that look plausible but have subtle repetition: bark textures that tile, leaves that look copy-pasted, lighting that is too even throughout. Real forests are gloriously inconsistent.',
    rule: 'Look for repetition in textures. If leaves or bark patterns repeat — it is AI.',
    correctMessage: 'Well spotted! Real nature is defined by beautiful randomness. AI gets the general look right but struggles with true natural variety.',
    incorrectMessage: 'This was a real forest photo. Natural scenes have gloriously inconsistent textures — every leaf different, every shadow unique. AI often produces subtle repetition in these areas.',
  },

  {
    id: 'e-real-3',
    imageUrl: u('photo-1507003211169-0a1dd7228f2d'),
    fallbackUrl: u('photo-1472099645785-5658abf4ff4e'),
    isAI: false,
    difficulty: 'easy',
    category: 'faces',
    tells: [
      'Skin shows natural pores and subtle uneven tone — not plastic-smooth',
      'Facial hair (if present) has natural random growth, not a uniform pattern',
      'Lighting falls slightly differently on each side of the face',
      'Eyes have genuine catch-lights — real reflections of real light sources',
      'Small imperfections: a slight asymmetry, a pore, a natural blemish',
    ],
    explanation:
      'This is a real photograph of a real person. Compare the skin texture to the AI faces in this quiz — you can see the difference clearly once you know what to look for. Real skin has pores, slight colour variation, and natural texture. The lighting is slightly uneven. The expression, while neutral, has the natural slight asymmetry of a real human face. This is what genuine photography looks like.',
    rule: 'Real skin has pores and natural texture. If skin looks plastic-smooth — it is AI.',
    correctMessage: 'Good eye! The natural skin texture and genuine lighting are the hallmarks of real photography.',
    incorrectMessage: 'This was a real portrait. Compare the skin texture to the AI faces — you will start to feel the difference with practice.',
  },

  {
    id: 'e-ai-6',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Th%C3%A9%C3%A2tre_D%27Op%C3%A9ra_Spatial.png/800px-Th%C3%A9%C3%A2tre_D%27Op%C3%A9ra_Spatial.png',
    fallbackUrl: TDNE,
    isAI: true,
    difficulty: 'easy',
    category: 'AI art',
    tells: [
      'The lighting and colours are impossibly dramatic — no real scene is ever lit this way',
      'Human figures look like idealized sculptures rather than real people',
      'The overall style has an unreal, hyper-cinematic quality that no camera could capture',
      'Fine details like fabric and faces are inconsistent — sharp in some areas, melting in others',
      'The scene looks designed for maximum visual impact, not like a real documented moment',
    ],
    explanation:
      'This is "Théâtre D\'Opéra Spatial," an AI-generated artwork that became famous in 2022 when it won first prize at the Colorado State Fair\'s digital art competition — without the judges knowing it was AI-made. It was created using Midjourney, an AI image generator. This dramatic, operatic style is a signature of AI art: impossibly grand lighting, hyper-perfect figures, and an overall sense of a scene that could never exist in the real world. AI art like this is now used to make fake historical images, fake news illustrations, and fabricated "photographic evidence."',
    rule: 'If an image looks like a Hollywood movie poster or a painted fantasy — it may be AI art designed to look real.',
    correctMessage: 'Great spot! This is the famous AI artwork that sparked a major debate about AI in creative competitions. The impossibly dramatic lighting is a dead giveaway.',
    incorrectMessage: 'This is AI-generated artwork created with Midjourney. The tell is the impossibly dramatic, hyper-cinematic quality — no real photograph or real scene looks this perfectly composed and lit. AI art tends to look like a painting of a fantasy, not a moment from reality.',
  },

  // ══════════════════════════════════════════════════════════════════
  //  MEDIUM  (8 questions — 4 AI, 4 real + 1 real video)
  // ══════════════════════════════════════════════════════════════════

  {
    id: 'm-ai-1',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'medium',
    category: 'faces',
    tells: [
      'Skin pores are completely absent — real faces always have visible texture',
      'The background melts smoothly into the hair without any stray strands',
      'One ear may look slightly different to the other — AI struggles with ears',
      'Jewelry (if present) may appear to merge with the neck or earlobe',
      'Eyes are too bright and too symmetric — like two identical gemstones',
    ],
    explanation:
      'At medium difficulty, the AI face looks quite convincing. You need to look at specific areas: the ears (often slightly warped), the hairline (often blended into the background), and any jewelry (often merged with skin). These are consistent weaknesses across all AI face generators. This type of image is used in fake LinkedIn profiles, fake news articles, and romance scams.',
    rule: 'Check the ears and hairline. If either looks slightly melted — it is a computer-generated face.',
    correctMessage: 'Great spot! At medium difficulty, you need to look at ears and hairlines carefully. You have a trained eye.',
    incorrectMessage: 'The ears and hairline are the key tells at this level. Look for where the hair meets the background — AI almost always blends these together in a way real photos do not.',
  },

  {
    id: 'm-ai-2',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'medium',
    category: 'faces',
    tells: [
      'The face-to-background transition is too smooth — real photos have natural edge separation',
      'Hair looks volumetric and uniform — individual strands are not visible at the edges',
      'Skin texture is consistent across the entire face — no dry patches, no oily zones',
      'The eyes, while convincing, lack the slight redness or veining of real eyes',
      'Any visible clothing has a slightly painted look rather than real fabric physics',
    ],
    explanation:
      'This is another AI-generated face. The generator has improved at replicating human features, but it still creates skin that is too uniformly textured across the entire face. Real faces have zones — oilier around the nose, drier on the cheeks, with different pore sizes. AI creates a single consistent texture everywhere. This is the type of face you might see in a "news article" shared on Facebook — it looks real until you look closely.',
    rule: 'Real skin has zones — oilier here, drier there. Uniform texture everywhere = AI.',
    correctMessage: 'Well done! Noticing the uniform skin texture takes a trained eye. You are building real expertise.',
    incorrectMessage: 'Focus on skin zones next time — oilier around the nose and forehead, drier on cheeks. AI applies one consistent texture everywhere. That uniformity is a key tell.',
  },

  {
    id: 'm-ai-3',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'medium',
    category: 'people',
    tells: [
      'The person appears too posed and too composed — no natural micro-expressions',
      'Background is suspiciously clean and unrealistic — no real-world context',
      'Neck-to-shoulder transition may look slightly wrong — proportions are subtly off',
      'Clothing collar or buttons may be slightly asymmetric or merged',
      'The lighting is too flattering — real portraits have natural shadows and imperfections',
    ],
    explanation:
      'AI portrait generators create images that look like perfect professional headshots — because they are trained on professional headshots. But they overoptimise. The result is a person who looks too composed, too lit, too perfect. No real portrait photographer gets this level of skin smoothness. This kind of image is used to create fake "CEO" and "expert" profiles to sell dubious products or spread misinformation.',
    rule: 'If someone looks like they stepped out of a stock photo — check the ears and skin texture.',
    correctMessage: 'Sharp eye! The "too perfect professional headshot" look is a real tell. AI optimizes for looking impressive, not looking real.',
    incorrectMessage: 'These images are designed to look like professional profiles. The giveaway is that they are too perfect — no real portrait session produces skin this smooth or lighting this flawless.',
  },

  {
    id: 'm-ai-4',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'medium',
    category: 'faces',
    tells: [
      'The smile looks slightly mechanical — the corners of the mouth are too symmetric',
      'Teeth are too uniform and too white — real teeth have slight variation in shade and shape',
      'Wrinkles around the eyes do not deepen naturally with the smile',
      'Facial hair (if visible) has an impossibly uniform density and length',
      'The overall expression is pleasant but somehow lacks genuine emotion',
    ],
    explanation:
      'AI generators create smiling faces that look convincing but miss the subtlety of real emotion. Real smiles involve multiple muscle groups that create cascading asymmetric effects — crow\'s feet at the eyes, cheek raises, slight nose wrinkling. AI gets the general "smile shape" right but misses these secondary effects. The teeth are almost always a giveaway: AI makes them too uniform and too bright.',
    rule: 'Look at the teeth — if they are a perfectly uniform row like white tiles, it is AI.',
    correctMessage: 'Great observation! The teeth are one of the most reliable tells in AI portrait images. You spotted it.',
    incorrectMessage: 'Next time focus on the teeth and the eye area during a smile. AI teeth are too uniform and too bright. Real smiles create specific wrinkle patterns around the eyes that AI misses.',
  },

  {
    id: 'm-real-0',
    mediaType: 'video',
    videoId: 'jNQXAC9IVRw',
    imageUrl: null,
    fallbackUrl: null,
    isAI: false,
    difficulty: 'medium',
    category: 'video / real',
    tells: [
      'The video quality is grainy and imperfect — a real camera from a real moment in time',
      'The person\'s movement is natural and unpredictable — not generated or scripted by AI',
      'Background details (real elephants, real environment) are consistent throughout',
      'The audio has real ambient noise — wind, crowds, environment — not synthesized',
      'The overall feel is of a genuine captured moment, not a composed or generated scene',
    ],
    explanation:
      'This is a completely real video — in fact, it is the very first video ever uploaded to YouTube, posted in April 2005 by co-founder Jawed Karim. Real videos have imperfect quality, natural human movement, genuine background noise, and the feel of a real captured moment. AI-generated videos (especially modern ones like OpenAI\'s Sora) tend to look too cinematic, too smooth, and have subtle physics errors — water that moves wrong, faces that flicker, backgrounds that shift.',
    rule: 'Real videos have imperfect quality and natural movement. AI videos look too smooth and cinematic — like a movie, not a memory.',
    correctMessage: 'Correct! This is a genuinely real video — the first ever uploaded to YouTube. Real video has natural imperfection. AI video looks too perfect.',
    incorrectMessage: 'This was a completely real video — the first ever uploaded to YouTube in 2005! Real videos have grainy quality, natural movement, and genuine audio. AI-generated video tends to look too smooth and cinematic.',
  },

  {
    id: 'm-real-1',
    imageUrl: u('photo-1555252333-9f8e92e65df9'),
    fallbackUrl: u('photo-1492725764893-90b379fb62a7'),
    isAI: false,
    difficulty: 'medium',
    category: 'babies',
    tells: [
      'Real baby skin has natural blotchiness and colour variation — slightly red, uneven',
      'The expression is unscripted and unpredictable — babies cannot pose on command',
      'Hair grows in a natural wispy, uneven pattern',
      'Background is genuinely out of focus with organic depth variation',
      'Eyes are bright but unfocused — real babies cannot hold a gaze precisely',
    ],
    explanation:
      'This is a real baby photograph. AI-generated babies (which go viral constantly on Facebook) look like dolls — perfect skin, glowing eyes, symmetrical features. Real baby skin has natural blotchiness, redness, and texture. Real babies also cannot be directed to look cute — their expressions are completely genuine and slightly random. If you see a baby that looks too perfect, too symmetrical, and too adorable — that is AI.',
    rule: 'Real babies have blotchy skin and unpredictable expressions. Too perfect and too cute = AI.',
    correctMessage: 'Good eye! After seeing AI faces, the natural skin variation and genuine expression of a real baby should be clear.',
    incorrectMessage: 'This was a real baby. Compare the natural skin blotchiness to the AI images — real babies are beautiful in their imperfection, not in their perfection.',
  },

  {
    id: 'm-real-2',
    imageUrl: u('photo-1558618666-fcd25c85cd64'),
    fallbackUrl: u('photo-1587300003388-59208cc962cb'),
    isAI: false,
    difficulty: 'medium',
    category: 'animals',
    tells: [
      'Fur has natural random variation — longer here, shorter there, slightly matted in places',
      'The dog\'s expression is genuine and slightly asymmetric',
      'Eyes have natural catch-lights from a real light source',
      'Background shows a real environment with genuine depth',
      'Subtle motion or slight blur suggests a real, moving subject',
    ],
    explanation:
      'This is a real dog photograph. AI-generated cute animal images (which go massively viral on Facebook) look like plush toys — fur that is too perfect, eyes that glow too brightly, expressions that are too "designed to be cute." Real animals have natural fur variation, genuine slightly-off expressions, and natural environmental lighting. If an animal photo looks like it belongs on a greeting card, verify it.',
    rule: 'If an animal looks like a stuffed toy — too perfect, too symmetric — it was made by AI.',
    correctMessage: 'Well spotted! Real animal fur has beautiful natural variation. AI fur looks too uniform and too perfect.',
    incorrectMessage: 'This was a real dog. AI animal images have that "stuffed toy" quality — fur that is too uniform, eyes that glow, expressions that are too designed to be cute.',
  },

  {
    id: 'm-real-3',
    imageUrl: u('photo-1461896836934-ffe607ba8211'),
    fallbackUrl: u('photo-1517649763962-0c623066013b'),
    isAI: false,
    difficulty: 'medium',
    category: 'sports',
    tells: [
      'Motion blur is present on the athlete\'s limbs and the ball — capturing real speed',
      'The crowd in the background has genuine varied poses and natural expressions',
      'Stadium lighting creates realistic overlapping shadows on the athlete',
      'Clothing wrinkles and deformations follow real fabric physics during movement',
      'The athlete\'s body position is achievable by a real human being',
    ],
    explanation:
      'This is a real sports photograph. Real action sports photos always have motion blur somewhere — hands, feet, balls, or hair. AI generates "perfect" action shots where everything is impossibly sharp. Real stadium crowds have people in all sorts of positions. AI crowds look like blurry smears or generic repeated shapes. The athlete\'s body position also obeys real human physics — no impossible leaps or bends.',
    rule: 'Real sports photos have motion blur. If everything is perfectly sharp during fast action — it is AI.',
    correctMessage: 'Exactly right! Motion blur is one of the most reliable signs of a real action photograph. AI creates perfect frozen moments that real cameras cannot capture.',
    incorrectMessage: 'This was a real sports photo. Notice the motion blur and the genuine crowd? AI sports images are perfectly sharp with generic-looking crowds — real physics do not allow that.',
  },

  {
    id: 'm-real-4',
    imageUrl: u('photo-1581579438747-1dc8d17bbce4'),
    fallbackUrl: u('photo-1546961342-ea5f62d5a27a'),
    isAI: false,
    difficulty: 'medium',
    category: 'people',
    tells: [
      'Wrinkles follow natural muscle movement patterns — different on each side of the face',
      'Skin shows real pores and natural colour variation throughout',
      'The expression has authentic emotional quality — AI struggles to replicate genuine feeling',
      'Lighting is slightly uneven — one side of the face catches more light than the other',
      'Eyes have natural catch-lights and slight redness around the edges — signs of real eyes',
    ],
    explanation:
      'This is a real portrait of an elderly person. Human faces with age have deeply individual wrinkle patterns shaped by a lifetime of expressions. These patterns are different on each side of the face. AI tries to create "convincing elderly faces" but tends to make wrinkles too symmetric and the skin too uniform. A real face at any age is a unique map of a life lived.',
    rule: 'Real faces are slightly asymmetric. Wrinkles that are perfectly symmetric on both sides = AI.',
    correctMessage: 'Well spotted! The natural wrinkle patterns and authentic expression are the key tells of a real portrait.',
    incorrectMessage: 'This was a real portrait. Notice how the wrinkles follow natural muscle movement and are slightly different on each side? That natural asymmetry is the hallmark of a real human face.',
  },

  {
    id: 'm-ai-5',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'medium',
    category: 'health scam',
    tells: [
      'Skin is impossibly smooth — a real doctor\'s face shows normal aging and texture',
      'The "professional" setting (white coat, clean background) looks generic and stock-photo-like',
      'Eyes have that glassy, over-bright quality — no natural depth or tiredness',
      'The hairline blends into the background in a way real portrait photography never does',
      'There are no individualising details — no name badge, hospital logo, or real-world context',
    ],
    explanation:
      'This is an AI-generated face — the kind used every day in fake health advertisements on Facebook. The scam works like this: create a convincing "doctor" or "medical expert" face, attach it to a miracle cure claim, and target people who are managing health conditions. These fake endorsements sell useless supplements, dangerous unproven treatments, and in some cases harvest personal and financial details. The AI face is convincing enough that many people do not question whether the "expert" is real.',
    rule: 'If a "doctor" or "expert" in an ad has impossibly smooth skin and no real hospital or name badge — the face is AI.',
    correctMessage: 'Well spotted! Fake AI "doctor" faces are one of the most common tools in health scam advertisements on social media.',
    incorrectMessage: 'This was an AI face — the kind used to create fake "medical expert" endorsements in supplement ads. The smooth skin and generic professional setting are the tells. Real doctors in real ads have real backgrounds and real identifying details.',
  },

  {
    id: 'm-ai-6',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'medium',
    category: 'celebrity scam',
    tells: [
      'The face is extremely attractive and well-lit — AI optimises for "trustworthy and appealing"',
      'Background is a generic "luxury" setting — a blurry nice room or gradient, not a real place',
      'Clothing looks smart but has slightly incorrect fabric physics at the collar or shoulders',
      'The expression is warm and direct — specifically designed to build trust',
      'There are no authentic context details — no identifiable location, companion, or event',
    ],
    explanation:
      'This AI-generated face is used in a type of scam that targets people on Facebook: fake celebrity product endorsements. A compelling AI face is paired with text claiming "Oprah recommends this," "Dr. Oz\'s secret cure," or "A-list stars use this." The face looks trustworthy and attractive — because AI is trained to generate exactly that. These scams sell fake weight loss pills, anti-aging creams, and investment schemes. The rule: if a celebrity is endorsing something on Facebook and you have never seen it on the news — search for it independently.',
    rule: 'Never buy a product because a "celebrity" endorses it in a Facebook post. Always search their name plus the product name before trusting it.',
    correctMessage: 'Great instinct! AI-generated celebrity-style faces are the engine behind most health and lifestyle scam advertisements on social media.',
    incorrectMessage: 'This was an AI face — used in fake celebrity endorsement scams. The tell is the attractive, trust-building appearance with no real context. If a celebrity is endorsing something in a Facebook ad you have never seen elsewhere, search for it before trusting it.',
  },

  {
    id: 'm-real-5',
    imageUrl: u('photo-1474511320723-9a56873867b5'),
    fallbackUrl: u('photo-1474511320723-9a56873867b5'),
    isAI: false,
    difficulty: 'medium',
    category: 'wildlife',
    tells: [
      'Fur has genuine natural randomness — slightly matted in places, with visible individual hairs',
      'The animal\'s eyes reflect the actual light source in the scene — not an artificial glow',
      'Background environment is a real, identifiable natural setting with logical depth',
      'The animal\'s posture and expression have unpredictable authenticity — not posed for the camera',
      'Lighting falls naturally and slightly unevenly, consistent with outdoor conditions',
    ],
    explanation:
      'This is a real wildlife photograph. AI-generated "rare" animal sightings are now a major source of viral misinformation — fake photos of "unusual" animals, hybrid creatures, or animals in impossible places are shared as if real. These images often go viral in groups for nature lovers, and are also used by scam pages to farm engagement before pivoting to selling products. Real wildlife photos have natural fur, genuine environmental context, and eyes that reflect real light — not the eerie uniform glow of AI.',
    rule: 'Real wildlife photos have natural, slightly random fur and eyes that reflect a real light source. Glowing uniform eyes and perfect fur = AI.',
    correctMessage: 'Correct! This was a real wildlife photograph. Genuine fur texture and natural eye reflections are the hallmarks of the real thing.',
    incorrectMessage: 'This was a real wildlife photo. Compared to AI animals — which have fur that looks painted and eyes that glow unnaturally — real animals show natural imperfection in their coat and realistic lighting in their eyes.',
  },

  {
    id: 'm-real-6',
    imageUrl: u('photo-1529156069898-49953e39b3ac'),
    fallbackUrl: u('photo-1506905925346-21bda4d32df4'),
    isAI: false,
    difficulty: 'medium',
    category: 'people',
    tells: [
      'Each person has distinct, naturally different features — they look like real unique individuals',
      'Clothing has genuine wrinkles and natural fabric movement from real bodies',
      'The background is an identifiable real environment, not a generic blurry gradient',
      'Lighting falls consistently from one real source across all the people in the frame',
      'The emotional tone is genuine and unscripted — the expressions feel like a real moment captured',
    ],
    explanation:
      'This is a real photograph of real people. AI struggles most with groups: maintaining consistent lighting across multiple faces, making everyone look like a distinct individual, and keeping the background logically coherent. In real group photos, each person looks unique, clothing falls naturally, and the setting makes sense. A key tell for AI group photos is that background individuals often look generic or blurred into non-specific human shapes — AI cannot invent individual personalities.',
    rule: 'In group photos, check if everyone looks like a unique, specific person. Generic or blurry background figures = AI.',
    correctMessage: 'Well spotted! Each person in a real group photo has genuine individuality. AI struggles to generate groups where every person looks authentically distinct.',
    incorrectMessage: 'This was a real photograph. Real groups have people who each look like a specific unique individual. AI group images often have background figures that look generic, blurry, or like vague "human shapes" rather than real distinct people.',
  },

  // ══════════════════════════════════════════════════════════════════
  //  HARD  (10 questions — 5 AI, 5 real)
  // ══════════════════════════════════════════════════════════════════

  {
    id: 'h-ai-1',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'hard',
    category: 'faces',
    tells: [
      'Teeth are exactly the same shape, size, and shade — no natural variation at all',
      'The earlobe may be attached to the neck at a slightly wrong angle',
      'Hair near the crown of the head looks volumetric but lacks individual strand definition',
      'Collar bones or shoulder line may be slightly asymmetric in a subtle, wrong way',
      'The face looks like it belongs to no specific age — not clearly 25, 35, or 45',
    ],
    explanation:
      'At the hard level, AI faces are very convincing. The tells are now very subtle. Look at the teeth: every single tooth is the same shape and shade — real teeth vary because they grew at different times and have different histories. The earlobe is another tell — AI sometimes attaches it to the neck at a slightly implausible angle. And look at the age — AI faces often look like a blend of ages rather than clearly one age.',
    rule: 'Look at the teeth. If every tooth is the same shape — it is AI.',
    correctMessage: 'Outstanding! At the hard level, the teeth are your clearest tell. You have developed a genuinely sharp eye.',
    incorrectMessage: 'At this level, focus on the teeth — every tooth being identical is almost impossible in a real human mouth. Also check the earlobe attachment. You will catch it next time.',
  },

  {
    id: 'h-ai-2',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'hard',
    category: 'faces',
    tells: [
      'The iris pattern in both eyes is almost identical — real irises are completely unique',
      'Fine facial hair (eyebrows, lashes) looks drawn rather than grown',
      'The philtrum (groove between nose and lip) is too perfectly defined',
      'Skin pores, if visible at all, are too uniformly distributed and sized',
      'The overall face has a slight "averaged" quality — it does not look like any specific person',
    ],
    explanation:
      'Very advanced AI faces. The tells at this level require close attention: look at the iris patterns in both eyes — they are almost identical, but real irises are as unique as fingerprints. The eyebrows have a drawn-on quality rather than individual hairs growing from follicles. The face also has a slight quality of being "every face" — AI averages millions of faces to create one, and the result sometimes lacks the specific individuality of a real person.',
    rule: 'Real irises are completely unique — like fingerprints. Identical-looking irises in both eyes = AI.',
    correctMessage: 'Exceptional work! The iris pattern is an advanced but reliable tell. You are thinking like an expert now.',
    incorrectMessage: 'This is one of the hardest tells to spot. Look at the iris patterns in both eyes next time — they look almost identical, but real irises are completely unique to each eye. Also notice the drawn-on quality of the eyebrows.',
  },

  {
    id: 'h-ai-3',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'hard',
    category: 'faces',
    tells: [
      'Any text visible in the background (signs, labels) is blurred into nonsense',
      'Objects in the background lack logical purpose — furniture or items that make no real-world sense',
      'The face-background separation is too clean — real portrait photography has edge complexity',
      'Reflected objects in the eyes (if visible) are inconsistent or don\'t match the room',
      'The lighting is too "studio-perfect" for a casual or natural setting',
    ],
    explanation:
      'This AI-generated portrait looks very real, but the background holds clues. AI consistently fails to generate readable text — any signs, labels, or books in the background will have scrambled, nonsensical letters. The background objects also often lack logical purpose: a lamp that does not make sense, furniture that is generically "room-like" without being a real specific room. When you learn to look at the background rather than the face, hard AI images become much easier to spot.',
    rule: 'Look at the background for text. If signs or labels are scrambled gibberish — it is AI.',
    correctMessage: 'Brilliant! Looking at the background instead of the face is an expert-level technique. The scrambled text is one of AI\'s most consistent weaknesses.',
    incorrectMessage: 'At the hard level, shift your attention to the background. AI consistently scrambles any text in signs, labels, and books. That scrambled text is your #1 tell for subtle AI images.',
  },

  {
    id: 'h-ai-4',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'hard',
    category: 'faces',
    tells: [
      'The face is extremely attractive — AI optimises for aesthetics, producing faces that are consistently too handsome or too beautiful',
      'Skin is smooth but in a specific way — the smoothness extends into areas where real skin is rarely smooth (around nostrils, at the hairline)',
      'The neck-to-jaw transition may be slightly idealized compared to real anatomy',
      'Stray hairs at the temples or around the face look too uniform and controlled',
      'The overall image has a "magazine cover" quality that real candid photography never has',
    ],
    explanation:
      'AI face generators are trained on attractive faces and tend to produce people who are consistently very good-looking — because they are averaging the most-liked photos. This creates a tell: AI faces are too consistently attractive. Real people have faces that range from conventionally beautiful to unconventionally interesting. An "impossibly attractive" face should make you suspicious, especially combined with perfect smooth skin and the lack of any identifying context.',
    rule: 'AI faces are consistently too attractive — they optimise for "liked" features. Too perfect = suspect.',
    correctMessage: 'Excellent analysis! Recognising the "optimised attractiveness" of AI is a sophisticated observation. Well done.',
    incorrectMessage: 'This is a subtle tell: AI faces tend to be consistently very attractive because they are trained on the most-engaged-with photos. Combine that with the smooth skin and you have your tell.',
  },

  {
    id: 'h-ai-5',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'hard',
    category: 'faces',
    tells: [
      'The clothing, while generally correct, has fabric patterns that do not follow the creases and folds of real cloth',
      'Shoulder width and shape may be subtly incorrect — a common AI anatomy error',
      'Any background people or figures are blurred into non-specific human shapes',
      'The image has no clear setting or story — it exists in a contextless visual space',
      'The face is pleasant but does not convey a specific personality or life history',
    ],
    explanation:
      'At the hardest level, spotting AI requires looking beyond the face to the clothing and context. AI gets the face right but the clothing fabric often does not behave correctly — patterns do not follow folds the way real fabric does. Background figures are generic blurs rather than actual people. And the image as a whole has no clear story or setting — it exists in a kind of perfect nowhere. Real photographs capture a moment in a real place. AI generates an image of a concept.',
    rule: 'Real photos capture a moment in a real place. Images that exist in a perfect contextless nowhere = AI.',
    correctMessage: 'Outstanding! Noticing the lack of context and the clothing fabric issues is expert-level detection. You have truly trained your eye.',
    incorrectMessage: 'At the highest level, look beyond the face to the clothing and context. Fabric patterns that do not follow real creases, generic blurred backgrounds, and faces that feel like no specific person — these are the hardest-to-spot but most reliable tells.',
  },

  {
    id: 'h-real-1',
    imageUrl: u('photo-1477959858617-67f85cf4f1df'),
    fallbackUrl: u('photo-1519501025264-65ba15a82390'),
    isAI: false,
    difficulty: 'hard',
    category: 'scenes',
    tells: [
      'Every sign in the scene has readable, logical, consistent text',
      'Multiple light sources create correctly overlapping shadows',
      'Background pedestrians have natural, varied, purposeful poses',
      'Building windows reflect the real sky correctly',
      'The scene has genuine random clutter — imperfect paint, varied signs, real-world mess',
    ],
    explanation:
      'This is a real city photograph. The single most reliable tell for AI-generated scenes is text — AI almost always produces garbled, nonsensical letters on signs and storefronts. In this real photo, every visible sign is completely readable. The shadows overlap correctly from multiple real light sources, and background people have the natural, purposeful movement of real humans going about their lives. Real cities are beautifully messy.',
    rule: 'Find any sign or text in the image and read it. Scrambled text = AI.',
    correctMessage: 'Excellent! Reading signs is one of the best expert-level tools for spotting AI. You used it correctly.',
    incorrectMessage: 'This was a real city. At the hard level, always look for text first — any signs, storefronts, or labels. AI almost always scrambles the letters. In this photo, all the signs are readable — a sure sign of reality.',
  },

  {
    id: 'h-real-2',
    imageUrl: u('photo-1609220136736-443140cffec6'),
    fallbackUrl: u('photo-1529156069898-49953e39b3ac'),
    isAI: false,
    difficulty: 'hard',
    category: 'people',
    tells: [
      'Each person has a naturally different expression and emotional tone',
      'Lighting falls consistently across all faces in the group — from one real source',
      'Clothing has real fabric physics — wrinkles where stress would actually occur',
      'Background blur is gradual and natural, not a uniform artificial circle',
      'People\'s hands and physical contact with each other looks anatomically natural',
    ],
    explanation:
      'This is a real group photograph. When multiple people appear together, AI struggles to maintain consistent lighting across all faces and often makes background blur look artificially uniform. Real group photos show consistent lighting from one or two real sources, genuine varied emotional expressions, and clothing that wrinkles where physics says it should. AI groups often have subtle lighting inconsistencies between people and slightly wrong hand interactions.',
    rule: 'In group photos, check that lighting looks consistent on all faces. Inconsistent lighting = AI.',
    correctMessage: 'Well done! The consistent lighting and genuine expressions across multiple people are the key tells of a real group photograph.',
    incorrectMessage: 'This was a real group photo. AI struggles most with groups — the lighting is often inconsistent between people, and hands interacting look slightly wrong. This real photo passes all those tests.',
  },

  {
    id: 'h-real-3',
    imageUrl: u('photo-1555041469-a586c61ea9bc'),
    fallbackUrl: u('photo-1493809842364-78817add7ffb'),
    isAI: false,
    difficulty: 'hard',
    category: 'scenes',
    tells: [
      'Perspective lines all converge to the same vanishing point — correct real-world geometry',
      'Shadows follow the direction of the actual light source visible or implied in the scene',
      'Fabric patterns on cushions and upholstery repeat correctly and consistently',
      'Objects in the room have a logical physical relationship to each other',
      'Natural light from the window creates gradual, realistic light-to-shadow transitions',
    ],
    explanation:
      'This is a real interior photograph. Real rooms follow strict geometric rules — perspective lines converge correctly, shadows obey the light source, and fabric patterns repeat logically on cushions and upholstery. AI-generated interiors often have subtle errors: a shadow that falls the wrong direction, a fabric pattern that shifts or repeats incorrectly, or furniture that is positioned in ways that do not make real physical sense. Real rooms have logical, physical coherence.',
    rule: 'Check that shadows in the scene all point away from the same light source. Inconsistent shadows = AI.',
    correctMessage: 'Great analysis! The consistent geometry and correct shadow directions are the hallmarks of a real interior photograph.',
    incorrectMessage: 'This was a real interior photo. At the hard level, check the geometry — do the perspective lines converge correctly? Do shadows all respect the same light source? In this real photo, they do.',
  },

  {
    id: 'h-real-4',
    imageUrl: u('photo-1517649763962-0c623066013b'),
    fallbackUrl: u('photo-1599058917212-d750089bc07e'),
    isAI: false,
    difficulty: 'hard',
    category: 'sports',
    tells: [
      'Motion blur is present on the athlete at the right parts of their body — showing real speed',
      'The athlete\'s expression is a genuine grimace of real physical effort',
      'Sweat, dust, or environmental particles are visible — signs of a real physical event',
      'The crowd and environment have genuine variety and randomness',
      'The athlete\'s body position, while extreme, is physically achievable and biomechanically correct',
    ],
    explanation:
      'This is a real sports photograph. Real sports action captures physical effort: the grimace of exertion, sweat on the skin, motion blur on moving limbs, and a crowd of actual unique individuals. AI sports images generate perfect moments that could not be captured by a real camera: everything impossibly sharp, no sweat, impossible body positions, and crowds that are generic blurs or repeated figures. Real sports photography is messy, sharp, and human.',
    rule: 'Real sports photos show physical effort — sweat, blur, grimacing. Perfect and clean = AI.',
    correctMessage: 'Spot on! The physical effort indicators — motion blur, expression, sweat — are what separate real sports photography from AI.',
    incorrectMessage: 'This was a real sports photo. Notice the motion blur and genuine physical effort? AI sports images are perfectly clean and sharp — a real camera capturing real motion always has some blur.',
  },

  {
    id: 'h-ai-6',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'hard',
    category: 'military / patriotic scam',
    tells: [
      'Uniform details — badges, patches, insignia — are slightly blurred or inconsistently rendered',
      'The face is too composed and too attractive for a candid military portrait',
      'Background military equipment or setting is generic and lacks real identifying details',
      'Rank insignia or medals may be incorrectly placed or combined in ways real uniforms are not',
      'The overall image has a "stock photo soldier" quality rather than a specific real person',
    ],
    explanation:
      'AI-generated "military" and "veteran" faces are used extensively in two types of Facebook scams: romance scams (a fake deployed soldier falls in love with you and eventually asks for money) and engagement farming (a "heartwarming" soldier story goes viral and the page then pivots to selling products or soliciting donations). The key giveaway is that the uniform looks right at a glance but is wrong in the details — insignia placed incorrectly, medals that do not match the described rank or service. Real military portraits have specific, verifiable details.',
    rule: 'If a soldier or veteran in a touching story has no verifiable identity and asks for money — it is a scam. Search the image before sharing.',
    correctMessage: 'Great catch! Fake military and veteran AI faces are the foundation of some of the most emotionally manipulative scams on social media. You are now better protected against them.',
    incorrectMessage: 'This was an AI face — the type used in military romance scams and veteran sympathy farming on Facebook. The uniform details are subtly wrong, and the face is too perfect. Real military portraits have specific rank and unit details you can verify independently.',
  },

  {
    id: 'h-ai-7',
    imageUrl: TDNE,
    fallbackUrl: null,
    isAI: true,
    difficulty: 'hard',
    category: 'religious viral content',
    tells: [
      'The face has a transcendent, "otherworldly" quality — too serene and too lit to be a candid photo',
      'Lighting comes from an unnatural direction, as if the subject is glowing from within',
      'Background elements (clouds, light rays) look digitally composed rather than photographed',
      'Skin texture is impossibly perfect — smooth and glowing in a way real skin never is',
      'The overall image is designed for maximum emotional impact, not to document a real moment',
    ],
    explanation:
      'AI-generated images with religious or spiritual themes go extremely viral in faith communities on Facebook and WhatsApp. They are shared with captions like "This face appeared in the clouds over Brazil" or "A photographer captured this miracle." These images are used to build large audiences of trusting followers — and then used to promote products, solicit donations, or spread other misinformation. The giveaway is always the too-perfect, almost glowing quality — and the absence of any verifiable source, photographer, or news report about the "miracle."',
    rule: 'Before sharing a "miracle" image, ask: is this reported by any news source? If the only evidence is a Facebook post — it is almost certainly AI.',
    correctMessage: 'Very well spotted! AI miracle and religious images are designed to create a strong emotional response. Knowing to pause and verify the source before sharing is a vital skill.',
    incorrectMessage: 'This was an AI-generated image — the kind shared as a "miracle photograph" in religious groups on Facebook. The impossibly glowing, perfect quality and the lack of any verifiable news source are the tells. Before sharing, always ask: where did this actually come from?',
  },

  {
    id: 'h-real-5',
    imageUrl: u('photo-1529626455594-4ff0802cfb7e'),
    fallbackUrl: u('photo-1531746020798-e6953c6e8e04'),
    isAI: false,
    difficulty: 'hard',
    category: 'faces',
    tells: [
      'Skin has natural variation — slightly oilier around the nose, drier on the cheeks',
      'Individual hair strands are visible at the edges of the face',
      'The expression has a specific, personal quality — this looks like a specific real person',
      'Lighting creates subtle shadows in the ear canal and under the chin',
      'Eyes have genuine complexity — natural veining, unique iris patterns, real reflections',
    ],
    explanation:
      'This is a real portrait photograph. At the hard level, the difference between AI and real faces comes down to very subtle details. Real skin has zones of different texture. Individual hair strands separate from the background clearly. The expression has a specific, personal quality that makes the person feel like a real individual rather than an "averaged" face. And the eyes have genuine complexity — AI eyes look bright and clear but lack the specific individuality of real human eyes.',
    rule: 'Real portraits look like a specific, unique person. AI portraits look like an "average person."',
    correctMessage: 'Excellent! The "specific person vs. averaged face" distinction is one of the most sophisticated tells you can spot. Very well done.',
    incorrectMessage: 'This was a real portrait. At this level, notice how the person looks like a specific unique individual — particular skin zones, specific hair, personal expression. AI faces look like a beautiful average of many people, not like one specific person.',
  },

];

// ─────────────────────────────────────────────────────────────────────────────
//  GAME SELECTION LOGIC
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Fisher-Yates shuffle — returns a new shuffled array.
 */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Categories that show a human face — used to enforce content variety.
 */
const FACE_CATEGORIES = new Set([
  'faces',
  'people',
  'babies',
  'health scam',
  'celebrity scam',
  'military / patriotic scam',
  'religious viral content',
]);

/**
 * Picks 10 questions for one game with guaranteed content variety:
 *   2  video questions      (all available videos — currently exactly 2)
 *   4  non-face images      (nature, animals, scenes, AI art, sports, wildlife)
 *   4  face-based images    (AI faces, real portraits, group photos)
 * Then shuffles the 10 into a random play order.
 * Re-IDs them 1–10 so the rest of the app doesn't change.
 */
export function selectGameQuestions() {
  // All local videos (baby_dino etc.) always appear — they're the most obviously AI content
  const localVideos  = questionPool.filter(q => q.mediaType === 'local-video');
  // Pick 1 YouTube video per game
  const ytVideos     = shuffle(questionPool.filter(q => q.mediaType === 'video')).slice(0, 1);
  const nonFaces     = questionPool.filter(q => q.mediaType !== 'video' && q.mediaType !== 'local-video' && !FACE_CATEGORIES.has(q.category));
  const faces        = questionPool.filter(q => q.mediaType !== 'video' && q.mediaType !== 'local-video' && FACE_CATEGORIES.has(q.category));

  // local videos (2) + 1 YT video + 4 non-face images + 3 face images = 10
  const picked = [
    ...localVideos,
    ...ytVideos,
    ...shuffle(nonFaces).slice(0, 4),
    ...shuffle(faces).slice(0, 3),
  ];

  return shuffle(picked).map((q, i) => ({ ...q, id: i + 1 }));
}

export default questionPool;
