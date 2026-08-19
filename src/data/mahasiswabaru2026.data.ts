export interface MahasiswaBaruSeedData {
  nim: string;
  name: string;
  prodi: string;
  angkatan: number;
}

// Source: 20260814_DataRegistrasi.xlsx, sheet "tableDownload (8)".
const mahasiswaBaru2026Tsv = `
00000156296\tFaustinelie .\tDKV\t2026
00000158633\tVallerie Cecillia Purnama\tILKOM\t2026
00000158733\tJohannes Nathanael\tTE\t2026
00000158763\tDixie Laurens\tDKV\t2026
00000158790\tMargaretha Everidhe Iluarda Wardoyo\tDKV\t2026
00000159017\tViola Tanzil\tDKV\t2026
00000159040\tDevon Primananda Santoso\tDKV\t2026
00000159094\tShannon Christalyn\tFTV\t2026
00000159123\tDavid Rafael Mafri\tFTV\t2026
00000159334\tFiernando Nainggolan\tFTV\t2026
00000159361\tAshyera Kislewita\tILKOM\t2026
00000159364\tCeline Christian\tSI\t2026
00000159365\tLeonardo Samuel\tILKOM\t2026
00000159366\tJavier Jason Winata\tMAN\t2026
00000159370\tChristian Imanuel\tAR\t2026
00000159372\tJoshua Emmanuel Tansul\tTI\t2026
00000159378\tCarrent Feodora Rusli\tSI\t2026
00000159396\tChelsea Rut Veronica\tMAN\t2026
00000159406\tRaden Arya Putera Indrayana\tFTV\t2026
00000159415\tMichelle Jip\tFTV\t2026
00000159421\tMaura Isabelle Janamarta\tDKV\t2026
00000159424\tJessica Reanjani\tMAN\t2026
00000159445\tGabrielia Svanic Darmawan\tMAN\t2026
00000159466\tYudhezkhia Marthianus\tMAN\t2026
00000159467\tChairunisa Putri Anggara\tILKOM\t2026
00000159486\tMaudy Claudia Lukmana\tDKV\t2026
00000159512\tAudi Valencia Prasetio\tAKUN\t2026
00000159522\tGiselle Syalom Abigail\tILKOM\t2026
00000159709\tValencia Karen\tDKV\t2026
00000159713\tRichard Franscielo\tSI\t2026
00000159731\tAdvantee Mabelle Chovanska\tDKV\t2026
00000159740\tAudrey Sutandi\tDKV\t2026
00000159742\tRobert Marcel Liu\tTI\t2026
00000159743\tCarissa Kumala\tFTV\t2026
00000159765\tClara Angeliena Richard\tMAN\t2026
00000159767\tCherrys Miracle Tjahjadi\tMAN\t2026
00000159788\tLianny Chen\tDKV\t2026
00000159793\tCalvin Sebastian\tTI\t2026
00000159800\tJason Pratama Chandra\tTI\t2026
00000159828\tOwen Osvaldo Wiselim\tILKOM\t2026
00000159997\tGerald Riyadi\tTI\t2026
00000160016\tWilson Samuel Taryadi\tJR\t2026
00000160024\tAdhitya Filipi Hamonangan Lumban Toruan\tMAN\t2026
00000160042\tReinopka Abraham Mandak\tAR\t2026
00000160043\tJeslyn Meilani Wondal\tDKV\t2026
00000160049\tFelix Fidelio Huang\tDKV\t2026
00000160076\tGlenn Vaynard Susanto\tSI\t2026
00000160077\tFelix Fiorenzo\tAKUN\t2026
00000160081\tEl Clarissa Sihite\tFTV\t2026
00000160094\tKyran Aqila Subagio\tFTV\t2026
00000160095\tJohanes Reynold Hendi\tJR\t2026
00000160132\tVarel Wijaya\tMAN\t2026
00000160133\tChester Emmanuel Sean\tSK\t2026
00000160134\tAlbert Sebastian\tDKV\t2026
00000160139\tKennetth Rafael Pohan\tTI\t2026
00000160142\tDarryl Dinarta\tTI\t2026
00000160169\tAnnora Audrey Avisa\tFTV\t2026
00000160171\tNicholas Jonathan\tSI\t2026
00000160172\tDevohn .\tAR\t2026
00000160180\tMaqdalene Natalie Abiyasa\tAR\t2026
00000160191\tFelicia Evelyn\tMAN\t2026
00000160199\tVensen .\tHTL\t2026
00000160210\tTantratius Ravato\tTI\t2026
00000160215\tThefira Priska Juliani\tDKV\t2026
00000160219\tDarlene Jocelyn Tjandra\tDKV\t2026
00000160220\tHellen .\tAKUN\t2026
00000160228\tIwan .\tFTV\t2026
00000160233\tAxel Ezekiel Ardani\tMAN\t2026
00000160255\tI Made Abhirama Wardana\tMAN\t2026
00000160328\tVincent Hendriawan\tMAN\t2026
00000160329\tKenzu Febrian\tMAN\t2026
00000160352\tNiovand Ariya Putra\tAKUN\t2026
00000160369\tExcel Darma Wijaya\tFTV\t2026
00000160454\tStevani Michelle Kusmana\tFTV\t2026
00000160467\tGiselle Annelia\tILKOM\t2026
00000160500\tNatasya Olivia\tFTV\t2026
00000160502\tCathleen Ivana Lim\tDKV\t2026
00000160521\tSamuel Rionard Fitzgerald\tILKOM\t2026
00000160540\tAliya Nadheera Rahmadani\tAR\t2026
00000160541\tEllena Irsjad\tJR\t2026
00000160546\tPau Whitson Santo Wisoegih\tTI\t2026
00000160549\tKaren Virginia\tDKV\t2026
00000160550\tAngel Chandra\tDKV\t2026
00000160555\tAloysius Collens Haryanto\tFTV\t2026
00000160557\tNisya .\tHTL\t2026
00000160559\tVivian Santoso\tDKV\t2026
00000160560\tJoel Chris Mulyo\tAI\t2026
00000160561\tBagas Wiratama Loanda\tILKOM\t2026
00000160563\tHanna Pearlene Bernessa\tILKOM\t2026
00000160564\tVallerie Gavriella Atmadjaja\tILKOM\t2026
00000160566\tMichelle Angela\tILKOM\t2026
00000160567\tYessica Miracle Theodora Manoppo\tFTV\t2026
00000160569\tFelicia Billmeda\tDKV\t2026
00000160575\tFransisca Madeline\tDKV\t2026
00000160579\tKarissa Natania Nurdjaja\tDKV\t2026
00000160608\tLeonard Kenneth Sam\tFTV\t2026
00000160610\tMarilyn Kelly Gunarso\tDKV\t2026
00000160612\tJonathan Berlyn\tAR\t2026
00000160614\tCliff Austin Prajana\tFTV\t2026
00000160641\tArthur Amadeo Soesilo\tMAN\t2026
00000160664\tCharlene Annabelle Tanendra\tILKOM\t2026
00000160665\tRachel Cathabella Alinata\tFTV\t2026
00000160667\tAviana Rinaldy\tSI\t2026
00000160668\tVillarreal Kenzo Pranoto\tILKOM\t2026
00000160671\tFelice Olivia Tjung\tFTV\t2026
00000160674\tDaniella Belva Chandra\tDKV\t2026
00000160680\tGershwine Elroy Tanata\tDKV\t2026
00000160694\tEvan Chandra\tAR\t2026
00000160695\tValencia .\tDKV\t2026
00000160705\tFiona Beatrice Lim\tAR\t2026
00000160755\tKenezyu .\tDKV\t2026
00000160789\tDylan Reviandra Putra\tFTV\t2026
00000160792\tHaseina Kineshia Keiko\tDKV\t2026
00000160802\tYoel Peter Tjendra\tDKV\t2026
00000160813\tJocelyn Divina\tDKV\t2026
00000160815\tNaomi Charlotty Wirahadi\tDKV\t2026
00000160822\tLevina Theodora\tMAN\t2026
00000160913\tKaylee Kathelyn Budiana\tFTV\t2026
00000160920\tJesselynn Aureal Wijaya\tFTV\t2026
00000160931\tDiana Angelina Panrim\tFTV\t2026
00000160944\tKent Marvello\tDKV\t2026
00000160945\tEvelyn Thea\tAKUN\t2026
00000160952\tReagan Louis Koeswoyo\tFTV\t2026
00000160965\tStanford Roosevelt Chen\tAKUN\t2026
00000160972\tRyo Kentaro\tSI\t2026
00000161008\tJonathan Benedict Yahya\tTI\t2026
00000161030\tEileen Levina\tDKV\t2026
00000161039\tMatthew Alexander Ekaputra\tILKOM\t2026
00000161044\tHanderson Layadi\tTI\t2026
00000161045\tKarina Gabrielle Wijaya\tDKV\t2026
00000161119\tElla Karenza Jarvis\tDKV\t2026
00000161131\tDaniella Felicia Salim\tAKUN\t2026
00000161142\tBeatricia Wijaya\tTI\t2026
00000161166\tValencia Vika Winaga\tDKV\t2026
00000161287\tAngelina Karuna Dharma\tDKV\t2026
00000161300\tIsabelle Aubrey Santoso\tDKV\t2026
00000161301\tChristopher Kurniawan Liem\tDKV\t2026
00000161340\tSienly Aveline Cahyono\tILKOM\t2026
00000161349\tDavinia Symphony Jesse\tFTV\t2026
00000161406\tGrashielleon Avrilivino Lisuhanry\tAR\t2026
00000161409\tKaryn Livia Henderson\tDKV\t2026
00000161415\tKerlybell Natalyta Kurniawan\tMAN\t2026
00000161427\tStevan Welnysun\tILKOM\t2026
00000161430\tDarren Septian Winata\tTI\t2026
00000161486\tValencia Calista\tDKV\t2026
00000161495\tKendrick Federico\tTI\t2026
00000161497\tKenny Valiant Permana\tTI\t2026
00000161505\tEdward Yoon\tILKOM\t2026
00000161516\tGrashielline Avrilivina Lisuhanry\tAR\t2026
00000161518\tAnggara Zulkanaen\tMAN\t2026
00000161529\tGracia Vanesa Hamzah\tDKV\t2026
00000161533\tCalvin Christiano Lukas Liem\tILKOM\t2026
00000161536\tRafael Alexander Chandra\tILKOM\t2026
00000161544\tEileen Lael Lonna Kapoyos\tILKOM\t2026
00000161545\tMichaela Benaya\tDKV\t2026
00000161546\tAlim Daniel\tMAN\t2026
00000161547\tElvira Dharmaputri\tSI\t2026
00000161604\tKevin Lim Wanasili\tFTV\t2026
00000161673\tJeftha Lionard Setiawan\tTE\t2026
00000161680\tEdbert Feivel Prajitna\tFTV\t2026
00000161685\tMarcelo Vidya\tMAN\t2026
00000161695\tFelicia Clarisa Djuanto\tILKOM\t2026
00000161706\tDean Nathanael\tILKOM\t2026
00000161737\tTania Shaquilla Damsuki\tILKOM\t2026
00000161738\tEzra Amadeo Tampubolon\tJR\t2026
00000161740\tLivia Caitlynn Siahaan\tILKOM\t2026
00000161742\tLeonard Asiel\tFTV\t2026
00000161748\tElaine Lavanya Sabas\tFTV\t2026
00000161758\tJusuf Yonatan Louis Calvin Lumbantobing\tSK\t2026
00000161765\tBenedicta Putri\tMAN\t2026
00000161766\tEvelieve Mulia Chandra\tTI\t2026
00000161773\tRianara Tanpinandita Mulyono\tFTV\t2026
00000161776\tHieronimus Tetra Wisnu Harjana\tMAN\t2026
00000161784\tKeane Liko Hernando\tSI\t2026
00000161794\tJesika Grasela Joni\tILKOM\t2026
00000161815\tAudrey Malika Tanadi\tMAN\t2026
00000161817\tVincent Gunawan\tFTV\t2026
00000161839\tMarcellino Suwandi\tFTV\t2026
00000161843\tElbert Christianto Suganda\tTI\t2026
00000161859\tValerie Bunka\tILKOM\t2026
00000161865\tCleovannie Joel Eclessia\tILKOM\t2026
00000161870\tJulius Sutanto\tTI\t2026
00000161881\tGladys Karin Gunawan\tAR\t2026
00000161883\tKierra Viriyaatmaja\tDKV\t2026
00000161888\tChelsea Marvie Hendarto\tDKV\t2026
00000161904\tChristian Ronaldo Tjipta\tMAN\t2026
00000161912\tJesslyn Angelina\tDKV\t2026
00000161913\tChelsea Christy\tILKOM\t2026
00000161921\tMarvel Alberto Partogi Sitanggang\tTI\t2026
00000161924\tArioseto Avanda Surya\tTI\t2026
00000161949\tLorenza Azzahra\tDKV\t2026
00000161958\tJesslyn Gracia Lim\tAKUN\t2026
00000161968\tGloria Natama Purba\tSI\t2026
00000161979\tMiracle Josephine Marciano\tILKOM\t2026
00000161994\tRicardo Marvel Saputra\tFTV\t2026
00000162003\tNicholas Satria Suryamukti\tDKV\t2026
00000162006\tGisella Arletania\tMAN\t2026
00000162027\tDave James Hayden\tDKV\t2026
00000162031\tIan Bradlee\tSI\t2026
00000162033\tPatricia Sharon Romania\tAKUN\t2026
00000162036\tFelicia Angelica Lawrence\tMAN\t2026
00000162045\tClifford Winetou Wijaya\tMAN\t2026
00000162053\tNaomi Yamada Chang\tJR\t2026
00000162056\tAngel Caroline Hermawan\tILKOM\t2026
00000162066\tNayla Afifa Fitiya\tMAN\t2026
00000162067\tJustin Adipamasa Torar\tTI\t2026
00000162075\tKevin Kalani Pahlewi\tFTV\t2026
00000162102\tMuhammad Hafidzh Dira\tMAN\t2026
00000162147\tMichelle Chandra\tAKUN\t2026
00000162160\tGracia Anne Christabel\tDKV\t2026
00000162163\tBenny Obama\tTI\t2026
00000162180\tCatherine Clarisa Angelee\tMAN\t2026
00000162193\tNindita Erin Pradipta\tILKOM\t2026
00000162256\tNovita Ventiana Raharjo\tAKUN\t2026
00000162322\tOktofendiyundho Kusnadi\tAR\t2026
00000162345\tMuhammad Abid Akbar Gupen\tSI\t2026
00000162377\tElysia Zhang\tDKV\t2026
00000162403\tJocelyn Valerie\tDKV\t2026
00000162408\tOlivia Madeline Kusuma\tTI\t2026
00000162418\tKenneth Elando Tjahjadi\tJR\t2026
00000162433\tMelvern Fillmore Saputra\tFTV\t2026
00000162492\tRain Marcel\tMAN\t2026
00000162512\tKiara Angelica\tDKV\t2026
00000162522\tDoni Kurniawan\tILKOM\t2026
00000162557\tAngelica Michaella Suherman\tILKOM\t2026
00000162589\tOliver Charles Daniello\tDKV\t2026
00000162658\tBrandon Deitra Irawan\tAKUN\t2026
00000162666\tIara Sachiko Deshania Ikmal\tDKV\t2026
00000162691\tMarco Romeo Rafael Untu\tMAN\t2026
00000162694\tNataly Sheren\tAKUN\t2026
00000162701\tMartine .\tDKV\t2026
00000162705\tCatherine Giselle S\tDKV\t2026
00000162711\tNadine Kezia Iskandar\tTI\t2026
00000162714\tHarlan Heryanto\tTI\t2026
00000162723\tMario Azriel Polpoke\tAR\t2026
00000162736\tAndrew Fay Sutedja\tTI\t2026
00000162737\tWinson Lee Kurniawan\tFTV\t2026
00000162738\tSheila Marsha Carissa Utami\tMAN\t2026
00000162743\tCasey Odelia Garot\tDKV\t2026
00000162750\tSyesha Alia Bunka\tAKUN\t2026
00000162756\tClarissa Setiawan\tILKOM\t2026
00000162762\tMichelle Ciara Nikita\tDKV\t2026
00000162765\tJessica Wishly\tDKV\t2026
00000162767\tVielbiena Vibellea\tDKV\t2026
00000162775\tAlfonsus Mario De Ligory Agustaman\tDKV\t2026
00000162776\tKeira Theresia Halim\tILKOM\t2026
00000162779\tLovely Andrea Rebecca Torindatu\tFTV\t2026
00000162780\tVania Oktarina Herman\tFTV\t2026
00000162813\tAurellya Chleodova\tILKOM\t2026
00000162821\tJonathan Elvis\tTI\t2026
00000162827\tFievel Irving Jani\tMAN\t2026
00000162874\tMoses Ferdinand Komala\tDKV\t2026
00000162875\tLateesha Rhea Ghaizani Adzraajieska\tDKV\t2026
00000162880\tChelsea Fu\tILKOM\t2026
00000162888\tMelody Winnie Hermawan\tFTV\t2026
00000162895\tVivian Vinsencia Lim\tMAN\t2026
00000162898\tAisyah Dwizahra Ramadhanti\tDKV\t2026
00000162901\tAzka Ibnu Sina\tTE\t2026
00000162905\tAndrea Kaylee Arianto\tDKV\t2026
00000162924\tVelo Vesia\tDKV\t2026
00000162946\tSabiq Muhammad Azfa At Thariq\tAKUN\t2026
00000162952\tGabytha Bellinda\tFTV\t2026
00000162979\tReinhart Aquila Purwanto\tFTV\t2026
00000162992\tValencia Cheryl Kurniawan\tILKOM\t2026
00000163000\tTrystan Alvaro\tILKOM\t2026
00000163003\tVincent Nicholas\tFTV\t2026
00000163026\tVivian Lim\tILKOM\t2026
00000163050\tVinnie Aurelia\tFTV\t2026
00000163097\tClairine Lee\tDKV\t2026
00000163111\tJonathan Joseph Tjong\tDKV\t2026
00000163160\tBezaleel Ismyloveski Kusnadi\tFTV\t2026
00000163191\tLionel Natanael Lumban Tobing\tMAN\t2026
00000163198\tKeysha Endhita\tFTV\t2026
00000163208\tMichael Owen Mulieono\tFTV\t2026
00000163223\tJoceline Ng\tTI\t2026
00000163237\tMikhael Cornellius Kustedi\tTI\t2026
00000163249\tJeslyn Anabelle Tanjaya\tJR\t2026
00000163285\tTalulah Ataya Anargyaniska\tDKV\t2026
00000163300\tMarkus Marcelino\tTI\t2026
00000163447\tMarvel Chandra\tDKV\t2026
00000163450\tJefferson Christian\tFTV\t2026
00000163463\tJerryco .\tMAN\t2026
00000163468\tCedric Nathan Afrianto\tFTV\t2026
00000163486\tNaomi Ava Chloe\tDKV\t2026
00000163525\tLovely Michelle Baja Gratia\tFTV\t2026
00000163555\tAngelica Aiko Anaya\tDKV\t2026
00000163560\tMichelle Stefany Audrey\tDKV\t2026
00000163561\tLeonardy Lukman\tSK\t2026
00000163588\tAlvin Novrysa Hernawan\tMAN\t2026
00000163590\tOfelia Levinza Wibowo\tSI\t2026
00000163592\tAmadea Nasya Juwono\tDKV\t2026
00000163603\tNaira Safaa Faadhillah\tILKOM\t2026
00000163634\tChristian Andrew Sangtaliu\tFTV\t2026
00000163642\tJeremy Jacob Wijaya\tDKV\t2026
00000163661\tValentino Susanto\tILKOM\t2026
00000163670\tIgnatius Paskal Evan Hartono\tFTV\t2026
00000163680\tPutri Yumnaika Widiyatmoko\tDKV\t2026
00000163685\tKeyza Alexandra\tILKOM\t2026
00000163691\tJenifer Evalinna Lee\tILKOM\t2026
00000163697\tKevin Sebastian Taroreh\tILKOM\t2026
00000163700\tNicole Giselle Gunawan\tDKV\t2026
00000163709\tVerina Gisella Sumantri\tFTV\t2026
00000163710\tMargareth Luna Maria Tan\tFTV\t2026
00000163787\tFarren Myra Tatang\tDKV\t2026
00000163816\tChevanya Gabrielle Aneskha Putri Sihomb\tILKOM\t2026
00000163820\tOsvaldo Sugianto\tILKOM\t2026
00000163851\tNathanael Lievo Wirawan\tFTV\t2026
00000163853\tOrie Benteng Bornnewyo\tDKV\t2026
00000163864\tKenzo Foesin\tILKOM\t2026
00000163887\tFiona Joan\tFTV\t2026
00000163892\tJaclyn Karinna Zhang\tAKUN\t2026
00000163893\tFrederick Revival\tTI\t2026
00000163894\tCaroline Darmasati\tAR\t2026
00000163920\tAurelia Jovana\tDKV\t2026
00000163934\tBernard Alfariano Arisasmita\tILKOM\t2026
00000163940\tPatrick Calvin Soesanta\tDKV\t2026
00000163952\tKayla Zeraphine\tFTV\t2026
00000163953\tKinanti Rahayu Setiawan\tSI\t2026
00000163957\tAlieta Fransisca\tFTV\t2026
00000163960\tMichael Renato Subandi\tTI\t2026
00000163974\tRaihan Rizky Adriansyah\tTI\t2026
00000164040\tNadya Felicia Widjaja\tJR\t2026
00000164051\tNicky Lim\tSI\t2026
00000164052\tMarvel Brennan Jahanto\tTE\t2026
00000164058\tJustin Emerald Oentara\tTI\t2026
00000164076\tMaria Klavia Aritonang\tJR\t2026
00000164092\tJessica Lim\tFTV\t2026
00000164108\tNathanael Oscar Hermawan\tILKOM\t2026
00000164110\tBrenda Angeline\tTI\t2026
00000164159\tRevanya Tavelic Wijaya\tDKV\t2026
00000164191\tMichelle Pricillia\tDKV\t2026
00000164224\tJasmine Natalia\tDKV\t2026
00000164226\tMeysia .\tILKOM\t2026
00000164272\tMark Lim\tMAN\t2026
00000164275\tGladys Fiorentina\tDKV\t2026
00000164294\tHandy Nathanael Saputra\tFTV\t2026
00000164509\tWeinaston .\tAKUN\t2026
00000164535\tMevin Jie\tMAN\t2026
00000164537\tStefanie Gisel Gunawan\tFTV\t2026
00000164540\tJoan Bianca Budianto Patina\tFTV\t2026
00000164554\tCallista Iola Locita\tFTV\t2026
00000164555\tAmadeus Evander Clement Khouw\tTE\t2026
00000164561\tNathania Junika Kosali Tandaki\tTF\t2026
00000164576\tJonathan Leonardo\tMAN\t2026
00000164580\tDominique Valerie Nadya\tAKUN\t2026
00000164602\tBirgita Yannis Utami\tILKOM\t2026
00000164611\tNathaniel Anders\tFTV\t2026
00000164631\tCarissa Geralyne\tFTV\t2026
00000164664\tDenie Arissaputra\tFTV\t2026
00000164667\tPatricia Amadea Putri Widjaja\tILKOM\t2026
00000164668\tCheryl Lysen\tILKOM\t2026
00000164693\tGregorius Gerdy\tFTV\t2026
00000164696\tSejatining Asapattra Putri Pramono\tFTV\t2026
00000164702\tVania Roselle Ham\tDKV\t2026
00000164764\tKevin Rafael Fu\tILKOM\t2026
00000164765\tRafell Geraldo\tTI\t2026
00000164840\tAngelina Caroline\tILKOM\t2026
00000164862\tMichael Wong\tAR\t2026
00000164941\tRaymond Kurniawan\tSK\t2026
00000164942\tStephen Jonathan\tDKV\t2026
00000164972\tCaitlin Christy Hermawan\tILKOM\t2026
00000164980\tCrysdian Natalie\tILKOM\t2026
00000164985\tKezia Elizabeth Adystia Setiawan\tAR\t2026
00000165186\tWildan Abiansyah\tDKV\t2026
00000165199\tEric Putra Setiawan\tILKOM\t2026
00000165203\tPricillia Omar\tDKV\t2026
00000165225\tNariswari Jauza Maritza\tDKV\t2026
00000165226\tKenny Goldine Sung\tSI\t2026
00000165238\tMarco Andika Wibowo\tFTV\t2026
00000165239\tDarrel Kei Purnawan\tDKV\t2026
00000165249\tWildan Izhar Al Haqq\tTI\t2026
00000165268\tHoeng Yansen Emanuel Irawan\tFTV\t2026
00000165279\tShanne Yolanda Abanny Keiko\tDKV\t2026
00000165300\tMatthew Adelard Runako\tDKV\t2026
00000165303\tMichael Laurentinus Santosa\tMAN\t2026
00000165305\tAlexander Faith Joshua Refran\tFTV\t2026
00000165313\tJanice Callista\tDKV\t2026
00000165337\tJacqueline Claire\tDKV\t2026
00000165363\tBelinda Jesslynn\tDKV\t2026
00000165364\tMichelle Yvaine Tandinova\tDKV\t2026
00000165384\tNedra Livia Clarinda\tDKV\t2026
00000165388\tJeremy Oyong\tMAN\t2026
00000165410\tAbiy Ilman Wicaksana\tFTV\t2026
00000165448\tAvelino Legolas\tDKV\t2026
00000165449\tVellicia .\tILKOM\t2026
00000165458\tTrisnawan Darma Sanjaya\tSI\t2026
00000165476\tNicholaz Sheva\tTI\t2026
00000165487\tKenzie Eyota Nathaniel\tDKV\t2026
00000165492\tFernando Vidic Poh\tFTV\t2026
00000165534\tKgs M Fariz Alfaridzi Ramadhan\tFTV\t2026
00000165569\tJihan Aaqilah Widjaya\tAKUN\t2026
00000165570\tDavid Gunawan\tMAN\t2026
00000165589\tCeline Livia Ivana\tAKUN\t2026
00000165590\tRuby Aerithia Jolynn\tDKV\t2026
00000165672\tI Gede Kevin Navarro Cakrawangsa\tFTV\t2026
00000165689\tMichelle Christie Kumalaputra\tILKOM\t2026
00000165741\tBernardus Satwika Ardhiyanto\tAR\t2026
00000165755\tVency Fiorentina\tDKV\t2026
00000165776\tQismika Aisyah Delin\tFTV\t2026
00000165778\tViviana Margaretha Dewi\tILKOM\t2026
00000165887\tEvan Marchiano Widjaja\tDKV\t2026
00000165901\tZelinski Weidyana\tFTV\t2026
00000165906\tNalea Filove Lee\tDKV\t2026
00000165925\tRainhard Chandra\tTE\t2026
00000165940\tYovienzo Yerikho Yacob\tTE\t2026
00000165967\tSuta Viriya Ferdinand Oey\tAI\t2026
00000165973\tSera Alysia Santoso\tMAN\t2026
00000166047\tJodi Bagus Nugraha\tTI\t2026
00000166068\tEdward Surya Winata\tMAN\t2026
00000166078\tDaffa Erianza\tAR\t2026
00000166093\tTalitha Sasi Kirana\tAKUN\t2026
00000166137\tNikeisha Tabita Angjaya\tMAN\t2026
00000166159\tPrecillya Stevanie Alexandra\tAKUN\t2026
00000166162\tGweneth Aileen Kwanata\tFTV\t2026
00000166175\tAditya Septyan Dwi Yoga\tFTV\t2026
00000166182\tAidan Sayyid At Thariq\tSI\t2026
00000166193\tYafa Irsyadansyah\tDKV\t2026
00000166199\tValencia Ladova Putri Yosshita\tILKOM\t2026
00000166202\tKishi Shana Sumantri\tSI\t2026
00000166207\tGabriella Febriana Sibarani\tAKUN\t2026
00000166211\tAnastasia Jessica Christa\tFTV\t2026
00000166231\tMohammad Wibisono\tDKV\t2026
00000166296\tAnnisa Aqilah Paramita\tDKV\t2026
00000166308\tAthar Rafa Ahmad\tFTV\t2026
00000166365\tRayendra Agastya Widyadhana\tSI\t2026
00000167259\tMelvin Valentino\tMAN\t2026
00000167301\tBernardus Gabriel Da Silva Lawiarsa\tFTV\t2026
00000167314\tEldo Alif Fakhrian\tILKOM\t2026
00000167386\tRichard Fernando\tTI\t2026
00000167387\tGhieofahry Thiodora\tTI\t2026
00000167399\tHafiy Ahza Handoko\tTI\t2026
00000167405\tRaden Dimas Berly Nugraha\tSK\t2026
00000167424\tCarlla Misyta Kiantory\tILKOM\t2026
00000167438\tCyndi Angelie Wu\tDKV\t2026
00000167440\tVincent Vicakkhana Wijaya\tAR\t2026
00000167446\tGisel Amelia\tTI\t2026
00000167473\tGerard Buncarel Hastono\tTI\t2026
00000167527\tAnnisa Humaira\tILKOM\t2026
00000167581\tMuhammad Darby\tILKOM\t2026
00000167587\tAnthony Devon Mahardika\tSI\t2026
00000167601\tJanice Yovela Sihombing\tILKOM\t2026
00000167624\tLouis Chandra\tTI\t2026
00000167627\tHartaty Rachmat\tDKV\t2026
00000167628\tJonathan Mario Salem Salindeho\tILKOM\t2026
00000167646\tQeisya Arka Nuriah\tMAN\t2026
00000167663\tAbigail Gwenn Ralahalu\tDKV\t2026
00000167683\tKezia Aurelia Halim\tFTV\t2026
00000168110\tAaron Timothy Williams\tDKV\t2026
00000168128\tNabila Alverina Putry\tSI\t2026
00000168168\tYolanda Priskila Lifianus\tFTV\t2026
00000168171\tAndika Mikail Arnas\tMAN\t2026
00000168215\tZira Asya Aliyeva\tSI\t2026
00000168221\tStella Felicia Candra\tFTV\t2026
00000168260\tAndrew Nathaniel\tTI\t2026
00000168282\tRassell Radja Aditia\tILKOM\t2026
00000168308\tYohana Kanya Puspa Murti\tDKV\t2026
00000168312\tAnggun Vallentia Riswanto\tSI\t2026
00000168325\tKimi Vallian Putra Noviyanto\tTI\t2026
00000168373\tAiyana Calista Laiman\tTI\t2026
00000168396\tChecilya .\tFTV\t2026
00000168399\tYoe Darren\tTE\t2026
00000168423\tRichart Livinenkai Vitallie\tFTV\t2026
00000168607\tNg Nicole Laryssa\tILKOM\t2026
00000168610\tYunalesca Fu\tMAN\t2026
00000168617\tLeticia Libby Roesly\tILKOM\t2026
00000168661\tStefanny Anjani Lim\tDKV\t2026
00000168681\tZita Anggi A\tILKOM\t2026
00000168714\tChristoforus Tristan Tambunan\tTE\t2026
00000168725\tKenzo .\tILKOM\t2026
00000168727\tVincent Miguel Kappu\tFTV\t2026
00000168761\tGwenelyn Victoria\tDKV\t2026
00000168770\tIrene Hannah Pantouw\tILKOM\t2026
00000168784\tYoel Lansky\tMAN\t2026
00000168796\tNicholas Sie\tTE\t2026
00000168802\tJoshua Cahyadi\tAI\t2026
00000168804\tElvira Mariano\tILKOM\t2026
00000168835\tKeisya Fiorella\tDKV\t2026
00000168844\tAudrey Justine Dirganingsih\tTI\t2026
00000168853\tEthan Alexander Royanto\tTI\t2026
00000168855\tIsma Andarisya Shahzadi\tMAN\t2026
00000168862\tNara Pandita Purahdinata\tFTV\t2026
00000168903\tMarlefva Prantian\tMAN\t2026
00000168915\tMarcos Huang\tTI\t2026
00000168937\tArthur Parulian Liandre Sinaga\tSI\t2026
00000168938\tNathanael Distra Mahendra Kristianto\tDKV\t2026
00000168946\tKathrin .\tAKUN\t2026
00000168947\tTobias Nathaniel Notowidjaja\tMAN\t2026
00000168961\tNadya Valeska Halim Sanjaya\tDKV\t2026
00000168969\tZefanya Agustianto Jovandi\tAKUN\t2026
00000168972\tVelencia Angelita\tDKV\t2026
00000168979\tMaria Aurel Pradipa Maheswari\tDKV\t2026
00000169000\tJoddy Maverick\tFTV\t2026
00000169001\tEllen Calista Leonardi\tDKV\t2026
00000169012\tGracia Thalia Chandra\tILKOM\t2026
00000169013\tJulio Caesar Buntoro\tTI\t2026
00000169017\tLaourentzio Eldridge\tTI\t2026
00000169040\tKeiza Nicole Theresia Santoso\tSI\t2026
00000169110\tTheodore Audley Kertajaya\tILKOM\t2026
00000169120\tKristian Herdinata\tMAN\t2026
00000169126\tIda Ayu Adira Ramashanti\tDKV\t2026
00000169183\tMarcel Faith Robson\tFTV\t2026
00000169223\tNathania Ardella Lim\tDKV\t2026
00000169255\tAngelica Salviony Wijaya\tDKV\t2026
00000169270\tAudrey Natasha Henly\tFTV\t2026
00000169320\tJennifer Zhang\tJR\t2026
00000169327\tCiren Alti\tDKV\t2026
00000169380\tTheo Evelyn\tHTL\t2026
00000169393\tCherlita Gabor\tMAN\t2026
00000169457\tGiselyn Melkiany Gunawan\tDKV\t2026
00000169458\tFreya Christabelle Yusuf\tDKV\t2026
00000169590\tJesselyn Kayla\tSI\t2026
00000169598\tArief Budi Wibowo\tSI\t2026
00000169623\tLivia Marvina\tAKUN\t2026
00000169639\tDarren Tay\tSI\t2026
00000169687\tLouis Nathanael Cahyadi\tAR\t2026
00000169718\tDavid Kim Jiwon\tFTV\t2026
00000169742\tAnnabel Angelica Susilo\tDKV\t2026
00000169746\tEvan .\tTF\t2026
00000169785\tKaren Nathania\tILKOM\t2026
00000169818\tLifina .\tTE\t2026
00000169827\tLionel Varelie\tILKOM\t2026
00000169828\tKinar Aryaputra Suwandi\tSI\t2026
00000169829\tKent Issac Huang\tSI\t2026
00000169833\tValentino .\tTI\t2026
00000169879\tEdmund Cleve\tMAN\t2026
00000169885\tRyan Hardian Dwinata\tMAN\t2026
00000169892\tDewa Srinata Prayoga\tDKV\t2026
00000169927\tMarvella Ignatia Davina Roswita Runtu\tAR\t2026
00000169959\tStanislaus Timothy Sihite\tFTV\t2026
00000170010\tEveline Hartono\tFTV\t2026
00000170013\tGracia Angelica Rahardjo\tILKOM\t2026
00000170036\tAndrean Rizky Hidayat\tMAN\t2026
00000170047\tUrsula Ignatia A\tHTL\t2026
00000170103\tVanessa Chen\tSI\t2026
00000170130\tCharlie Manuel\tDKV\t2026
00000170133\tRevina Taniady\tDKV\t2026
00000170207\tLaurensia Jeni Fernando\tDKV\t2026
00000170209\tStanley Chen\tFTV\t2026
00000170246\tJosephine Tania\tILKOM\t2026
00000170263\tRisyad Allezky\tAKUN\t2026
00000170275\tAz-Zwa Khalissa Bawie Putri\tAKUN\t2026
00000170276\tTimothy Maxwell Lynn\tFTV\t2026
00000170308\tMarco Natanael Agustino\tILKOM\t2026
00000170311\tFadli Mirza Putra Elya\tMAN\t2026
00000170359\tAurelia Neisha Yonathan\tILKOM\t2026
00000170381\tVivian Evangeline Lim\tFTV\t2026
00000170403\tNajwa Khairunnisa Sari\tFTV\t2026
00000170417\tMichael Hartanto\tFTV\t2026
00000170425\tMichelle Charlotte Sitaniapessy\tDKV\t2026
00000170463\tHans Satyadi\tDKV\t2026
00000170485\tValens Safa Alzena Yulianto\tTI\t2026
00000170516\tAyyara Talitha Maharani\tILKOM\t2026
00000170523\tBryan Andreas Lansky\tDKV\t2026
00000170539\tIsyraf Nur Izzarnovitianto\tAKUN\t2026
00000170549\tFarel Tahar\tMAN\t2026
00000170586\tRaffael Moreno\tDKV\t2026
00000170634\tYosei Okta Santoso\tFTV\t2026
00000170646\tDicky Fathin\tMAN\t2026
00000170647\tMuhammad Azka Habiburrahman\tSI\t2026
00000170654\tVinanda Intan Pramesthi\tILKOM\t2026
00000170672\tHaitsam Abimanyu\tAKUN\t2026
00000170701\tMieko Fukuoka Lienardy\tSI\t2026
00000170705\tKayla Ananta Gulo\tILKOM\t2026
00000170710\tChelsea Fabiola\tMAN\t2026
00000170730\tCipto Sawito Cibro\tSI\t2026
00000170740\tDavinno Hardinata\tHTL\t2026
00000170783\tJulian Harry\tTI\t2026
00000170796\tDarmawan Hardianto Liem\tSI\t2026
00000170807\tSendy Cong\tSI\t2026
00000170813\tNatanael Giovani Kamaludin\tTE\t2026
00000170834\tClarista Vieciela\tILKOM\t2026
00000170871\tLyon Grace Cindo Visan\tSI\t2026
00000170879\tKezia Sevilla\tFTV\t2026
00000170926\tSteven Nathaniel\tHTL\t2026
00000170976\tIvanka Jane Mario\tILKOM\t2026
00000170989\tNelson Wilmar\tAR\t2026
00000170995\tLouis Hilman\tAKUN\t2026
00000171019\tShireen Maulida\tAKUN\t2026
00000171024\tMarvell Grysandy\tTE\t2026
00000171044\tYohanes Radithya Gantari\tILKOM\t2026
00000171051\tEvell Ganael\tSI\t2026
00000171311\tReyen Susanto\tFTV\t2026
00000171313\tAwdy Ayu Kadefi\tILKOM\t2026
00000171340\tRakha Slami Pasha Agus\tILKOM\t2026
00000171351\tChesa Angelin\tMAN\t2026
00000171387\tJasmin Putri Yudiawan\tSI\t2026
00000171406\tNabila Ramadhani\tILKOM\t2026
00000171413\tKeisya Lika Nadzirah\tILKOM\t2026
00000171434\tNayla Nafisyah\tAKUN\t2026
00000171486\tPeter Bryan Anggoro\tMAN\t2026
00000171488\tLudwig Maximilian Lolok Galle\tILKOM\t2026
00000171490\tMarvel Reyner\tTI\t2026
00000171510\tNathania .\tMAN\t2026
00000171520\tStacey Feronika Wu\tDKV\t2026
00000171527\tCarla Putri Sensetio\tTI\t2026
00000171551\tMuhammad Daffa Wijaya\tSI\t2026
00000171644\tFalentino Fernando\tFTV\t2026
00000171678\tBenjamin Sebastian\tMAN\t2026
00000171687\tGerardo Efentia Limas\tTI\t2026
00000171707\tKezia Celine Esther\tAKUN\t2026
00000171709\tJosephine Cheryl Hosea\tFTV\t2026
00000171717\tLim Kent Dilbert\tILKOM\t2026
00000171732\tJason Lim\tDKV\t2026
00000171740\tSella Triana\tSI\t2026
00000171754\tMeisya Angelina Cu\tDKV\t2026
00000171771\tRegina Florencia\tILKOM\t2026
00000171801\tOtniel Hugetio Suryadi\tDKV\t2026
00000171810\tAndika Worldcup Putra Wahadi\tFTV\t2026
00000171836\tNelvaro Alfredo\tDKV\t2026
00000171837\tJan Fadly Anwar\tMAN\t2026
00000171850\tSebastian Matthew Bryfi Paisa\tMAN\t2026
00000171865\tEdbert Jefferson Surinto\tSI\t2026
00000171878\tMoses Rychmond Witanto\tFTV\t2026
00000171884\tChristella Agatha\tDKV\t2026
00000171898\tYuwenie Nathasya Salim\tFTV\t2026
00000171916\tFerdyan Heryansah\tDKV\t2026
00000171989\tAurellia Margaretta\tTI\t2026
00000172015\tNeville Adriel Arvelino\tTI\t2026
00000172027\tRayhani Athiyallah Nursam\tILKOM\t2026
00000172030\tShafin Nashwan Andita\tTI\t2026
00000172032\tNandito Zaki Aprilliano\tMAN\t2026
00000172036\tAryanda Muhammad Senafal\tTF\t2026
00000172038\tDzaki Auliya\tILKOM\t2026
00000172039\tMuhamad Ravi Anelda Widiarto\tMAN\t2026
00000172065\tOwen Lim\tILKOM\t2026
00000172096\tRachma Xaviera Rayhan\tMAN\t2026
00000172097\tLouis Azzura\tSI\t2026
00000172106\tSteven Rafael\tSI\t2026
00000172110\tKezia Areta\tILKOM\t2026
00000172112\tFlorencia Willian Yau\tFTV\t2026
00000172159\tSekar Ayu Dewi Anjani\tILKOM\t2026
00000172160\tRaden Ajeng Nauza Cakradiwirya\tMAN\t2026
00000172178\tAaron Nichollsen Susanto\tILKOM\t2026
00000172203\tMuhamad Fadlan\tILKOM\t2026
00000172210\tDakris Jonas Soegito\tMAN\t2026
00000172219\tClarencia Angelica Darsono\tJR\t2026
00000172224\tGadis Malaika Juliana Putri\tMAN\t2026
00000172240\tVannesa Angels\tILKOM\t2026
00000172241\tJonathan Gracian Tjiutama\tILKOM\t2026
00000172246\tMichelle Melatin\tDKV\t2026
00000172292\tAndrew Gunawan Koswara\tTI\t2026
00000172305\tNathan Davincen\tTE\t2026
00000172322\tIvena Theophila Susanto\tILKOM\t2026
00000172325\tFloreenz .\tILKOM\t2026
00000172339\tJesslyn Darius\tMAN\t2026
00000172348\tAnggita Arthalidya Fitri\tJR\t2026
00000172352\tMarcella Nathania Thivanny Angelica Putri Dartiwa\tDKV\t2026
00000172358\tChastine Riley Chaiqilla\tILKOM\t2026
00000172360\tFidel Ari Saputra\tAR\t2026
00000172385\tGalil Fakhri\tAI\t2026
00000172396\tThabina Aisha Kalyanurra\tDKV\t2026
00000172401\tAron Kane\tDKV\t2026
00000172412\tLevian Yudhisthira\tTI\t2026
00000172429\tAxel Alienezky\tSI\t2026
00000172433\tTheodore Jason\tAR\t2026
00000172438\tHafish Ghalika Harefa\tAKUN\t2026
00000172440\tNadya Evelyna Svasti\tILKOM\t2026
00000172455\tMaryam Sri Astuti\tJR\t2026
00000172456\tMoza Renata Erlando\tILKOM\t2026
00000172461\tAngely Sarah\tSK\t2026
00000172462\tTubagus Adam Syahmiuddin\tDKV\t2026
00000172471\tCeline Graciella\tILKOM\t2026
00000172480\tBenedictus Bagas R S\tFTV\t2026
00000172481\tSilvester Bryan Tannadi\tTI\t2026
00000172483\tJocelyn Graciela\tILKOM\t2026
00000172511\tCarin Nirmala Cahyadi\tTI\t2026
00000172514\tLidwina Abong Boli Kabelen\tILKOM\t2026
00000172523\tFathir Muhammad\tDKV\t2026
00000172534\tEvelyn Angelia\tDKV\t2026
00000172555\tDanura Berganda Chuang\tTI\t2026
00000172584\tAidishidqi Radhee Rabbani\tMAN\t2026
00000172586\tKenzie Ehsan Nurhadi\tDKV\t2026
00000172613\tJuan Owen Timotius\tMAN\t2026
00000172620\tBening Harmony Melodia\tAR\t2026
00000172638\tKirana Larasati\tMAN\t2026
00000172653\tKeisha Indira Brata\tDKV\t2026
00000172657\tJessica Halim\tMAN\t2026
00000172684\tJenice Victoria\tDKV\t2026
00000172725\tFreezia Lovell Ismail\tFTV\t2026
00000172728\tShafira Felisya Chandra\tSK\t2026
00000172755\tSiti Nurhayati\tILKOM\t2026
00000172756\tWafa Wafiyah\tMAN\t2026
00000172757\tJihan Al Keisha Kantawijaya\tAKUN\t2026
00000172765\tRevalina Safira Azhari\tMAN\t2026
00000172813\tAmelia Annatasya\tMAN\t2026
00000172818\tPutri Annathasya Adrilla\tDKV\t2026
00000172828\tJoerisca Roky Chandra\tILKOM\t2026
00000172830\tChandra Febryanus Winaya\tMAN\t2026
00000172839\tBrian Sheva\tMAN\t2026
00000172857\tVian Pangwindra\tFTV\t2026
00000172869\tAndy Matthew Setiawan\tTI\t2026
00000172882\tRassya Alrizqi Balamika\tAKUN\t2026
00000172890\tRaihan Al Haqqani\tTI\t2026
00000172907\tAthallah Dicky Kautsar\tTI\t2026
00000172921\tFitto Abbie Chandra Sasmita\tSK\t2026
00000172932\tMuhammad Rizkiansyah\tFTV\t2026
00000172944\tSatyatama Arka Prawira\tDKV\t2026
00000172961\tAyu Umaeroh\tDKV\t2026
00000172988\tSekar Vania Kiranadewi\tAR\t2026
00000173050\tElizabeth Ellena Christanto\tDKV\t2026
00000173056\tNathanael Terrano Samareso Sarumaha\tDKV\t2026
00000173060\tKayla Ferrys Octabella\tILKOM\t2026
00000173105\tVincent Augustleo Chrismananda\tFTV\t2026
00000173121\tTranta Ardiyus Purnama\tAKUN\t2026
00000173197\tJillie Caesar Tan\tTI\t2026
00000173222\tDzakirah Zahra Salsabila\tFTV\t2026
00000173231\tClarissa Electra Patrisa\tILKOM\t2026
00000173257\tDida Choirunnisa\tAKUN\t2026
00000173290\tGeronimo Celekao Kingmora Munda\tHTL\t2026
00000173299\tLaurensia Elaine Calista\tDKV\t2026
00000173324\tKenneth Gunawan\tDKV\t2026
00000173326\tGiselle Litania Maleeka Ongkowidjaja\tDKV\t2026
00000173328\tOwen Hargreaves Cong\tMAN\t2026
00000173348\tMuhammad Ezzy Al Muzaqi\tSK\t2026
00000173359\tMarvell Gabriel Indrakusuma\tTI\t2026
00000173364\tJason Prayoga\tMAN\t2026
00000173401\tSeptian Ridho Kurniawan\tSK\t2026
00000173421\tDimas Maulidin Putra\tMAN\t2026
00000173476\tRakha Zimam Abadi\tAKUN\t2026
00000173523\tCaroline Yosephina Her Balawanga\tAKUN\t2026
00000173554\tAbizar Faishal Zaki\tTI\t2026
00000173574\tArkan Alfarisyi\tAKUN\t2026
00000173579\tLouis Wilson Handoyo\tTI\t2026
00000173657\tAnggun Wulandari\tILKOM\t2026
00000173663\tClive Villareal Chairil\tMAN\t2026
00000173676\tFelicia Clara Sutrisno\tMAN\t2026
00000173717\tDeclan Lex Mulyadi\tMAN\t2026
00000173781\tVarrelie Sukardi\tMAN\t2026
00000173816\tDarrell Alfonso\tSI\t2026
00000173842\tIkhsan Fabregas\tMAN\t2026
00000173845\tFryand Shane Vinxia\tMAN\t2026
00000173848\tJose Julio Arifin\tFTV\t2026
00000173856\tAntonetta Lana Rachel Mangowal\tFTV\t2026
00000173885\tNadya Chandra\tDKV\t2026
00000173919\tRachel Angeline\tDKV\t2026
00000173927\tKanisha Naadhirah Sultan\tDKV\t2026
00000173932\tFarrel Fortunio\tDKV\t2026
00000173940\tRachel Armeys T\tILKOM\t2026
00000173945\tJoselyn Luangga\tDKV\t2026
00000173969\tCynthia Aurelia Widyanto\tSI\t2026
00000173989\tMarcho Lowis Andreano\tMAN\t2026
00000174005\tCollin Nevile Wijaya\tDKV\t2026
00000174009\tAntonius Putra Perdana Manihuruk\tJR\t2026
00000174019\tGracia Salekan Sasteradinata\tTE\t2026
00000174026\tPahmil Hukmi\tDKV\t2026
00000174056\tNicolas Keitaro\tMAN\t2026
00000174153\tSora Willens\tAR\t2026
00000174201\tMarcelina Charens\tILKOM\t2026
00000174221\tJethro Oliver Tjoa\tFTV\t2026
00000174266\tZaina Ameera Adelia\tILKOM\t2026
00000174280\tPriscillia Angelica Surya\tDKV\t2026
00000174289\tJeson Febrian\tSK\t2026
00000174298\tJehovan Deven Yudiarto\tSI\t2026
00000174312\tOdelia Chessa Diora\tDKV\t2026
00000174393\tFransiskus Satria Agung Pratama\tMAN\t2026
00000174408\tWincent Gouwinsky\tDKV\t2026
00000174569\tGilbert Ciandratana\tMAN\t2026
00000174652\tVellensya .\tDKV\t2026
00000174736\tClara Yang\tDKV\t2026
00000174748\tKenzie Valentino Galas\tHTL\t2026
00000174763\tTimothy Stanley Winarto\tFTV\t2026
00000174806\tAulia Kholid\tAR\t2026
00000174808\tFarrel Danendra Bastian\tDKV\t2026
00000175146\tNadya Kim Winflag\tAR\t2026
00000175177\tChicco Adrian Wibisono\tDKV\t2026
00000175216\tBeatrice Putritama Sidharta\tAR\t2026
00000175236\tKezia Shemonh Tjahjadi\tDKV\t2026
00000175237\tVirnietta Deslee Meidyananda\tAR\t2026
00000175241\tAvaelie Rosefatima Adlin\tFTV\t2026
00000175249\tKarina Nur Febriana\tMAN\t2026
00000175270\tBrian Billy Isyanta\tSI\t2026
00000175271\tMutia Andini Putri\tILKOM\t2026
00000175281\tDanish Auliansyah\tFTV\t2026
00000175285\tAlika Keisya Endita\tTF\t2026
00000175312\tDaffa Rizky Ramadhan\tMAN\t2026
00000175319\tJesselyn Kiccella\tDKV\t2026
00000175327\tIgnatius Ario Sudiro\tFTV\t2026
00000175339\tMuhammad Fakhri Azhar\tMAN\t2026
00000175390\tAkifa Kirana Askanindya\tILKOM\t2026
00000175395\tI Gede Ananda Rama S\tFTV\t2026
00000175396\tOrlando Theo Farrel\tTE\t2026
00000175397\tVesiela Princess Luwansa\tDKV\t2026
00000175417\tCharis Optasia Zhuang\tJR\t2026
00000175424\tIvania Angela\tDKV\t2026
00000175425\tAnissa Dwi Anggraini\tAKUN\t2026
00000175434\tJwi Gadis Raysa\tSI\t2026
00000175522\tViona Caroline\tDKV\t2026
00000175567\tYoel Kurniawan Suherman\tJR\t2026
00000175568\tAdrian Hugo Heriyando\tAKUN\t2026
00000175569\tHeidi Christabel Sunjaya\tTF\t2026
00000175570\tGilbert Benediktus Josiano\tTE\t2026
00000175574\tFelicia Mastan\tDKV\t2026
00000175922\tMatthew Darryl Prasetyo\tTI\t2026
00000175950\tKhaura Azarine Hary Putri\tDKV\t2026
00000175961\tVecilia Evangeline Montolalu\tDKV\t2026
00000175975\tAlberto Christian Thamrin\tILKOM\t2026
00000175989\tMaggie Victoria Koh\tDKV\t2026
00000175997\tMoses Suwi Suputra\tILKOM\t2026
00000176009\tPieters Putra Sampurna\tSI\t2026
00000176019\tJulio Raja Partogi Hutahaean\tMAN\t2026
00000176020\tMatthew Cung\tTE\t2026
00000176022\tDhania Windy Sukma Putri\tDKV\t2026
00000176051\tAsaelandra Bintangkausar Fernadi\tFTV\t2026
00000176288\tJosh Feodore Koe\tFTV\t2026
00000176293\tMaria Benedicta\tDKV\t2026
00000176337\tNaila Rizkiah\tFTV\t2026
00000176343\tVito Ramdhan Djabar Kadir\tILKOM\t2026
00000176345\tJason Wahyudi\tDKV\t2026
00000176348\tTrisha Gwiny Huang\tDKV\t2026
00000176418\tKeira Richele Gabrielle\tFTV\t2026
00000176420\tYessi Friska Djungnata\tDKV\t2026
00000176429\tAndra Wisanggeni\tILKOM\t2026
00000176430\tNicholaus Marvel Gaudete Dananjaya\tFTV\t2026
00000176460\tAlisya Malika Alana\tDKV\t2026
00000176481\tGabriela Angelica\tDKV\t2026
00000176482\tMeischa Leora Adhilea\tDKV\t2026
00000176496\tCleo Odoric\tFTV\t2026
00000176504\tWilfrid Mars Wijaya\tTI\t2026
00000176511\tRayzel Kayla Nessha Abigail Sualang\tMAN\t2026
00000176540\tRaffael Bintang\tMAN\t2026
00000176553\tAlan Wijaya\tSI\t2026
00000176559\tJesha Arella Lande\tMAN\t2026
00000176596\tNazwa Azzahra A Mulida\tSI\t2026
00000176628\tAdam Ciputra Ie\tTI\t2026
00000176688\tJosefino Lionel Harjanto\tILKOM\t2026
00000176691\tDavid Alfinno\tAI\t2026
00000176704\tNur Depani Al Zahara\tDKV\t2026
00000176706\tQueena Azura Hadi\tDKV\t2026
00000176707\tZefanya Yehezkiel Elia\tMAN\t2026
00000176879\tElsa Rahmawati\tSI\t2026
00000176895\tMelano Putra Wicaksono\tJR\t2026
00000176909\tNicholas Fellipe Nathanael\tILKOM\t2026
00000176968\tPandu Wibowo\tTE\t2026
00000176969\tElvareta Nandini Aulia Nahdah\tSI\t2026
00000176974\tArjun Hadi Atmaja\tDKV\t2026
00000176975\tKhemp Jayda Athar Tristanto\tMAN\t2026
00000176979\tRaisya Maura Rizqi Ramadhani\tSI\t2026
00000177014\tDelilah Nashwa Parisa\tHTL\t2026
00000177033\tMayleen Maaseya Meliora Serafim\tFTV\t2026
00000177038\tAlyssa Wang\tDKV\t2026
00000177057\tAxel Marvellius Steve Prasetiyo\tTI\t2026
00000177070\tAini Viditra Rahmadani\tFTV\t2026
00000177084\tNasywaa Adila Destiana\tDKV\t2026
00000177090\tEthan Tjang Pranoto\tILKOM\t2026
00000177153\tIrene Aurellia\tDKV\t2026
00000177155\tPascalis Archello Irawan\tTI\t2026
00000177177\tRafael Wongkar\tMAN\t2026
00000177185\tSarah Aureline Lumoindong\tDKV\t2026
00000177215\tSalma Khairani Lubis\tMAN\t2026
00000177272\tRayton Liauw\tILKOM\t2026
00000177275\tAyesha Swarani Permana\tDKV\t2026
00000177309\tSteven .\tMAN\t2026
00000177322\tDhafi Zahran Farasha\tDKV\t2026
00000177332\tKeenan Marcello Sukmajati\tFTV\t2026
00000177345\tRafael Shie\tFTV\t2026
00000177347\tSella Widelia\tAKUN\t2026
00000177437\tSamuel Nathanael Victor\tFTV\t2026
00000177440\tJennifer Alciena Santoso\tSI\t2026
00000177457\tAverina Sunarso\tILKOM\t2026
00000177494\tKetut Gladiola Kartika Putri\tILKOM\t2026
00000177502\tRaditya Delbert Chang\tSI\t2026
00000177513\tNaradithya Tamma Kolopaking\tFTV\t2026
00000177523\tMartha Phoebe De Lourdes\tFTV\t2026
00000177537\tKalven Shanuka Amugoda\tDKV\t2026
00000177545\tLaurine Vilvie Yovika\tSI\t2026
00000177571\tJoy Eldora Setyono\tFTV\t2026
00000177599\tElizabeth Bintang Aurora M\tILKOM\t2026
00000177610\tValentina Dominique Kumala\tDKV\t2026
00000177640\tFelita Michelle Andriana\tDKV\t2026
00000177703\tMichael Juan Purnama\tAR\t2026
00000177729\tAvril Jeannette Sutedja\tFTV\t2026
00000177738\tIbtisam Khalilirrahman\tDKV\t2026
00000177751\tNurul Fadilah\tJR\t2026
00000177753\tRachel Angelina\tDKV\t2026
00000177754\tClarina Edbert\tDKV\t2026
00000177766\tArka Madaharsa Rishel Putra\tDKV\t2026
00000177795\tAttara Zefania Christian\tSI\t2026
00000177813\tArya Darmaja Adi Prasetyo\tTI\t2026
00000177837\tCheryl Myshella\tMAN\t2026
00000177839\tKeira Liviana Sugiarto\tAKUN\t2026
00000177840\tAlexandra Karina Ardhani\tTI\t2026
00000177852\tHellen Wijaya\tMAN\t2026
00000177905\tQuininadhrah Jyasbidri\tDKV\t2026
00000177943\tDhesta Sutarwan\tAKUN\t2026
00000177980\tRussell Sebastian\tAKUN\t2026
00000177982\tShania Jennifer Gavrila\tMAN\t2026
00000178095\tArf Kennita Aisha\tILKOM\t2026
00000178110\tJoanna Liven\tHTL\t2026
00000178137\tKlea Wongso Putri\tTI\t2026
00000178159\tNabila Selviana\tMAN\t2026
00000178177\tAzka Anindya Budhi\tILKOM\t2026
00000178180\tCira Tioalycia\tMAN\t2026
00000178192\tNerissa Arviana Christy\tDKV\t2026
00000178276\tAlyssa Chinue Wardhana\tDKV\t2026
00000178300\tGlenn Ray Ramadhan\tDKV\t2026
00000178353\tBernadeth Gisela Satya\tFTV\t2026
00000178375\tGilbert Daniellio Bong\tDKV\t2026
00000178386\tPutri Maharanis\tTE\t2026
00000178389\tDamas Hastungkoro Setyaboedhi\tSI\t2026
00000178406\tRyafa Putra Tantono\tAR\t2026
00000178418\tTalitha Dyane Putri Fernanda\tILKOM\t2026
00000178479\tJacob Mannuel Toti\tSK\t2026
00000178482\tMaria  Anjanette Lana Putri Kurniawa\tILKOM\t2026
00000178491\tRayi Mirza Samhudi\tFTV\t2026
00000178492\tKellie Agatha\tFTV\t2026
00000178501\tBunga Tanjung\tILKOM\t2026
00000178503\tI Made Bagus Darrell Hero Madana\tDKV\t2026
00000178524\tFarel Bagas Radhetia\tMAN\t2026
00000178548\tEdric Wilbert Maden Lakburlawal\tILKOM\t2026
00000178638\tVirtue Christian Arrow\tFTV\t2026
00000178644\tBrandon Mosses Chayadi\tSI\t2026
00000178648\tBernice Fiona Alexia\tDKV\t2026
00000178653\tTimothy Joshua Gunawan\tDKV\t2026
00000178708\tTalitha Najla Nurazizah\tAKUN\t2026
00000178767\tDanish Shakila Putri Nadia\tTE\t2026
00000178791\tAndi Keysha Athifa Salsabilia B R\tFTV\t2026
00000178792\tCatherine Aurelia Lie\tTI\t2026
00000178802\tStiven Imanuel Lie\tSK\t2026
00000178809\tIndri Meilisyah\tDKV\t2026
00000178821\tAaron Daniel Federico Hutabarat\tDKV\t2026
00000178835\tGilbert Wang\tSI\t2026
00000178839\tPatricia Virgie Barter\tAKUN\t2026
00000179071\tConstantine Uryang Soeryamassoeka\tFTV\t2026
00000179084\tRifqy Ariqin Halim Sembiring\tFTV\t2026
00000179176\tFrederico Wilson\tAR\t2026
00000179182\tAurelius Satyawan\tFTV\t2026
00000179215\tDenata Wijaya Ansyori\tAKUN\t2026
00000179246\tArya Kusumaningrat Heriputra\tJR\t2026
00000179254\tAurelia Nala Maharani Poetri Birowo\tAR\t2026
00000179274\tJustin Japson\tMAN\t2026
00000179275\tDeslinlianty .\tDKV\t2026
00000179302\tPhilipp Benjamin Wieczorek\tFTV\t2026
00000179335\tGerralddy Arthur Wijaya\tTE\t2026
00000179374\tSteven Nathanael\tTI\t2026
00000179399\tHeronimus Ervin Kusuma\tMAN\t2026
00000179462\tMadeline Maxine Mashadi\tILKOM\t2026
00000179468\tVienna Marchellya\tSI\t2026
00000179501\tMarvin Luckianto Lung\tAKUN\t2026
00000179508\tKeylen Evelyn Wijaya\tDKV\t2026
00000179528\tGrisviando Verandi\tAKUN\t2026
00000179544\tElora Shahara\tILKOM\t2026
00000179546\tBenedeta Aquila Chatakirana Nindyowestri\tDKV\t2026
00000179576\tMuhammad Nathan Bariq Akbar\tILKOM\t2026
00000179664\tChristian Alexander\tFTV\t2026
00000179688\tElroy Abraham Nababan\tTI\t2026
00000179699\tAndrew Keenan Airel\tAR\t2026
00000179720\tBenedicta Eucharistin Purnomo\tMAN\t2026
00000179739\tAndrea Kalinka Satriawan\tILKOM\t2026
00000179741\tSofhia Angellica\tPJJIK\t2026
00000179791\tZahra Larasati Pohan\tDKV\t2026
00000179809\tNurani Rizka Maulida\tMAN\t2026
00000179825\tOei Ling\tILKOM\t2026
00000179832\tDela Puspita Sari\tILKOM\t2026
00000179833\tMuhammad Darrel Anandias Moertono\tFTV\t2026
00000179842\tYocelyn Callysta\tMAN\t2026
00000179855\tJosephine Putri Anugerah Supriyanto\tDKV\t2026
00000179857\tAryadana Pratapa Dirgantara\tSI\t2026
00000179883\tI Gusti Ayu Ica Anandhita\tDKV\t2026
00000179934\tFabio Otka Athaya\tILKOM\t2026
00000179941\tJovita Vania Setiawan\tDKV\t2026
00000179944\tFiorell Caitlyn Tanjaya\tHTL\t2026
00000180028\tJodie Ann Odelia Singodimejo\tFTV\t2026
00000180038\tMay Ageny\tILKOM\t2026
00000180086\tEdrick Taruno\tILKOM\t2026
00000180093\tCarol Benedict Lavinia Suzen\tAR\t2026
00000180095\tAdrian Arief Sembada\tFTV\t2026
00000180099\tStella Anabel Candra\tMAN\t2026
00000180100\tKimiko Deeandra Adrian\tFTV\t2026
00000180196\tGabriella Nicole Davina\tFTV\t2026
00000180199\tMuhammad Ramadeo Ardin Rafsanjani\tFTV\t2026
00000180206\tLodewick Nathananndra Pantow\tDKV\t2026
00000180217\tIvana Zefaniya Susanto\tAKUN\t2026
00000180278\tKayla Alicia Kan\tAKUN\t2026
00000180350\tSebastianus Moses Sadihatmanta\tAR\t2026
00000180353\tMuhammad Fakhri Al Hafizh\tILKOM\t2026
00000180380\tCathleen Regina Karongkong\tFTV\t2026
00000180382\tBintang Adhipramana\tFTV\t2026
00000180385\tNatalia Angelina\tMAN\t2026
00000180394\tBenedicta Roxanne Gelsey Kwan\tILKOM\t2026
00000180412\tFakhri Akbar\tFTV\t2026
00000180440\tBernardin Drastian Adventino\tFTV\t2026
00000180445\tMaverick Christianson\tSI\t2026
00000180456\tKendrik Yau\tMAN\t2026
00000180490\tEvelyn Gavrila Claudia\tDKV\t2026
00000180544\tNicolas Lexhius\tSI\t2026
00000180549\tJolin Hwang\tMAN\t2026
00000180600\tAmeera Shafa Shaliha\tAR\t2026
00000180602\tRoxanne Christabelle Sharon Tjahaja\tDKV\t2026
00000180615\tChandra Wijaya\tILKOM\t2026
00000180624\tMichael Harold\tSI\t2026
00000180626\tNicodemus Patma Saputro\tILKOM\t2026
00000180638\tTalenta Anggi Patriani Sinaga\tILKOM\t2026
00000180644\tGabriel Filius Lawintono\tTI\t2026
00000180665\tHelena Winnie Felovin\tDKV\t2026
00000180684\tFusca Doma Aurea Wien Pranoto\tMAN\t2026
00000180695\tMuhammad Athar Ghaisan\tDKV\t2026
00000180724\tElizabeth Nimas Arimbi Putri Dhirgantara\tDKV\t2026
00000180795\tArhabyan Yudhi Rafansa\tSI\t2026
00000180853\tAudi Karishmaputri Tanmas\tDKV\t2026
00000180884\tDefianie Wilson\tDKV\t2026
00000180925\tGian Daniel\tMAN\t2026
00000180939\tSelena Latisha\tILKOM\t2026
00000181015\tTobias Urian Budiono\tILKOM\t2026
00000181040\tIvanna Herin\tAR\t2026
00000181041\tMuhammad Farras Altamis\tILKOM\t2026
00000181054\tGwen Yovela\tHTL\t2026
00000181055\tRamzi Ahmad\tMAN\t2026
00000181115\tNazwa Dedtyani Jasmine\tFTV\t2026
00000181174\tJassen Chow\tTE\t2026
00000181183\tNathaly Leony Widjaja\tDKV\t2026
00000181283\tFathir Rajendra Yusuf\tAR\t2026
00000181287\tEagan Gayle Mulyadi\tDKV\t2026
00000181290\tGwen Michael\tFTV\t2026
00000181302\tVeifelyn Melodia Tambunan\tDKV\t2026
00000181314\tAaron Valentino Lu\tSI\t2026
00000181347\tQueenzy Ivana Tandrean\tTI\t2026
00000181352\tRosyid Ridho\tFTV\t2026
00000181370\tJustine Tenggani\tAKUN\t2026
00000181381\tEveline .\tMAN\t2026
00000181390\tRavina Santoso\tAKUN\t2026
00000181393\tStevanus Matthew Wijaya\tFTV\t2026
00000181647\tM Rizqi Arafah\tTE\t2026
00000181654\tAiesha Ramadhani\tDKV\t2026
00000181656\tMahesa Muammar\tAR\t2026
00000181662\tNayyara Aghniya Jasmine\tILKOM\t2026
00000181740\tKayla Putri Megananda\tILKOM\t2026
00000181742\tCedric Adrian Joshia Widinata\tFTV\t2026
00000181767\tJames Sthenliy\tFTV\t2026
00000181768\tSyaputra Lissyahnanda Hutama\tFTV\t2026
00000181774\tDarling Sadikun\tDKV\t2026
00000181775\tGabriel Jivson Barareshit Andreys\tDKV\t2026
00000181787\tMuhammad Daffarahman Muttaqin\tFTV\t2026
00000181825\tHadi Karuna Hendra\tSI\t2026
00000181844\tMuhamad Abrisyam Abid Widodo\tMAN\t2026
00000181850\tMuhammad Abyan Bareeq Syamsuri\tDKV\t2026
00000181854\tRafael Abiyasa Sorananda\tTI\t2026
00000181869\tAngeline Setiawan\tDKV\t2026
00000181876\tRevi Zuleyka Istiani\tJR\t2026
00000181884\tReegan El Shirazy\tTI\t2026
00000181899\tNayaka Fadhilah Rafif\tILKOM\t2026
00000181909\tRamdhan Nazil Kurnia\tTI\t2026
00000181925\tKharimah Victorifa Artanti\tDKV\t2026
00000181937\tRaissa Novrita\tILKOM\t2026
00000181958\tMartinus Nera Abit\tDKV\t2026
00000181974\tVincent Arden Lim\tMAN\t2026
00000182098\tPatricia Angelina Japinto\tILKOM\t2026
00000182195\tAndya Abednego Matahari Namora\tDKV\t2026
00000182221\tDyandra Aubrian Rhaidiya\tAR\t2026
00000182224\tAngela Treyvisia Octavia\tAKUN\t2026
00000182226\tKhalisah Putri Ramadhani\tDKV\t2026
00000182367\tAisha Lenita Rhea Gunawan\tDKV\t2026
00000182377\tFransiskus Xaverius  Aykal\tAR\t2026
00000182381\tLiean Angelica Viona\tAR\t2026
00000182412\tMaxwell Edric\tTI\t2026
00000182859\tFauziah Handayani\tDKV\t2026
00000182873\tJustin Gallenbert\tAKUN\t2026
00000182932\tKezia Risty Kinanti\tAKUN\t2026
00000182972\tIntasya Yessela Shine\tTI\t2026
00000182999\tChelsee .\tMAN\t2026
00000183018\tBernadette Maureen Tabiat\tILKOM\t2026
00000183065\tKenji Okada\tTE\t2026
00000183067\tAnanda Reza Fitryandanu\tILKOM\t2026
00000183107\tEfroendi Jordi Hale\tMAN\t2026
00000183119\tTiffany Zhellyna\tILKOM\t2026
00000183159\tBlasius Reno\tFTV\t2026
00000183164\tKeisha Gabriela Onggo\tAR\t2026
00000183169\tEzio Hibban Saudi\tFTV\t2026
00000183232\tRosesa Bagina\tMAN\t2026
00000183277\tZulya Angelitawan Lie\tTI\t2026
00000183341\tKeisha Liem\tILKOM\t2026
00000183358\tAhmad Rafi Alfathir\tDKV\t2026
00000183414\tRaisya Amala Tazkia\tFTV\t2026
00000183436\tAmelia Rahayu\tHTL\t2026
00000183444\tZiven Neil Gretchen\tTE\t2026
00000183452\tKevin Ardi Bastian\tAKUN\t2026
00000183513\tKirana Pradita Aurelia\tDKV\t2026
00000183519\tGracella Tamariska Wangunjaya\tILKOM\t2026
00000183541\tJulya Bilqis Choirunnisa\tMAN\t2026
00000183565\tSalwa Malika Ristadi\tMAN\t2026
00000183572\tRay Agung Jazuli\tMAN\t2026
00000183604\tRasyid Gani Wibisono\tSK\t2026
00000183638\tKeysha Cantika Rachmadani\tILKOM\t2026
00000183674\tRonald Edvard Tondais\tTE\t2026
00000183721\tRaha Numazu\tILKOM\t2026
00000183752\tChareza Kusuma Ardhana\tSK\t2026
00000183753\tAndinda Lestari Teddyana\tILKOM\t2026
00000183785\tDavin Gilbert\tTI\t2026
00000183790\tAndika Prasetya Sutanto\tDKV\t2026
00000183796\tChelsea Evelyn Nugroho\tILKOM\t2026
00000183813\tMikayla Danikova Martono\tILKOM\t2026
00000183879\tJetrich Islami Putera\tILKOM\t2026
00000183898\tAlexandrya Septina Ramadhini Wilde\tFTV\t2026
00000183919\tShirlyn Felicia\tAKUN\t2026
00000183945\tAzka Madetra Varajh\tDKV\t2026
00000184034\tTeuku Farhan Bradley Sepang\tTI\t2026
00000184035\tBonardo Solafide Pardede\tILKOM\t2026
00000184037\tMuhammad Ridwan Sanjaya\tILKOM\t2026
00000184039\tAlicia Ellen Matanna\tDKV\t2026
00000184049\tChristy Natali Poluan\tFTV\t2026
00000184071\tMelvino Manuel Joseph Pandey\tAKUN\t2026
00000184239\tChatarina Hasugian\tDKV\t2026
00000184288\tLo Kit Fui\tAKUN\t2026
00000184357\tShelomita Aurelia\tFTV\t2026
00000184383\tNico Barry Yomargo\tAKUN\t2026
00000184384\tKeishan Thaniel Johanis\tFTV\t2026
00000184410\tJoshua David Langi\tFTV\t2026
00000184434\tErick Wilson Tan\tTE\t2026
00000184435\tEvans Backer Efendi\tFTV\t2026
00000184570\tMuhammad Rafli Kurniawan\tAKUN\t2026
00000184591\tNadiah Maemunah Alhilaliyah\tILKOM\t2026
00000184593\tFrenly Jawantara\tAKUN\t2026
00000184639\tRafa Aditya Putra\tDKV\t2026
00000184781\tCaska Annisa Ramaputri\tDKV\t2026
00000184807\tAldrich Hukama Fathoni\tFTV\t2026
00000184809\tJustin Perdana\tDKV\t2026
00000184811\tZaskia Putri Aolia\tILKOM\t2026
00000184820\tNazifa Putri Lauzah\tILKOM\t2026
00000184827\tStephanie Ng\tILKOM\t2026
00000184874\tArthur Hayden Chenjaya\tTE\t2026
00000184875\tMaulidiani Nurani\tILKOM\t2026
00000184891\tAurel Bebina Raudiffa\tAKUN\t2026
00000184904\tAlexander Adler Santoso\tTI\t2026
00000184917\tJaycent Aurelio Muliawan\tSI\t2026
00000184926\tSamuel Jonathan\tILKOM\t2026
00000184938\tChristian Leonardy\tAKUN\t2026
00000185031\tKennneth Bertrand Kambey\tDKV\t2026
00000185075\tIvana Giovanni Hansel\tMAN\t2026
00000185112\tAndrew Lasca Effendi\tMAN\t2026
00000185120\tMikael Dwi Petra Kristevanto\tFTV\t2026
00000185157\tCharissa Gabriella\tTI\t2026
00000185366\tJevia Mayvina\tILKOM\t2026
00000185760\tKeisya Alaia Putri Dewanto\tFTV\t2026
00000185772\tDavin Ardra Pramadan\tMAN\t2026
00000185860\tLeonivio De Carvalho Da Costa Oliveira\tTI\t2026
00000185911\tNajwa Latisya Sahara\tMAN\t2026
00000185942\tGilbert Cornelius Then\tDKV\t2026
00000185966\tShalomitha Gracyella\tFTV\t2026
00000185987\tRoyhot Kristian Agatta Panjaitan\tAKUN\t2026
00000186075\tMuhammad Ja Aldys Fawwaz Dzulfighar\tFTV\t2026
00000186125\tNathanael Tristan\tSI\t2026
00000186190\tTengku Azafira Rafakhansa Tafly\tFTV\t2026
00000186220\tKhansa Fitri Shofiyah\tMAN\t2026
00000186233\tTheodorus Bonarsampang Sinaga\tFTV\t2026
00000186261\tCalista Cheryl\tILKOM\t2026
00000186263\tJoshua Bryan Christopher\tTI\t2026
00000186300\tMuhammad Farrel Alvaro\tTI\t2026
00000186455\tAdrian Rizky Aryaputra\tDKV\t2026
00000186485\tJauza Noerparkha\tSI\t2026
00000186502\tArley Danielle\tTI\t2026
00000186505\tDarren Emmanuel Arvindaru\tTE\t2026
00000186536\tMichelle Esterine Christabella\tTF\t2026
00000186555\tAiken Ijaz\tDKV\t2026
00000186590\tFath Abdur Rahman\tTI\t2026
00000186732\tPrisilia Lince Tanor\tILKOM\t2026
00000186758\tMartias Chandra Wijaya\tFTV\t2026
00000186883\tRaffip Sifa Nurizky\tTE\t2026
00000186892\tHienessia Gunawan\tILKOM\t2026
00000186915\tMuhammad Hanif Jibriel\tMAN\t2026
00000186932\tRangga Putra Pratama\tMAN\t2026
00000186978\tChelsea Vanessa Mundung\tILKOM\t2026
00000187026\tRayi Gazza Chairi\tDKV\t2026
00000187100\tRiswan Ali\tMAN\t2026
00000187101\tNashya Alif Gunawan\tFTV\t2026
00000187112\tVina Arthasya Hasan\tMAN\t2026
00000187151\tNakeisha Kinasih Azzahra\tILKOM\t2026
00000187253\tGeorgia Clairance Triputri\tDKV\t2026
00000187256\tDaffa Ibni Ramadhan\tSI\t2026
00000187262\tVara Dwi Aprilia\tMAN\t2026
00000187370\tBias Cahaya Lentera Winanto\tDKV\t2026
00000188135\tKhanza Araya Shafitri\tILKOM\t2026
00000188198\tFelix Aliandri\tFTV\t2026
00000188261\tAhmad Raka Adinata\tILKOM\t2026
00000188426\tVincent Santiago\tFTV\t2026
00000188439\tArio Bimo Bagus Prakoso\tMAN\t2026
00000188475\tKenny Kasih Qonita\tAKUN\t2026
00000188481\tFarel Saputra\tDKV\t2026
00000188500\tHexcel Dinata Wijaya\tMAN\t2026
00000188526\tBrilliandhi Dahlan Suryadinata\tTI\t2026
00000188636\tMuhammad Zidane Al Ghifari\tTI\t2026
00000188756\tEmilya Karla Yosari\tILKOM\t2026
00000188767\tFerando Hosen Lu\tTE\t2026
00000188768\tElvina Nikeisha Sahasika\tMAN\t2026
00000188773\tMuhammad Fatih Nur Rahman\tTI\t2026
00000188848\tAlexandra Rohian Orchidea Rinjani\tSI\t2026
00000188959\tWeasley Jevovich Marvin\tMAN\t2026
00000188981\tDimas Azis Putraagung\tMAN\t2026
00000189131\tDayyan Athar Rasyad\tTI\t2026
00000189140\tCatherine Felicya\tMAN\t2026
00000189142\tBrittany Augusta Manuru\tFTV\t2026
00000189351\tMayra Padma Devi\tILKOM\t2026
00000189369\tMaulika Nurul Apipah\tILKOM\t2026
00000189450\tChrista Maria Anderson\tILKOM\t2026
00000189568\tRaden Roro Deandriana Hanakirana Tri\tSI\t2026
00000189576\tJennifer Christina Kusumadjaya\tFTV\t2026
00000189586\tSyaikhah Firjatullah\tAKUN\t2026
00000189640\tFrederic Arvadhimas Davinda Ginting\tDKV\t2026
00000189715\tVinzha Aulia Zhu\tILKOM\t2026
00000189725\tDhyaksa Bumi Pradipta\tFTV\t2026
00000189774\tArshangela Celina\tDKV\t2026
00000189926\tEdric Tristan Riyandri\tSI\t2026
00000189933\tDinara Fitria Ramadhani\tDKV\t2026
00000189957\tValkeiza Daviano Riza\tMAN\t2026
00000190015\tCherish Samantha\tDKV\t2026
00000190060\tSelma Aulia Nisa\tFTV\t2026
00000190075\tRevalina Rosabel\tILKOM\t2026
00000190078\tNadia Beatrice Ibrahim\tTI\t2026
00000190100\tAurelia Chandra\tDKV\t2026
00000190130\tCarissa Elviana Syakira\tMAN\t2026
00000190211\tHaidar Wafiy Antaya\tTI\t2026
00000190264\tCallula Rashieka Arveandyta\tDKV\t2026
00000190293\tReffany Aristawidya Citra\tMAN\t2026
00000190318\tTimotius Dominick P\tTI\t2026
00000190376\tArri Gibran Tinambunan\tMAN\t2026
00000190378\tMuhammad Fakhrian\tTE\t2026
00000190388\tJustin Erlang Nur Azzam\tTE\t2026
00000190389\tNasya Gadiza Rianti\tTI\t2026
00000190396\tNaurah Fatiyah Ramadhani\tILKOM\t2026
00000190400\tSydney Carissa Tampun\tMAN\t2026
00000190406\tJenifer Wianatan\tSI\t2026
00000190407\tJonathan Melki Lieputra\tFTV\t2026
00000190409\tZianurrahman Al Djambari\tAR\t2026
00000190411\tAxel Putra Kristanto\tILKOM\t2026
00000190421\tBimo Syahid Asmoro\tDKV\t2026
00000190428\tAdyta Arkan Maulana\tTI\t2026
00000190434\tNufail Fathir Kurniawan\tDKV\t2026
00000190436\tDestian Priambaga Susena\tDKV\t2026
00000190441\tNajma Fakhira\tDKV\t2026
00000190451\tNoval Amar Zaki\tTE\t2026
00000190460\tLi .\tMAN\t2026
00000190465\tKentrico Raymond Cang\tDKV\t2026
00000190476\tRay Fendi Latuconsina Sahib\tDKV\t2026
00000190488\tAhmada Kafka Mubina Soebjakto\tFTV\t2026
00000190492\tMichael Delonge Gozali\tFTV\t2026
00000190509\tGhisni Muzakki\tAR\t2026
00000190520\tKhalisha Azahra\tDKV\t2026
00000190534\tBenedicta Abigail Gupita Sari\tDKV\t2026
00000190556\tKeefe Lerome Candra\tILKOM\t2026
00000190561\tSamuel Yuwandy Sim\tHTL\t2026
00000190578\tPutri Nabila Saussan\tFTV\t2026
00000190611\tHeronald Yandi\tMAN\t2026
00000190654\tLeo Nicky Kristian\tFTV\t2026
00000190668\tJonathan Marvel Sala\tAI\t2026
00000190686\tRaihan Syahrul Ramadhan\tMAN\t2026
00000190689\tArabelle Tiana Ahimsa\tDKV\t2026
00000190698\tSemita Nurafidah\tAKUN\t2026
00000190703\tMuhammad Fazle Mawla\tSK\t2026
00000190722\tPutra Divi Kurniawan Ndruru\tSK\t2026
00000190750\tAmelia Syakirah\tMAN\t2026
00000190765\tHaiqa Filzah Nada Angggyta\tMAN\t2026
00000190773\tAliqka Zahra\tMAN\t2026
00000190775\tTassavira .\tDKV\t2026
00000190778\tLeon Karsten Simauw\tDKV\t2026
00000190803\tRasya Raditya Nasution\tILKOM\t2026
00000190817\tDeon Georgio Leoandro\tMAN\t2026
00000190906\tBtari Dianmahesti\tFTV\t2026
00000190940\tOwen Lie\tFTV\t2026
00000190949\tAhmad Usaid Athifurrahman\tFTV\t2026
00000190950\tJerson .\tDKV\t2026
00000190976\tNayyira Fariha\tDKV\t2026
00000190977\tAbdur Rasyid Humaidi\tFTV\t2026
00000190984\tMahardika Mada Myroska\tDKV\t2026
00000191014\tYavie Aditiya Warman\tTI\t2026
00000191026\tSulis Hidayati\tFTV\t2026
00000191037\tSalmah Syakira Alhabsyie\tILKOM\t2026
00000191040\tKelly Tan Pratama\tMAN\t2026
00000191044\tSteve Erwin\tTE\t2026
00000191049\tDeborah Ricca Yolanda\tILKOM\t2026
00000191087\tCaesario Bunyamin\tSK\t2026
00000191088\tLingkan Mitrania Palilingan\tFTV\t2026
00000191120\tYosafat Wijaya Arifin\tAI\t2026
00000191133\tMary Mabelle Gigir\tPJJIK\t2026
00000191137\tStephen Tendjaya\tPJJIK\t2026
00000191153\tRisa Ananda Nabila\tHTL\t2026
00000191165\tJanice Patricia\tMAN\t2026
00000191186\tSaskia Maerani Putri\tMAN\t2026
00000191221\tNikeisha Zahwa Wijayanto\tMAN\t2026
00000191237\tVendy Pratama\tFTV\t2026
00000191238\tMadeline Kayla Tan\tDKV\t2026
00000191246\tYunita Halim Suciadi\tILKOM\t2026
00000191259\tMaisa Ammara Zahir\tDKV\t2026
00000191268\tMichelle Bee\tFTV\t2026
00000191298\tAntonius Marvel Cristiano\tMAN\t2026
00000191302\tPadma Riansyah Adigana\tFTV\t2026
00000191303\tShindi Kirani\tMAN\t2026
00000191306\tKayla Latifa Setyono\tILKOM\t2026
00000191322\tJanice Aurellia Gunawan\tILKOM\t2026
00000191326\tAndika Agna Dwi Alfariz\tAR\t2026
00000191328\tNabila Ramadhani\tFTV\t2026
00000191335\tDeron Satria Kalimasada\tMAN\t2026
00000191352\tMaria Immaculatta Miraclea Pieta Dei\tILKOM\t2026
00000191360\tTashia Ariga Putri\tMAN\t2026
00000191362\tBagus Fathan Aryandana\tTE\t2026
00000191368\tShultan Ramadhan Adelyo\tILKOM\t2026
00000191378\tNurul Pradani\tTI\t2026
00000191392\tFaiz Keywa Chandra\tMAN\t2026
00000191393\tArsy Alifatih Malanton Naiborhu\tMAN\t2026
00000191396\tOzorra Agrasae Pradantya\tDKV\t2026
00000191398\tAidogawa Tjong\tILKOM\t2026
00000191399\tJerriel Akela Liemena\tSK\t2026
00000191447\tKun Khalisa Naafi Prabawa\tFTV\t2026
00000191448\tMoses Febriano Adrian\tHTL\t2026
00000191452\tYoesef Amadeas K\tTI\t2026
00000191468\tFelicity Naniel Barakati\tDKV\t2026
00000191493\tMarie Jane Aji Tiarasuksma\tJR\t2026
00000191507\tLuna Rucita El Tsania\tILKOM\t2026
00000191531\tM Ilham Muzakki\tTI\t2026
00000191533\tBryan Sugiarto\tFTV\t2026
00000191541\tBarbie Haryanto\tMAN\t2026
00000191545\tRajni Sasikirana H\tDKV\t2026
00000191561\tTalitha Nava Azzahra\tILKOM\t2026
00000191605\tM Abhar Abid Widodo\tMAN\t2026
00000191606\tGiselle Fidelia\tFTV\t2026
00000191620\tKaren Meiske Tanaya\tDKV\t2026
00000191697\tMia Irma Dani\tSI\t2026
00000191719\tLovely Isa Andrika\tDKV\t2026
00000191721\tMuhammad Najive Syahraehan\tSI\t2026
00000191722\tRiellando Fiztgerald Timontiling\tDKV\t2026
00000191748\tAzka Aryadhika Pratama\tMAN\t2026
00000191758\tJonathan Elfigo\tMAN\t2026
00000191761\tZeekha Aulya Shifa\tHTL\t2026
00000191769\tCinta Lathifa Az Zahra\tMAN\t2026
00000191802\tMilan Raffa Ramadhan\tAKUN\t2026
00000191858\tSharon Kimiko Engel\tILKOM\t2026
00000191877\tMiechello Alfahri Lubnaa\tTE\t2026
00000191969\tIgnacio Piero Monny\tDKV\t2026
00000191993\tHermione Roselyne Halim\tAR\t2026
00000191994\tGrisvian Richie\tMAN\t2026
00000192015\tSussan Lawrencia Willy\tMAN\t2026
00000192104\tKeissya Yonaelis Nababan\tPJJIK\t2026
00000192130\tFarrel Hisyam\tILKOM\t2026
00000192151\tFitria Cinta Dewi\tAKUN\t2026
00000192195\tSharon Salsabila\tILKOM\t2026
00000192225\tMatthew Reymundo E\tTE\t2026
00000192251\tSalwa Anggiliansyah\tDKV\t2026
00000192257\tRaden Mikhail Arismunandar\tDKV\t2026
00000192318\tMuhammad Wildan Alfarizy\tAR\t2026
00000192589\tErza Itsnain January\tFTV\t2026
00000192631\tRitchie Giovanni\tSI\t2026
00000192641\tBarbie Fiorenza Bachtiar\tTF\t2026
00000192657\tTannia Bilqis Chairunnisa\tSI\t2026
00000192704\tGabriella Kenita Hadi\tTI\t2026
00000192705\tTerrence Laraine\tSK\t2026
00000192708\tAllysa Nawra Maritza Gunawan\tFTV\t2026
00000192781\tMuamar Khadafi\tILKOM\t2026
00000192852\tRaffi Yudha Praditya\tMAN\t2026
00000192942\tAmadeo Shakeel Wiratman\tFTV\t2026
00000192965\tKenley Lionel Manampiring\tTI\t2026
00000192995\tMunif Almer Atthari Ridan\tDKV\t2026
00000193005\tFebrina Riska Ariyanto\tAKUN\t2026
00000193127\tNikeisha Kalyca D\tILKOM\t2026
00000193153\tFatih Arkan Hidayat\tTE\t2026
00000193195\tJoshua Imanuel L\tMAN\t2026
00000193419\tKyla Aurelia Angelo\tFTV\t2026
00000193422\tKristian Han\tILKOM\t2026
00000193442\tAlmer Abrar Rastafarras Karlani\tMAN\t2026
00000193456\tNunik Fatma Syafaliyani\tPJJIK\t2026
00000193470\tMichael Chemus Valentino Ohoiwirin\tDKV\t2026
00000193479\tShazia Danica Haura Bachramsyah\tDKV\t2026
00000193525\tRatu Balqis Putriana\tMAN\t2026
00000193585\tAgnes Sandria\tAKUN\t2026
00000193629\tLunna Andrea Efatarizki Sasmita\tFTV\t2026
00000193672\tKeysha Putri Aulia\tILKOM\t2026
00000193678\tAngeline Bintang Frederica Purba\tFTV\t2026
00000193754\tGilbrant Akbar Algustav\tSK\t2026
00000193758\tWang Peiqi\tDKV\t2026
00000193806\tGhathfaan Ahnaf Al Firaas\tFTV\t2026
00000193809\tFurqan Saputra Chandra\tILKOM\t2026
00000193838\tLandasa Thomas Radinanja\tFTV\t2026
00000193839\tSatria Karuna Marliano\tPJJIK\t2026
00000193847\tHafizh Rafi Alfarizi\tPJJIK\t2026
00000193901\tAraceli Bellinda\tDKV\t2026
00000193970\tFitto Dean Askhia Ubayu\tMAN\t2026
00000193985\tRifat Zaldi Pasha\tILKOM\t2026
00000194024\tKaren Annabel Jose Saleh\tTE\t2026
00000194028\tMaura Siti Shafa Audiansyah\tPJJIK\t2026
00000194079\tDylan Wales Go\tMAN\t2026
00000194097\tVincent Susilo\tTI\t2026
00000194101\tMuhamad Irsyad Adi Prasetyo\tAKUN\t2026
00000194119\tLintang Dipa Nusantara\tILKOM\t2026
00000194160\tBilly Jonathan\tTI\t2026
00000194164\tJonathan Sterling Wijaya\tSI\t2026
00000194219\tJesslyn Felicia\tDKV\t2026
00000194260\tCybill Pearl Ann\tILKOM\t2026
00000194277\tMaliq Sharikha Hadari\tDKV\t2026
00000194284\tSebastian Marvell Lodja\tTE\t2026
00000194292\tCallista Rachel Tesalonika Pardede\tILKOM\t2026
00000194296\tMuhamad Ilham Bayu Setianto\tTI\t2026
00000194306\tAdzani Putri Syarif\tAKUN\t2026
00000194314\tAlvian Heavenly\tMAN\t2026
00000194329\tBenjamin Tristan Assa\tDKV\t2026
00000194351\tSandyka Ari Kurniawan\tMIK\t2026
00000194389\tZaskia Syahrani Rafli\tILKOM\t2026
00000194390\tAura Azkia Lestari\tMAN\t2026
00000194401\tJoel Austen\tSI\t2026
00000194405\tClaudia Anggita Tri Hapsari\tDKV\t2026
00000194406\tFransiscus Federico Pangihutan\tSI\t2026
00000194427\tKudo Bah\tSI\t2026
00000194452\tAngela Stefanny\tTF\t2026
00000194456\tAurora Meisya Noor M\tILKOM\t2026
00000194481\tDastine Tanwinnadi\tTI\t2026
00000194495\tMuhammad Zubari Erland Ananda\tFTV\t2026
00000194547\tAditya Nugraha\tSI\t2026
00000194563\tFadila Hediaty Zahra\tMMT\t2026
00000194571\tSatriyo Prabowo\tFTV\t2026
00000194675\tGhea Cantika Noorsyarifa\tMIK\t2026
00000194677\tDina Riama Simanjuntak\tPJJIK\t2026
00000194707\tNur Alpiyah\tPJJIK\t2026
00000194729\tSiena Avalo Djap\tDKV\t2026
00000194744\tSyabila Pashya Ramadhani\tDKV\t2026
00000194761\tDevi Kartika Dewi\tMMT\t2026
00000194824\tJonathan Joel Krisnawan\tMIK\t2026
00000194886\tDovin Belmiro\tMAN\t2026
00000194942\tSusi Karmaiyati\tPJJIK\t2026
00000195374\tEdi Rahmanto\tMMT\t2026
00000195375\tCheryl Claire\tMDS\t2026
00000195376\tDendy Ardany\tMMT\t2026
00000195467\tJoaquina Christiana Pereira Diasonama\tDKV\t2026
00000195470\tElang Satrio Utomo\tILKOM\t2026
00000195524\tJeihan Ayesha Bintha\tFTV\t2026
00000195533\tJonatan Irwanto\tFTV\t2026
00000195579\tJustin Willy Obadiah\tMAN\t2026
00000195600\tZhafran Emirul Bahri\tAKUN\t2026
00000195608\tJennifer Angeline\tMAN\t2026
00000195613\tMackenzie Sekaya Natasha Siagian\tDKV\t2026
00000195622\tAquini Naswah Nailahana\tMAN\t2026
00000195641\tTitis Sang Ranggalawe\tILKOM\t2026
00000195721\tDifi Nuary Nugroho\tDMT\t2026
00000195800\tArya Pasopati\tFTV\t2026
00000195828\tAmadeo Laurentius Firaldi\tMAN\t2026
00000195884\tSamuel Melvin Keemas Simanjuntak\tFTV\t2026
00000195928\tKrishna Niti Yandha\tDMT\t2026
00000195963\tMuhammad Bima Januri\tDMT\t2026
00000195981\tDorothea Diva Angela S S\tMMT\t2026
00000195989\tFajar Pramana Salim\tMAN\t2026
00000196005\tEnzelika Maduwu\tPJJIK\t2026
00000196011\tHusein Lanang Suharman\tFTV\t2026
00000196015\tRheinald Adyatma Rizqi Wibowo\tMMT\t2026
00000196026\tBrian Farhan Fajrian\tPJJIK\t2026
00000196052\tJessica Paris Ang\tMAN\t2026
00000196056\tKayla Sabrina Zulfah\tMAN\t2026
00000196077\tMuhamad Fachril Alrizky\tTI\t2026
00000196088\tAngela Ami Asmarani\tMMT\t2026
00000196105\tMyckhel Cello Winata\tPJJIK\t2026
00000196122\tDetya Rahma Hamiddah\tPJJIK\t2026
00000196123\tClementino Nardo Taddeo\tPJJIK\t2026
00000196135\tSean Aurelio Jodyan\tAKUN\t2026
00000196136\tSamuel Cliff Richard Siahaan\tTI\t2026
00000196156\tCallista Theodore Laurine\tILKOM\t2026
00000196161\tMuhammad Farrel Faiq Hudzaifar\tILKOM\t2026
00000196179\tPrisca Natassha Graciella Erlambang\tMAN\t2026
00000196180\tBilbian Athaya Wibowo\tFTV\t2026
00000196182\tFanya Zahra Zulaikha\tILKOM\t2026
00000196188\tJessellyn Kimberly Halim\tILKOM\t2026
00000196200\tRatu Savana Faturahman\tDKV\t2026
00000196201\tHarits Akeyla Isvanry Manoppo\tPJJIK\t2026
00000196203\tFebriansyah Darmawan\tILKOM\t2026
00000196234\tNadia Ingka Herlisti\tTI\t2026
00000196239\tBilly Christopher\tPJJIK\t2026
00000196250\tHasnaika Wuga\tPJJIK\t2026
00000196252\tGallant Gates Frederik\tPJJIK\t2026
00000196257\tNovia Nurinnisa Mutia\tMDS\t2026
00000196263\tJessica Adhe Diyan Saputri\tPJJIK\t2026
00000196268\tLaurensius Adrian Chrisastama\tAR\t2026
00000196274\tSteven Gilliane Dhani\tSI\t2026
00000196276\tDericho Videlio Zhan\tDKV\t2026
00000196280\tJonathan Gabriel Then\tDKV\t2026
00000196283\tFernandes Adrian Tanata\tAKUN\t2026
00000196288\tDarren Ferland\tSI\t2026
00000196294\tOlliecia Radhikananda Suwirya\tDKV\t2026
00000196324\tYohanes Merci Widiastomo\tDMT\t2026
00000196325\tMohammad Fariansyah\tMIK\t2026
00000196371\tAlqi Muhammad Alfath\tILKOM\t2026
00000196392\tMia Valeria Christy\tDKV\t2026
00000196394\tBangkit Surya Pratama\tTI\t2026
00000196434\tCharlie Tjokrodinata\tDMT\t2026
00000196448\tDandy Ali Yansyah\tILKOM\t2026
00000196473\tPutri Azzahra\tPJJIK\t2026
00000196474\tZealetta Vio Laurance\tPJJIK\t2026
00000196492\tKlive Nevan Hartnan Deslan\tMAN\t2026
00000196509\tSylva Rivanah\tMAN\t2026
00000196581\tJayden Pandoh\tDKV\t2026
00000196582\tCeline Gouw\tSI\t2026
00000196615\tKevin Marviano Johan\tSI\t2026
00000196665\tGiri Irawan\tAI\t2026
00000196666\tFelysca Novelyn\tILKOM\t2026
00000196671\tAqsaal Kalleef Rashiq Harahap\tFTV\t2026
00000196672\tFarel Lintang Gunawan\tMAN\t2026
00000196675\tGraychel Aowend Bilson\tMAN\t2026
00000196685\tKemal Pasha Adriansah\tFTV\t2026
00000196694\tIzabelle Alexis May\tDKV\t2026
00000196695\tAtanasia Guterres\tPJJIK\t2026
00000196704\tSeptian Mustakim\tILKOM\t2026
00000196777\tJemimah Elizabeth Jonathan\tSI\t2026
00000196779\tMiguel Justin Johnyong\tDKV\t2026
00000196818\tAbigail Natalie Sandjaja\tDKV\t2026
00000196842\tSiti Khalesa Ukaira\tSI\t2026
00000196851\tDenzel Aldrich Phineas Lawalata\tSK\t2026
00000196859\tRetno Qanita Alkhalisa\tMMT\t2026
00000196861\tFerdi Saputra\tFTV\t2026
00000196864\tMutiara Catur Lidya Ningrum\tPJJIK\t2026
00000196869\tDelfan Galang Pratama\tFTV\t2026
00000196879\tKenzie Lim\tDKV\t2026
00000196884\tAntonius Salvatores Lengi Lado\tTF\t2026
00000196917\tFadio Alif Putra Talistan\tJR\t2026
00000196919\tKezia Narthawie\tILKOM\t2026
00000196948\tKezia Gloria Katrena Rumimpunu\tSI\t2026
00000196975\tWahdina Meliana\tMMT\t2026
00000197029\tOktavia Maria Putri\tPJJIK\t2026
00000197060\tMichelle Given Dinata\tMAN\t2026
00000197129\tKaren Cynthia\tJR\t2026
00000197133\tPeter Lim\tMAN\t2026
00000197134\tSamuel Sebastian Singarimbun\tMAN\t2026
00000197168\tTian Eka Junior\tHTL\t2026
00000197196\tRazzle Dave Setiadi\tDKV\t2026
00000197223\tArzella Putri Aprilla\tMAN\t2026
00000197267\tGrant Eddytia Lapik\tFTV\t2026
00000197275\tHafizh Akbar Khoirullah\tTI\t2026
00000197283\tRiatun .\tDMT\t2026
00000197284\tRudi Sutomo\tDMT\t2026
00000197315\tSoleha .\tSK\t2026
00000197316\tSiti Arizka\tPJJIK\t2026
00000197319\tPrabandha .\tTI\t2026
00000197320\tJesslyn Carrington\tILKOM\t2026
00000197351\tSabrina Nirwasita Azaria\tDKV\t2026
00000197352\tTabita Nada Merdeka\tJR\t2026
00000197385\tZufar Andhika Bhayangkara Putra Arin\tDKV\t2026
00000197395\tAl Alif Fitrah Andriansyah\tSI\t2026
00000197405\tNicky Vircan Mangala\tFTV\t2026
00000197410\tDeffaiza Syahira Iskandar\tFTV\t2026
00000197411\tAbel Jedidya Widodo\tFTV\t2026
00000197440\tDiva Rauzatul Phonna\tMAN\t2026
00000197465\tAndreas Aprilino\tTE\t2026
00000197477\tRaymond Richard Hansen\tTI\t2026
00000197489\tMeysa Putri Namira\tILKOM\t2026
00000197509\tAyesha Azwa Khaerati\tILKOM\t2026
00000197525\tJeremy Marc Mangihut Butarbutar\tDKV\t2026
00000197535\tMeysha Putri Rahayu\tMAN\t2026
00000197556\tJason Angelo\tSI\t2026
00000197564\tNabila Sonev\tPJJIK\t2026
00000197567\tIrena Netanya Vashti Petrina\tDKV\t2026
00000197569\tJanu Ghassan Haryanto\tJR\t2026
00000197570\tSabinka Anakyn Chiara\tFTV\t2026
00000197574\tMazaya Paramitha Budiarto\tSI\t2026
00000197575\tKrisna Bagus Tulestiyono\tMAN\t2026
00000197582\tSyaila Alifia Darta\tPJJIK\t2026
00000197586\tYenni Nurjayanti\tPJJIK\t2026
00000197633\tRahmi Naylla Putri Heryanto\tILKOM\t2026
00000197635\tDamar Mahardiko\tILKOM\t2026
00000197662\tKara Glyn Julius\tDKV\t2026
00000197751\tMuhamad Jadil Maula\tAI\t2026
00000197764\tRuben Leonard Jonathan\tMAN\t2026
00000197777\tDewi Fariana Sihite\tILKOM\t2026
00000197787\tStieve Richard Fiandouw\tMAN\t2026
00000197788\tAndhika Rafi Yudhistira\tMAN\t2026
00000197789\tAudrey Zefanya Suhaendi\tFTV\t2026
00000197824\tHansel Hose Amadeus\tPJJIK\t2026
00000197826\tAini Luthfia\tPJJIK\t2026
00000197847\tMuhammad Sakha Dhenandra Wiradikarta\tMAN\t2026
00000197853\tFarrel Avrizal Setio Putra\tMAN\t2026
00000197878\tRevita Adinda Wijaya\tPJJIK\t2026
00000197890\tMarsellino Raihan Suntoro\tTI\t2026
00000197894\tYara Salsabila Sandini\tAKUN\t2026
00000197896\tClayden Neville Tilford\tILKOM\t2026
00000197921\tAdrian Kurniawan\tFTV\t2026
00000197923\tMarcell Hiananto\tFTV\t2026
00000197924\tAbdullah Azzam Arkhana\tTI\t2026
00000197935\tChandra Adinata\tTI\t2026
00000197946\tNashwa Alya Azizah\tMAN\t2026
00000197948\tKhaisha Hauzan Kamal\tPJJIK\t2026
00000197949\tImel Selan\tPJJIK\t2026
00000197953\tNabila Bachie\tPJJIK\t2026
00000197989\tDeden Reza Aryadi\tPJJIK\t2026
00000197990\tMuhammad Zein Al Mafakher\tPJJIK\t2026
00000197991\tMuhammad Fadhlan Sastra Putra\tPJJIK\t2026
00000197992\tEvelyn Virginia Stinton\tPJJIK\t2026
00000197995\tArifa Rafan Ghani\tFTV\t2026
00000197996\tNazla Anatasya Zaskia\tPJJIK\t2026
00000197997\tMuchamad Rafly\tPJJIK\t2026
00000198009\tSyafira Ayla Azzura\tMAN\t2026
00000198016\tNajla Dealova Azzahra\tPJJIK\t2026
00000198034\tMax Well Phieter\tSI\t2026
00000198092\tAngel Anastasya\tDKV\t2026
00000198131\tSilviana Deby\tPJJIK\t2026
00000198169\tMochammad Adlan Syuhada\tSI\t2026
00000198266\tSean Gallen Antoli\tDKV\t2026
00000198275\tMuhammad Dzikry Allafa\tTI\t2026
00000198309\tTristan Pranata\tSI\t2026
00000198394\tEugenia Alexandra Wijaya\tDKV\t2026
00000198442\tEvanuel Sarmulia Damanik\tMAN\t2026
00000198498\tVincent Anderson Kuo\tMAN\t2026
00000198507\tAbdul Khohar\tMMT\t2026
00000198517\tGrace Kesita Ofelia\tDKV\t2026
00000198524\tSteven .\tTI\t2026
00000198545\tMoby Zhafran Auf\tDKV\t2026
00000198550\tAddy Charisma Maryadi\tSI\t2026
00000198552\tMuhammad Allendra Mahardika Putra\tMAN\t2026
00000198570\tRomadhon Dini Day\tPJJIK\t2026
00000198592\tFirdaus Salam Al Ayubi\tDKV\t2026
00000198653\tJordan Christopher Hartono\tILKOM\t2026
00000198747\tMuhamad Javier Ataya\tTE\t2026
00000198764\tAlifio Ulong Bilqisthi\tPJJIK\t2026
00000198779\tAurel Yuanita Hermawan\tILKOM\t2026
00000198816\tDicky Andrea M\tPJJIK\t2026
00000198845\tAndini Astilifia\tPJJIK\t2026
00000198860\tVyeandra Three Poetra\tHTL\t2026
00000198875\tKeysha Malika Ramaditha\tDKV\t2026
00000198883\tNabila Sinar Islami Farid\tPJJIK\t2026
00000198889\tClarissa Julia Putri\tPJJIK\t2026
00000198896\tSheren Oktiva Adam\tMIK\t2026
00000198910\tDhimas Alkautsar Putra Alif Viano\tILKOM\t2026
00000198918\tMuhammad Azizan Maliq Sudais\tILKOM\t2026
00000198958\tClara Shinta Irawan\tDKV\t2026
00000198968\tOriv Davansya\tTE\t2026
00000198974\tCalvin Rafael Zahar\tFTV\t2026
00000199014\tNurul Fitriani\tPJJIK\t2026
00000199044\tMoehammad Delpiero\tSI\t2026
00000199054\tMuhammad Haikal Ath Thariq\tDKV\t2026
00000199085\tNafla .\tPJJIK\t2026
00000199133\tReyqie Aditya Akbar\tILKOM\t2026
00000199167\tFabian Kresna Pasaribu\tMAN\t2026
00000199211\tAditya Yudha Pratama\tTI\t2026
00000199291\tNusaibah Ummara Thufailahasnah Salman\tILKOM\t2026
00000199314\tLouisa Charlotte Putri Wijaya\tFTV\t2026
00000199319\tExcel Abhika Yusuf\tTI\t2026
00000199322\tFirma Ariibah\tILKOM\t2026
00000199381\tAlya Putri Abiwardani\tDKV\t2026
00000199391\tJonathan Justin Rawis\tTI\t2026
00000199401\tArya Dharmaputra Sugianto\tSI\t2026
00000199411\tGabriel Kevino Lumban Raja\tILKOM\t2026
00000199448\tRicky Chandra\tSI\t2026
00000199464\tMatthew Wilson Anggrianto\tDKV\t2026
00000199466\tRosicky Hermansyah\tHTL\t2026
00000199513\tFrengky Simanjuntak\tPJJIK\t2026
00000199522\tThoriq Harizul Ahsan\tMMT\t2026
00000199567\tMuhamad Zaky Shiddiq Ar Rasyid\tAKUN\t2026
00000199597\tSultan Bader Saleh\tMAN\t2026
00000199636\tFidel Wilson Inocencio De Jesus Sanc\tMMT\t2026
00000199669\tFilal Badar Wicaksono\tMAN\t2026
00000199671\tIndah Nuraini\tILKOM\t2026
00000199679\tFahri .\tPJJIK\t2026
00000199698\tJonathan Liandres Edwan\tMDS\t2026
00000199710\tAxel Daniel Sasmita\tMAN\t2026
00000199763\tAbbie Atipinati Djohan\tDKV\t2026
00000199790\tCindy Nathania\tMMT\t2026
00000199798\tPatricia Altanny\tMMT\t2026
00000199801\tJorell Edgar Novemdika Gunawan\tJR\t2026
00000199813\tAnnabelle .\tPJJIK\t2026
00000199814\tYulianti Tju\tILKOM\t2026
00000199870\tAlif Ferry Hegar Santoso\tSK\t2026
00000199895\tRaden Hanu Anugrahamalio Bazaarmakmursubur Pangest\tTI\t2026
00000199918\tMichelle Chandra\tMAN\t2026
00000199934\tKevin Bryan Oktaviano\tILKOM\t2026
00000199935\tRomadhoni Ardiyansyah\tILKOM\t2026
00000200025\tZan Farid\tTI\t2026
00000200038\tSiti Bunga Rasti Diani\tILKOM\t2026
00000200048\tSyauqi Kamal\tFTV\t2026
00000200067\tNevan Dilan Assidqi\tAKUN\t2026
00000200100\tFelicia Anindya Puspita Satriyo\tDKV\t2026
00000200126\tRizki Fathi Abdillah Goutomo\tDKV\t2026
00000200131\tRayia Dzatil Izzah Ikhlas\tPJJIK\t2026
00000200147\tSabar Sentosa Herpiandi\tMAN\t2026
00000200150\tSuprimo Duha\tTI\t2026
00000200173\tAgista Yohana Pratiwi\tILKOM\t2026
00000200174\tAnggun Dela Asti\tPJJIK\t2026
00000200182\tMaulin Berbi Tiluna\tILKOM\t2026
00000200188\tAzka Ahmad Parsa\tFTV\t2026
00000200189\tAdly Alhakim Imam Putra\tFTV\t2026
00000200192\tFajri A Kidjab\tMIK\t2026
00000200208\tDaniel Satrio\tMAN\t2026
00000200209\tFathir Athallah Putra Bachri\tFTV\t2026
00000200210\tKezia Kristian\tILKOM\t2026
00000200231\tZahra Audya Anggraini\tILKOM\t2026
00000200233\tAqela Khairunnisa\tPJJIK\t2026
00000200235\tNovilia Putri\tILKOM\t2026
00000200287\tBernardino Freitas\tMMT\t2026
00000200289\tMarino De Jesus Sousa Mouzinho\tMMT\t2026
00000200291\tMariano Noronha\tMIK\t2026
00000200326\tAllen Marceleno\tAI\t2026
00000200369\tJane Celine\tILKOM\t2026
00000200386\tHasya Sheren Concordia\tILKOM\t2026
00000200396\tAlvarizqi Fathur Rahmansyah\tSI\t2026
00000200412\tJulia Sandranivasa\tDKV\t2026
00000200417\tBardan Afinan\tPJJIK\t2026
00000200420\tMichelle .\tMIK\t2026
00000200428\tCancio Ximenes Soares\tMIK\t2026
00000200430\tEgas De Araujo Moniz\tMIK\t2026
00000200441\tDede Suhendi\tDMT\t2026
00000200443\tMaria Do Ceu De Jesus Fernandes Soar\tMMT\t2026
00000200446\tAdnan Maulana Putra\tMAN\t2026
00000200450\tIsabel Julianty Halim\tPJJIK\t2026
00000200454\tYustinus Agung Eko Prihatno\tMMT\t2026
00000200530\tMuhammad Rayyan Vadzriansyah\tTI\t2026
00000200574\tGabriela Kaori Putri Sasono\tDKV\t2026
00000201212\tSamuel Hayden Saputra\tAKUN\t2026
00000201213\tDevin Rikardo\tTI\t2026
00000201217\tJihan Putri Syafira Madina\tTI\t2026
00000201259\tAndika Putra Shandi\tTI\t2026
00000201270\tRameyza Alya Putri\tTI\t2026
00000201354\tGyfan Putra Supriadi\tDKV\t2026
00000201356\tVebrian Nurulloh\tTI\t2026
00000201374\tKhansa Gian Pratama Ozora\tILKOM\t2026
00000201386\tArdian Radithia\tMAN\t2026
00000201448\tIkhsan Fadhilah\tMAN\t2026
00000201486\tDarren Putra Arfian\tJR\t2026
00000201574\tMutiara Salsabilah\tILKOM\t2026
00000201867\tFadilla Nastitie\tILKOM\t2026
00000201898\tZavieraka Abimanyu Putra Rusiandi\tILKOM\t2026
00000201911\tJoses Ignatius Simanjuntak\tTI\t2026
00000201912\tFaith Annette Barends\tFTV\t2026
00000201953\tSekar Indira Kinasih\tJR\t2026
00000201958\tFaizra Arief Wibowo\tDKV\t2026
00000201970\tDavin Ibrahim\tFTV\t2026
00000201972\tArini Salsabila\tMAN\t2026
00000201984\tVanina Putri Alfianti\tILKOM\t2026
00000202046\tMuhammad Zoel Charizy\tDKV\t2026
00000202053\tMuhammad Hadziq Herti Al Ghaniyyu\tILKOM\t2026
00000202076\tKevin Alexander Franklin Sitepu\tFTV\t2026
00000202103\tMac Renfred Mattaru Mapandin\tSI\t2026
00000202113\tFabian Atara Lantu\tTI\t2026
00000202135\tEleonora Arumingtyas\tTI\t2026
00000202137\tJustin Octaviano\tPJJIK\t2026
00000202139\tClarissa Joyceline\tAKUN\t2026
00000202144\tLaura Tabita Sobuber\tMIK\t2026
00000202151\tSuhaini Siregar\tPJJIK\t2026
00000202214\tKhaira Amira Azahra Putri\tILKOM\t2026
00000202217\tCailiff Jonathan Abbylie\tILKOM\t2026
00000202221\tBella Oktaviani\tTI\t2026
00000202245\tMuhammad Tian Arraafi\tMAN\t2026
00000202275\tAurelia Chintya Bella\tPJJIK\t2026
00000202299\tAlice Joanna Lebang\tDKV\t2026
00000202300\tKenzi Sulaiman Chito\tDKV\t2026
00000202311\tChristian Reyhan\tPAR\t2026
00000202315\tRijkiawati Ana Bella\tPJJIK\t2026
00000202317\tMarcello Gavriel Lukman\tMMT\t2026
00000202319\tSaffa Azzhara Muslim\tMAN\t2026
00000202321\tZefanya Gladys Imanuella\tPJJIK\t2026
00000202353\tErsan Arkana Azka\tDKV\t2026
00000202361\tMohamad Rasya Alghani\tSI\t2026
00000202363\tLuqman Zufar Lubis\tMAN\t2026
00000202378\tTheodore Tobias Manuel\tAKUN\t2026
00000202390\tDaffa Syamsudin\tTE\t2026
00000202399\tRaffa Nandapratama\tPJJIK\t2026
00000202418\tDesy Afrianti\tMIK\t2026
00000202480\tMohammad Aqil Athvihaz\tTI\t2026
00000202487\tJason Antolin Widiyanto\tTI\t2026
00000202523\tRama Darpa Putra Ferezka\tSI\t2026
00000202533\tDenise Michelle Firdaus\tAI\t2026
00000202537\tDaffa Muhammad Al Ghifary Mufti\tMAN\t2026
00000202541\tSafina Rafamiya Anjani\tDKV\t2026
00000202545\tDanell Ryanne Santosa\tDKV\t2026
00000202571\tRaihan Syafiq Muhamad\tSI\t2026
00000202581\tErgizha Farrellingga\tAKUN\t2026
00000202588\tRafa Athala Ghani\tILKOM\t2026
00000202601\tArdana Bayu Herlambang\tTE\t2026
00000202604\tCantika Carissa Dinski\tPJJIK\t2026
00000202618\tRaffeyla Sweetheart Nainggolan\tDKV\t2026
00000202620\tShanley Clement Mashur\tHTL\t2026
00000202622\tTabi Khairan Ali\tSI\t2026
00000202627\tRaja Yesia Vallentino\tMAN\t2026
00000202629\tIrgo Huang\tMAN\t2026
00000202752\tTubagus Nabil Fuad\tPJJIK\t2026
00000202780\tDeandra Abimanyu Joseph\tTI\t2026
00000202785\tMuhammad Ikhlas Sofira\tDKV\t2026
00000202806\tAura Salsabila Fatin\tPJJIK\t2026
00000202837\tJessica Keisha Tjandra\tSI\t2026
00000202841\tAl Fathi Rizky Aqil Syafiq\tFTV\t2026
00000203165\tMuhammad Aqila Zafran\tTI\t2026
00000203185\tNafa Nazara\tMAN\t2026
00000203200\tMichael Nathanael Prayogo\tFTV\t2026
00000203231\tFabio Farrell Lisardi\tDKV\t2026
00000203261\tAravinda Anindya Hermawan\tAKUN\t2026
00000203279\tAthifa Natania Syahidah\tSI\t2026
00000203336\tBernardinus Arya Khrisna Pratama\tILKOM\t2026
00000203436\tRaisyah Dwi Rachmadini\tAKUN\t2026
00000203449\tIbrahim Adi Prasetyo Vincentius Raymond\tMIK\t2026
00000203475\tKiagus Ahmad Rajendra Adinegara\tILKOM\t2026
00000203550\tMuhammad Najwan\tAKUN\t2026
00000203560\tRubiyan Tamzil Akbar\tILKOM\t2026
00000203562\tYonathan Eka Putra Chaerduin\tTF\t2026
00000203590\tPramesti Rahayu Indiyah Murti\tPJJIK\t2026
00000203591\tJang Seochan\tSI\t2026
00000203592\tPutra Van Brilliant\tTI\t2026
00000203599\tSakha Perwira Ramadhan Dewanto\tPJJIK\t2026
00000203600\tMuhammad Daiva Farrell Ammarullah Kunan\tPJJIK\t2026
00000203601\tZidhan Panji Satrio\tJR\t2026
00000203608\tTristan Raissa Ibrahim\tPJJIK\t2026
00000203610\tMuhammad Keysa Fawwaza\tPJJIK\t2026
00000203611\tRahma Lutfi Pasha\tPJJIK\t2026
00000203612\tReyvan Rezqi Ilahi\tPJJIK\t2026
00000203617\tAzharuddiya Ramadhan Habiburrahman\tTI\t2026
00000203630\tOkta Sandria\tILKOM\t2026
00000203635\tZahrah Adeha\tJR\t2026
00000203649\tAndi Muhammad Ramadhan Al Anshar\tDKV\t2026
00000203650\tNagita Alma Zhalfalia\tAKUN\t2026
00000203656\tMuhammad Zaidan Al Hakim\tMAN\t2026
00000203674\tMochammad Arif Aljazairi\tHTL\t2026
00000203677\tDegita Saveika Merakati\tILKOM\t2026
00000203681\tShinta Nurmala\tILKOM\t2026
00000203682\tHasbi Ash Shidiqy\tPJJIK\t2026
00000203684\tGerald Julido Sumardian\tAKUN\t2026
00000203703\tJacky Chun\tILKOM\t2026
00000203712\tLaila Nurrochmah\tPJJIK\t2026
00000203714\tMuhammad Emir Rabbani\tFTV\t2026
00000203715\tMuhammad Dhika Firdaus\tSK\t2026
00000203722\tMuhammad Gibran Raditya Hutama\tMAN\t2026
00000203731\tShuodan .\tMAN\t2026
00000203747\tNikeysha Farras Zahra\tAKUN\t2026
00000203748\tJasmine Mahya Mcrae\tPJJIK\t2026
00000203749\tJason Valerimo Kurniadi Putra\tMAN\t2026
00000203765\tKirana Hanjani\tMAN\t2026
00000203766\tBillian Jeremy\tSI\t2026
00000203768\tAisyah Nasywa Zhafirah\tDKV\t2026
00000203789\tDenda Tri Martio\tPJJIK\t2026
00000203796\tNor Aslina\tMAN\t2026
00000203811\tCliffent Emmanuel Keionne\tDKV\t2026
00000203815\tKenny .\tPJJIK\t2026
00000203839\tGregorius Magnus Finesso\tMIK\t2026
00000203855\tArsyil Majid Assidiq\tTE\t2026
00000203863\tAnnisa Dwi Mutiara\tMDS\t2026
00000203864\tStevanie Ravael Putri\tILKOM\t2026
00000203884\tMuhammad Gibran Sabani\tTI\t2026
00000203886\tNurfadillah .\tILKOM\t2026
00000203887\tJasmine Attira Handriano\tILKOM\t2026
00000203890\tFaizatun Nufus\tPJJIK\t2026
00000203891\tSheera Mae Paulos\tJR\t2026
00000203892\tAldelyn Elfyera\tDKV\t2026
00000203894\tRaisya Rachelda Lestari\tPJJIK\t2026
00000203899\tIlham Difa Alamsyah\tILKOM\t2026
00000203901\tMuhamad Dhafin Athaya Azhari\tILKOM\t2026
00000203910\tAngel Caroline\tPJJIK\t2026
00000203916\tMuhamad Matlail Fazri\tTE\t2026
00000203920\tFikry Ahsin Hafidhullah\tJR\t2026
00000203924\tMuhammad Awliya Aris Sa'Danoer\tMDS\t2026
00000203941\tXoya Happy Lamorra Kartika Dewi\tPJJIK\t2026
00000203947\tDaril Aqila Kimi Sagir\tJR\t2026
00000203954\tFarid Alghifari\tILKOM\t2026
00000203955\tRachmad Wahyu Nugroho\tMIK\t2026
00000203972\tSyeira Diva\tMIK\t2026
00000203975\tRaisya Ayu Ramadhani\tMAN\t2026
00000203981\tMeisya Rido Profilta\tMDS\t2026
00000203983\tRayhan Albert Tarigan\tJR\t2026
00000203985\tSusy Sartika Rumbo\tMIK\t2026
00000203988\tNasywah Hanna Alifia\tTF\t2026
00000203990\tSiti Fatimah\tPJJIK\t2026
00000203993\tFavian Hanif Zasha Ramadhan\tFTV\t2026
00000204012\tAghna Raimi Resno\tMAN\t2026
00000204017\tAtqiya Salsabila\tPJJIK\t2026
00000204021\tRaissa Addiena Shafiqa\tDKV\t2026
00000204024\tMuhammad Zarrell Hafidz Alviansyah\tILKOM\t2026
00000204028\tJovinna Sujanto Dharmadji\tTI\t2026
00000204029\tRifki Firmansyah\tAKUN\t2026
00000204032\tAzka Wibowo\tMAN\t2026
00000204037\tMayka Calista\tPJJIK\t2026
00000204040\tVioletta Joycelyn Tang\tPJJIK\t2026
00000204043\tZhou .\tHTL\t2026
00000204073\tFais Iqbal Pratama Putra\tPJJIK\t2026
00000204077\tGloria Emanuelle Widjaja\tPJJIK\t2026
00000204084\tHaura Ruzqiyyah Ranasta\tILKOM\t2026
00000204089\tMuhamad Rayhan Mubarok\tSK\t2026
00000204091\tRizky Aji Wicaksono\tSI\t2026
00000204101\tAbdullah Fikri Ashri\tMMT\t2026
00000204109\tTiara Widyaningrum\tSI\t2026
00000204110\tDaniel Christian Katihokang\tILKOM\t2026
00000204117\tHasians Gibran Hutabarat\tMAN\t2026
00000204121\tReagan Prajogo\tDKV\t2026
00000204129\tRenjiro Addia Rafid\tTI\t2026
00000204134\tKhanadin Khairunnas\tTI\t2026
00000204135\tKarmelia Putri\tAKUN\t2026
00000204136\tDiva Agresia Yolana Nestiti\tJR\t2026
00000204137\tMuhammad Arsy\tFTV\t2026
00000204138\tAnandita Vasya Azzahra\tDKV\t2026
00000204147\tKaila Nesa Ulya\tILKOM\t2026
00000204152\tMario Christiano Ronaldo\tMAN\t2026
00000204157\tRobert Kesuma\tMAN\t2026
00000204169\tLinia Khairani\tMAN\t2026
00000204179\tMuhammad Kemal Giovanni Usman\tMDS\t2026
00000204184\tRatu Nadine Agillia Siregar\tMAN\t2026
00000204187\tAdelia Rizqi Julia\tPJJIK\t2026
00000204189\tZhafirah Zhafarina\tMAN\t2026
00000204190\tLaurentius Kayne Nathaniel\tTE\t2026
00000204191\tMutiara Pertiwi Sudarman\tILKOM\t2026
00000204192\tKesha Nafsia Matondang\tILKOM\t2026
00000204201\tCandy Aurelia Hans\tILKOM\t2026
00000204204\tSelpia Agustin\tPJJIK\t2026
00000204206\tHanan Yassin Abdurrahman\tMAN\t2026
00000204208\tRaden Mas Khotbah Efren Malika Ramad\tPJJIK\t2026
00000204209\tGiovander Nayaka Surbakti\tPJJIK\t2026
00000204222\tMuhammad Hafiy Dienulhaq\tDKV\t2026
00000204224\tDafina Rahma Dani\tILKOM\t2026
00000204237\tLayla Maysa Akbar\tILKOM\t2026
00000204241\tDennis Kwolen\tTI\t2026
00000204242\tAnthony Lo Tony\tPJJIK\t2026
00000204254\tDanadyaksa Naufal Wirasana\tPJJIK\t2026
00000204273\tUmair Musthafani\tMAN\t2026
00000204289\tMissyel .\tPJJIK\t2026
00000204304\tBintang Kayla Radistia Hanif\tDKV\t2026
00000204462\tLestari Vania Pramanita\tPJJIK\t2026
00000204533\tReza Eka Rianto\tILKOM\t2026
00000204576\tLingga Santanu Setiawan\tAR\t2026
00000204934\tAqil Fatawa\tFTV\t2026
00000205075\tKendrik Yau\tPJJIK\t2026
00000205164\tRiezkha Shafa Aprillia Kakisina\tMAN\t2026
00000205165\tRaziv Aditya Pratama\tAKUN\t2026
00000205466\tZhaviran Ardha Marzuki\tTI\t2026
00000205803\tWestley Wijaya\tMMT\t2026
00000206468\tAmri Banafsah Tribrata\tPJJIK\t2026
00000207053\tSalsabilla Diva Arrahma\tPJJIK\t2026
00000210035\tRayhan Unika Putra\tSK\t2026
00000210445\tDede Juwandi\tFTV\t2026
00000211125\tAdhil Hadi Muhammad\tPJJIK\t2026
00000211126\tMiftachul Jannah\tPJJIK\t2026
00000211127\tOlivia Rahma Dhita\tPJJIK\t2026
00000211128\tMarsyafita Shabrina\tPAR\t2026
00000211129\tReddy Apriano\tDMT\t2026
00000211204\tCandra .\tPJJIK\t2026
00000211314\tLisa Agustina\tPJJIK\t2026
00000212114\tPurwanto .\tMMT\t2026
00000212591\tMichael Joshua Tehupeiory\tHTL\t2026
00000213263\tAzura Berliana Citra Aulia\tSI\t2026
00000213360\tTeana Orleane Pramono\tDKV\t2026
00000213389\tDevita Ixafitria Styadi\tAKUN\t2026
00000213697\tMuhammad Hefrizal Fahrezi\tSI\t2026
00000213858\tYosefin Arta Simbolon\tAKUN\t2026
00000214156\tMadina Efanh\tPJJIK\t2026
00000214221\tDeana Andriani\tILKOM\t2026
00000214345\tSiti Nurhalizah\tPJJIK\t2026
00000214382\tPanji Tri Utama\tPJJIK\t2026
00000214464\tSabina Nazva\tPJJIK\t2026
00000214619\tNajwa Hayatussyifa\tPJJIK\t2026
00000214641\tAnindya Puspaningsih\tFTV\t2026
00000214882\tShalhan Adzana Wangsakesuma\tFTV\t2026
00000214969\tMuhammad Akbar Atallah\tPJJIK\t2026
00000215317\tKhalisha Meydina Pasha\tPJJIK\t2026
00000215455\tDaniel Thong\tTI\t2026
00000215477\tDevin Gunawan\tMAN\t2026
00000215756\tGusti Wibowo\tPJJIK\t2026
00000218273\tMuhamad Nur Fauqonurri\tILKOM\t2026
00000218438\tAyashi Tsani Shaldani\tFTV\t2026
00000218509\tMuhammad Athar Dinata\tSK\t2026
00000218732\tArdhia Pramesti Regita Cahyani\tILKOM\t2026
00000218917\tJhon Fajar Silalahi\tSI\t2026
00000219034\tAndrew Laurent Iglesias\tAR\t2026
00000219189\tMohammad Rizqi Safirul Kamal\tPJJIK\t2026
00000219200\tMohamad Arifin\tPJJIK\t2026
00000219279\tAaron Juan Carlos\tMAN\t2026
00000219578\tVincent Jovan Efendih\tFTV\t2026
00000219639\tAnindya Adara Namitha\tPJJIK\t2026
00000219650\tAliqa Fitri Rustandi\tPJJIK\t2026
00000219653\tYudica Idola Pasaribu\tPJJIK\t2026
00000219715\tYohana Sihol Marito Manurung\tMIK\t2026
00000219769\tNaida Andreani\tMAN\t2026
00000219893\tJiyoung Choy\tHTL\t2026
00000220029\tRaja Adedia Davarel Pratama\tAI\t2026
00000220031\tMiranda Reginna Lumopa\tMAN\t2026
00000220041\tSarah Saraswati Manurung\tMDS\t2026
00000220109\tCallysta Azzahra Putri K\tDKV\t2026
`;

const mahasiswaBaru2026Data: MahasiswaBaruSeedData[] = mahasiswaBaru2026Tsv
  .trim()
  .split("\n")
  .map((row) => {
    const [nim, name, prodi, angkatan] = row.split("\t");

    return { nim, name, prodi, angkatan: Number(angkatan) };
  });

export { mahasiswaBaru2026Data };
