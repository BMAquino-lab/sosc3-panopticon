import type {
  EndingCompareItem,
  GraderJumpItem,
  SceneId,
  StoryBridgeItem,
  VnScene,
} from '../types';

export const VN_SCENES: Record<SceneId, VnScene> = {
  '01_dorm_mirror': {
    id: '01_dorm_mirror',
    kind: 'choice',
    dayStep: 1,
    timeLabel: '6:40 AM',
    locationLabel: 'Dormitoryo sa Los Baños',
    title: 'Sa Harap ng Salamin',
    image: './media/vn/01_dorm_mirror.jpg',
    voiceFile: 'vn_01.mp3',
    mood: 'morning',
    beats: [
      { text: 'Umaga na naman dito sa dorm.', atProgress: 0 },
      {
        text: 'Habang nakatingin ako sa salamin, parang may boses sa isip ko na laging nagbabantay sa bawat suot at galaw ko.',
        atProgress: 0.16,
      },
      {
        text: 'Sabi nito, ayusin mo iyan, baka may masabi na naman sila.',
        atProgress: 0.68,
      },
    ],
    fullTranscript:
      'Umaga na naman dito sa dorm. Habang nakatingin ako sa salamin, parang may boses sa isip ko na laging nagbabantay sa bawat suot at galaw ko. Sabi nito, ayusin mo iyan, baka may masabi na naman sila.',
    question: 'Ano ang pipiliin mong isuot ngayong umaga?',
    choices: [
      {
        id: 'A',
        label: 'Suotin ang gusto ko',
        subtext: 'Hindi ko kailangan ng permiso ng ibang tao bago lumabas ng pinto.',
        courageDelta: 1,
        targetSceneId: '01a_wear',
        decisionSummary: 'Pinili mong isuot ang paboritong polo nang walang takot.',
        unlockCodexIds: ['codex-doing-gender', 'codex-reimer'],
      },
      {
        id: 'B',
        label: 'Magpalit ng mas safe',
        subtext: 'Mag-hoodie na lang para tahimik at walang makapansin.',
        courageDelta: 0,
        targetSceneId: '01b_safe',
        decisionSummary: 'Nagpalit ka ng plain gray hoodie para iwas sa tingin.',
        unlockCodexIds: ['codex-obc', 'codex-marx-gramsci'],
      },
    ],
    unlockCodexIds: ['codex-panopticon', 'codex-obc'],
    sosc3Bridge: {
      conceptTitle: 'Internalized Panopticon & Body Surveillance',
      theorists: 'Foucault (1975); McKinley & Hyde (1996); West & Zimmerman (1987)',
      plainExplanation:
        'Kahit mag-isa ka pa sa dorm, pakiramdam mo may guwardiyang nakatingin. Ipinapakita nito kung paanong nagiging "doing gender" at self-policing ang simpleng pagbibihis tuwing umaga.',
      shortTakeaway: 'Parang may matang nakatingin kahit mag-isa ka pa sa kuwarto.',
      tags: ['Panopticon · Foucault', 'Body Surveillance · McKinley', 'Doing Gender · West & Zimmerman'],
    },
  },

  '01a_wear': {
    id: '01a_wear',
    kind: 'consequence',
    dayStep: 1,
    timeLabel: '6:48 AM',
    locationLabel: 'Pinto ng Dorm',
    title: 'Hawak ang Sariling Araw',
    image: './media/vn/01a_wear.jpg',
    voiceFile: 'vn_01a.mp3',
    mood: 'morning',
    beats: [
      { text: 'Huminga ako nang malalim at isinuot ang gusto ko.', atProgress: 0 },
      {
        text: 'Hindi ko na kailangang humingi ng permiso sa tingin ng ibang tao bago ako lumabas ng pinto.',
        atProgress: 0.34,
      },
    ],
    fullTranscript:
      'Huminga ako nang malalim at isinuot ang gusto ko. Hindi ko na kailangang humingi ng permiso sa tingin ng ibang tao bago ako lumabas ng pinto.',
    nextSceneId: '02_hallway',
    unlockCodexIds: ['codex-doing-gender', 'codex-zsazsa'],
    sosc3Bridge: {
      conceptTitle: 'Pagbawi ng Sariling Ekspresyon (SOGIESC & Reimer)',
      theorists: 'UP CWGS / CHR (2022); David Reimer Case; Carlo Vergara',
      plainExplanation:
        'Malinaw sa SOGIESC Primer na may sariling gender expression ang bawat tao—hindi ito pag-aari ng mga nakatingin sa paligid.',
      shortTakeaway: 'Iyo ang sarili mong ekspresyon, hindi pag-aari ng iba.',
      tags: ['SOGIESC Primer', 'David Reimer', 'Self-Expression'],
    },
  },

  '01b_safe': {
    id: '01b_safe',
    kind: 'consequence',
    dayStep: 1,
    timeLabel: '6:48 AM',
    locationLabel: 'Harap ng Salamin',
    title: 'Mas Mabigat Kahit Tahimik',
    image: './media/vn/01b_safe.jpg',
    voiceFile: 'vn_01b.mp3',
    mood: 'overcast',
    beats: [
      { text: 'Ibinaba ko na lang at nagpalit ng simpleng damit.', atProgress: 0 },
      {
        text: 'Walang pupuna sa akin ngayon, pero bakit parang mas bumigat ang pakiramdam ko bago pa magsimula ang araw?',
        atProgress: 0.33,
      },
    ],
    fullTranscript:
      'Ibinaba ko na lang at nagpalit ng simpleng damit. Walang pupuna sa akin ngayon, pero bakit parang mas bumigat ang pakiramdam ko bago pa magsimula ang araw?',
    nextSceneId: '02_hallway',
    unlockCodexIds: ['codex-obc', 'codex-darna'],
    sosc3Bridge: {
      conceptTitle: 'Objectified Body Consciousness & Appearance Control',
      theorists: 'McKinley & Hyde (1996); Karl Marx & Antonio Gramsci',
      plainExplanation:
        'Kapag pinili ang "safe" para makaiwas sa hiya, mukhang payapa sa labas pero ramdam sa loob na binabawasan mo ang sarili mo para sa pamantayan ng iba.',
      shortTakeaway: 'Payapa sa labas ang "safe," pero binabawasan ang sarili.',
      tags: ['Appearance Control · OBC', 'Hegemony · Gramsci'],
    },
  },

  '02_hallway': {
    id: '02_hallway',
    kind: 'choice',
    dayStep: 2,
    timeLabel: '9:15 AM',
    locationLabel: 'Pasilyo ng Klase sa UPLB',
    title: 'Ang Tawanan sa Pasilyo',
    image: './media/vn/02_hallway.jpg',
    voiceFile: 'vn_02.mp3',
    mood: 'campus',
    beats: [
      { text: 'Pagdating sa pasilyo ng klase, may narinig akong tawanan.', atProgress: 0 },
      {
        text: 'Pinagtatawanan nila si Sam dahil lang sa kilos at pananamit niya.',
        atProgress: 0.28,
      },
      {
        text: 'Sabi ng isa, tumahimik ka na lang kung ayaw mong mapahiya.',
        atProgress: 0.59,
      },
    ],
    fullTranscript:
      'Pagdating sa pasilyo ng klase, may narinig akong tawanan. Pinagtatawanan nila si Sam dahil lang sa kilos at pananamit niya. Sabi ng isa, tumahimik ka na lang kung ayaw mong mapahiya.',
    question: 'Habang nakikita mong pinagtatawanan si Sam, ano ang gagawin mo?',
    choices: [
      {
        id: 'A',
        label: 'Magsalita para kay Sam',
        subtext: 'Lumapit at itigil ang pambubuyo kahit nakatingin ang iba.',
        courageDelta: 1,
        targetSceneId: '02a_speak',
        decisionSummary: 'Tumabi ka kay Sam at pinahinto ang pangungutya sa pasilyo.',
        unlockCodexIds: ['codex-coloma', 'codex-babaylan'],
      },
      {
        id: 'B',
        label: 'Yumuko at manahimik',
        subtext: 'Umiwas at magmadaling maglakad para hindi ikaw ang pag-usapan.',
        courageDelta: 0,
        targetSceneId: '02b_quiet',
        decisionSummary: 'Yumuko ka at umiwas upang hindi madamay sa usapan.',
        unlockCodexIds: ['codex-connell', 'codex-manne-chemaly'],
      },
    ],
    unlockCodexIds: ['codex-connell', 'codex-goffman-duggan'],
    sosc3Bridge: {
      conceptTitle: 'Gender Policing, Stigma & Hegemonic Masculinity',
      theorists: 'R.W. Connell (2005); Erving Goffman (1963); Kate Manne (2018)',
      plainExplanation:
        'Gumagamit ng pangungutya at hiya ang grupo upang ipatupad kung ano raw ang "tama" sa lalaki o babae—isang halimbawa ng misogynistic at homophobic policing sa araw-araw.',
      shortTakeaway: 'Pangungutya ang gamit ng barkada para magpatahimik ng iba.',
      tags: ['Gender Policing · Manne', 'Stigma · Goffman', 'Masculinity · Connell'],
    },
  },

  '02a_speak': {
    id: '02a_speak',
    kind: 'consequence',
    dayStep: 2,
    timeLabel: '9:17 AM',
    locationLabel: 'Pasilyo ng Klase',
    title: 'Nabasag ang Katahimikan',
    image: './media/vn/02a_speak.jpg',
    voiceFile: 'vn_02a.mp3',
    mood: 'campus',
    beats: [
      {
        text: 'Lumapit ako at tumabi kay Sam. Sabi ko, tama na iyan, walang nakakatawa.',
        atProgress: 0,
      },
      {
        text: 'Biglang natahimik ang lahat, at sa unang pagkakataon, nakita kong ngumiti si Sam nang may ginhawa.',
        atProgress: 0.45,
      },
    ],
    fullTranscript:
      'Lumapit ako at tumabi kay Sam. Sabi ko, tama na iyan, walang nakakatawa. Biglang natahimik ang lahat, at sa unang pagkakataon, nakita kong ngumiti si Sam nang may ginhawa.',
    nextSceneId: '03_night_phone',
    unlockCodexIds: ['codex-coloma', 'codex-roces', 'codex-babaylan'],
    sosc3Bridge: {
      conceptTitle: 'Parrhesia & Kolektibong Pagtindig',
      theorists: 'Roland Sintos Coloma (2013); Mina Roces (2010); Elizabeth Eviota (1992)',
      plainExplanation:
        'Sa pagsasabi ng totoo kahit may kaba, ipinakikita ang "parrhesia" at pagpapatuloy ng katutubong diwa ng malasakit bago ang kolonyal na kahihiyan.',
      shortTakeaway: 'Isang boses lang ang kailangan para mabasag ang pambubuyo.',
      tags: ['Parrhesia · Coloma', 'Babaylan · Eviota'],
    },
  },

  '02b_quiet': {
    id: '02b_quiet',
    kind: 'consequence',
    dayStep: 2,
    timeLabel: '9:17 AM',
    locationLabel: 'Dulo ng Pasilyo',
    title: 'Bigat ng Pag-iwas',
    image: './media/vn/02b_quiet.jpg',
    voiceFile: 'vn_02b.mp3',
    mood: 'tension',
    beats: [
      { text: 'Yumuko na lang ako at naglakad nang mabilis.', atProgress: 0 },
      { text: 'Ayokong madamay, ayokong ako ang sunod na pag-usapan.', atProgress: 0.29 },
      {
        text: 'Pero habang papalayo ako, ramdam ko ang bigat ng katahimikan ko.',
        atProgress: 0.58,
      },
    ],
    fullTranscript:
      'Yumuko na lang ako at naglakad nang mabilis. Ayokong madamay, ayokong ako ang sunod na pag-usapan. Pero habang papalayo ako, ramdam ko ang bigat ng katahimikan ko.',
    nextSceneId: '03_night_phone',
    unlockCodexIds: ['codex-manne-chemaly', 'codex-walby'],
    sosc3Bridge: {
      conceptTitle: 'Bystander Silence & Patriarchal Dividend',
      theorists: 'R.W. Connell (2005); Sylvia Walby (1990); Soraya Chemaly (2018)',
      plainExplanation:
        'Kapag pinipili nating huwag madamay, hindi nawawala ang kapangyarihang nang-aapi—nananatili itong buo dahil sa katahimikan ng nakararami.',
      shortTakeaway: 'Nananatili ang pang-aapi kapag nanahimik ang nakararami.',
      tags: ['Patriarchal Dividend · Connell', 'Walby Structures'],
    },
  },

  '03_night_phone': {
    id: '03_night_phone',
    kind: 'choice',
    dayStep: 3,
    timeLabel: '10:30 PM',
    locationLabel: 'Dormitoryo · Gabi',
    title: 'Ingay sa Telepono',
    image: './media/vn/03_night_phone.jpg',
    voiceFile: 'vn_03.mp3',
    mood: 'night',
    beats: [
      { text: 'Pagsapit ng gabi, hindi pa rin tapos ang ingay.', atProgress: 0 },
      {
        text: 'Puno ng parinig ang telepono ko, at kahit sa pamilya, ang paalala ay pareho lang:',
        atProgress: 0.24,
      },
      {
        text: 'huwag ka nang mag-ingay, sumunod ka na lang para walang masabi ang mga tao.',
        atProgress: 0.61,
      },
    ],
    fullTranscript:
      'Pagsapit ng gabi, hindi pa rin tapos ang ingay. Puno ng parinig ang telepono ko, at kahit sa pamilya, ang paalala ay pareho lang: huwag ka nang mag-ingay, sumunod ka na lang para walang masabi ang mga tao.',
    question: 'Bago matulog, paano mo haharapin ang gabing ito?',
    choices: [
      {
        id: 'A',
        label: 'Piliin ang totoo at huminga',
        subtext: 'Ibaba ang telepono, buksan ang bintana, at piliing maging tapat sa sarili.',
        courageDelta: 1,
        targetSceneId: '03a_truth',
        decisionSummary: 'Ibinaba mo ang ingay ng telepono at binuksan ang bintana.',
        unlockCodexIds: ['codex-citizenship-justice', 'codex-feminisms'],
      },
      {
        id: 'B',
        label: 'Itago at sumunod sa tahimik',
        subtext: 'Patayin ang ilaw at itago ang nararamdaman para walang gulo.',
        courageDelta: 0,
        targetSceneId: '03b_hide',
        decisionSummary: 'Pinatay mo ang ilaw at piniling manahimik sa dilim.',
        unlockCodexIds: ['codex-maria-clara', 'codex-walby'],
      },
    ],
    unlockCodexIds: ['codex-maria-clara', 'codex-walby', 'codex-feminisms'],
    sosc3Bridge: {
      conceptTitle: 'Pamilya, Digital Panopticon & Kolonyal na Hiya',
      theorists: 'Delia Aguilar (1998); Sylvia Walby (1990); Foucault (1975)',
      plainExplanation:
        'Hindi natatapos sa eskuwelahan ang pagbabantay: umaabot ito hanggang group chat, kamag-anak, at pamantayang "huwag gumawa ng kahihiyan."',
      shortTakeaway: 'Umaabot ang pagbabantay mula eskuwela hanggang family group chat.',
      tags: ['Digital Panopticon', 'Maria Clara · Aguilar', 'Patriarchy · Walby'],
    },
  },

  '03a_truth': {
    id: '03a_truth',
    kind: 'consequence',
    dayStep: 3,
    timeLabel: '10:42 PM',
    locationLabel: 'Bukas na Bintana ng Dorm',
    title: 'Hangin sa Gabi',
    image: './media/vn/03a_truth.jpg',
    voiceFile: 'vn_03a.mp3',
    mood: 'night',
    beats: [
      { text: 'Ibinaba ko ang telepono at binuksan ang bintana.', atProgress: 0 },
      { text: 'Hindi kasalanan ang maging totoo sa sarili.', atProgress: 0.29 },
      {
        text: 'Kung puro takot ang pakikinggan ko, kailan ako talaga mabubuhay nang malaya?',
        atProgress: 0.54,
      },
    ],
    fullTranscript:
      'Ibinaba ko ang telepono at binuksan ang bintana. Hindi kasalanan ang maging totoo sa sarili. Kung puro takot ang pakikinggan ko, kailan ako talaga mabubuhay nang malaya?',
    nextSceneId: 'DYNAMIC_ENDING',
    unlockCodexIds: ['codex-citizenship-justice', 'codex-bscs-praxis'],
    sosc3Bridge: {
      conceptTitle: 'Sexual Citizenship & Self-Definition',
      theorists: 'Alice Miller et al. (2015); Anne Marie Goetz (2007)',
      plainExplanation:
        'Bahagi ng karapatang pantao ang pagbibigay-kahulugan sa sarili at pamumuhay nang may dignidad—lampas sa takot ng screen at ng iba.',
      shortTakeaway: 'Karapatan mong mamuhay nang totoo, lampas sa takot ng screen.',
      tags: ['Sexual Citizenship · Miller', 'Gender Justice · Goetz'],
    },
  },

  '03b_hide': {
    id: '03b_hide',
    kind: 'consequence',
    dayStep: 3,
    timeLabel: '10:42 PM',
    locationLabel: 'Madilim na Kwarto',
    title: 'Katahimikan sa Dilim',
    image: './media/vn/03b_hide.jpg',
    voiceFile: 'vn_03b.mp3',
    mood: 'trapped',
    beats: [
      { text: 'Pinatay ko ang ilaw at nanahimik sa dilim.', atProgress: 0 },
      {
        text: 'Mas madaling sumunod at itago ang tunay mong nararamdaman, pero sa loob-loob ko, alam kong may unti-unting nawawala sa akin.',
        atProgress: 0.29,
      },
    ],
    fullTranscript:
      'Pinatay ko ang ilaw at nanahimik sa dilim. Mas madaling sumunod at itago ang tunay mong nararamdaman, pero sa loob-loob ko, alam kong may unti-unting nawawala sa akin.',
    nextSceneId: 'DYNAMIC_ENDING',
    unlockCodexIds: ['codex-goffman-duggan', 'codex-reimer'],
    sosc3Bridge: {
      conceptTitle: 'Goffman Stigma Management & Hidden Self',
      theorists: 'Erving Goffman (1963); SOSC 3 David Reimer Reflection',
      plainExplanation:
        'Kapag laging nagtatago upang makaiwas sa gulo, unti-unting napupudpod ang sariling tinig—gaya ng babala laban sa sapilitang pagkikimkim.',
      shortTakeaway: 'Unti-unting nauubos ang sarili kapag laging nagtatago sa dilim.',
      tags: ['Stigma · Goffman', 'David Reimer Reflection'],
    },
  },

  '04_end_free': {
    id: '04_end_free',
    kind: 'ending',
    dayStep: 4,
    timeLabel: '7:00 AM · Kinabukasan',
    locationLabel: 'Freedom Park, UPLB',
    title: 'Wakas 3 · Bagong Salamin',
    image: './media/vn/04_end_free.jpg',
    voiceFile: 'vn_04_free.mp3',
    mood: 'dawn',
    beats: [
      { text: 'Kinaumagahan sa parke, magaan ang simoy ng hangin.', atProgress: 0 },
      {
        text: 'Habang naglalakad kami ni Sam sa ilalim ng mga puno, naintindihan ko na:',
        atProgress: 0.2,
      },
      {
        text: 'tao lang din ang gumawa ng mga lumang kahon na iyon, at kaya nating lumabas at bumuo ng mas malayang mundo.',
        atProgress: 0.5,
      },
    ],
    fullTranscript:
      'Kinaumagahan sa parke, magaan ang simoy ng hangin. Habang naglalakad kami ni Sam sa ilalim ng mga puno, naintindihan ko na: tao lang din ang gumawa ng mga lumang kahon na iyon, at kaya nating lumabas at bumuo ng mas malayang mundo.',
    unlockCodexIds: ['codex-coloma', 'codex-roces', 'codex-citizenship-justice', 'codex-bscs-praxis'],
    sosc3Bridge: {
      conceptTitle: 'Emancipatory Praxis & Kolektibong Kalayaan',
      theorists: 'Coloma (2013); Roces (2010); Miller et al. (2015); Goetz (2007)',
      plainExplanation:
        'Kung gawa ng lipunan ang mga makikitid na kahon ng kasarian, kaya rin itong baguhin nang sama-sama—simula sa tapang at pakikipagkapwa sa sarili nating komunidad.',
      shortTakeaway: 'Gawa ng tao ang lumang kahon—kaya rin itong baguhin nang sama-sama.',
      tags: ['Parrhesia · Coloma', 'Kilusan · Roces', 'Sexual Citizenship · Miller', 'Gender Justice · Goetz'],
    },
  },

  '04_end_middle': {
    id: '04_end_middle',
    kind: 'ending',
    dayStep: 4,
    timeLabel: '7:00 AM · Kinabukasan',
    locationLabel: 'Daanan sa Kampus',
    title: 'Wakas 2 · Hanggang "Okay Lang"',
    image: './media/vn/04_end_middle.jpg',
    voiceFile: 'vn_04_middle.mp3',
    mood: 'overcast',
    beats: [
      { text: 'Kinaumagahan, maayos naman ang lahat sa panlabas.', atProgress: 0 },
      {
        text: "Tanggap ako ng mga tao hangga't tahimik ako, mabait, at hindi kumokontra.",
        atProgress: 0.19,
      },
      {
        text: 'Pero alam kong hindi ito tunay na kalayaan, kundi hanggang pagtanggap lang kapag sumusunod ka.',
        atProgress: 0.49,
      },
    ],
    fullTranscript:
      "Kinaumagahan, maayos naman ang lahat sa panlabas. Tanggap ako ng mga tao hangga't tahimik ako, mabait, at hindi kumokontra. Pero alam kong hindi ito tunay na kalayaan, kundi hanggang pagtanggap lang kapag sumusunod ka.",
    unlockCodexIds: ['codex-goffman-duggan', 'codex-feminisms', 'codex-darna'],
    sosc3Bridge: {
      conceptTitle: 'Homonormativity & Limits of Conditional Tolerance',
      theorists: 'Lisa Duggan (2002); Anne Marie Goetz (2007); Feminist Lenses',
      plainExplanation:
        'Ipinapakita rito na hindi sapat ang "okay ka basta tahimik": ang kondisyonal na pagtanggap ay nagpapanatili pa rin ng lumang sistema.',
      shortTakeaway: 'Tanggap ka lang sa panlabas hangga’t tahimik ka at sumusunod.',
      tags: ['Homonormativity · Duggan', 'Conditional Tolerance · Goetz', '5 Feminisms'],
    },
  },

  '04_end_trapped': {
    id: '04_end_trapped',
    kind: 'ending',
    dayStep: 4,
    timeLabel: '7:00 AM · Kinabukasan',
    locationLabel: 'Dormitoryo sa Los Baños',
    title: 'Wakas 1 · Ang Sariling Guwardiya',
    image: './media/vn/04_end_trapped.jpg',
    voiceFile: 'vn_04_trapped.mp3',
    mood: 'trapped',
    beats: [
      {
        text: 'Kinabukasan, nakatayo na naman ako sa harap ng parehong salamin.',
        atProgress: 0,
      },
      {
        text: 'Walang ibang tao sa kuwarto, walang nagbabawal, pero ako na mismo ang nagbabantay at nagkukulong sa sarili ko.',
        atProgress: 0.35,
      },
    ],
    fullTranscript:
      'Kinabukasan, nakatayo na naman ako sa harap ng parehong salamin. Walang ibang tao sa kuwarto, walang nagbabawal, pero ako na mismo ang nagbabantay at nagkukulong sa sarili ko.',
    unlockCodexIds: ['codex-panopticon', 'codex-obc', 'codex-maria-clara'],
    sosc3Bridge: {
      conceptTitle: 'Ang Panopticon Bilang Sariling Guwardiya (Docile Body)',
      theorists: 'Michel Foucault (1975); McKinley & Hyde (1996); Kate Manne (2018)',
      plainExplanation:
        'Natutop ang kuwento kung saan nagsimula: kapag naipasok na nang tuluyan ang takot sa tingin ng iba, hindi na kailangan ng tagabantay sa labas—ikaw na mismo ang selda.',
      shortTakeaway: 'Wala nang guwardiya sa labas—ikaw na mismo ang selda ng sarili mo.',
      tags: ['Panopticon · Foucault', 'Docile Body · OBC', 'Self-Policing · Manne'],
    },
  },
};

export const INITIAL_SCENE_ID: SceneId = '01_dorm_mirror';

export function resolveEnding(courageCount: number): SceneId {
  if (courageCount >= 2) return '04_end_free';
  if (courageCount === 1) return '04_end_middle';
  return '04_end_trapped';
}

export const STORY_BRIDGE_ITEMS: StoryBridgeItem[] = [
  {
    id: 'bridge-1',
    sceneId: '01_dorm_mirror',
    image: './media/vn/01_dorm_mirror.jpg',
    timeLabel: '6:40 AM · Dorm Mirror',
    momentTitle: 'Pagbibihis sa Harap ng Salamin',
    oneLiner: 'Pakiramdam mo may nakatingin at nagbabantay kahit mag-isa ka lang.',
    choiceALabel: 'A · Suotin ang gusto',
    choiceAConcept: 'SOGIESC & Reimer: laya sa ekspresyon',
    choiceBLabel: 'B · Safe hoodie',
    choiceBConcept: 'McKinley OBC: pagkontrol sa sarili',
    conceptTags: ['Panopticon · Foucault', 'OBC · McKinley', 'Doing Gender · West & Zimmerman'],
  },
  {
    id: 'bridge-2',
    sceneId: '02_hallway',
    image: './media/vn/02_hallway.jpg',
    timeLabel: '9:15 AM · UPLB Walkway',
    momentTitle: 'Tawanan at Pangungutya kay Sam',
    oneLiner: 'Hiya at panunukso ang sandata para sumunod ang lahat sa iisang hulma.',
    choiceALabel: 'A · Magsalita',
    choiceAConcept: 'Coloma Parrhesia: pagbasag sa tahimik',
    choiceBLabel: 'B · Yumuko',
    choiceBConcept: 'Connell & Manne: tahimik na pakikisabay',
    conceptTags: ['Gender Policing · Manne', 'Stigma · Goffman', 'Parrhesia · Coloma'],
  },
  {
    id: 'bridge-3',
    sceneId: '03_night_phone',
    image: './media/vn/03_night_phone.jpg',
    timeLabel: '10:30 PM · Night Phone',
    momentTitle: 'Parinig Online at Family GC',
    oneLiner: 'Umaabot ang bantay mula campus hanggang loob ng pamilya at telepono.',
    choiceALabel: 'A · Buksan ang bintana',
    choiceAConcept: 'Miller & Goetz: sexual citizenship',
    choiceBLabel: 'B · Patayin ang ilaw',
    choiceBConcept: 'Aguilar: Maria Clara & tagong sarili',
    conceptTags: ['Patriarchy · Walby', 'Maria Clara · Aguilar', 'Gender Justice · Goetz'],
  },
];

export const ENDING_COMPARE_ITEMS: EndingCompareItem[] = [
  {
    sceneId: '04_end_trapped',
    image: './media/vn/04_end_trapped.jpg',
    badge: 'Wakas 1',
    title: 'Ang Sariling Guwardiya',
    requirement: '0/3 Tapang',
    coreConcept: 'Docile Body · Foucault',
    oneLiner: 'Ikaw na mismo ang bantay sa salamin.',
    tone: 'trapped',
  },
  {
    sceneId: '04_end_middle',
    image: './media/vn/04_end_middle.jpg',
    badge: 'Wakas 2',
    title: 'Hanggang "Okay Lang"',
    requirement: '1/3 Tapang',
    coreConcept: 'Homonormativity · Duggan',
    oneLiner: 'Tanggap sa labas hangga’t hindi kumokontra.',
    tone: 'middle',
  },
  {
    sceneId: '04_end_free',
    image: './media/vn/04_end_free.jpg',
    badge: 'Wakas 3',
    title: 'Bagong Salamin',
    requirement: '2–3/3 Tapang',
    coreConcept: 'Emancipatory Praxis',
    oneLiner: 'Malayang umaga sa Freedom Park kasama si Sam.',
    tone: 'free',
  },
];

export const GRADER_JUMPS: GraderJumpItem[] = [
  { id: '01_dorm_mirror', group: 'moments', label: '6:40 AM · Sa Harap ng Salamin', tag: 'Eksena 1' },
  { id: '02_hallway', group: 'moments', label: '9:15 AM · Tawanan sa Pasilyo', tag: 'Eksena 2' },
  { id: '03_night_phone', group: 'moments', label: '10:30 PM · Ingay sa Telepono', tag: 'Eksena 3' },

  { id: '01a_wear', group: 'consequences', label: '1A · Sinuot ang Gusto', tag: 'Tapang' },
  { id: '01b_safe', group: 'consequences', label: '1B · Nagpalit ng Safe Hoodie', tag: 'Iwas' },
  { id: '02a_speak', group: 'consequences', label: '2A · Nagsalita para kay Sam', tag: 'Tapang' },
  { id: '02b_quiet', group: 'consequences', label: '2B · Yumuko at Umiwas', tag: 'Iwas' },
  { id: '03a_truth', group: 'consequences', label: '3A · Binuksan ang Bintana', tag: 'Tapang' },
  { id: '03b_hide', group: 'consequences', label: '3B · Pinatay ang Ilaw', tag: 'Iwas' },

  { id: '04_end_trapped', group: 'endings', label: 'Wakas 1 · Ang Sariling Guwardiya', tag: '0 Tapang' },
  { id: '04_end_middle', group: 'endings', label: 'Wakas 2 · Hanggang "Okay Lang"', tag: '1 Tapang' },
  { id: '04_end_free', group: 'endings', label: 'Wakas 3 · Bagong Salamin', tag: '2–3 Tapang' },
];
