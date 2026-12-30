// نصوص الواجهة: [العربية، الإنجليزية، الإندونيسية]. يولَّد من جدول الترجمة.
const I18N_UI = [["{0} غابة، {1} مركز تجارة","{0} forest sites, {1} trade centres","{0} lokasi hutan, {1} pusat perdagangan"],
["{0} من {1}","{0} of {1}","{0} dari {1}"],
["{0} موقعاً","{0} sites","{0} lokasi"],
["أخذتَ العود وتركتَ الأشجار قائمة، كما يفعل البينان كثيراً: يقطعون الخشب الدهني وحده.","You took the agarwood and left the trees standing, as the Penan often do: they cut out only the resinous wood.","Anda mengambil gaharunya dan membiarkan pohon-pohonnya tetap berdiri, seperti yang sering dilakukan orang Penan: mereka hanya memotong kayu yang berdamar."],
["أخذتَ العود وتركتَ الشجرة قائمة.","You took the agarwood and left the tree standing.","Anda mengambil gaharunya dan membiarkan pohonnya tetap berdiri."],
["أشجار فيها عود وجدتَها","Agarwood-bearing trees you found","Pohon bergaharu yang Anda temukan"],
["أشجار قطعتَها","Trees you felled","Pohon yang Anda tebang"],
["أعد المجلس","Start over","Ulangi majelis"],
["أقل من AB","Below AB","Di bawah AB"],
["أنت في أعالي الجدول","You are at the head of the stream","Anda berada di hulu anak sungai"],
["أنواع مسجلة","Recorded species","Jenis yang tercatat"],
["إلى الفرز","On to sorting","Lanjut ke pemilahan"],
["إلى المخيم بما جمعت","To camp with what you collected","Ke kemah dengan hasil yang terkumpul"],
["ابدأ من جديد","Start again","Mulai lagi"],
["اختبر بالساطور","Test with the machete","Uji dengan parang"],
["اختبر بالساطور عند الجذور","Test with the machete at the roots","Uji dengan parang di bagian akar"],
["اختر جزيرة من الأعلى أو اضغط عليها في الخريطة.","Choose an island above, or tap it on the map.","Pilih pulau di atas, atau ketuk pulaunya di peta."],
["ادخل الغابة من جديد","Enter the forest again","Masuk hutan lagi"],
["اسمك","Your name","Nama Anda"],
["اضغط على أي نقطة في الخريطة أو اسم في القائمة.","Tap any point on the map or a name in the list.","Ketuk titik mana pun di peta atau nama di daftar."],
["اطرق الجذع","Knock on the trunk","Ketuk batangnya"],
["اعرض لقبي","Show my title","Tampilkan gelar saya"],
["اقطع الشجرة","Fell the tree","Tebang pohonnya"],
["اكتب اسمك على الشهادة","Write your name on the certificate","Tulis nama Anda di sertifikat"],
["اكشطه كله عني","Scrape it all for me","Kerok semuanya untuk saya"],
["الأرخبيل كله","The whole archipelago","Seluruh Nusantara"],
["الأنواع","Species","Jenis"],
["الارتفاع الأقصى من 900 م","Maximum elevation, out of 900 m","Ketinggian maksimum, dari 900 m"],
["الارتفاع:","Elevation:","Ketinggian:"],
["الاستخراج","Extraction","Pengambilan"],
["البيئة:","Habitat:","Habitat:"],
["التاجر يفرز بالعين واليد: كلما كانت القطعة أغمق وأثقل علت درجتها. طابق لون القطعة مع الدرجة. أسماء الدرجات من عُرف سوق العود.","The trader sorts by eye and hand: the darker and heavier the piece, the higher its grade. Match the colour of the piece to the grade. The grade names come from agarwood market lore.","Pedagang memilah dengan mata dan tangan: makin gelap dan berat potongannya, makin tinggi kelasnya. Cocokkan warna potongan dengan kelasnya. Nama-nama kelas berasal dari kebiasaan pasar gaharu."],
["الجرح. فأس أو حشرة أو صاعقة.","The wound. An axe, an insect or a lightning strike.","Luka. Kapak, serangga, atau petir."],
["الجزيرة","Island","Pulau"],
["الحالة:","Status:","Status:"],
["الحصيلة","The haul","Hasil"],
["السؤال {0} من {1} · النتيجة {2}","Question {0} of {1} · Score {2}","Pertanyaan {0} dari {1} · Skor {2}"],
["السؤال التالي","Next question","Pertanyaan berikutnya"],
["الشجرة {0}","Tree {0}","Pohon {0}"],
["الشجرة السليمة لا عود فيها. قدّر الباحثون أن واحدة من كل عشر فيها عود، ووجدت دراسة غونونغ بالونغ النصف. أمامك ست أشجار وخمس ضربات ساطور. اضغط على شجرة وافحصها.","A healthy tree holds no agarwood. Researchers estimated that one tree in ten contains it, and the Gunung Palung study found half. You have six trees and five machete cuts. Tap a tree and inspect it.","Pohon yang sehat tidak mengandung gaharu. Para peneliti memperkirakan satu dari sepuluh pohon mengandungnya, dan studi Gunung Palung menemukan separuhnya. Di depan Anda ada enam pohon dan lima tebasan parang. Ketuk sebuah pohon dan periksalah."],
["العود هو الخشب الداكن المشبع بالدهن وحده. اسحب إصبعك على القطعة لتكشط الخشب الأبيض عنه. كل ما بقي من الأبيض ينزل بالدرجة.","Agarwood is only the dark, resin-soaked wood. Drag your finger across the piece to scrape the white wood off it. Any white wood left lowers the grade.","Gaharu hanyalah kayu gelap yang jenuh damar. Geser jari Anda di atas potongan itu untuk mengerok kayu putihnya. Kayu putih yang tersisa menurunkan kelasnya."],
["الغابة","The forest","Hutan"],
["الغرب، سومطرة وكاليمنتان، أرض مجموعة «مالاكنسيس» التي عرفها التجار منذ قرون. والشرق، من سولاويزي إلى بابوا، أرض «فيلاريا» والجيرينوبس، وإليه انتقل ثقل الحصاد البري منذ أواخر التسعينات.","The west, Sumatra and Kalimantan, is the land of the “malaccensis” group that traders have known for centuries. The east, from Sulawesi to Papua, is the land of “filaria” and Gyrinops, and the weight of the wild harvest has shifted there since the late 1990s.","Barat, Sumatera dan Kalimantan, adalah tanah kelompok “malaccensis” yang sudah dikenal pedagang selama berabad-abad. Timur, dari Sulawesi hingga Papua, adalah tanah “filaria” dan Gyrinops, dan ke sanalah beban panen alam bergeser sejak akhir 1990-an."],
["الفرز","Sorting","Pemilahan"],
["الفرز الصحيح","Correct sorting","Pemilahan yang benar"],
["القطعة {0} من {1}: في أي سلة؟","Piece {0} of {1}: which basket?","Potongan {0} dari {1}: keranjang yang mana?"],
["المصدر:","Source:","Sumber:"],
["المصدر: دونوفان وبوري 2004، باولي وزملاؤه 2001، تقرير TRAFFIC. انظر <a href=\"#sources\">المصادر</a>.","Source: Donovan and Puri 2004, Paoli et al. 2001, the TRAFFIC report. See <a href=\"#sources\">Sources</a>.","Sumber: Donovan dan Puri 2004, Paoli dkk. 2001, laporan TRAFFIC. Lihat <a href=\"#sources\">Sumber</a>."],
["المقاطعة","Province","Provinsi"],
["الموثّق حصة المقاطعة لا الموقع","Documented: the provincial quota, not the site","Yang terdokumentasi kuota provinsi, bukan lokasinya"],
["الموطن:","Range:","Sebaran:"],
["النخلة الشوكية تدل البينان على أن شجر العود ينبت هنا، لا على أن الشجرة مصابة.","The spiny palm tells the Penan that agarwood trees grow here, not that this tree is infected.","Palem berduri itu memberi tahu orang Penan bahwa pohon gaharu tumbuh di sini, bukan bahwa pohon ini terinfeksi."],
["انتهت ضرباتك ولم تجد عوداً. هكذا يعود كثير من الجامعين.","Your cuts are used up and you found no agarwood. Many collectors come home this way.","Tebasan Anda habis dan Anda tidak menemukan gaharu. Banyak pencari gaharu pulang seperti ini."],
["انسخ النتيجة","Copy result","Salin hasil"],
["انكشف من العود:","Agarwood exposed:","Gaharu yang tersingkap:"],
["تاجر متمرّس","Seasoned Trader","Pedagang Kawakan"],
["تريبل سوبر","Triple Super","Triple Super"],
["تفرز الشجرة دهناً عطرياً داكناً حول الجرح ليحاصر الفطر.","The tree secretes a dark, fragrant resin around the wound to wall off the fungus.","Pohon mengeluarkan damar wangi berwarna gelap di sekitar luka untuk mengepung jamur."],
["ثقوب حشرات صغيرة في الجذع","Small insect holes in the trunk","Lubang-lubang kecil serangga di batang"],
["ثقوب حشرات عند الجذور","Insect holes at the roots","Lubang serangga di bagian akar"],
["حصة 2021","2021 quota","Kuota 2021"],
["حصة الحصاد البري 2021","Wild-harvest quota, 2021","Kuota panen alam 2021"],
["حصة الشرق 2021","Eastern quota, 2021","Kuota timur 2021"],
["حصة الغرب 2021","Western quota, 2021","Kuota barat 2021"],
["حصة المقاطعة","provincial quota","kuota provinsi"],
["خبير الغابات","Forest Expert","Pakar Hutan"],
["خذ العود واترك الشجرة","Take the agarwood and leave the tree","Ambil gaharunya dan biarkan pohonnya"],
["دبل سوبر","Double Super","Double Super"],
["رجعتَ بعود ثقيل","You came back with heavy agarwood","Anda pulang membawa gaharu yang berat"],
["رجعتَ بعود من الدرجات الأدنى","You came back with agarwood of the lower grades","Anda pulang membawa gaharu kelas bawah"],
["سوبر","Super","Super"],
["شجر العود شجر ظلّ تحت الغابة. والبينان يجدون المصاب منه غالباً على الضفاف الشديدة الانحدار للجداول الجافة، وعلى السفوح والحواف.","Agarwood trees are shade trees of the understorey. The Penan most often find infected ones on the very steep banks of dry streams, and on slopes and ridges.","Pohon gaharu adalah pohon naungan di lapisan bawah hutan. Orang Penan paling sering menemukan pohon yang terinfeksi di tebing yang sangat curam pada alur sungai kering, serta di lereng dan punggung bukit."],
["شجرة سليمة. خشب أبيض خفيف لا رائحة له ولا قيمة.","A healthy tree. Light, white wood with no scent and no value.","Pohon sehat. Kayu putih yang ringan, tanpa aroma dan tanpa nilai."],
["شجرة في الهكتار","trees per hectare","pohon per hektare"],
["شققتَ إلى قلب الخشب: <b>أبيض نظيف</b>. لا عود. الجامع الخبير يتركها ولا يعيد الضرب.","You cut to the heartwood: <b>clean white</b>. No agarwood. An experienced collector leaves it and does not cut again.","Anda membelah sampai ke teras kayu: <b>putih bersih</b>. Tidak ada gaharu. Pencari yang berpengalaman meninggalkannya dan tidak menebas lagi."],
["شققتَ عند الجذور: <b>خشب داكن دهني</b>. فيها عود، في الجذور.","You cut at the roots: <b>dark, resinous wood</b>. It holds agarwood, in the roots.","Anda membelah di bagian akar: <b>kayu gelap berdamar</b>. Ada gaharunya, di akar."],
["شققتَ عند العلامة: <b>خشب داكن دهني</b>. فيها عود، في الجذع.","You cut at the sign: <b>dark, resinous wood</b>. It holds agarwood, in the trunk.","Anda membelah di tempat tandanya: <b>kayu gelap berdamar</b>. Ada gaharunya, di batang."],
["شيخ العود","Sheikh of Oud","Syekh Gaharu"],
["صحيح.","Correct.","Benar."],
["صورة مولّدة للإيضاح","Generated image, for illustration","Gambar buatan, untuk ilustrasi"],
["ضربات الساطور الباقية: <b>{0}</b> · في السلة: <b>{1}</b>","Machete cuts left: <b>{0}</b> · In the basket: <b>{1}</b>","Sisa tebasan parang: <b>{0}</b> · Di keranjang: <b>{1}</b>"],
["طالب في المجلس","Student of the Majlis","Murid Majelis"],
["طرقتَ الجذع: <b>صوت أجوف</b>. علامة يعرفها البينان.","You knocked on the trunk: <b>a hollow sound</b>. A sign the Penan know.","Anda mengetuk batangnya: <b>bunyi berongga</b>. Tanda yang dikenal orang Penan."],
["طرقتَ الجذع: صوت مصمت.","You knocked on the trunk: a solid sound.","Anda mengetuk batangnya: bunyi padat."],
["عقدة وانتفاخ في الجذع","A knot and swelling on the trunk","Benjolan dan pembengkakan di batang"],
["عند البيع، التاجر في الغالب يعطي الخليط كله درجة واحدة متوسطة، ولهذا يبيع الجامعون قطع الدرجة الأولى وحدها. في كاليمنتان الغربية سنة 1996 كان الوسيط يدفع 200 إلى 300 دولار لكيلو أعلى درجة. ويخرج الجامعون في مجموعات من واحد إلى خمسة أقارب يتقاسمون التكلفة والربح بالتساوي.","At sale, the trader usually gives the whole mix a single middling grade, which is why collectors sell their first-grade pieces separately. In West Kalimantan in 1996 the middleman paid 200 to 300 US dollars for a kilo of the top grade. Collectors go out in groups of one to five relatives who share costs and profit equally.","Saat dijual, pedagang biasanya memberi seluruh campuran satu kelas menengah, karena itu para pencari menjual potongan kelas satu secara terpisah. Di Kalimantan Barat pada 1996 pengepul membayar 200 sampai 300 dolar AS untuk satu kilo kelas tertinggi. Para pencari berangkat dalam kelompok satu sampai lima kerabat yang membagi rata biaya dan keuntungan."],
["عُرف السوق","market lore","kebiasaan pasar"],
["غابة طبيعية","Natural forest","Hutan alam"],
["غابة فيها ست أشجار عود","A forest with six agarwood trees","Hutan dengan enam pohon gaharu"],
["غير مفصّلة","Not broken down","Tidak dirinci"],
["فتح المصدر","Open the source","Buka sumber"],
["في الأطلس:","In the atlas:","Di atlas:"],
["في التقارير الرسمية أسماء لطرق الحصاد: «باهات» بالإزميل، و«توبوك» بالتقطيع في كاليمنتان الشرقية.","Official reports name the harvesting methods: “pahat”, with a chisel, and “tubuk”, by chopping, in East Kalimantan.","Laporan resmi menyebut nama cara panen: “pahat”, dengan pahat, dan “tubuk”, dengan mencincang, di Kalimantan Timur."],
["قطعة خشب تُكشط حتى يظهر العود","A piece of wood being scraped until the agarwood shows","Sepotong kayu yang dikerok sampai gaharunya tampak"],
["قطعتَ الشجرة كلها. هذا ما جرى في غونونغ بالونغ: في موجة 1991 قُطع نحو ثلاثة أرباع الأشجار، ونصفها لم يكن فيه عود.","You felled the whole tree. This is what happened at Gunung Palung: in the 1991 wave about three quarters of the trees were cut, and half of them held no agarwood.","Anda menebang seluruh pohon. Inilah yang terjadi di Gunung Palung: pada gelombang 1991 sekitar tiga perempat pohon ditebang, dan separuhnya tidak mengandung gaharu."],
["قطعتَ الشجرة وأخذتَ عودها.","You felled the tree and took its agarwood.","Anda menebang pohonnya dan mengambil gaharunya."],
["قلب أسود ثقيل مشبع بالدهن. هذا أغلى ما في الشجرة.","A heavy black heart soaked in resin. This is the most valuable part of the tree.","Teras hitam yang berat dan jenuh damar. Inilah bagian pohon yang paling mahal."],
["كثافة الأشجار في الجرد الوطني","Tree density in the national forest inventory","Kerapatan pohon dalam inventarisasi hutan nasional"],
["كيلو","kg","kg"],
["كيلو حصة الحصاد البري 2021","kg wild-harvest quota, 2021","kg kuota panen alam 2021"],
["لا رقم منشور","No published figure","Tidak ada angka terbit"],
["لا علامة ظاهرة. جذع مستقيم ولحاء سليم.","No visible sign. A straight trunk and sound bark.","Tidak ada tanda yang tampak. Batang lurus dan kulit kayu utuh."],
["لحاء متساقط","Shed bark","Kulit kayu mengelupas"],
["لقبي في مجلس الخبرة «{0}» ({1} من {2}) في أطلس العود الإندونيسي.","My title in the Experts' Majlis is “{0}” ({1} of {2}) in the Atlas of Indonesian Oud.","Gelar saya di Majelis Ahli adalah “{0}” ({1} dari {2}) di Atlas Gaharu Indonesia."],
["ليست هذه.","Not this one.","Bukan yang ini."],
["مجلس الخبرة · أطلس العود الإندونيسي","The Experts' Majlis · Atlas of Indonesian Oud","Majelis Ahli · Atlas Gaharu Indonesia"],
["مجموعة {0}","{0} group","Kelompok {0}"],
["مجموعة السوق","Market group","Kelompok pasar"],
["مركز تجارة","Trade centre","Pusat perdagangan"],
["من أين يأتي العود؟","Where does agarwood come from?","Dari mana gaharu berasal?"],
["من عُرف السوق","From market lore","Dari kebiasaan pasar"],
["مواقع في الأطلس","Sites in the atlas","Lokasi di atlas"],
["موثّق في المصادر","Documented in sources","Terdokumentasi dalam sumber"],
["موقع واحد","1 site","1 lokasi"],
["موقعاً، {0} منها موثّقة","sites, {0} of them documented","lokasi, {0} di antaranya terdokumentasi"],
["نخلة «نييفونغ» الشوكية بجوارها","The spiny “nyivung” palm beside it","Palem berduri “nyivung” di sampingnya"],
["نظافة الكشط","Scraping cleanliness","Kebersihan kerokan"],
["نظّف العود من الخشب الأبيض","Clean the agarwood of its white wood","Bersihkan gaharu dari kayu putihnya"],
["نوعاً منتجاً للعود","agarwood-producing species","jenis penghasil gaharu"],
["نُسخت النتيجة. الصقها في الواتساب.","Result copied. Paste it into WhatsApp.","Hasil disalin. Tempelkan di WhatsApp."],
["هذه {0}.","This one is {0}.","Ini {0}."],
["ورق متساقط بكثرة تحتها","Heavy leaf fall beneath it","Banyak daun gugur di bawahnya"],
["يتشبّع الخشب بالدهن فيثقل ويغمق لونه.","The wood becomes saturated with resin, grows heavy and darkens.","Kayu menjadi jenuh damar, lalu bertambah berat dan warnanya menggelap."],
["يدخل الفطر من الجرح، وتبدأ الشجرة بالدفاع عن نفسها.","Fungus enters through the wound, and the tree begins to defend itself.","Jamur masuk melalui luka, dan pohon mulai mempertahankan diri."]];
const I18N_HTML = {
 "title": [
  "Atlas of Indonesian Oud",
  "Atlas Gaharu Indonesia"
 ],
 "eyebrow": [
  "From the dark of the forest to the embers of the censer",
  "Dari gelapnya hutan ke bara pedupaan"
 ],
 "h1": [
  "Atlas of Indonesian Oud",
  "Atlas Gaharu Indonesia"
 ],
 "lede": [
  "Seventeen thousand islands, and in the heart of some of them a wounded tree makes the costliest perfume on earth: oud, traded as agarwood and known in Indonesia as gaharu. Here are its forests, site by site, with their species, their histories and their sources.",
  "Tujuh belas ribu pulau, dan di jantung sebagian di antaranya ada pohon terluka yang menghasilkan wewangian termahal di dunia: gaharu, yang di Timur Tengah disebut oud. Inilah hutan-hutannya, lokasi demi lokasi, lengkap dengan jenis, sejarah, dan sumbernya."
 ],
 "cta1": [
  "Enter the forest and search for agarwood",
  "Masuk hutan dan cari gaharu"
 ],
 "cta2": [
  "Open the map",
  "Buka peta"
 ],
 "n1": [
  "Map",
  "Peta"
 ],
 "n2": [
  "Species",
  "Jenis"
 ],
 "n3": [
  "River of Time",
  "Sungai Waktu"
 ],
 "n4": [
  "The Collector's Journey",
  "Perjalanan Pencari"
 ],
 "n5": [
  "The Tree's Secret",
  "Rahasia Pohon"
 ],
 "n6": [
  "Compare",
  "Perbandingan"
 ],
 "n7": [
  "Experts' Majlis",
  "Majelis Ahli"
 ],
 "n8": [
  "Sources",
  "Sumber"
 ],
 "f0": [
  "All",
  "Semua"
 ],
 "kw": [
  "Natural forest",
  "Hutan alam"
 ],
 "kt": [
  "Trade centre",
  "Pusat perdagangan"
 ],
 "lgm": [
  "Site itself not documented",
  "Lokasinya sendiri tidak terdokumentasi"
 ],
 "s1h": [
  "The Living Map",
  "Peta Hidup"
 ],
 "s1p": [
  "Choose an island, then tap any site. A gold dot is a forest or natural habitat, and a ring is a trade centre. A dashed outline means the site itself is not documented: either a name from market lore, or a province with an official quota but no named forest. “Documented” means the source mentions the site as the card describes it; not every card proves that a producing forest exists there.",
  "Pilih pulau, lalu ketuk lokasi mana pun. Titik emas adalah hutan atau habitat alami, dan cincin adalah pusat perdagangan. Garis putus-putus berarti lokasinya sendiri tidak terdokumentasi: bisa berupa nama dari kebiasaan pasar, atau provinsi yang punya kuota resmi tanpa hutan yang disebut namanya. Kata “terdokumentasi” berarti sumber menyebut lokasi itu sebagaimana tertulis di kartu; tidak setiap kartu membuktikan adanya hutan penghasil gaharu di sana."
 ],
 "s2h": [
  "Thirteen species, and two groups in the market",
  "Tiga belas jenis, dan dua kelompok di pasar"
 ],
 "s2p": [
  "Official bodies divide Indonesian agarwood into two groups: “malaccensis” in the west (Sumatra and Kalimantan), and “filaria” in the east, together with the Gyrinops species.",
  "Lembaga resmi membagi gaharu Indonesia menjadi dua kelompok: “malaccensis” di barat (Sumatera dan Kalimantan), dan “filaria” di timur beserta jenis-jenis Gyrinops."
 ],
 "s3h": [
  "River of Time",
  "Sungai Waktu"
 ],
 "s3p": [
  "From the books of the Arab geographers to the CITES quotas.",
  "Dari kitab para ahli geografi Arab hingga kuota CITES."
 ],
 "s4h": [
  "The Collector's Journey",
  "Perjalanan Pencari Gaharu"
 ],
 "s4p": [
  "Enter the forest as an agarwood collector does: look for the infected tree by its signs, test it with the machete, take its agarwood, clean it and sort it.",
  "Masuki hutan seperti seorang pencari gaharu: cari pohon yang terinfeksi dari tanda-tandanya, uji dengan parang, ambil gaharunya, bersihkan, lalu pilah."
 ],
 "s5h": [
  "The Tree's Secret",
  "Rahasia Pohon"
 ],
 "s5p": [
  "A healthy tree has white wood with no scent. Agarwood is what the tree makes when it is wounded. Move the years and watch.",
  "Pohon yang sehat berkayu putih tanpa aroma. Gaharu adalah apa yang dibuat pohon ketika terluka. Geser tahunnya dan saksikan."
 ],
 "yrs": [
  "Age of the wound: <b id=\"yrsOut\">0</b> years",
  "Umur luka: <b id=\"yrsOut\">0</b> tahun"
 ],
 "fact1": [
  "Market grades as traders know them, from the top: <b>Triple Super</b>, <b>Double Super</b>, <b>Super</b>, <b>AB</b>, then <b>below AB</b>. These come from market lore.",
  "Kelas pasar sebagaimana dikenal para pedagang, dari yang tertinggi: <b>Triple Super</b>, <b>Double Super</b>, <b>Super</b>, <b>AB</b>, lalu <b>di bawah AB</b>. Ini berasal dari kebiasaan pasar."
 ],
 "fact2": [
  "At Gunung Palung agarwood was found in only half of the trees, and more often in the uplands than in the lowlands.",
  "Di Gunung Palung gaharu hanya ditemukan pada separuh pohon, dan lebih sering di dataran tinggi daripada di dataran rendah."
 ],
 "s6h": [
  "Island against island",
  "Pulau lawan pulau"
 ],
 "s6p": [
  "Figures from the sources only. Where we found no published figure, we left it blank.",
  "Hanya angka dari sumber. Yang tidak kami temukan angka terbitnya, kami biarkan kosong."
 ],
 "cmpA": [
  "First",
  "Pertama"
 ],
 "cmpB": [
  "Second",
  "Kedua"
 ],
 "s7h": [
  "The Experts' Majlis",
  "Majelis Ahli"
 ],
 "s7p": [
  "Ten questions from this atlas. At the end, your title and your certificate.",
  "Sepuluh pertanyaan dari atlas ini. Di akhir, gelar dan sertifikat Anda."
 ],
 "s8h": [
  "Sources",
  "Sumber"
 ],
 "s8p": [
  "Every card in the atlas carries its source number. Point positions on the map are approximate, to indicate the area rather than exact coordinates.",
  "Setiap kartu di atlas memuat nomor sumbernya. Posisi titik di peta bersifat perkiraan, untuk menunjukkan kawasan, bukan koordinat pasti."
 ],
 "foot": [
  "Atlas of Indonesian Oud. Its material was gathered from scientific studies and official Indonesian and international documents, and from market lore where stated.",
  "Atlas Gaharu Indonesia. Bahannya dihimpun dari kajian ilmiah serta dokumen resmi Indonesia dan internasional, dan dari kebiasaan pasar bila disebutkan demikian."
 ],
 "a.nav": [
  "Atlas sections",
  "Bagian atlas"
 ],
 "a.isl": [
  "Islands",
  "Pulau"
 ],
 "a.kind": [
  "Site type",
  "Jenis lokasi"
 ],
 "a.map": [
  "Map of Indonesia and agarwood sites",
  "Peta Indonesia dan lokasi gaharu"
 ],
 "a.trunk": [
  "Cross-section of an agarwood trunk changing over the years",
  "Penampang batang pohon gaharu yang berubah seiring tahun"
 ]
};
