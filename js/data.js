/* Dữ liệu bài học. Mỗi từ: [chữ Hán, pinyin, nghĩa]. Hội thoại: [người nói, chữ Hán, pinyin, nghĩa]. */
window.TONES = [
  { n: 1, name: "Thanh 1 — ngang cao", mark: "ā", pts: "0,10 100,10", tip: "Giữ giọng cao và đều, kéo dài như khi hát một nốt cao. Gần thanh ngang tiếng Việt nhưng cao hơn." },
  { n: 2, name: "Thanh 2 — đi lên", mark: "á", pts: "0,50 100,10", tip: "Từ giữa đi lên cao, như khi hỏi lại “hả?”. Gần thanh sắc tiếng Việt." },
  { n: 3, name: "Thanh 3 — xuống rồi lên", mark: "ǎ", pts: "0,40 45,75 100,20", tip: "Hạ giọng xuống thấp rồi lên lại. Gần thanh hỏi tiếng Việt. Khi nói nhanh thường chỉ đọc phần thấp." },
  { n: 4, name: "Thanh 4 — đi xuống", mark: "à", pts: "0,10 100,75", tip: "Từ cao rơi xuống thấp, dứt khoát như khi ra lệnh. Gần thanh huyền nhưng mạnh và nhanh hơn." },
  { n: 0, name: "Thanh nhẹ", mark: "a", pts: "", tip: "Đọc ngắn, nhẹ, không nhấn. Không có dấu, ví dụ 吗 ma, 爸爸 bàba." }
];
window.TONE_SETS = [
  [["妈","mā","mẹ"],["麻","má","tê, cây gai"],["马","mǎ","ngựa"],["骂","mà","mắng"],["吗","ma","(từ để hỏi)"]],
  [["八","bā","tám"],["拔","bá","nhổ"],["把","bǎ","cầm, nắm"],["爸","bà","bố"]],
  [["衣","yī","áo"],["姨","yí","dì"],["椅","yǐ","ghế"],["意","yì","ý"]],
  [["汤","tāng","canh"],["糖","táng","đường, kẹo"],["躺","tǎng","nằm"],["烫","tàng","bỏng, nóng"]]
];
window.TONE_POOL = [
  ["妈","mā",1],["麻","má",2],["马","mǎ",3],["骂","mà",4],["八","bā",1],["拔","bá",2],["把","bǎ",3],["爸","bà",4],
  ["衣","yī",1],["姨","yí",2],["椅","yǐ",3],["意","yì",4],["汤","tāng",1],["糖","táng",2],["躺","tǎng",3],["烫","tàng",4],
  ["书","shū",1],["学","xué",2],["好","hǎo",3],["去","qù",4],["天","tiān",1],["来","lái",2],["水","shuǐ",3],["大","dà",4],
  ["喝","hē",1],["茶","chá",2],["我","wǒ",3],["是","shì",4],["七","qī",1],["十","shí",2],["九","jiǔ",3],["六","liù",4]
];
window.TONE_RULES = [
  ["Hai thanh 3 đứng liền nhau", "Thanh 3 đầu đọc thành thanh 2.", "你好 nǐ hǎo → đọc ní hǎo"],
  ["不 bù đứng trước thanh 4", "不 đọc thành thanh 2.", "不是 bù shì → đọc bú shì"],
  ["一 yī đứng trước thanh 4", "一 đọc thành thanh 2; trước thanh 1, 2, 3 thì đọc thanh 4.", "一个 yí gè · 一天 yì tiān"]
];
window.INITIALS = [
  ["Hai môi, răng môi", [["b","八","bā","Như “p” tiếng Việt, không bật hơi"],["p","怕","pà","“p” bật mạnh hơi ra"],["m","妈","mā","Như “m”"],["f","飞","fēi","Như “ph”"]]],
  ["Đầu lưỡi", [["d","大","dà","Như “t” tiếng Việt, không bật hơi"],["t","他","tā","Như “th”"],["n","你","nǐ","Như “n”"],["l","来","lái","Như “l”"]]],
  ["Cuống lưỡi", [["g","哥","gē","Như “c/k”, không bật hơi"],["k","可","kě","“k” bật mạnh hơi ra (không phải “kh”)"],["h","喝","hē","Giữa “h” và “kh”, hơi ra từ cổ họng"]]],
  ["Mặt lưỡi", [["j","鸡","jī","Gần “ch”, mặt lưỡi áp vào vòm"],["q","七","qī","Như “j” nhưng bật mạnh hơi"],["x","西","xī","Gần “x”, miệng bè ra hai bên"]]],
  ["Uốn lưỡi", [["zh","知","zhī","Gần “tr”, uốn đầu lưỡi lên"],["ch","吃","chī","Như “zh” nhưng bật hơi"],["sh","是","shì","Gần “s” uốn lưỡi"],["r","日","rì","Gần “r” nhẹ, uốn lưỡi, hơi giống “gi”"]]],
  ["Đầu lưỡi trước", [["z","字","zì","Như “ts”, không bật hơi"],["c","次","cì","Như “ts” bật mạnh hơi"],["s","四","sì","Như “x” tiếng Việt"]]]
];
window.INITIAL_POOL = {
  b:[["八","bā"],["不","bù"]], p:[["怕","pà"],["朋","péng"]], m:[["妈","mā"],["买","mǎi"]], f:[["飞","fēi"],["饭","fàn"]],
  d:[["大","dà"],["点","diǎn"]], t:[["他","tā"],["天","tiān"]], n:[["你","nǐ"],["年","nián"]], l:[["来","lái"],["冷","lěng"]],
  g:[["哥","gē"],["狗","gǒu"]], k:[["可","kě"],["看","kàn"]], h:[["喝","hē"],["好","hǎo"]],
  j:[["鸡","jī"],["家","jiā"]], q:[["七","qī"],["去","qù"]], x:[["西","xī"],["小","xiǎo"]],
  zh:[["知","zhī"],["中","zhōng"]], ch:[["吃","chī"],["茶","chá"]], sh:[["是","shì"],["书","shū"]], r:[["日","rì"],["人","rén"]],
  z:[["字","zì"],["在","zài"]], c:[["次","cì"],["菜","cài"]], s:[["四","sì"],["三","sān"]]
};
window.INITIAL_CONFUSE = { b:"p d m", p:"b t f", m:"n b l", f:"h p b", d:"t b n", t:"d p k", n:"l m d", l:"n r d", g:"k d h", k:"g h t", h:"f k g",
  j:"q x zh z", q:"j ch c x", x:"s sh j q", zh:"z j ch", ch:"c q zh", sh:"s x r", r:"l sh zh", z:"zh j c", c:"ch q z", s:"sh x c" };
window.FINALS = [
  ["Vần đơn", [["a","啊","ā","Như “a”"],["o","喔","ō","Như “ua”, tròn môi"],["e","饿","è","Gần “ưa”/“ơ”"],["i","衣","yī","Như “i”"],["u","五","wǔ","Như “u”"],["ü","鱼","yú","Đọc “i” nhưng chu tròn môi (gần “uy”)"]]],
  ["Vần kép", [["ai","爱","ài","Như “ai”"],["ei","黑","hēi","Như “ây”"],["ao","好","hǎo","Như “ao”"],["ou","狗","gǒu","Như “âu”"],["ia","家","jiā","Như “ia”"],["ie","谢","xiè","Như “iê”"],["ua","花","huā","Như “oa”"],["uo","我","wǒ","Như “uô”"],["üe","月","yuè","Như “uê”, tròn môi"],["iao","小","xiǎo","Như “iao”"],["iu","六","liù","Như “iêu”"],["uai","快","kuài","Như “oai”"],["ui","对","duì","Như “uây”"]]],
  ["Vần mũi", [["an","安","ān","Như “an”"],["en","门","mén","Như “ân”"],["in","心","xīn","Như “in”"],["un","春","chūn","Như “uân”"],["ün","云","yún","Như “uyn”"],["ang","忙","máng","Như “ang”"],["eng","冷","lěng","Như “âng”"],["ing","名","míng","Như “inh”"],["ong","东","dōng","Như “ung”"],["ian","天","tiān","Như “iên”"],["uan","晚","wǎn","Như “oan”"],["üan","远","yuǎn","Như “oen”, tròn môi"],["iang","想","xiǎng","Như “eng” kéo dài"],["uang","黄","huáng","Như “oang”"],["iong","用","yòng","Như “i-ung”"]]],
  ["Đặc biệt", [["er","二","èr","“ơ” rồi cong lưỡi lên"],["-i","四","sì","Sau z c s zh ch sh r, chữ i đọc như “ư”"]]]
];
window.FINAL_CONFUSE = { an:"ang en", ang:"an eng", en:"eng an", eng:"en ang", in:"ing ian", ing:"in iang", ian:"iang in", iang:"ian ing", uan:"uang üan", uang:"uan ang", u:"ü ou", "ü":"u i", ie:"üe ei", "üe":"ie ue", ou:"uo ao", uo:"ou o", ei:"ai ui", ai:"ei ao", un:"ün en", "ün":"un in" };

window.LESSONS = [
  { id: "p1", type: "pron", part: "Phát âm", title: "Thanh điệu", desc: "4 thanh và thanh nhẹ — nền tảng quan trọng nhất" },
  { id: "p2", type: "pron", part: "Phát âm", title: "Phụ âm đầu", desc: "21 thanh mẫu b p m f…" },
  { id: "p3", type: "pron", part: "Phát âm", title: "Vần", desc: "Vần đơn, vần kép, vần mũi" },
  { id: "l4", part: "HSK 1", title: "Chào hỏi", desc: "Xin chào, cảm ơn, xin lỗi",
    words: [["你好","nǐ hǎo","xin chào"],["您","nín","ông, bà, ngài (lịch sự)"],["谢谢","xièxie","cảm ơn"],["不客气","bú kèqi","không có gì"],["对不起","duìbuqǐ","xin lỗi"],["没关系","méi guānxi","không sao"],["再见","zàijiàn","tạm biệt"],["请","qǐng","mời, xin"],["是","shì","là"],["不","bù","không"],["吗","ma","(cuối câu hỏi)"]],
    talk: [["A","你好！","Nǐ hǎo!","Xin chào!"],["B","您好！","Nín hǎo!","Chào ông/bà!"],["A","谢谢您！","Xièxie nín!","Cảm ơn ông/bà!"],["B","不客气。","Bú kèqi.","Không có gì."],["A","对不起！","Duìbuqǐ!","Xin lỗi!"],["B","没关系。再见！","Méi guānxi. Zàijiàn!","Không sao. Tạm biệt!"]],
    write: [["你","nǐ","bạn"],["好","hǎo","tốt"],["不","bù","không"],["是","shì","là"]] },
  { id: "l5", part: "HSK 1", title: "Giới thiệu bản thân", desc: "Tên, quốc tịch, nghề",
    words: [["我","wǒ","tôi"],["你","nǐ","bạn"],["他","tā","anh ấy"],["她","tā","cô ấy"],["叫","jiào","tên là, gọi"],["什么","shénme","cái gì"],["名字","míngzi","tên"],["呢","ne","còn… thì sao"],["人","rén","người"],["中国","Zhōngguó","Trung Quốc"],["学生","xuésheng","học sinh"],["老师","lǎoshī","giáo viên"],["朋友","péngyou","bạn bè"]],
    talk: [["A","你叫什么名字？","Nǐ jiào shénme míngzi?","Bạn tên là gì?"],["B","我叫王明。你呢？","Wǒ jiào Wáng Míng. Nǐ ne?","Tôi tên Vương Minh. Còn bạn?"],["A","我叫李月。你是中国人吗？","Wǒ jiào Lǐ Yuè. Nǐ shì Zhōngguó rén ma?","Tôi tên Lý Nguyệt. Bạn là người Trung Quốc à?"],["B","是，我是中国人。我是学生。","Shì, wǒ shì Zhōngguó rén. Wǒ shì xuésheng.","Đúng, tôi là người Trung Quốc. Tôi là học sinh."],["A","他是你朋友吗？","Tā shì nǐ péngyou ma?","Anh ấy là bạn của bạn à?"],["B","不是，他是我的老师。","Bú shì, tā shì wǒ de lǎoshī.","Không, anh ấy là thầy giáo của tôi."]],
    write: [["我","wǒ","tôi"],["人","rén","người"],["中","zhōng","giữa"],["名","míng","tên"]] },
  { id: "l6", part: "HSK 1", title: "Gia đình", desc: "Nhà có mấy người",
    words: [["家","jiā","nhà, gia đình"],["爸爸","bàba","bố"],["妈妈","māma","mẹ"],["儿子","érzi","con trai"],["女儿","nǚ'ér","con gái"],["有","yǒu","có"],["没有","méiyǒu","không có"],["几","jǐ","mấy"],["口","kǒu","(lượng từ chỉ người trong nhà)"],["个","gè","cái, chiếc (lượng từ)"],["和","hé","và"],["医生","yīshēng","bác sĩ"]],
    talk: [["A","你家有几口人？","Nǐ jiā yǒu jǐ kǒu rén?","Nhà bạn có mấy người?"],["B","我家有三口人：爸爸、妈妈和我。","Wǒ jiā yǒu sān kǒu rén: bàba, māma hé wǒ.","Nhà tôi có ba người: bố, mẹ và tôi."],["A","你爸爸是老师吗？","Nǐ bàba shì lǎoshī ma?","Bố bạn là giáo viên à?"],["B","不是，他是医生。","Bú shì, tā shì yīshēng.","Không, bố tôi là bác sĩ."],["A","你有儿子吗？","Nǐ yǒu érzi ma?","Bạn có con trai không?"],["B","没有，我有一个女儿。","Méiyǒu, wǒ yǒu yí ge nǚ'ér.","Không, tôi có một con gái."]],
    write: [["家","jiā","nhà"],["口","kǒu","miệng"],["有","yǒu","có"],["女","nǚ","nữ"]] },
  { id: "l7", part: "HSK 1", title: "Số đếm và tiền", desc: "Một đến mười, hỏi giá",
    words: [["一","yī","một"],["二","èr","hai"],["三","sān","ba"],["四","sì","bốn"],["五","wǔ","năm"],["六","liù","sáu"],["七","qī","bảy"],["八","bā","tám"],["九","jiǔ","chín"],["十","shí","mười"],["岁","suì","tuổi"],["多少","duōshao","bao nhiêu"],["钱","qián","tiền"],["块","kuài","đồng (tệ)"]],
    talk: [["A","你女儿几岁？","Nǐ nǚ'ér jǐ suì?","Con gái bạn mấy tuổi?"],["B","她五岁。","Tā wǔ suì.","Bé năm tuổi."],["A","这个多少钱？","Zhège duōshao qián?","Cái này bao nhiêu tiền?"],["B","十块。","Shí kuài.","Mười tệ."],["A","我买三个。","Wǒ mǎi sān ge.","Tôi mua ba cái."],["B","一共三十块。","Yígòng sānshí kuài.","Tổng cộng ba mươi tệ."]],
    write: [["一","yī","một"],["二","èr","hai"],["三","sān","ba"],["十","shí","mười"]] },
  { id: "l8", part: "HSK 1", title: "Thời gian", desc: "Giờ, ngày, thứ",
    words: [["今天","jīntiān","hôm nay"],["明天","míngtiān","ngày mai"],["昨天","zuótiān","hôm qua"],["现在","xiànzài","bây giờ"],["点","diǎn","giờ"],["分","fēn","phút"],["年","nián","năm"],["月","yuè","tháng"],["号","hào","ngày (trong tháng)"],["星期","xīngqī","tuần, thứ"],["上午","shàngwǔ","buổi sáng"],["下午","xiàwǔ","buổi chiều"]],
    talk: [["A","现在几点？","Xiànzài jǐ diǎn?","Bây giờ mấy giờ?"],["B","现在三点十分。","Xiànzài sān diǎn shí fēn.","Bây giờ là ba giờ mười phút."],["A","今天几月几号？","Jīntiān jǐ yuè jǐ hào?","Hôm nay là ngày mấy tháng mấy?"],["B","今天十二月三号，星期四。","Jīntiān shí'èr yuè sān hào, xīngqīsì.","Hôm nay ngày 3 tháng 12, thứ Năm."],["A","明天上午你忙吗？","Míngtiān shàngwǔ nǐ máng ma?","Sáng mai bạn có bận không?"],["B","上午很忙，下午不忙。","Shàngwǔ hěn máng, xiàwǔ bù máng.","Buổi sáng rất bận, buổi chiều không bận."]],
    write: [["日","rì","ngày, mặt trời"],["月","yuè","tháng, mặt trăng"],["年","nián","năm"],["天","tiān","trời, ngày"]] },
  { id: "l9", part: "HSK 1", title: "Ăn uống", desc: "Gọi món, nói sở thích",
    words: [["吃","chī","ăn"],["喝","hē","uống"],["米饭","mǐfàn","cơm"],["水","shuǐ","nước"],["茶","chá","trà"],["菜","cài","món ăn, rau"],["苹果","píngguǒ","táo"],["想","xiǎng","muốn, nghĩ"],["喜欢","xǐhuan","thích"],["很","hěn","rất"],["这","zhè","này"],["那","nà","kia, đó"]],
    talk: [["A","你想吃什么？","Nǐ xiǎng chī shénme?","Bạn muốn ăn gì?"],["B","我想吃米饭。","Wǒ xiǎng chī mǐfàn.","Tôi muốn ăn cơm."],["A","你喝茶吗？","Nǐ hē chá ma?","Bạn uống trà không?"],["B","不喝，我喝水。","Bù hē, wǒ hē shuǐ.","Không, tôi uống nước."],["A","这个菜很好吃！","Zhège cài hěn hǎochī!","Món này ngon quá!"],["B","我也喜欢这个菜。","Wǒ yě xǐhuan zhège cài.","Tôi cũng thích món này."]],
    write: [["吃","chī","ăn"],["水","shuǐ","nước"],["米","mǐ","gạo"],["大","dà","to"]] },
  { id: "l10", part: "HSK 1", title: "Đi đâu, ở đâu", desc: "Hỏi nơi chốn",
    words: [["去","qù","đi"],["来","lái","đến"],["在","zài","ở, tại"],["哪儿","nǎr","ở đâu"],["这儿","zhèr","ở đây"],["那儿","nàr","ở đó"],["回","huí","về"],["学校","xuéxiào","trường học"],["医院","yīyuàn","bệnh viện"],["商店","shāngdiàn","cửa hàng"],["饭店","fàndiàn","nhà hàng, khách sạn"],["工作","gōngzuò","làm việc, công việc"]],
    talk: [["A","你去哪儿？","Nǐ qù nǎr?","Bạn đi đâu đấy?"],["B","我去商店。你呢？","Wǒ qù shāngdiàn. Nǐ ne?","Tôi đi cửa hàng. Còn bạn?"],["A","我回家。","Wǒ huí jiā.","Tôi về nhà."],["B","你妈妈在哪儿工作？","Nǐ māma zài nǎr gōngzuò?","Mẹ bạn làm việc ở đâu?"],["A","她在医院工作。","Tā zài yīyuàn gōngzuò.","Mẹ tôi làm ở bệnh viện."],["B","我爸爸也在那儿工作。","Wǒ bàba yě zài nàr gōngzuò.","Bố tôi cũng làm ở đó."]],
    write: [["去","qù","đi"],["来","lái","đến"],["在","zài","ở"],["回","huí","về"]] },
  { id: "l11", part: "HSK 1", title: "Học và giải trí", desc: "Nghe, nói, đọc, viết",
    words: [["看","kàn","xem, nhìn"],["听","tīng","nghe"],["说","shuō","nói"],["读","dú","đọc"],["写","xiě","viết"],["学","xué","học"],["买","mǎi","mua"],["书","shū","sách"],["电影","diànyǐng","phim"],["汉语","Hànyǔ","tiếng Hán"],["汉字","Hànzì","chữ Hán"],["会","huì","biết (làm gì)"]],
    talk: [["A","你会说汉语吗？","Nǐ huì shuō Hànyǔ ma?","Bạn biết nói tiếng Trung không?"],["B","会一点儿。","Huì yìdiǎnr.","Biết một chút."],["A","你会写汉字吗？","Nǐ huì xiě Hànzì ma?","Bạn biết viết chữ Hán không?"],["B","不会，我想学。","Bú huì, wǒ xiǎng xué.","Không biết, tôi muốn học."],["A","我们去看电影吧！","Wǒmen qù kàn diànyǐng ba!","Chúng mình đi xem phim đi!"],["B","好啊！","Hǎo a!","Được đấy!"]],
    write: [["书","shū","sách"],["学","xué","học"],["看","kàn","xem"],["写","xiě","viết"]] },
  { id: "l12", part: "HSK 1", title: "Thời tiết và cảm nhận", desc: "Nóng, lạnh, đẹp, thích",
    words: [["天气","tiānqì","thời tiết"],["怎么样","zěnmeyàng","thế nào"],["热","rè","nóng"],["冷","lěng","lạnh"],["下雨","xià yǔ","mưa"],["太","tài","quá"],["大","dà","to, lớn"],["小","xiǎo","nhỏ"],["多","duō","nhiều"],["少","shǎo","ít"],["漂亮","piàoliang","đẹp"],["爱","ài","yêu"]],
    talk: [["A","今天天气怎么样？","Jīntiān tiānqì zěnmeyàng?","Hôm nay thời tiết thế nào?"],["B","今天太冷了！","Jīntiān tài lěng le!","Hôm nay lạnh quá!"],["A","明天会下雨吗？","Míngtiān huì xià yǔ ma?","Mai có mưa không?"],["B","不会，明天很热。","Bú huì, míngtiān hěn rè.","Không đâu, mai trời nóng."],["A","你的衣服很漂亮！","Nǐ de yīfu hěn piàoliang!","Quần áo của bạn đẹp quá!"],["B","谢谢！","Xièxie!","Cảm ơn!"]],
    write: [["小","xiǎo","nhỏ"],["多","duō","nhiều"],["少","shǎo","ít"],["雨","yǔ","mưa"]] },
  { id: "l13", part: "HSK 2", title: "Mua sắm", desc: "Hỏi giá, mặc cả, màu sắc",
    words: [["衣服","yīfu","quần áo"],["件","jiàn","chiếc (lượng từ cho áo)"],["贵","guì","đắt"],["便宜","piányi","rẻ"],["颜色","yánsè","màu sắc"],["红","hóng","đỏ"],["白","bái","trắng"],["黑","hēi","đen"],["卖","mài","bán"],["给","gěi","cho, đưa"],["可以","kěyǐ","có thể, được"],["两","liǎng","hai (dùng trước lượng từ)"],["百","bǎi","trăm"]],
    talk: [["A","这件衣服多少钱？","Zhè jiàn yīfu duōshao qián?","Chiếc áo này bao nhiêu tiền?"],["B","三百块。","Sānbǎi kuài.","Ba trăm tệ."],["A","太贵了！便宜一点儿，可以吗？","Tài guì le! Piányi yìdiǎnr, kěyǐ ma?","Đắt quá! Rẻ hơn chút được không?"],["B","两百五，可以吗？","Liǎngbǎi wǔ, kěyǐ ma?","Hai trăm rưỡi, được không?"],["A","有红色的吗？","Yǒu hóngsè de ma?","Có màu đỏ không?"],["B","有，给您。","Yǒu, gěi nín.","Có, xin gửi ông/bà."]],
    write: [["白","bái","trắng"],["百","bǎi","trăm"],["红","hóng","đỏ"],["黑","hēi","đen"]] },
  { id: "l14", part: "HSK 2", title: "Hỏi đường", desc: "Gần, xa, rẽ trái phải",
    words: [["路","lù","đường"],["走","zǒu","đi bộ"],["到","dào","đến"],["往","wǎng","về phía"],["前","qián","phía trước"],["左边","zuǒbian","bên trái"],["右边","yòubian","bên phải"],["远","yuǎn","xa"],["近","jìn","gần"],["离","lí","cách"],["火车站","huǒchēzhàn","ga tàu"],["机场","jīchǎng","sân bay"],["坐","zuò","ngồi, đi (xe)"],["出租车","chūzūchē","taxi"]],
    talk: [["A","请问，火车站怎么走？","Qǐngwèn, huǒchēzhàn zěnme zǒu?","Xin hỏi, đến ga tàu đi thế nào?"],["B","往前走，到路口往左走。","Wǎng qián zǒu, dào lùkǒu wǎng zuǒ zǒu.","Đi thẳng, đến ngã tư thì rẽ trái."],["A","离这儿远吗？","Lí zhèr yuǎn ma?","Cách đây có xa không?"],["B","不远，很近。","Bù yuǎn, hěn jìn.","Không xa, gần lắm."],["A","机场呢？","Jīchǎng ne?","Còn sân bay thì sao?"],["B","机场很远，你坐出租车吧。","Jīchǎng hěn yuǎn, nǐ zuò chūzūchē ba.","Sân bay xa lắm, bạn đi taxi đi."]],
    write: [["走","zǒu","đi"],["左","zuǒ","trái"],["右","yòu","phải"],["路","lù","đường"]] },
  { id: "l15", part: "HSK 2", title: "Sức khỏe", desc: "Ốm, mệt, nghỉ ngơi",
    words: [["身体","shēntǐ","cơ thể, sức khỏe"],["生病","shēngbìng","bị ốm"],["药","yào","thuốc"],["休息","xiūxi","nghỉ ngơi"],["累","lèi","mệt"],["觉得","juéde","cảm thấy"],["希望","xīwàng","hy vọng"],["睡觉","shuìjiào","ngủ"],["起床","qǐchuáng","thức dậy"],["眼睛","yǎnjing","mắt"],["快乐","kuàilè","vui vẻ"]],
    talk: [["A","你怎么了？","Nǐ zěnme le?","Bạn sao thế?"],["B","我生病了，觉得很累。","Wǒ shēngbìng le, juéde hěn lèi.","Tôi bị ốm, thấy mệt lắm."],["A","你吃药了吗？","Nǐ chī yào le ma?","Bạn uống thuốc chưa?"],["B","吃了。","Chī le.","Uống rồi."],["A","你多休息，早点儿睡觉。","Nǐ duō xiūxi, zǎo diǎnr shuìjiào.","Bạn nghỉ ngơi nhiều vào, ngủ sớm nhé."],["B","谢谢，希望明天身体好一点儿。","Xièxie, xīwàng míngtiān shēntǐ hǎo yìdiǎnr.","Cảm ơn, mong mai khỏe hơn chút."]],
    write: [["生","shēng","sinh"],["身","shēn","thân"],["休","xiū","nghỉ"],["目","mù","mắt"]] },
  { id: "l16", part: "HSK 2", title: "Công việc và học tập", desc: "Đi làm, thi cử",
    words: [["公司","gōngsī","công ty"],["上班","shàngbān","đi làm"],["每","měi","mỗi"],["考试","kǎoshì","thi, kỳ thi"],["问题","wèntí","câu hỏi, vấn đề"],["准备","zhǔnbèi","chuẩn bị"],["已经","yǐjīng","đã"],["懂","dǒng","hiểu"],["帮助","bāngzhù","giúp đỡ"],["开始","kāishǐ","bắt đầu"],["忙","máng","bận"]],
    talk: [["A","你每天几点上班？","Nǐ měitiān jǐ diǎn shàngbān?","Mỗi ngày bạn đi làm lúc mấy giờ?"],["B","我八点上班。","Wǒ bā diǎn shàngbān.","Tôi đi làm lúc tám giờ."],["A","明天考试，你准备好了吗？","Míngtiān kǎoshì, nǐ zhǔnbèi hǎo le ma?","Mai thi rồi, bạn chuẩn bị xong chưa?"],["B","已经准备好了。","Yǐjīng zhǔnbèi hǎo le.","Chuẩn bị xong rồi."],["A","有问题吗？","Yǒu wèntí ma?","Có câu nào chưa hiểu không?"],["B","没有，谢谢你的帮助！","Méiyǒu, xièxie nǐ de bāngzhù!","Không có, cảm ơn bạn đã giúp!"]],
    write: [["公","gōng","công"],["司","sī","ty"],["开","kāi","mở"],["问","wèn","hỏi"]] }
];
