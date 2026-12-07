import type { CodexEntry, CourseOutcomeRow, ScholarlyReference } from '../types';

export const EXHIBITION_META = {
  gameTitle: 'ANG SALAMIN AT ANG TORE',
  subtitle: 'Isang Araw sa Los Baños · Interaktibong Kuwentong SOSC 3',
  student: 'Brian Aquino',
  email: 'baaquino2@up.edu.ph',
  course: 'SOSC 3 (1st Sem 2026–2027) Section B',
  instructor: 'Asst. Prof. Maria Victoria C. Rodriguez',
  unit: 'Department of Social Sciences, CAS, UPLB',
  deadline: 'December 7, 2026',
  targetUrl: 'https://bmaquino-lab.github.io/sosc3-panopticon/',
};

export const CODEX_ENTRIES: CodexEntry[] = [
  {
    id: 'codex-panopticon',
    code: 'CDX-01',
    moduleTag: 'Module 1 · Quiz 4',
    courseOutcome: 'CO1',
    title: 'Ang Panopticon at Docile Bodies',
    theorist: 'Jeremy Bentham & Michel Foucault (1975)',
    taglishSummary:
      'Sa disenyo ni Bentham, nakikita ng guwardiya sa gitnang tore ang lahat ng selda pero hindi siya nakikita. Ginawa itong metapora ni Foucault: kapag alam nating maaaring may nakatingin anumang oras, ipinapasok natin ang pagbabantay sa sarili hanggang maging masunuring katawan ("docile bodies") tayo.',
    philippineContext:
      'Hindi na kailangan ng literal na rehas: mula dress code check sa campus hanggang tsismis sa barangay at comment section, tayo na mismo ang pulis ng ating kilos at katawan.',
  },
  {
    id: 'codex-obc',
    code: 'CDX-02',
    moduleTag: 'Module 5 · Body Politics',
    courseOutcome: 'CO1',
    title: 'Objectified Body Consciousness (OBC)',
    theorist: 'Nita Mary McKinley & Janet Shibley Hyde (1996)',
    taglishSummary:
      'Binubuo ito ng tatlong sukatan: Body Surveillance (laging pagtingin sa sarili mula sa labas), Body Shame (hiya kapag hindi pasok sa pamantayan), at Appearance Control Beliefs (paniniwalang kaya at dapat kontrolin ang hugis o anyo ng katawan).',
    philippineContext:
      'Nakikita sa obsession sa whitening products, body-shaming jokes tuwing family reunion, at pressure sa kabataan na magmukhang "filtered" kahit sa totoong buhay.',
  },
  {
    id: 'codex-doing-gender',
    code: 'CDX-03',
    moduleTag: 'Module 3 · Sex to Gender',
    courseOutcome: 'CO1',
    title: 'Doing Gender & SOGIESC Primer',
    theorist: 'Candace West & Don Zimmerman (1987); UP Babaylan / CHR (2022)',
    taglishSummary:
      'Magkaiba ang Sex (biological traits tulad ng chromosomes at hormones), Gender (panlipunang kahulugan at kilos na itinuturo), at Sexuality (atraksiyon at pagnanasa). Ang gender ay isang araw-araw na performance na hinuhusgahan ng lipunan.',
    philippineContext:
      'Nililinaw ng SOGIESC Primer (Sexual Orientation, Gender Identity, Gender Expression, Sex Characteristics) na lahat ng tao ay may SOGIESC—hindi lang ang LGBTQ+ community.',
  },
  {
    id: 'codex-reimer',
    code: 'CDX-04',
    moduleTag: 'Module 3 · Reflection 1',
    courseOutcome: 'CO1',
    title: 'Kaso ni David Reimer: Nature, Nurture, Culture',
    theorist: 'SOSC 3 Chap. 5 Case Study',
    taglishSummary:
      'Matapos masunog sa isang botched circumcision, pinalaki si David Reimer bilang babae ("Brenda") sa utos ni Dr. John Money. Ngunit ipinakita ng trahedya niya na hindi madaling i-override ng sapilitang socialization ang gender identity ng isang tao.',
    philippineContext:
      'Paalala laban sa sapilitang gender policing at "conversion" pressures sa pamilyang Pilipino—may sariling boses at pagkakakilanlan ang bawat tao.',
  },
  {
    id: 'codex-babaylan',
    code: 'CDX-05',
    moduleTag: 'Module 3 · Pre-Colonial',
    courseOutcome: 'CO2',
    title: 'Babaylan, Asog, at Fluid Kinship',
    theorist: 'Elizabeth Eviota (1992); Serena Nanda; Francis Villarta (2020); Josef',
    taglishSummary:
      'Bago ang 1565, sentral ang papel ng mga babaylan at asog bilang espirituwal at panlipunang pinuno. Ayon kay Eviota, malaya ang diborsiyo, may sariling kabuhayan ang kababaihan, at hindi kinukulong sa hiya ang seksuwalidad—gaya rin sa mga komunidad tulad ng Bontoc minamagkit (Josef).',
    philippineContext:
      'Pinapatunayan nitong ang mahigpit na homophobia at patriarchal binary sa Pilipinas ay hindi "katutubong tradisyon," kundi ipinasok ng kolonyalismo.',
  },
  {
    id: 'codex-maria-clara',
    code: 'CDX-06',
    moduleTag: 'Module 5 · Colonialism',
    courseOutcome: 'CO2',
    title: 'Maria Clara at ang Eve/Mary Dichotomy',
    theorist: 'Delia Aguilar (1998); Elizabeth Eviota (1992)',
    taglishSummary:
      'Ipinilit ng kolonyalismong Espanyol at simbahan ang hatiang "birheng Maria vs. makasalanang Eva." Ginawang ideyal ang babaeng tahimik, mahinhin, nakayuko, at mapagtiis—habang pinatahimik ang babaylan bilang mangkukulam.',
    philippineContext:
      'Dito nag-ugat ang sexual double standard sa Pilipinas: ang panloloko ng lalaki ay "natural na pagnanasa," ngunit ang parehong kilos ng babae ay "kahihiyan ng buong angkan."',
  },
  {
    id: 'codex-marx-gramsci',
    code: 'CDX-07',
    moduleTag: 'Module 5 · Modernity',
    courseOutcome: 'CO2',
    title: 'Commodification (Marx) & Hegemony (Gramsci)',
    theorist: 'Karl Marx; Antonio Gramsci',
    taglishSummary:
      'Ipinaliwanag ni Marx ang alienation at commodification—kapag ang mismong katawan at seksuwalidad ay ginagawang kalakal para sa kita. Dagdag ni Gramsci, gumagana ang cultural hegemony kapag kusa nating tinatanggap ang ideolohiya ng nakatataas bilang "common sense."',
    philippineContext:
      'Mula kolonyal na sanitasyon ng mga Amerikano hanggang sa industriya ng beauty pageants at skincare commercials, ang katawan ay sinusukat at ibinebenta.',
  },
  {
    id: 'codex-connell',
    code: 'CDX-08',
    moduleTag: 'Module 5 · Masculinities',
    courseOutcome: 'CO2',
    title: 'Hegemonic Masculinity & Patriarchal Dividend',
    theorist: 'R.W. Connell (1987 / 2005)',
    taglishSummary:
      'May hierarchy ng pagkalalaki: nasa tuktok ang Hegemonic Masculinity (matigas, dominante, heterosexual), habang ang kababaihan ay itinutulak sa Emphasized Femininity (mapang-akit ngunit masunurin). Lahat ng lalaki ay nakikinabang sa Patriarchal Dividend kahit hindi lahat ay nasa tuktok.',
    philippineContext:
      'Makikita sa mga linyang "lalaki ka, huwag kang umiyak" at sa pagpapalaki sa mga anak na lalaki bilang hari sa loob ng bahay.',
  },
  {
    id: 'codex-goffman-duggan',
    code: 'CDX-09',
    moduleTag: 'Module 5–6 · Stigma & Normativity',
    courseOutcome: 'CO2',
    title: 'Stigma (Goffman) & Homonormativity (Duggan)',
    theorist: 'Erving Goffman (1963); Lisa Duggan (2002)',
    taglishSummary:
      'Ayon kay Goffman, ang stigma ay nagmamarka sa isang tao bilang "spoiled identity" sa katawan, pagkatao, o grupo. Samantala, binabalaan ni Duggan ang Homonormativity: pagtanggap sa mga queer kung mananahimik sila, kikita, at gagayahin lang ang sistemang nakasanayan.',
    philippineContext:
      'Ito ang bitag ng "okay lang maging bakla basta mabait at nakakatawa"—tanggap bilang aliw, pero pinapatahimik kapag humingi ng pantay na karapatan.',
  },
  {
    id: 'codex-walby',
    code: 'CDX-10',
    moduleTag: 'Module 6 · Patriarchy',
    courseOutcome: 'CO3',
    title: 'Anim na Istruktura ng Patriyarka',
    theorist: 'Sylvia Walby (1990) Theorizing Patriarchy',
    taglishSummary:
      'Hindi lang basta ugali ng indibidwal ang patriyarka—ito ay anim na magkakaugnay na istruktura: Household Production, Paid Work, The State, Male Violence, Sexuality, at Culture.',
    philippineContext:
      'Malinaw sa Pilipinas: mula walang-bayad na gawaing-bahay, pagpapaliit ng kita sa sistemang pakyaw sa Negros, mga batas na kulang sa proteksiyon, hanggang VAWC at media stereotypes.',
  },
  {
    id: 'codex-manne-chemaly',
    code: 'CDX-11',
    moduleTag: 'Module 6 · Misogyny',
    courseOutcome: 'CO3',
    title: 'Sexism vs. Misogyny & Hostile/Benevolent Sexism',
    theorist: 'Kate Manne (2018) Down Girl; Soraya Chemaly (2018)',
    taglishSummary:
      'Nilinaw ni Manne: ang Sexism ay ang ideolohiyang nagbibigay-katwiran sa patriyarka ("mahina ang babae"), habang ang Misogyny ay ang law enforcement branch na nagpaparusa sa sumusuway. Tinawag naman ni Chemaly ang paghahalo ng papuring mapanira (benevolent) at direktang galit (hostile).',
    philippineContext:
      'Halimbawa sa pulitika ng Pilipinas: ang sexist attacks at public slut-shaming laban kay Sen. Leila de Lima at iba pang kababaihang kritiko ng kapangyarihan.',
  },
  {
    id: 'codex-roces',
    code: 'CDX-12',
    moduleTag: 'Module 7 · Movements',
    courseOutcome: 'CO3',
    title: 'Kilusang Kababaihan sa Pilipinas',
    theorist: 'Mina Roces (2010)',
    taglishSummary:
      'Itinala ni Roces ang mahabang kasaysayan ng pakikibaka ng kababaihang Pilipino—mula pagboto (suffrage) hanggang sa paglaban sa diktadura, Gabriela, at mga batas para sa manggagawa at biktima ng karahasan.',
    philippineContext:
      'Ang kalayaang tinatamasa ng kabataan ngayon ay bunga ng kolektibong pagkilos ng mga organisasyong kababaihan sa bansa.',
  },
  {
    id: 'codex-coloma',
    code: 'CDX-13',
    moduleTag: 'Module 7 · Pedagogy',
    courseOutcome: 'CO4',
    title: 'Ladlad & Parrhesiastic Pedagogy',
    theorist: 'Roland Sintos Coloma (2013)',
    taglishSummary:
      'Hango sa griyegong salitang "parrhesia"—ang matapang na pagsasabi ng katotohanan mula sa ibaba kahit may personal na panganib. Para kay Coloma, ang paglaladlad at pagtuturo ng queer truth ay direktang pagbasag sa katahimikan.',
    philippineContext:
      'Kapag pinipili mong magsalita sa harap ng pangungutya sa classroom, pamilya, o social media, isinasabuhay mo ang parrhesia.',
  },
  {
    id: 'codex-darna',
    code: 'CDX-14',
    moduleTag: 'Module 5 · Pop Culture',
    courseOutcome: 'CO3',
    title: 'Darna: Lakas sa Ilalim ng Male Gaze',
    theorist: 'SOSC 3 Syllabus: Deconstructing the Body via Darna & Zsazsa Zaturnnah',
    taglishSummary:
      'Bagamat malakas at tagapagtanggol si Darna, madalas siyang hulmahin ng male gaze at komersiyalismo: hyper-sexualized na kasuotan, pamantayang katawan, at produktong ibinebenta.',
    philippineContext:
      'Isang paalala na ang "strong woman" sa media ay puwede pa ring manatiling nakakulong sa emphasized femininity kapag hindi sinusuri ang kamera sa likod nito.',
  },
  {
    id: 'codex-zsazsa',
    code: 'CDX-15',
    moduleTag: 'Module 5–6 · Queer Camp',
    courseOutcome: 'CO3',
    title: 'Zsazsa Zaturnnah: Camp bilang Pagtutol',
    theorist: 'Carlo Vergara / SOSC 3 Body Deconstruction',
    taglishSummary:
      'Sa paglunok ni Ada ng mahiwagang bato, binabaligtad ni Zsazsa Zaturnnah ang heteronormative superhero trope. Gamit ang queer camp at tapang, binabawi niya ang dangal mula sa kahihiyan ng pagiging bakla sa maliit na bayan.',
    philippineContext:
      'Pinapatunayang ang pagkabakla at queer joy ay hindi katawa-tawa—kundi lehitimong puwersa ng tapang at pag-ibig.',
  },
  {
    id: 'codex-feminisms',
    code: 'CDX-16',
    moduleTag: 'Module 6 · Theories',
    courseOutcome: 'CO3',
    title: 'Limang Teoryang Peminista',
    theorist: 'Liberal · Marxist · Radical · Socialist (Mitchell, Hartmann, Young, Jaggar) · Third World',
    taglishSummary:
      'Liberal (pantay na batas at oportunidad), Marxist (pagtanggal ng kapitalismo at class exploitation), Radical (pagbuwag sa ugat ng patriyarka), Socialist (pagsanib ng class + patriarchy), at Third World Feminism (pakikibaka laban sa imperyalismo at lokal na konteksto ng Global South).',
    philippineContext:
      'Hindi iisa ang solusyon: sa Pilipinas, kailangang sabay na tugunan ang batas, sahod ng manggagawa, patriyarka sa tahanan, at kasaysayang kolonyal.',
  },
  {
    id: 'codex-citizenship-justice',
    code: 'CDX-17',
    moduleTag: 'Module 7 · Rights',
    courseOutcome: 'CO4',
    title: 'Sexual Citizenship & Gender Justice',
    theorist: 'Alice Miller et al. (2015); Anne Marie Goetz (2007)',
    taglishSummary:
      'Itinuturo nina Miller ang Sexual Rights bilang karapatang pantao: karapatan sa ligaya (pleasure), self-definition, at pagkilala sa relasyon. Hinihingi naman ni Goetz ang Gender Justice na lumalampas sa "choice" upang papanagutin ang estado sa mga batas at institusyon.',
    philippineContext:
      'Mula kampanya para sa SOGIE Equality Bill hanggang tunay na pagpapatupad ng Safe Spaces Act at VAWC protection sa mga komunidad.',
  },
  {
    id: 'codex-bscs-praxis',
    code: 'CDX-18',
    moduleTag: 'Module 3–7 · Activity 5 & CO4',
    courseOutcome: 'CO4',
    title: 'Mula sa Code Patungo sa Katawan (BSCS Reflection)',
    theorist: 'Brian Aquino · UPLB BSCS · Activity 5 Gender Lightbulb Moments',
    taglishSummary:
      'Sa Computer Science, madaling mag-assume na neutral ang binary (0 at 1) at ang algorithm. Ngunit itinuro ng SOSC 3 na kapag kultura ng Panopticon ang datos at patakaran, nagiging automatiko ang diskriminasyon. Kailangang i-debug ang mismong code ng lipunan.',
    philippineContext:
      'Ang tunay na inobasyon sa UP Los Baños ay teknolohiyang nakikita ang buong pagkatao, hindi nagkukulong sa makitid na kahon.',
  },
];

export const COURSE_OUTCOMES: CourseOutcomeRow[] = [
  {
    code: 'CO1',
    title: 'Differentiate Sex, Gender, and Sexuality',
    focus: 'Distinguish biological traits from socially performed roles and internalized body surveillance.',
    gameMapping: 'Eksena 1 (6:40 AM Dorm Mirror · 01/01a/01b): Internalized gaze at Objectified Body Consciousness sa harap ng salamin.',
    keyTheories: 'Foucault (Quiz 4), McKinley & Hyde (OBC), West & Zimmerman (1987), SOGIESC Primer (2022), David Reimer.',
  },
  {
    code: 'CO2',
    title: 'Philippine Socio-Historical Construction',
    focus: 'Examine shifts across pre-colonial kinship, Spanish colonialism, American modernity, and today.',
    gameMapping: 'Eksena 2 & Wakas 2 (9:15 AM Walkway · 02/02a/02b & Hanggang "Okay Lang"): Social stigma, hegemonic norms, at pre-colonial babaylan roots vs. homonormativity.',
    keyTheories: 'Eviota (1992 Ch. III), Nanda, Villarta (2020), Josef (Bontoc minamagkit), Aguilar (1998), Marx, Gramsci, Connell, Goffman, Duggan.',
  },
  {
    code: 'CO3',
    title: 'Institutions, Patriarchy & Feminist Lenses',
    focus: 'Analyze gender dynamics across labor, state, violence, media, and feminist interventions.',
    gameMapping: 'Eksena 2–3 (9:15 AM Hallway & 10:30 PM Phone · 02–03b): Peer at family policing, down-girl misogyny, at mga pananaw na peminista.',
    keyTheories: 'Walby (6 Structures; Negros pakyaw; VAWC), Manne (Down Girl), Chemaly, De Lima case, 5 Feminist Perspectives.',
  },
  {
    code: 'CO4',
    title: 'Emancipatory Praxis & Personal Reflection',
    focus: 'Reflect critically and envision humane, gender-sensitive citizenship in the Philippines.',
    gameMapping: 'Eksena 3A & 3 Earned Endings (Freedom Park sunrise, polite conformity, o mirror surveillance): Parrhesia, sexual citizenship, at UPLB BSCS praxis.',
    keyTheories: 'Coloma (2013 Parrhesia), Roces (2010), Miller et al. (2015), Goetz (2007), Activity 5 Personal Reflection.',
  },
];

export const SCHOLARLY_REFERENCES: ScholarlyReference[] = [
  { id: 'ref-01', citation: 'Foucault, M. (1975/1995). Discipline and Punish: The Birth of the Prison ("Panopticism"). Vintage Books.', moduleTag: 'Module 1 · Quiz 4', usage: 'Central metaphor of self-surveillance & docile bodies.' },
  { id: 'ref-02', citation: 'McKinley, N. M., & Hyde, J. S. (1996). The Objectified Body Consciousness Scale. Psychology of Women Quarterly, 20(2), 181–215.', moduleTag: 'Module 5 · Body Politics', usage: 'Drives the Surveillance/Shame/Control telemetry and Chapter I mirror.' },
  { id: 'ref-03', citation: 'West, C., & Zimmerman, D. H. (1987). Doing Gender. Gender & Society, 1(2), 125–151.', moduleTag: 'Module 3 · CO1', usage: 'Frames gender as situated social performance.' },
  { id: 'ref-04', citation: 'UP Center for Women’s and Gender Studies / CHR. (2022). SOGIESC Primer.', moduleTag: 'Module 3 · CO1', usage: 'Differentiates sex, gender identity, expression, and attraction.' },
  { id: 'ref-05', citation: 'Chap. 5 Case Study: "Can Gender Be Assigned? The Story of David Reimer." SOSC 3 Course Reader.', moduleTag: 'Module 3 · Reflection 1', usage: 'Chapter I scale dilemma on nature vs. nurture vs. culture.' },
  { id: 'ref-06', citation: 'Eviota, E. U. (1992). The Political Economy of Gender: Women and the Sexual Division of Labour in the Philippines (Ch. III). Zed Books.', moduleTag: 'Module 4 · CO2', usage: 'Pre-colonial sexuality & Philippine sexual double standard.' },
  { id: 'ref-07', citation: 'Nanda, S. Gender Diversity: Cross-Cultural Variations. SOSC 3 Course Reader.', moduleTag: 'Module 3 · CO2', usage: 'Cross-cultural non-binary gender systems & colonial erasure.' },
  { id: 'ref-08', citation: 'Villarta, F. (2020). The Gender-Fluid History of the Philippines.', moduleTag: 'Module 3 · CO2', usage: 'Historical dignity of pre-colonial babaylan and asog.' },
  { id: 'ref-09', citation: 'Josef. Bontoc Minamagkit. SOSC 3 Syllabus Reader.', moduleTag: 'Module 3 · CO2', usage: 'Local indigenous Philippine gender-socialization context.' },
  { id: 'ref-10', citation: 'Aguilar, D. D. (1998). The Social Construction of the Filipino Woman. In Toward a Nationalist Feminism. Giraffe Books.', moduleTag: 'Module 5 · CO2', usage: 'Eve/Mary split and Maria Clara ideal under colonialism.' },
  { id: 'ref-11', citation: 'Marx, K. Alienation and Commodification (as framed in SOSC 3 Unit V: Body Politics).', moduleTag: 'Module 5', usage: 'Commercialization of the Filipino body in pageants & media.' },
  { id: 'ref-12', citation: 'Gramsci, A. Cultural Hegemony (as framed in SOSC 3 Unit V: Body Politics).', moduleTag: 'Module 5', usage: 'How ruling gender standards appear as "common sense."' },
  { id: 'ref-13', citation: 'Connell, R. W. (1987/2005). Gender and Power & Masculinities. Polity / UC Press.', moduleTag: 'Module 5–6', usage: 'Hegemonic masculinity, emphasized femininity, patriarchal dividend.' },
  { id: 'ref-14', citation: 'Goffman, E. (1963). Stigma: Notes on the Management of Spoiled Identity. Prentice-Hall.', moduleTag: 'Module 5', usage: 'Social stigma on queer identities & Zsazsa Zaturnnah reversal.' },
  { id: 'ref-15', citation: 'Duggan, L. (2002). The New Homonormativity. In Materializing Democracy. Duke UP.', moduleTag: 'Module 6', usage: 'Assimilation critique & Ending II ("Hanggang Tolerance Lang").' },
  { id: 'ref-16', citation: 'Walby, S. (1990). Theorizing Patriarchy. Basil Blackwell.', moduleTag: 'Module 6 · CO3', usage: 'Six Philippine-localized patriarchal structures (incl. Negros pakyaw & VAWC).' },
  { id: 'ref-17', citation: 'Manne, K. (2018). Down Girl: The Logic of Misogyny. Oxford University Press.', moduleTag: 'Module 6 · CO3', usage: 'Separating sexism (ideology) from misogyny (enforcement).' },
  { id: 'ref-18', citation: 'Chemaly, S. (2018). Rage Becomes Her: The Power of Women’s Anger. Atria Books.', moduleTag: 'Module 6', usage: 'Hostile vs. benevolent sexism in Philippine politics & everyday life.' },
  { id: 'ref-19', citation: 'Coloma, R. S. (2013). Ladlad and Parrhesiastic Pedagogy. Curriculum Inquiry, 43(4), 493–511.', moduleTag: 'Module 7 · CO4', usage: 'Core liberation mechanic ("Parrhesia") breaking silence.' },
  { id: 'ref-20', citation: 'Roces, M. (2010). Women’s Movements and the Filipina, 1986–2008. Univ. of Hawai‘i Press.', moduleTag: 'Module 7', usage: 'Philippine Women’s Movement history.' },
  { id: 'ref-21', citation: 'Miller, A. M., et al. (2015). Sexual Rights as Human Rights / Sexual Citizenship. Global Public Health.', moduleTag: 'Module 7 · CO4', usage: 'Right to pleasure, self-definition, and relationship recognition.' },
  { id: 'ref-22', citation: 'Goetz, A. M. (2007). Gender Justice, Citizenship and Entitlements. IDRC / Zubaan.', moduleTag: 'Module 7 · CO4', usage: 'Confronting false consciousness & demanding state accountability.' },
];
