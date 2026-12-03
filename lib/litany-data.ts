export type LitanyTitle = { id: string; en: string; sw: string };

export const LITANY_TITLES: LitanyTitle[] = [
  { id: "m-god-father", en: "God the Father of heaven", sw: "Baba wa mbinguni, Mungu" },
  { id: "m-god-son", en: "God the Son, Redeemer of the world", sw: "Mwana Mkombozi wa dunia, Mungu" },
  { id: "m-god-spirit", en: "God the Holy Spirit", sw: "Roho Mtakatifu, Mungu" },
  { id: "m-trinity", en: "Holy Trinity, one God", sw: "Utatu Mtakatifu, Mungu mmoja" },
  { id: "t-holy-mary", en: "Holy Mary", sw: "Maria Mtakatifu" },
  { id: "t-mother-god", en: "Holy Mother of God", sw: "Mzazi Mtakatifu wa Mungu" },
  { id: "t-virgin-virgins", en: "Holy Virgin of virgins", sw: "Bikira Mtakatifu, Mkuu wa mabikira" },
  { id: "t-mother-christ", en: "Mother of Christ", sw: "Mama wa Kristo" },
  { id: "t-mother-church", en: "Mother of the Church", sw: "Mama wa Kanisa" },
  { id: "t-mother-mercy", en: "Mother of mercy", sw: "Mama wa huruma" },
  { id: "t-mother-grace", en: "Mother of divine grace", sw: "Mama wa neema ya Mungu" },
  { id: "t-mother-hope", en: "Mother of hope", sw: "Mama wa matumaini" },
  { id: "t-mother-pure", en: "Mother most pure", sw: "Mama mtakatifu sana" },
  { id: "t-mother-chaste", en: "Mother most chaste", sw: "Mama mwenye usafi wa moyo" },
  { id: "t-mother-inviolate", en: "Mother inviolate", sw: "Mama usiye na doa" },
  { id: "t-mother-undefiled", en: "Mother undefiled", sw: "Mama usiye na dhambi" },
  { id: "t-mother-amiable", en: "Mother most amiable", sw: "Mama mpendelevu" },
  { id: "t-mother-admirable", en: "Mother most admirable", sw: "Mama mstaajabivu" },
  { id: "t-mother-counsel", en: "Mother of good counsel", sw: "Mama wa shauri jema" },
  { id: "t-mother-creator", en: "Mother of our Creator", sw: "Mama wa Mwumba" },
  { id: "t-mother-savior", en: "Mother of our Savior", sw: "Mama wa Mkombozi" },
  { id: "t-virgin-prudent", en: "Virgin most prudent", sw: "Bikira mwenye utaratibu" },
  { id: "t-virgin-venerable", en: "Virgin most venerable", sw: "Bikira mwenye heshima" },
  { id: "t-virgin-renowned", en: "Virgin most renowned", sw: "Bikira mwenye sifa" },
  { id: "t-virgin-powerful", en: "Virgin most powerful", sw: "Bikira mwenye enzi" },
  { id: "t-virgin-merciful", en: "Virgin most merciful", sw: "Bikira mwenye huruma" },
  { id: "t-virgin-faithful", en: "Virgin most faithful", sw: "Bikira amini" },
  { id: "s-mirror-justice", en: "Mirror of justice", sw: "Kikao cha haki" },
  { id: "s-seat-wisdom", en: "Seat of wisdom", sw: "Kikao cha hekima" },
  { id: "s-cause-joy", en: "Cause of our joy", sw: "Sababu ya furaha yetu" },
  { id: "s-spiritual-vessel", en: "Spiritual vessel", sw: "Chombo cha neema" },
  { id: "s-vessel-honor", en: "Vessel of honor", sw: "Chombo cha heshima" },
  { id: "s-vessel-devotion", en: "Singular vessel of devotion", sw: "Chombo bora cha ibada" },
  { id: "s-mystical-rose", en: "Mystical rose", sw: "Waridi lenye fumbo" },
  { id: "s-tower-david", en: "Tower of David", sw: "Mnara wa Daudi" },
  { id: "s-tower-ivory", en: "Tower of ivory", sw: "Mnara wa pembe" },
  { id: "s-house-gold", en: "House of gold", sw: "Nyumba ya dhahabu" },
  { id: "s-ark-covenant", en: "Ark of the covenant", sw: "Sanduku la Agano" },
  { id: "s-gate-heaven", en: "Gate of heaven", sw: "Mlango wa mbingu" },
  { id: "s-morning-star", en: "Morning star", sw: "Nyota ya asubuhi" },
  { id: "s-health-sick", en: "Health of the sick", sw: "Afya ya wagonjwa" },
  { id: "s-refuge-sinners", en: "Refuge of sinners", sw: "Makimbilio ya wakosefu" },
  { id: "s-comforter-migrants", en: "Comforter of migrants", sw: "Mfariji wa wahamiaji" },
  { id: "s-comforter-afflicted", en: "Comforter of the afflicted", sw: "Mfariji wa wenye uchungu" },
  { id: "s-help-christians", en: "Help of Christians", sw: "Msaada wa Wakristo" },
  { id: "q-angels", en: "Queen of Angels", sw: "Malkia wa Malaika" },
  { id: "q-patriarchs", en: "Queen of Patriarchs", sw: "Malkia wa Mababu" },
  { id: "q-prophets", en: "Queen of Prophets", sw: "Malkia wa Manabii" },
  { id: "q-apostles", en: "Queen of Apostles", sw: "Malkia wa Mitume" },
  { id: "q-martyrs", en: "Queen of Martyrs", sw: "Malkia wa Mashahidi" },
  { id: "q-confessors", en: "Queen of Confessors", sw: "Malkia wa Waungama" },
  { id: "q-virgins", en: "Queen of Virgins", sw: "Malkia wa Mabikira" },
  { id: "q-all-saints", en: "Queen of all Saints", sw: "Malkia wa Watakatifu wote" },
  { id: "q-conceived", en: "Queen conceived without original sin", sw: "Malkia uliyeumbwa pasipo dhambi ya asili" },
  { id: "q-assumed", en: "Queen assumed into heaven", sw: "Malkia uliyepalizwa mbinguni" },
  { id: "q-rosary", en: "Queen of the most holy Rosary", sw: "Malkia wa Rozari takatifu" },
  { id: "q-families", en: "Queen of families", sw: "Malkia wa familia" },
  { id: "q-peace", en: "Queen of peace", sw: "Malkia wa amani" },
];

export type PrayerKey = "sign" | "creed" | "ourFather" | "hailMary" | "gloryBe" | "fatima" | "hailHolyQueen" | "finalPrayer";

export const PRAYERS: Record<PrayerKey, { en: string; sw: string }> = {
  sign: {
    en: "In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
    sw: "Kwa jina la Baba, na la Mwana, na la Roho Mtakatifu. Amina.",
  },
  creed: {
    en: "I believe in God, the Father almighty, Creator of heaven and earth, and in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died, and was buried; he descended into hell; on the third day he rose again from the dead; he ascended into heaven, and is seated at the right hand of God the Father almighty; from there he will come to judge the living and the dead. I believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.",
    sw: "Ninamwamini Mungu, Baba mwenyezi, Muumba wa mbingu na dunia. Ninamwamini Yesu Kristo, Mwana wake wa pekee, Bwana wetu, aliyepata kuzaa kwa nguvu ya Roho Mtakatifu, akazaliwa na Bikira Maria. Aliteswa chini ya Pontio Pilato, akasulubiwa, akafa, akazikwa. Alishuka kuzimu, siku ya tatu akafufuka katika wafu. Alipaa mbinguni, amekaa mkono wa kulia wa Mungu, Baba mwenyezi. Kutoka huko atakuja kuhukumu walio hai na wafu. Ninamwamini Roho Mtakatifu, Kanisa Takatifu Katoliki, ushirika wa watakatifu, msamaha wa dhambi, ufufuo wa wafu, na uzima wa milele. Amina.",
  },
  ourFather: {
    en: "Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.",
    sw: "Baba yetu uliye mbinguni: jina lako litukuzwe; ufalme wako uje; mapenzi yako yafanyike duniani kama mbinguni. Utupe leo chakula chetu cha kila siku; utusamehe deni zetu kama sisi tuwasamehevyo wadai wetu; usitutie majaribuni, lakini utuokoe na yule mwovu. Amina.",
  },
  hailMary: {
    en: "Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.",
    sw: "Salamu Maria, umejaa neema, Bwana yu nawe. Umebarikiwa katika wanawake wote, na Yesu, Mwana wa tumbo lako, amebarikiwa. Maria Mtakatifu, Mama wa Mungu, utuombee sisi wahitaji, sasa na wakati wa kufa kwetu. Amina.",
  },
  gloryBe: {
    en: "Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen.",
    sw: "Utukufu kwa Baba, na Mwana, na Roho Mtakatifu. Kama ilivyokuwa mwanzo, ni hivyo sasa, na daima, na milele yote. Amina.",
  },
  fatima: {
    en: "O my Jesus, forgive us our sins, save us from the fires of hell, lead all souls to Heaven, especially those in most need of Thy mercy.",
    sw: "Ee Yesu wangu, utusamehe dhambi zetu, utuokoe na moto wa jehanamu, uvutie mbinguni roho zote, hasa zile zinazohitaji huruma yako zaidi.",
  },
  hailHolyQueen: {
    en: "Hail, holy Queen, Mother of mercy, our life, our sweetness, and our hope. To thee do we cry, poor banished children of Eve. To thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us, and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary. Pray for us, O holy Mother of God, that we may be made worthy of the promises of Christ. Amen.",
    sw: "Salamu, Malkia, Mama wa huruma, uzima wetu, utamu wetu na tumaini letu. Twakulilia sisi, wana wa Hawa waliofukuzwa. Twakusihi, ee Mama yetu mpendwa, utulilie macho ya huruma. Na Yesu, matunda ya tumbo lako lililobarikiwa, utuonyeshe baada ya kuishi huku duniani. Ee mwema, ee mpendwa, ee mtamu Bikira Maria. Utuombee, ee Mama Mtakatifu wa Mungu, ili tustahili ahadi za Kristo. Amina.",
  },
  finalPrayer: {
    en: "O God, whose only-begotten Son, by his life, death, and resurrection, has purchased for us the rewards of eternal life, grant, we beseech Thee, that by meditating upon these mysteries of the most holy Rosary of the Blessed Virgin Mary, we may imitate what they contain and obtain what they promise, through the same Christ our Lord. Amen.",
    sw: "Ee Mungu, ambaye Mwana wako wa pekee, kwa maisha yake, kifo chake, na ufufuo wake, alitupatia tuzo za uzima wa milele, utujalie, tunakusihi, kwamba kwa kutafakari mafumbo haya ya Rozari Takatifu ya Bikira Maria aliyebarikiwa, tuige yaliyomo na tupate yale yanayoahidiwa, kwa Kristo Bwana wetu. Amina.",
  },
};

export const LITANY_CLOSING = {
  lambOfGod: {
    en: [
      "Lamb of God, who take away the sins of the world,",
      "spare us, O Lord.",
      "Lamb of God, who take away the sins of the world,",
      "graciously hear us, O Lord.",
      "Lamb of God, who take away the sins of the world,",
      "have mercy on us.",
    ],
    sw: [
      "Mwanakondoo wa Mungu uondoaye dhambi za dunia,",
      "Utusamehe, Bwana.",
      "Mwanakondoo wa Mungu uondoaye dhambi za dunia,",
      "Utusikilize, Bwana.",
      "Mwanakondoo wa Mungu uondoaye dhambi za dunia,",
      "Utuhurumie.",
    ],
  },
  versicle: {
    en: ["Pray for us, O holy Mother of God.", "That we may be made worthy of the promises of Christ."],
    sw: ["Utuombee, Mzazi Mtakatifu wa Mungu.", "Tujaliwe ahadi za Kristo."],
  },
  collect: {
    en: "Let us pray. Grant, we beseech Thee, O Lord God, that we thy servants may enjoy perpetual health of mind and body; and by the glorious intercession of Blessed Mary, ever Virgin, may be delivered from present sorrow and enter into eternal gladness. Through Christ our Lord. Amen.",
    sw: "Tuombe. Ee Bwana Mungu, utujalie sisi watumishi wako afya ya roho na ya mwili siku zote; tuopolewe na mashaka ya sasa kwa maombezi ya Maria Mtakatifu, Bikira daima, ili tupate na furaha ya milele. Tunaomba hayo kwa njia ya Kristo Bwana wetu. Amina.",
  },
};