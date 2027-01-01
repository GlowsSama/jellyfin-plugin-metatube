(function () {
    "use strict";

    if (window.__metaTubeLibraryTabsLoaded) {
        return;
    }
    window.__metaTubeLibraryTabsLoaded = true;

    var PLUGIN_ID = "01cc53ec-c415-4108-bbd4-a684a9801a32";
    var CATEGORY_LABELS = {
        meta: "作品属性",
        relationship: "人物关系",
        role: "角色设定",
        appearance: "外貌衣着",
        scene: "场景情境",
        story: "剧情玩法",
        position: "性爱体位"
    };
    var CATEGORY_COLORS = {
        meta: "#b9b9b9",
        relationship: "#c3a6e0",
        role: "#9ecb8f",
        appearance: "#e5a3c8",
        scene: "#7ecfc0",
        story: "#9db7e8",
        position: "#f0b27a"
    };

    var TAXONOMY_ALIASES = {"2回射精":"射精","3p":"群P","3p 多人":"群P","3p・4p":"群P","3p多人":"群P","4p":"群P","69":"69","affair":"出轨","amateur":"素人","anal":"肛交","anal sex":"肛交","bath":"浴室","bdsm":"调教","best of":"合集","big ass":"巨臀","big boobs":"巨乳","big cock":"巨根","big tits":"巨乳","black":"黑人","blow job":"口交","blowjob":"口交","bodysuit":"紧身衣","bondage":"捆绑","bukkake":"颜射","bunny girl":"兔女郎","car sex":"车震","cat ears":"猫耳","caucasian":"外国人","cervix":"宫颈","cheating":"出轨","childhood friend":"青梅竹马","coach":"教练","compilation":"合集","cosplay":"角色扮演","cowgirl":"骑乘","creampie":"中出内射","creampies":"中出内射","cum in mouth":"口爆","cum swallowing":"吞精","cunnilingus":"舔阴","debut":"初拍","deep throat":"深喉","deepthroat":"深喉","deriheru":"风俗店","dildo":"性玩具","doggy style":"后入","drama":"剧情","drinking urine":"饮尿","drunk":"醉酒","ejaculation":"射精","enema":"放尿","facesitting":"颜面骑乘","facial":"颜射","facials":"颜射","femdom":"女性主导","fingering":"手交","fisting":"拳交","foot fetish":"恋足","foot job":"足交","footjob":"足交","foreigner":"外国人","foursome":"群P","from behind":"后入","gang bang":"群P","gangbang":"群P","girlfriend":"女友","goukon":"酒会联谊","groping":"痴汉","group sex":"群P","half":"混血","hand job":"手交","handjob":"手交","high heels":"高跟","hospital":"医院","hotel":"酒店","huge cock":"巨根","hypnosis":"催眠","jk":"学生","kimono":"和服浴衣","leather":"皮衣皮裙","legs":"美腿","lesbian":"百合","lesbians":"百合","lingerie":"情趣内衣","lolita":"洛丽塔","loose socks":"泡泡袜","maid":"女仆","married woman":"人妻","marriedwoman":"人妻","mature woman":"熟女","milf":"熟女","mixed":"混血","moaning":"呻吟","model":"模特","molestation":"痴汉","mother":"母亲角色","m字开脚":"M字开腿","m字开腿":"M字开腿","m字開脚":"M字开腿","m字開腿":"M字开腿","naked apron":"裸体围裙","ntr":"NTR","nurse":"护士","office":"办公室","office lady":"OL制服","ol":"秘书OL","ol制服":"OL制服","onsen":"温泉","oral":"口交","oral sex":"口交","orgy":"群P","outdoor":"户外","paizuri":"乳交","parody":"恶搞","peeing":"放尿","pick up":"搭讪","picking up girls":"搭讪","pickup":"搭讪","pov":"主观视角","pussy licking":"舔阴","qipao":"旗袍汉服","race queen":"赛车女郎","rape":"强制","reverse pickup":"逆搭讪","scat":"排泄","schoolgirl":"学生","sci-fi":"科幻","secretary":"秘书OL","sex toys":"性玩具","sexual harassment":"性骚扰","sf":"科幻","short hair":"短发","shota":"正太","sm":"调教","small tits":"贫乳","soapland":"风俗店","squirt":"潮吹","squirting":"潮吹","standing sex":"站立性爱","story":"剧情","swallow":"吞精","swallowing":"吞精","teacher":"教师","threesome":"群P","threesome / foursome":"群P","titty fuck":"乳交","toys":"性玩具","training":"调教","travel":"旅行","tsundere":"傲娇","vibrator":"性玩具","virgin":"处女设定","voyeur":"偷拍偷窥","vr":"VR","wedding":"婚纱","widow":"寡妇角色","w姦":"群P","yukata":"和服浴衣","yuri":"百合","あえぎ":"呻吟","おもちゃ":"性玩具","お姉さん":"御姐","お嬢様":"千金小姐","お掃除フェラ":"口交","お風呂":"浴室","ごっくん":"吞精","ちかん":"痴汉","ぶっかけ":"颜射","めがね":"眼镜","アイドル":"偶像艺人","アクメ":"高潮","アクメ・オーガズム":"高潮","アナル":"肛交","アナルセックス":"肛交","イメージビデオ":"写真映像","イラマチオ":"深喉","ウェディングドレス":"婚纱","エステ":"油压","オイルマッサージ":"油压","オフィス":"办公室","オムニバス":"合集","キス・接吻":"接吻","キャバ嬢":"陪酒女郎","クンニ":"舔阴","クンニリングス":"舔阴","コスプレ":"角色扮演","コーチ":"教练","ザーメン発射":"射精","ショタ":"正太","ショートヘア":"短发","スカトロ":"放尿","スクール":"教室学校","ストッキング":"丝袜","ストーリー":"剧情","セクハラ":"性骚扰","ソープ":"风俗女郎","タレント":"偶像艺人","チャイナドレス":"旗袍汉服","ツンデレ":"傲娇","ディルド":"性玩具","ディープスロート":"深喉","デカチン":"巨根","デビュー":"初拍","デリヘル":"风俗女郎","ドキュメンタリー":"纪录片","ドラッグ":"药物","ドラマ":"剧情","ナンパ":"搭讪","ナース":"护士","ニーハイ":"丝袜","ハイヒール":"高跟","ハメ撮り":"主观视角","ハーフ":"混血","ハーレム":"群P","バイブ":"性玩具","バック":"后入","バニーガール":"兔女郎","パイズリ":"乳交","パイパン":"白虎","パロディ":"恶搞","パンスト":"丝袜","パンチラ":"走光","フィスト":"拳交","フェラ":"口交","フェラチオ":"口交","ホステス":"陪酒女郎","ホテル":"酒店","ボディスーツ":"紧身衣","ママ":"母亲角色","ミニスカート":"迷你裙","メイド":"女仆","モデル":"模特","ランジェリー":"情趣内衣","ルーズソックス":"泡泡袜","レイプ":"强制","レザー":"皮衣皮裙","レズ":"百合","レズビアン":"百合","レースクイーン":"赛车女郎","ロリ":"萝莉","ローション":"油压","ローター":"性玩具","下着":"情趣内衣","不倫":"出轨","业余":"素人","丝袜、过膝袜":"丝袜","两女一男":"群P","两男两女":"群P","中出":"中出内射","中出し":"中出内射","中出しセックス":"中出内射","主観":"主观视角","主観目線":"主观视角","主観視点":"主观视角","主觀視角":"主观视角","主观视角":"主观视角","乱交":"群P","乱伦":"近亲","乳交":"乳交","亂交":"群P","亂倫":"近亲","二穴同入":"双洞齐插","二穴同時挿入":"双洞齐插","人妻":"人妻","人妻・主婦":"人妻","人妻不倫":"出轨","令嬢":"千金小姐","伴侣":"情侣","伴侶":"情侣","体操服":"体操服","体操着":"体操服","倒追":"搭讪","偶像":"偶像艺人","偶像艺人":"偶像艺人","偷拍":"偷拍偷窥","偷拍偷窥":"偷拍偷窥","偷拍偷窺":"偷拍偷窥","偷窥":"偷拍偷窥","偷窺":"偷拍偷窥","催眠":"催眠","催眠剧情":"催眠","催眠術":"催眠","傲娇":"傲娇","傲嬌":"傲娇","入浴":"浴室","內射":"中出内射","內衣":"情趣内衣","兩女一男":"群P","兩男兩女":"群P","其他戀物癖":"恋物癖","内射":"中出内射","内衣":"情趣内衣","写真映像":"写真映像","凌辱":"强制","処女":"处女设定","出軌":"出轨","出轨":"出轨","出轨ntr":"NTR","出道":"初拍","初体験":"初拍","初拍":"初拍","初撮り":"初拍","初次无码":"初次无码","初次無碼":"初次无码","制服":"制服","剧情":"剧情","办公室":"办公室","医院":"医院","千金小姐":"千金小姐","即入":"直接进入","即挿入":"直接进入","厕所":"厕所","厕所内":"厕所","原作":"原作改编","原作改編":"原作改编","原作改编":"原作改编","双人":"双人性爱","双人性爱":"双人性爱","口交":"口交","口內射精":"口爆","口内射精":"口爆","口内発射":"口爆","可愛":"高颜值","可爱":"高颜值","合コン":"酒会联谊","合集":"合集","同事上司":"同事上司","同僚":"同事上司","后入":"后入","后背位":"后入","吞精":"吞精","呻吟":"呻吟","和服":"和服浴衣","和服浴衣":"和服浴衣","喘ぎ":"呻吟","处女":"初拍","处女设定":"处女设定","处男":"处男","外国人":"外国人","外國人":"外国人","多p":"群P","多人":"群P","大噴射":"射精","大小姐":"千金小姐","大屁股":"巨臀","大量射精":"射精","大量発射":"射精","大量顔射":"颜射","女上位":"骑乘","女上司":"同事上司","女主播":"偶像艺人","女优按摩棒":"性玩具","女佣":"女仆","女傭":"女仆","女僕":"女仆","女優按摩棒":"性玩具","女医":"护士","女医者":"女医生","女友":"女友","女同":"百合","女同性恋":"百合","女同性戀":"百合","女同接吻":"百合","女大学生":"学生","女大學生":"学生","女子大生":"学生","女子校生":"学生","女性主导":"女性主导","女战士":"女战士","女戦士":"女战士","女戦闘員":"女战士","女捜査官":"女搜查官","女搜查官":"女搜查官","女教师":"教师","女教師":"教师","女检察官":"同事上司","女檢察官":"同事上司","女王様":"女性主导","女醫":"女医生","女醫生":"护士","妄想":"妄想","妄想剧情":"妄想","妄想劇情":"妄想","妓女":"风俗女郎","妹妹":"妹妹角色","妹妹角色":"妹妹角色","妻子出軌":"出轨","妻子出轨":"出轨","姉":"御姐","姉弟":"姐弟","姐姐":"姐妹","姐弟":"姐弟","娇小":"娇小","婆婆":"熟女","婚紗":"婚纱","婚纱":"婚纱","媚薬":"药物","媚藥":"药物","子宫颈":"宫颈","子宮頸":"宫颈","子宮頸部":"宫颈","学校":"教室学校","学校作品":"教室学校","学校泳装":"泳装","学生":"学生","学生服":"制服","學校作品":"教室学校","學校泳裝":"泳装","學生":"学生","宫颈":"宫颈","家庭教师":"家庭教师","家庭教師":"家庭教师","家教":"家庭教师","寝取られ":"NTR","寝取り":"NTR","寝取り・寝取られ":"NTR","寝取り・寝取られ・NTR":"NTR","寝取り・寝取られ・ntr":"NTR","寡妇角色":"寡妇角色","寡婦":"寡妇角色","射精":"射精","小柄":"娇小","局部特写":"局部特写","局部特寫":"局部特写","屁眼":"屁眼","展场女孩":"偶像艺人","展場女孩":"偶像艺人","巨乳":"巨乳","巨大チンポ":"巨根","巨大阴茎":"巨根","巨大陰莖":"巨根","巨尻":"巨臀","巨臀":"巨臀","已婚妇女":"人妻","已婚婦女":"人妻","平胸":"贫乳","幼馴染":"青梅竹马","強姦":"强制","强制":"强制","强制剧情":"强制","强奸":"强制","彼女":"女友","後背位":"后入","御姐":"御姐","性奴":"调教","性感的":"高颜值","性玩具":"性玩具","性騷擾":"性骚扰","性骚扰":"性骚扰","性骚扰剧情":"性骚扰","恋乳癖":"恋乳","恋爱":"情侣","恋腿癖":"恋腿","恋足":"恋足","恐怖":"剧情","恶作剧":"恶作剧","恶搞":"恶搞","情侣":"情侣","情侶":"情侣","情趣內衣":"情趣内衣","情趣内衣":"情趣内衣","惡作劇":"恶作剧","惡搞":"恶搞","感官作品":"剧情","戀乳癖":"恋乳","戀愛":"情侣","戀物癖":"恋物癖","戀腿癖":"恋腿","戏剧":"剧情","戲劇":"剧情","戶外":"户外","戶外露出":"户外露出","户外":"户外","户外露出":"户外露出","手コキ":"手交","手マン":"手交","手指插入":"手交","手淫":"自慰","护士":"护士","拘束":"捆绑","指マン":"手交","按摩":"按摩","按摩棒":"性玩具","挟射":"乳交","捆綁":"捆绑","捆绑":"捆绑","排泄":"排泄","探花":"探花","接吻":"接吻","插入异物":"性玩具","插入異物":"性玩具","搭訕":"搭讪","搭讪":"搭讪","放尿":"放尿","故事集":"剧情","敏感":"敏感体质","敏感体質":"敏感体质","敏感体质":"敏感体质","教室":"教室学校","教室学校":"教室学校","教師":"教师","教练":"教练","新人":"初拍","新娘,年輕妻子":"新娘","新娘,年轻妻子":"新娘","旅":"旅行","旅行":"旅行","旗袍":"旗袍汉服","旗袍汉服":"旗袍汉服","无套性交":"中出内射","无毛":"白虎","早漏":"射精","明星脸":"高颜值","明星臉":"高颜值","時間停止":"科幻","晒黑":"黑人","曬黑":"黑人","服务生":"陪酒女郎","服務生":"陪酒女郎","未亡人":"寡妇角色","校服":"制服","業餘":"素人","模特":"模特","模特儿":"偶像艺人","模特兒":"偶像艺人","正太":"正太","正太控":"正太控","母亲":"人妻","母亲角色":"母亲角色","母子相姦":"母子设定","母子设定":"母子设定","母親":"人妻","水手服":"制服","水着":"泳装","汉服":"旗袍汉服","汗だく":"汗湿","汗湿":"汗湿","汗濕":"汗湿","油压":"油压","油壓":"油压","泡泡袜":"泡泡袜","泡泡襪":"泡泡袜","泳装":"泳装","泳裝":"泳装","洗澡":"浴室","洛丽塔":"洛丽塔","流汗":"汗湿","浣腸":"放尿","浮気":"NTR","浴室":"浴室","浴衣":"和服浴衣","淫乱・ハード系":"痴女","淫亂真實":"痴女","淫語":"淫语","淫语":"淫语","深喉":"深喉","混血":"混血","温泉":"温泉","温泉旅行":"温泉","溫泉":"温泉","滥交":"群P","漢服":"旗袍汉服","潮吹":"潮吹","潮吹き":"潮吹","濫交":"群P","灌肠":"放尿","灌腸":"放尿","烂醉如泥的":"醉酒","無套性交":"中出内射","無毛":"白虎","無理やり":"强制","熟女":"熟女","爆乳":"巨乳","爛醉如泥的":"醉酒","猎艳":"搭讪","猫耳":"猫耳","猫耳女":"角色扮演","猫耳娘":"猫耳","獵豔":"搭讪","玩具":"性玩具","生ハメ":"中出内射","生中出し":"中出内射","电车":"痴汉","病房":"医院","病院":"医院","痴女":"痴女","痴汉":"痴汉","痴漢":"痴汉","瘦小身型":"娇小","白人":"外国人","白天出軌":"出轨","白天出轨":"出轨","白皙":"白皙","白虎":"白虎","百合":"百合","皮衣皮裙":"皮衣皮裙","监禁":"强制","盗撮":"偷拍偷窥","監禁":"强制","直接插入":"直接进入","直接进入":"直接进入","眼鏡":"眼镜","眼镜":"眼镜","着物":"和服浴衣","短发":"短发","短裙":"短裙","短髮":"短发","礼仪小姐":"陪酒女郎","禮儀小姐":"陪酒女郎","私人摄影":"主观视角","私人攝影":"主观视角","科幻":"科幻","科幻剧情":"科幻","秘书":"秘书OL","秘书ol":"秘书OL","秘書":"秘书OL","空中小姐":"空姐","立ちバック":"站立性爱","立即口交":"口交","站立":"站立性爱","站立後背":"站立性爱","站立性爱":"站立性爱","童年朋友":"青梅竹马","童顔":"洛丽塔","童颜":"洛丽塔","競泳水着":"泳装","第一人称摄影":"主观视角","第一人稱攝影":"主观视角","精选综合":"合集","精選綜合":"合集","精飲":"吞精","紀錄片":"纪录片","素人":"素人","素人作品":"素人","紧缚":"捆绑","絕頂":"高潮","絲襪":"丝袜","絲襪、過膝襪":"丝袜","緊縛":"捆绑","緊身衣":"情趣内衣","総集編":"合集","縛り":"捆绑","纪录片":"纪录片","绿帽ntr":"NTR","美乳":"美乳","美女":"高颜值","美容院":"按摩","美少女":"高颜值","美少女电影":"高颜值","美少女電影":"高颜值","美穴":"美穴","美脚":"美腿","美腿":"美腿","美臀":"美臀","羞恥":"羞耻","羞耻":"羞耻","群p":"群P","群交":"群P","義妹":"妹妹角色","義母":"人妻","肛交":"肛交","肛門":"屁眼","肛門・肛交":"肛交","肛门・肛交":"肛交","背后位":"后入","脚線美":"美腿","膣内射精":"中出内射","自慰":"自慰","舔阴":"舔阴","舔陰":"舔阴","色白":"白皙","艺人":"偶像艺人","花嫁":"婚纱","苗条":"苗条","苗條":"苗条","荡妇":"痴女","药物":"药物","萝莉塔":"萝莉","蕩婦":"痴女","藝人":"偶像艺人","藥物":"药物","蘿莉塔":"萝莉","處女":"初拍","處女設定":"处女设定","處男":"处男","蛮横娇羞":"傲娇","蠻橫嬌羞":"傲娇","裸エプロン":"裸体围裙","裸體圍裙":"情趣内衣","角色扮演":"角色扮演","角色扮演者":"角色扮演","調教":"调教","講師":"讲师","護士":"护士","讲师":"讲师","调教":"调教","貓耳":"猫耳","貓耳女":"角色扮演","貧乳":"贫乳","賽車女郎":"偶像艺人","走光":"走光","超乳":"巨乳","足コキ":"足交","足フェチ":"恋足","足交":"足交","跳蛋":"性玩具","車内":"车震","車震":"车震","輪姦":"群P","车震":"车震","轮奸":"群P","辣妹":"辣妹","辦公室":"办公室","运动":"运动","运动短裤":"运动短裤","近親":"近亲","近親相姦":"近亲","连裤袜":"丝袜","迷你裙":"迷你裙","逆ナン":"搭讪","逆レイプ":"女性主导","逆搭訕":"逆搭讪","逆搭讪":"逆搭讪","連褲襪":"丝袜","運動":"运动","運動短褲":"运动短裤","酒会联谊":"酒会联谊","酒店":"酒店","酔っ払い":"醉酒","醉酒":"醉酒","醫院":"医院","野外":"户外","野外露出":"户外露出","陪酒女郎":"陪酒女郎","雙洞齊插":"双洞齐插","電マ":"性玩具","電車":"痴汉","露出":"户外露出","青梅竹馬":"青梅竹马","青梅竹马":"青梅竹马","靴子":"靴子","顏射":"颜射","顔射":"颜射","顔面騎乗":"颜面骑乘","颜射":"颜射","颜面骑乗":"颜面骑乘","颜面骑乘":"颜面骑乘","風俗":"风俗女郎","風俗店":"风俗店","風呂":"浴室","风俗女郎":"风俗女郎","风俗店":"风俗店","飲尿":"放尿","飲尿プレイ":"饮尿","飲精":"吞精","首次亮相":"初拍","騎乗位":"骑乘","騎乘":"骑乘","騎乘位":"骑乘","骑乘":"骑乘","骑乘位":"骑乘","高中女生":"学生","高挑":"高个","高跟":"高跟","高跟鞋":"高跟","高颜值":"高颜值","黑人":"黑人","黑人演员":"黑人","黑人演員":"黑人","黒人":"黑人","女子高生":"学生","素敵なおっぱい":"美乳","paipan":"白虎","subjective":"主观视角","ブーツ":"靴子","prank":"恶作剧","手指操":"手交","3p/4p":"群P","2穴":"双洞齐插","芸能人":"偶像艺人","pickup素人":"搭讪","妻の浮気・ntr・寝取られ":"NTR","オイルプレイ":"油压","lotion/oil":"油压","ビジネススーツ":"OL制服"};
    var TAXONOMY_BUILTIN_IGNORED = {"fsdss":true,"abf":true,"fns":true,"abw":true,"mida":true,"stars":true,"cspl":true,"dldss":true,"scoh":true,"362scoh":true,"djn":true,"kv":true,"mxgs":true,"tdmn":true,"csct":true,"sait":true,"エマニエル":true,"スタッフ激推し!sex中の反応がドエロすぎな素人":true,"醜い・汚い男とsex":true,"配達のみ":true,"監督":true,"pornstar":true,"ビデ":true,"買い物":true,"店内":true,"古着屋":true,"レジ":true,"更衣":true,"着替え":true,"試着":true,"女体盛り":true,"よだれ":true,"生理日":true,"金庫室":true,"側位":true,"便器被り":true,"剛毛マンゲ":true,"掃除":true,"ミニマム":true,"歐帕布":true,"オタク":true,"精选合集":true,"精選合集":true};
    var TAXONOMY_TAGS = {"69":"position","M字开腿":"position","NTR":"story","OL制服":"appearance","VR":"meta","丝袜":"appearance","中出内射":"position","主观视角":"position","乳交":"position","人妻":"role","体操服":"appearance","偶像艺人":"role","偷拍偷窥":"story","催眠":"story","傲娇":"role","兔女郎":"appearance","写真映像":"meta","出轨":"story","初拍":"meta","初次无码":"meta","制服":"appearance","剧情":"story","办公室":"scene","医院":"scene","千金小姐":"role","厕所":"scene","原作改编":"meta","双人性爱":"position","双洞齐插":"position","口交":"position","口爆":"position","合集":"meta","同事上司":"relationship","后入":"position","吞精":"position","呻吟":"position","和室":"scene","和服浴衣":"appearance","地下室":"scene","处女设定":"role","处男":"role","外国人":"role","女仆":"role","女医生":"role","女友":"relationship","女性主导":"story","女战士":"role","女搜查官":"role","妄想":"story","妹妹角色":"role","姐妹":"relationship","姐弟":"relationship","娇小":"appearance","婚纱":"appearance","学生":"role","宫颈":"position","家庭教师":"role","寡妇角色":"role","射精":"position","局部特写":"position","屁眼":"position","巨乳":"appearance","巨根":"appearance","巨臀":"appearance","强制":"story","御姐":"role","性玩具":"position","性骚扰":"story","恋乳":"story","恋腿":"story","恋足":"story","恶作剧":"story","恶搞":"story","情侣":"relationship","情趣内衣":"appearance","户外":"scene","户外露出":"story","手交":"position","护士":"role","拳交":"position","按摩":"scene","捆绑":"story","排泄":"position","探花":"role","接吻":"position","搭讪":"story","放尿":"position","敏感体质":"appearance","教室学校":"scene","教师":"role","教练":"role","新娘":"role","旅行":"scene","旗袍汉服":"appearance","模特":"role","正太":"role","正太控":"story","母亲角色":"role","母子设定":"relationship","汗湿":"appearance","沙发":"scene","油压":"scene","泡泡袜":"appearance","泳装":"appearance","洛丽塔":"appearance","浴室":"scene","淫语":"story","深喉":"position","混血":"appearance","温泉":"scene","潮吹":"position","熟女":"role","牛仔裤":"appearance","猫耳":"appearance","痴女":"role","痴汉":"role","白皙":"appearance","白虎":"appearance","百合":"relationship","皮衣皮裙":"appearance","直接进入":"position","眼镜":"appearance","短发":"appearance","短裙":"appearance","科幻":"story","秘书OL":"role","空姐":"role","站立性爱":"position","素人":"role","紧身衣":"appearance","纪录片":"meta","美乳":"appearance","美穴":"appearance","美腿":"appearance","美臀":"appearance","羞耻":"story","群P":"position","肛交":"position","自慰":"position","舔阴":"position","苗条":"appearance","药物":"story","萝莉":"role","裸体围裙":"appearance","角色扮演":"story","讲师":"role","调教":"story","贫乳":"appearance","赛车女郎":"role","走光":"story","足交":"position","车震":"scene","辣妹":"role","运动":"story","运动短裤":"appearance","近亲":"relationship","迷你裙":"appearance","逆搭讪":"story","酒会联谊":"scene","酒店":"scene","醉酒":"story","镜子":"scene","陪酒女郎":"role","青梅竹马":"relationship","靴子":"appearance","颜射":"position","颜面骑乘":"position","风俗女郎":"role","风俗店":"scene","饮尿":"position","骑乘":"position","高个":"appearance","高潮":"position","高跟":"appearance","高颜值":"appearance","黑人":"role"};

    var state = {
        page: null,
        tabsElem: null,
        parentId: "",
        serverId: "",
        actor: null,
        genre: null,
        tag: null,
        taxonomyPromise: null,
        taxonomyData: null,
        configPromise: null,
        configData: null,
        homeWall: null,
        stills: null,
        actorGenres: null
    };

    function getToken() {
        try {
            return window.ApiClient && ApiClient.accessToken ? ApiClient.accessToken() : "";
        } catch (e) {
            return "";
        }
    }

    function getUserId() {
        try {
            return window.ApiClient && ApiClient.getCurrentUserId ? ApiClient.getCurrentUserId() : "";
        } catch (e) {
            return "";
        }
    }

    function escapeHtml(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function normalizeGenreKey(value) {
        var text = String(value == null ? "" : value);
        try {
            text = text.normalize("NFKC");
        } catch (e) {
        }
        return text.toLowerCase().replace(/\s+/g, " ").trim();
    }

    var TAXONOMY_NORMALIZED = {};
    Object.keys(TAXONOMY_TAGS).forEach(function (tag) {
        TAXONOMY_NORMALIZED[normalizeGenreKey(tag)] = tag;
    });

    function buildCanonicalGenres(embyGenres) {
        var tax = state.taxonomyData || { categories: {}, decisions: {}, customTags: [] };
        var map = {};
        function ensureTag(tag, category) {
            if (!tag) {
                return null;
            }
            if (!map[tag]) {
                map[tag] = {
                    id: "",
                    name: tag,
                    count: 0,
                    category: category || TAXONOMY_TAGS[tag] || "",
                    embyIds: [],
                    rawNames: []
                };
            } else if (category) {
                map[tag].category = category;
            }
            return map[tag];
        }
        Object.keys(TAXONOMY_TAGS).forEach(function (tag) {
            ensureTag(tag, TAXONOMY_TAGS[tag]);
        });
        (tax.canonicalTags || []).forEach(function (tag) {
            if (tag && tag.name) {
                ensureTag(String(tag.name), tag.category || "");
            }
        });
        (tax.customTags || []).forEach(function (tag) {
            if (tag && tag.name) {
                ensureTag(String(tag.name), tag.category || "");
            }
        });
        var remoteCategories = tax.categories || {};
        Object.keys(map).forEach(function (tag) {
            var lower = tag.toLowerCase();
            if (Object.prototype.hasOwnProperty.call(remoteCategories, lower) && remoteCategories[lower]) {
                map[tag].category = remoteCategories[lower];
            }
        });
        var dynamicNormalized = {};
        Object.keys(map).forEach(function (tag) {
            dynamicNormalized[normalizeGenreKey(tag)] = tag;
        });
        var decisions = tax.decisions || {};
        (embyGenres || []).forEach(function (genre) {
            var key = normalizeGenreKey(genre && genre.name);
            var canonical;
            if (Object.prototype.hasOwnProperty.call(decisions, key)) {
                canonical = decisions[key];
                if (!canonical) {
                    return;
                }
            } else {
                if (TAXONOMY_BUILTIN_IGNORED[key]) {
                    return;
                }
                canonical = TAXONOMY_ALIASES[key] || TAXONOMY_NORMALIZED[key] || dynamicNormalized[key];
            }
            if (!canonical) {
                return;
            }
            var entry = map[canonical] || ensureTag(canonical, remoteCategories[String(canonical).toLowerCase()] || "");
            if (!entry) {
                return;
            }
            if (entry.rawNames && genre.name && entry.rawNames.indexOf(genre.name) < 0) {
                entry.rawNames.push(genre.name);
            }
            entry.count += Number(genre.count) || 0;
            if (Number(genre.id) > 0 && entry.embyIds.indexOf(String(genre.id)) < 0) {
                entry.embyIds.push(String(genre.id));
            }
        });
        return Object.keys(map).map(function (tag) {
            var entry = map[tag];
            entry.id = entry.embyIds.length ? entry.embyIds.join(",") : "";
            return entry;
        });
    }

    function parseHashParams() {
        var hash = window.location.hash || "";
        var idx = hash.indexOf("?");
        var result = {};
        if (idx < 0) {
            return result;
        }
        hash.substring(idx + 1).split("&").forEach(function (part) {
            if (!part) {
                return;
            }
            var kv = part.split("=");
            try {
                result[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || "").replace(/\+/g, " "));
            } catch (e) {
                result[kv[0]] = kv[1] || "";
            }
        });
        return result;
    }

    function apiGet(path, params) {
        var query = [];
        Object.keys(params || {}).forEach(function (key) {
            var value = params[key];
            if (value === undefined || value === null || value === "") {
                return;
            }
            query.push(encodeURIComponent(key) + "=" + encodeURIComponent(value));
        });
        var url = "/emby/MetaTube/" + path + (query.length ? "?" + query.join("&") : "");
        var headers = { Accept: "application/json" };
        var token = getToken();
        if (token) {
            headers["X-Emby-Token"] = token;
        }
        return fetch(url, { headers: headers }).then(function (response) {
            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }
            return response.json();
        });
    }

    function genreTaxonomyMode(config) {
        return "auto";
    }

    var NATIVE_GENRE_FIXED_COLORS = {
        "动作": "#ef6c6c", "action": "#ef6c6c",
        "冒险": "#e8915d", "adventure": "#e8915d",
        "喜剧": "#dfb53b", "comedy": "#dfb53b",
        "剧情": "#6f9de0", "drama": "#6f9de0",
        "爱情": "#f07ea8", "romance": "#f07ea8",
        "悬疑": "#7d8de0", "mystery": "#7d8de0",
        "恐怖": "#9b59b6", "horror": "#9b59b6",
        "惊悚": "#d4547c", "thriller": "#d4547c",
        "犯罪": "#6f8fa8", "crime": "#6f8fa8",
        "科幻": "#35b6cf", "sci-fi": "#35b6cf", "science fiction": "#35b6cf",
        "奇幻": "#a678e8", "fantasy": "#a678e8",
        "动画": "#ff9f43", "anime": "#ff9f43", "animation": "#ff9f43",
        "家庭": "#f39c4a", "family": "#f39c4a",
        "历史": "#b8954c", "history": "#b8954c",
        "战争": "#7fa05f", "war": "#7fa05f",
        "西部": "#d18b45", "western": "#d18b45",
        "音乐": "#d46fd4", "music": "#d46fd4",
        "歌舞": "#ee6cb2", "musical": "#ee6cb2",
        "纪录片": "#3fb29c", "documentary": "#3fb29c", "纪录": "#3fb29c",
        "真人秀": "#76b852", "reality": "#76b852", "综艺": "#76b852",
        "儿童": "#54b8ec", "kids": "#54b8ec"
    };
    var NATIVE_GENRE_PALETTE = [
        "#5b9bd5", "#e05d5d", "#58b368", "#f39c4a", "#a678e8", "#2fb7c9", "#e86fa4",
        "#78909c", "#8d6e63", "#7e57c2", "#26a69a", "#c0ca33", "#ec6c86", "#5c7cfa"
    ];

    function nativeGenreColor(name) {
        var key = String(name || "").trim().toLowerCase();
        if (NATIVE_GENRE_FIXED_COLORS[key]) {
            return NATIVE_GENRE_FIXED_COLORS[key];
        }
        var hash = 0;
        for (var i = 0; i < key.length; i++) {
            hash = ((hash * 31) + key.charCodeAt(i)) >>> 0;
        }
        return NATIVE_GENRE_PALETTE[hash % NATIVE_GENRE_PALETTE.length];
    }

    function rawGenreHitsR18(name) {
        var key = normalizeGenreKey(name);
        if (!key) {
            return false;
        }
        return !!(TAXONOMY_BUILTIN_IGNORED[key] || TAXONOMY_ALIASES[key] || TAXONOMY_NORMALIZED[key] || TAXONOMY_TAGS[String(name || "").trim()]);
    }

    function genresLookLikeR18(rawItems) {
        var total = 0;
        var hits = 0;
        (rawItems || []).forEach(function (g) {
            var name = String((g && (g.name || g.Name)) || "").trim();
            if (!name || Number(g.count || g.Count || 1) <= 0) {
                return;
            }
            total++;
            if (rawGenreHitsR18(name)) {
                hits++;
            }
        });
        return total > 0 && (hits / total) >= 0.6;
    }

    function buildNativeGenres(items) {
        var map = {};
        var order = [];
        (items || []).forEach(function (g) {
            if (!g || !g.name) {
                return;
            }
            var name = String(g.name).trim();
            var count = Number(g.count) || 0;
            if (!name || count <= 0) {
                return;
            }
            var key = name.toLowerCase();
            if (map[key]) {
                map[key].count += count;
                if (g.id) {
                    String(g.id).split(",").forEach(function (pid) {
                        pid = pid.trim();
                        if (pid && ("," + map[key].id + ",").indexOf("," + pid + ",") === -1) {
                            map[key].id = map[key].id ? (map[key].id + "," + pid) : pid;
                        }
                    });
                }
                return;
            }
            var entry = {
                id: g.id ? String(g.id) : "",
                name: name,
                count: count,
                category: "",
                color: nativeGenreColor(name),
                native: true
            };
            map[key] = entry;
            order.push(entry);
        });
        return order;
    }

    function waitForToken(maxMs) {
        return new Promise(function (resolve) {
            var t0 = Date.now();
            (function tick() {
                if (getToken() || Date.now() - t0 > (maxMs || 6000)) {
                    resolve();
                    return;
                }
                setTimeout(tick, 120);
            })();
        });
    }

    function loadTaxonomy() {
        if (state.taxonomyPromise) {
            return state.taxonomyPromise;
        }
        state.taxonomyPromise = waitForToken(6000).then(function () {
            return fetch("/emby/Plugins/" + PLUGIN_ID + "/Configuration", {
                headers: { Accept: "application/json", "X-Emby-Token": getToken() }
            }).then(function (response) {
                if (!response.ok) {
                    throw new Error("HTTP " + response.status);
                }
                return response.json();
            });
        }).then(function (config) {
            var userGenreMode = genreTaxonomyMode(config);
            var server = String((config && config.Server) || "").trim().replace(/\/+$/, "");
            if (server && !/^https?:\/\//i.test(server)) {
                server = "http://" + server;
            }
            if (!server || typeof fetch !== "function") {
                return { categories: {}, canonicalTags: [], customTags: [], decisions: {}, genreTaxonomyMode: userGenreMode };
            }
            var headers = { Accept: "application/json" };
            if (config && config.Token) {
                headers.Authorization = "Bearer " + config.Token;
            }
            return fetch(server + "/v1/genres", { headers: headers }).then(function (r) {
                return r.ok ? r.json() : null;
            }).then(function (payload) {
                var data = payload && payload.data !== undefined ? payload.data : payload;
                var map = {};
                var canonicalTags = [];
                ((data && data.tags) || []).forEach(function (tag) {
                    if (tag && tag.name) {
                        map[String(tag.name).toLowerCase()] = tag.category || "";
                        canonicalTags.push({ name: String(tag.name), category: tag.category || "" });
                    }
                });
                var customTags = [];
                ((data && data.custom_tags) || []).forEach(function (tag) {
                    if (tag && tag.name) {
                        customTags.push(tag);
                        var customKey = String(tag.name).toLowerCase();
                        if (!map[customKey]) {
                            map[customKey] = tag.category || "";
                        }
                    }
                });
                var decisions = {};
                ((data && data.decisions) || []).forEach(function (row) {
                    if (row && row.source_genre) {
                        decisions[normalizeGenreKey(row.source_genre)] = row.tag || "";
                    }
                });
                return { categories: map, canonicalTags: canonicalTags, customTags: customTags, decisions: decisions, genreTaxonomyMode: userGenreMode };
            });
        }).catch(function () {
            return { categories: {}, canonicalTags: [], customTags: [], decisions: {}, genreTaxonomyMode: "auto" };
        });
        return state.taxonomyPromise;
    }

    window.MetaTubeTaxonomy = {
        labels: CATEGORY_LABELS,
        colors: CATEGORY_COLORS,
        aliases: TAXONOMY_ALIASES,
        normalized: TAXONOMY_NORMALIZED,
        tags: TAXONOMY_TAGS,
        ignored: TAXONOMY_BUILTIN_IGNORED,
        normalizeKey: normalizeGenreKey,
        nativeColor: nativeGenreColor,
        load: loadTaxonomy
    };

    function enableStripDragScroll(scroller) {
        if (!scroller || scroller.__mtDragBound) {
            return;
        }
        scroller.__mtDragBound = true;
        var startX = 0;
        var startLeft = 0;
        var dragging = false;
        var suppressUntil = 0;
        scroller.addEventListener("mousedown", function (event) {
            if (event.button !== 0 || scroller.scrollWidth <= scroller.clientWidth) {
                return;
            }
            startX = event.clientX;
            startLeft = scroller.scrollLeft;
            dragging = false;
            function onMove(e) {
                var dx = e.clientX - startX;
                if (!dragging && Math.abs(dx) > 6) {
                    dragging = true;
                    scroller.classList.add("is-dragging");
                }
                if (dragging) {
                    scroller.scrollLeft = startLeft - dx;
                }
            }
            function onUp() {
                window.removeEventListener("mousemove", onMove, true);
                window.removeEventListener("mouseup", onUp, true);
                scroller.classList.remove("is-dragging");
                if (dragging) {
                    suppressUntil = Date.now() + 150;
                }
            }
            window.addEventListener("mousemove", onMove, true);
            window.addEventListener("mouseup", onUp, true);
        });
        scroller.addEventListener("click", function (event) {
            if (Date.now() < suppressUntil) {
                event.preventDefault();
                event.stopImmediatePropagation();
            }
        }, true);
        scroller.addEventListener("dragstart", function (event) {
            event.preventDefault();
        });
    }

    function syncActorGenreNativeFlag() {
        var enabled = true;
        if (state.configData) {
            enabled = userEnhanceSetting(state.configData, "EnableActorGenreFilter", true) !== false;
            try { localStorage.setItem("metatube.actorGenreFilter.enabled", enabled ? "1" : "0"); } catch (e) {}
        } else {
            try { enabled = localStorage.getItem("metatube.actorGenreFilter.enabled") !== "0"; } catch (e) {}
        }
        if (document.body) {
            document.body.classList.toggle("mtActorNativeMovieRowOff", !!enabled);
        }
        return enabled;
    }

    function injectStyle() {
        if (document.getElementById("metatube-library-tabs-style")) {
            return;
        }
        var css = [
            ".metaTubeLibPanel{--mt-card-bg:rgba(0,0,0,.035);--mt-card-bg-hover:rgba(0,0,0,.075);--mt-card-border:rgba(0,0,0,.1);--mt-avatar-bg:rgba(0,0,0,.07);box-sizing:border-box;display:none;inset:0;overflow-y:auto;padding:9em 10% 2.5em;padding-left:clamp(10%,calc(10% + (100vw - 1200px) * 0.27),20%);padding-right:clamp(10%,calc(10% + (100vw - 1200px) * 0.27),20%);position:absolute;color:inherit;}",
            "html.theme-dark .metaTubeLibPanel{--mt-card-bg:rgba(255,255,255,.055);--mt-card-bg-hover:rgba(255,255,255,.1);--mt-card-border:rgba(255,255,255,.13);--mt-avatar-bg:rgba(255,255,255,.11);}",
            ".metaTubeLibPanel.is-active{display:block;}",
            ".metaTubeLibPanel *{box-sizing:border-box;}",
            ".mtLibToolbar{align-items:center;display:flex;flex-wrap:wrap;gap:.65em;margin:0 0 1em;}",
            ".mtLibToolbarLeft,.mtLibToolbarRight{align-items:center;display:flex;flex-wrap:wrap;gap:.65em;}",
            ".mtLibToolbarRight{margin-left:auto;}",
            ".mtLibInput,.mtLibSelect{background:rgba(128,128,128,.12);border:1px solid rgba(128,128,128,.42);border-radius:8px;color:inherit;font:inherit;font-size:.95em;height:2.5em;padding:0 .75em;}",
            ".mtLibInput{min-width:12em;width:18em;}",
            ".mtLibSelect{min-width:11em;width:11em;}",
            ".mtLibBtn{background:rgba(128,128,128,.18);border:1px solid rgba(128,128,128,.35);border-radius:8px;color:inherit;cursor:pointer;font:inherit;font-size:.95em;padding:.48em .95em;}",
            ".mtLibBtn:hover{background:rgba(128,128,128,.28);}",
            ".mtLibBtn:disabled{opacity:.45;cursor:default;}",
            ".mtLibBtn.isPrimary{background:var(--theme-accent-text-color,#7357c8);border-color:transparent;color:#fff;}",
            ".mtLibGenreStyleMenuWrap{display:inline-block;position:relative;}",
            ".mtLibGenreStyleMenu{background:#fff;border:1px solid rgba(128,128,128,.35);border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.22);color:#222;display:flex;flex-direction:column;min-width:9.5em;padding:.35em;position:absolute;right:0;top:calc(100% + .35em);z-index:20;}",
            ".mtLibGenreStyleMenu[hidden]{display:none;}",
            "html.theme-dark .mtLibGenreStyleMenu{background:#1f1f22;color:#eee;}",
            ".mtLibMenuItem{align-items:center;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:.95em;gap:.45em;padding:.5em .7em;text-align:left;white-space:nowrap;}",
            ".mtLibMenuItem:hover{background:rgba(128,128,128,.18);}",
            ".mtLibMenuCheck{display:inline-block;font-size:.95em;text-align:center;visibility:hidden;width:1em;}",
            ".mtLibMenuItem.isSelected .mtLibMenuCheck{visibility:visible;}",
            ".mtLibMenuDivider{background:rgba(128,128,128,.25);height:1px;margin:.3em .35em;}",
            ".mtLibToggle{align-items:center;display:inline-flex;font-size:.95em;gap:.4em;opacity:.9;}",
            ".mtLibPagerRow{align-items:center;display:flex;flex-wrap:wrap;gap:.55em;margin:0 0 1em;}",
            ".mtLibPagerInfo{font-size:.85em;opacity:.65;}",
            ".mtLibActorGrid{display:grid;gap:1.3em;grid-template-columns:repeat(6,minmax(0,1fr));}",
            ".mtLibActorCard{align-items:center;background:var(--mt-card-bg);border:1px solid var(--mt-card-border);border-radius:21px;cursor:pointer;display:flex;flex-direction:column;gap:.68em;padding:1.35em .75em 1.13em;text-align:center;transition:background-color .15s ease,border-color .15s ease;}",
            ".mtLibActorCard:hover{background:var(--mt-card-bg-hover);border-color:rgba(115,87,200,.55);}",
            ".mtLibActorAvatar{background:var(--mt-avatar-bg);border-radius:50%;height:9.3em;object-fit:cover;object-position:50% 25%;width:9.3em;}",
            ".mtLibActorAvatarPlaceholder{align-items:center;background:var(--mt-avatar-bg);border-radius:50%;display:flex;font-size:3em;height:3.1em;justify-content:center;opacity:.7;width:3.1em;}",
            ".mtLibActorName{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;font-size:1.43em;font-weight:500;line-height:1.35;overflow:hidden;overflow-wrap:anywhere;}",
            ".mtLibActorMeta{font-size:1.17em;margin-top:auto;opacity:.55;}",
            ".mtLibGenreSummary{font-size:1.1em;opacity:.65;}",
            ".mtLibGenreChips{display:flex;flex-wrap:wrap;gap:.62em;margin:.72em 0;}",
            ".mtLibGenreChip{align-items:baseline;border:1px solid rgba(128,128,128,.42);border-radius:13px;display:inline-flex;font-size:1.22em;gap:.65em;line-height:1.45;padding:.55em 1.04em;}",
            ".mtLibGenreChip.isClickable,.mtLibGenreRow.isClickable{cursor:pointer;}",
            ".mtLibGenreChip.isClickable:hover{filter:brightness(1.15);}",
            ".mtLibGenreChip .mtLibGenreName{flex:0 0 auto;}",
            ".mtLibGenreChip .mtLibGenreCount,.mtLibGenreRow .mtLibGenreCount{font-variant-numeric:tabular-nums;opacity:.65;line-height:1.2;}",
            ".mtLibGenreChip .mtLibGenreCount::before{content:'·';margin-right:.35em;opacity:.55;}",
            ".mtLibGenreChip .mtLibGenreCount{font-size:.9em;}",
            ".mtLibGenreGroupTitle,.mtLibGenreCategoryTitle{font-size:1.33em;font-weight:600;margin:1.04em 0 .39em;opacity:.85;}",
            ".mtLibGenreCategorySection{margin-bottom:1.1em;}",
            ".mtLibGenreList{display:grid;gap:.2em 1.75em;grid-template-columns:repeat(auto-fill,minmax(24em,1fr));}",
            ".mtLibGenreRow{align-items:center;border-radius:10px;display:flex;gap:.65em;min-height:3.05em;padding:.46em .65em;}",
            ".mtLibGenreRow.isClickable:hover{background:rgba(128,128,128,.14);}",
            ".mtLibGenreDot{border-radius:50%;flex:0 0 auto;height:.72em;width:.72em;}",
            ".mtLibGenreName{flex:1;min-width:0;overflow-wrap:anywhere;}",
            ".mtLibGenreCount{font-variant-numeric:tabular-nums;opacity:.7;}",
            ".mtLibEmpty{opacity:.65;padding:.8em 0;}",
            ".mtLibTagFilterHeader{align-items:center;display:flex;flex-wrap:wrap;gap:1em;justify-content:space-between;margin:.4em 0 1.2em;}",
            ".mtLibTagFilterTitle{font-size:1.45em;font-weight:600;overflow-wrap:anywhere;}",
            ".mtLibTagVideoGrid{display:grid;gap:1.25em;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));}",
            ".mtLibTagVideoCard{background:var(--mt-card-bg,rgba(128,128,128,.08));border:1px solid var(--mt-card-border,rgba(128,128,128,.2));border-radius:12px;cursor:pointer;overflow:hidden;}",
            ".mtLibTagVideoCard:hover{border-color:rgba(115,87,200,.55);}",
            ".mtLibTagVideoPoster{aspect-ratio:2/3;background:var(--mt-avatar-bg,rgba(128,128,128,.12));width:100%;}",
            ".mtLibTagVideoPoster img{display:block;height:100%;object-fit:cover;width:100%;}",
            ".mtLibTagVideoName{font-size:.95em;font-weight:500;line-height:1.35;padding:.65em .65em .25em;}",
            ".mtLibTagVideoYear{font-size:.85em;opacity:.6;padding:0 .65em .7em;}",
            ".metaTubeActorTabButton{background:0 0;border:0;border-radius:100em;box-shadow:none;color:inherit;cursor:pointer;display:inline-block;flex-shrink:0;font-family:inherit;font-size:inherit;font-weight:600;line-height:normal;margin:0;max-width:40ch;overflow:hidden;padding:.25em 1.76ch;position:relative;text-align:center;user-select:none;vertical-align:middle;white-space:nowrap;}",
            ".metaTubeActorTabButton.emby-tab-button-active{background:hsla(var(--button-background-hue),var(--button-background-saturation),calc(var(--button-background-lightness) + 50%),.5);--theme-text-color-lightness:100%;--theme-text-color-alpha:1;color:hsla(var(--theme-text-color-hue),var(--theme-text-color-saturation),var(--theme-text-color-lightness),var(--theme-text-color-alpha));}",
            ".tabs-viewmenubar:focus-within .metaTubeActorTabButton.emby-tab-button-active:not(:focus){background:0 0;}",
            ".mtHomeActorWall{margin:0 0 1.5em;padding-top:0;min-width:0;}",
            ".mtHomeActorWall.is-top{padding-top:5em;}",
            ".mtHomeActorWallHeading{align-items:center;display:flex;gap:.4em;margin:0 0 .8em;}",
            ".mtHomeActorWallHeading h2{font-size:1.5em;font-weight:600;margin:0 0 0 0.667rem;}",
            ".mtHomeActorWallNav{display:flex;gap:.15em;margin-left:auto;}",
            ".mtStripRowsBtn{background:none!important;border:0!important;border-radius:.3em;color:inherit;cursor:pointer;opacity:.78;padding:.15em!important;}",
            ".mtStripRowsBtn:hover{opacity:1!important;}",
            ".mtStripRowsBtn:focus-visible{outline:1px solid var(--theme-accent-text-color,#7c5cff);}",
            ".mtStripRowsBtn svg{display:block;fill:currentColor;height:1.6em;width:1.6em;}",
            ".mtHomeActorWallNav button:hover:not(:disabled){opacity:1;}",
            ".mtHomeActorWallNav button:disabled{opacity:.18;cursor:default;}",
            ".mtHomeActorWallGrid{display:grid;grid-auto-flow:column;grid-template-rows:repeat(1,auto);gap:14px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch;}",
            ".mtHomeActorWallGrid::-webkit-scrollbar{display:none;}",
            ".mtHomeActorWallGrid .mtHomeActorWallCard{width:100%;min-width:0;}",
            ".mtHomeActorWallGrid .mtHomeActorWallAvatar{max-width:100%;}",
            ".mtHomeActorWallCard{align-items:center;background:none;border:0;color:inherit;cursor:pointer;display:flex;flex-direction:column;min-width:0;padding:0;text-align:center;}",
            ".mtHomeActorWallAvatar{aspect-ratio:1;background:var(--mt-avatar-bg,rgba(128,128,128,.12));border-radius:50%;display:block;max-width:var(--mt-wall-avatar-max,6.5em);overflow:hidden;width:100%;}",
            ".mtHomeActorWallAvatar img{display:block;height:100%;object-fit:cover;width:100%;}",
            ".mtHomeActorWallName{font-size:.82em;margin-top:.4em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%;}",
            ".mtActorStillsSection{margin:0 0 1.6em;min-width:0;}",
            ".mtActorStillsHeader{align-items:center;display:flex;gap:.65em;margin-bottom:.8em;min-width:0;}",
            ".mtActorStillsHeader h2{font-size:1.35em;font-weight:600;margin:0 0 0 0.667rem;}",
            ".mtActorStillsCount{font-size:.9em;opacity:.65;}",
            ".mtActorStillsNav{display:flex;gap:.15em;margin-left:auto;}",
            ".mtActorStillsNav button{background:rgba(128,128,128,.16);border:0;border-radius:.35em;color:inherit;cursor:pointer;font-size:.85rem;line-height:1.6;opacity:.85;padding:.15em .7em;}",
            ".mtActorStillsNav button:hover:not(:disabled){opacity:1;}",
            ".mtActorStillsNav button:disabled{opacity:.18;cursor:default;}",
            ".mtActorStillsGrid{display:grid;grid-auto-flow:column;grid-template-rows:repeat(1,auto);gap:12px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch;}",
            ".mtActorStillsGrid::-webkit-scrollbar{display:none;}",
            ".mtActorStillsGrid .mtActorStillsCard{width:100%;min-width:0;}",
            ".mtActorStillsCard{aspect-ratio:3/4;background:rgba(128,128,128,.1);border:0;border-radius:.4em;cursor:zoom-in;min-width:0;overflow:hidden;padding:0;}",
            ".mtActorStillsCard img{display:block;height:100%;object-fit:cover;width:100%;}",
            ".mtActorStillsCard:hover img{transform:scale(1.025);}",
            ".mtActorStillsCard img{transition:transform .18s ease;}",
            "@media (max-width:640px){.mtHomeActorWallGrid{gap:.6em;}.mtHomeActorWallAvatar{max-width:4.6em;}.mtHomeActorWallName{font-size:.76em;}.mtActorStillsGrid{gap:8px;}}",
            "/* M057 UI 设计修复 */",
            ".mtLibGenreFilterBanner{align-items:center;background:rgba(128,128,128,.1);border:1px solid rgba(128,128,128,.3);border-radius:10px;display:flex;font-size:1em;gap:.75em;margin:0 0 12px;padding:10px 14px;}",
            ".mtLibGenreFilterBanner strong{font-weight:600;}",
            ".mtLibGenreFilterBanner .mtLibGenreFilterCount{font-size:.9em;opacity:.65;}",
            ".mtLibGenreFilterBanner .mtLibGenreFilterClear{margin-left:auto;}",
            ".metaTubeLibPanel{padding-top:9.6em;}",
            ".mtLibToolbar .mtLibInput,.mtLibToolbar .mtLibSelect,.mtLibToolbar .mtLibBtn{font-size:.95em;height:34px;padding-top:0;padding-bottom:0;}",
            ".mtLibToolbar .mtLibBtn{align-items:center;display:inline-flex;justify-content:center;}",
            ".mtLibGenreSummary{font-size:.95em;}",
            ".mtLibActorName{min-height:2.7em;}",
            ".mtLibActorMeta{font-size:.92em;line-height:1.35;max-width:100%;min-height:1.35em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
            ".mtLibGenreChips{gap:.45em;margin:.5em 0;}",
            ".mtLibGenreChip{padding:.48em .95em;}",
            ".mtLibGenreList{gap:.55em 1.25em;grid-template-columns:repeat(auto-fill,minmax(17em,1fr));}",
            ".mtLibGenreRow{min-height:2.6em;padding:.35em .65em;}",
            ".mtLibMenuItem.isSelected{background:rgba(115,87,200,.16);font-weight:600;}",
            ".mtLibMenuCheck{flex:0 0 1.1em;text-align:center;width:1.1em;}",
            ".mtHomeActorWallHeading h2{margin-left:0;}",
            ".mtHomeActorWallName{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;height:2.5em;line-height:1.25;overflow:hidden;overflow-wrap:anywhere;text-overflow:ellipsis;white-space:normal;}",
            "body.mtLibraryPage .view:not(.hide).withTabs .scrollSlider.padded-right-withalphapicker{padding-right:3.4%!important;}",
            "body.mtLibraryPage .view:not(.hide).withTabs .cardText.cardText-first .cardMediaInfoItem{display:block;max-width:100%;overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%!important;}",
            "body.mtLibraryPage .view:not(.hide).withTabs .cardText.cardText-secondary{margin-top:4px;}",
            ".tabs-viewmenubar .metaTubeActorTabButton{margin:0!important;}",
            ".view:not(.hide).withTabs .mtLibTagFilterHeader .mtLibTagFilterTitle{font-size:1.25em;}",
            "body.mtActorNativeMovieRowOff .linked-Movie-section > .emby-scroller{display:none!important;}",
            "body.mtActorNativeMovieRowOff .linked-Movie-section > .emby-scrollbuttons{display:none!important;}",
            ".mtActorGenreSection{margin:.8em 0 1.6em;min-width:0;}",
            ".mtActorGenreBar{align-items:center;display:flex;gap:.8em;justify-content:flex-end;margin:0 0 .6em;padding:0 1.5%;}",
            ".mtActorGenreBar[hidden]{display:none!important;}",
            ".mtActorGenreBar .mtActorStillsCount{opacity:.78;font-size:.95em;}",
            ".mtActorGenreClear{font-size:.85em;margin-left:0;padding:.2em .75em;}",
            ".mtActorGenrePills{display:flex;flex-wrap:nowrap;gap:.5em;margin-top:.3em;overflow-x:auto;scrollbar-width:none;user-select:none;}",
            ".mtActorGenrePills::-webkit-scrollbar{display:none;}",
            ".mtActorGenrePills.is-dragging{cursor:grabbing;}",
            ".mtActorGenrePill{background:rgba(128,128,128,.08);border:1px solid rgba(128,128,128,.32);border-radius:999px;color:inherit;cursor:pointer;flex:0 0 auto;font-size:.92em;line-height:1.4;padding:.32em .85em;white-space:nowrap;transition:background .15s ease,border-color .15s ease,color .15s ease;}",
            ".mtActorGenrePill:hover{background:rgba(128,128,128,.16);}",
            ".mtActorGenrePill[aria-pressed=\"true\"]{background:rgba(128,128,128,.14);background:color-mix(in srgb,var(--theme-accent-text-color,#7c5cff) 12%,transparent);border-color:var(--theme-accent-text-color,#7c5cff);color:var(--theme-accent-text-color,#7c5cff);font-weight:600;}",
            ".mtActorGenrePillCount{font-variant-numeric:tabular-nums;margin-left:.35em;opacity:.68;}",
            ".mtActorGenreGrid{display:grid;gap:1.2em;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));margin-top:.8em;}",
            ".mtActorGenreFooter{margin-top:.2em;}",
            // Banner info is a full-height overlay; keep its text readable above the cover but let
            // pointer events reach the library cards / poster below (only its buttons stay clickable)
            ".misty-banner-info{pointer-events:none;}",
            ".misty-banner-info button,.misty-banner-info a{pointer-events:auto;}",
            // Keep the white banner title/overview readable on light posters (the original 20%
            // shadow disappears on white artwork)
            ".misty-banner-info h1{text-shadow:0 2px 12px rgba(0,0,0,.55),0 0 4px rgba(0,0,0,.35)!important;}",
            ".misty-banner-info p{text-shadow:0 1px 8px rgba(0,0,0,.6),0 0 3px rgba(0,0,0,.45)!important;}"
        ].join("");
        var style = document.createElement("style");
        style.id = "metatube-library-tabs-style";
        style.textContent = css;
        (document.head || document.documentElement).appendChild(style);
        syncActorGenreNativeFlag();
    }

    function freshActorState() {
        return {
            page: 0,
            pageSize: 60,
            query: "",
            sort: "count",
            items: [],
            total: 0,
            loading: false,
            seq: 0,
            loadedFor: ""
        };
    }

    function freshGenreState() {
        var style = "chips";
        try {
            var saved = localStorage.getItem("metatube.library.genre.style");
            if (saved === "list") {
                style = "list";
            }
        } catch (e) {
        }
        var grouped = false;
        try {
            grouped = localStorage.getItem("metatube.library.genre.grouped") === "1";
        } catch (e) {
        }
        var category = "all";
        var sort = "name";
        try {
            var savedCategory = localStorage.getItem("metatube.library.genre.category");
            if (savedCategory) {
                category = savedCategory;
            }
            var savedSort = localStorage.getItem("metatube.library.genre.sort");
            if (savedSort === "count" || savedSort === "name") {
                sort = savedSort;
            }
        } catch (e) {
        }
        return {
            items: [],
            taxonomy: {},
            query: "",
            category: category,
            sort: sort,
            style: style,
            grouped: grouped,
            scrollTop: 0,
            loading: false,
            loadedFor: ""
        };
    }

    function freshTagState() {
        var style = "chips";
        try {
            var saved = localStorage.getItem("metatube.library.tag.style");
            if (saved === "list") {
                style = "list";
            }
        } catch (e) {
        }
        return {
            filterTag: null,
            items: [],
            query: "",
            sort: "name",
            style: style,
            page: 0,
            pageSize: 60,
            total: 0,
            loading: false,
            loadedFor: ""
        };
    }

    function libraryTabStorageKey() {
        return "metatube.library.tab." + (state.serverId || "") + "|" + (state.parentId || "");
    }

    function readStoredLibraryTab() {
        try {
            return sessionStorage.getItem(libraryTabStorageKey()) || "";
        } catch (e) {
            return "";
        }
    }

    function storeLibraryTab(kind) {
        try {
            if (kind === "actors" || kind === "genres" || kind === "tags") {
                sessionStorage.setItem(libraryTabStorageKey(), kind);
            } else {
                sessionStorage.removeItem(libraryTabStorageKey());
            }
        } catch (e) {
        }
    }

    function canonicalTabLabel(text) {
        var value = String(text || "").trim().toLowerCase();
        if (value === "流派" || value === "类型" || value === "genres" || value === "genre") {
            return "流派";
        }
        if (value === "预告" || value === "预告片" || value === "trailers" || value === "trailer") {
            return "预告片";
        }
        if (value === "标签" || value === "tags" || value === "tag") {
            return "标签";
        }
        if (value === "演员" || value === "actors" || value === "actor") {
            return "演员";
        }
        if (value === "收藏" || value === "收藏夹" || value === "favorites" || value === "favourites" || value === "favorite" || value === "favourite") {
            return "收藏夹";
        }
        return value;
    }

    function customTabLabel(kind) {
        if (kind === "actors") {
            return "演员";
        }
        if (kind === "genres") {
            return "流派";
        }
        if (kind === "tags") {
            return "标签";
        }
        return "";
    }

    function getCachedLibraryGuid(parentId) {
        parentId = String(parentId || state.parentId || "").toLowerCase();
        if (!parentId) {
            return "";
        }
        if (libraryGuidCache[parentId]) {
            return libraryGuidCache[parentId];
        }
        try {
            return sessionStorage.getItem("metatube.library.guid." + parentId) || "";
        } catch (e) {
            return "";
        }
    }

    function isLibraryTabHiddenByName(label, parentId, guid) {
        label = canonicalTabLabel(label);
        if (!label) {
            return false;
        }
        parentId = String(parentId || state.parentId || "").toLowerCase();
        guid = String(guid || getCachedLibraryGuid(parentId)).toLowerCase();
        var hidden = hiddenLibraryTabNames();
        for (var i = 0; i < hidden.length; i++) {
            var raw = String(hidden[i] || "").trim();
            if (!raw) {
                continue;
            }
            var sep = raw.lastIndexOf("|");
            if (sep < 0) {
                if (canonicalTabLabel(raw) === label) {
                    return true;
                }
                continue;
            }
            var scope = raw.slice(0, sep).toLowerCase();
            var hiddenLabel = canonicalTabLabel(raw.slice(sep + 1));
            if (hiddenLabel !== label) {
                continue;
            }
            if ((!!parentId && scope === parentId) || (!!guid && scope === guid)) {
                return true;
            }
        }
        return false;
    }

    function findTabButton(slider, text) {
        if (!slider) {
            return null;
        }
        var wanted = canonicalTabLabel(text);
        return Array.prototype.slice.call(slider.querySelectorAll(".main-tab-button")).filter(function (btn) {
            return canonicalTabLabel(btn.textContent) === wanted;
        })[0] || null;
    }

    function findGenreButton(slider) {
        return findTabButton(slider, "流派");
    }

    function createActorPanel(page) {
        var panel = document.createElement("div");
        panel.className = "metaTubeLibPanel metaTubeLibActorPanel";
        panel.setAttribute("data-metatube-panel", "actors");
        panel.innerHTML =
            '<div class="mtLibToolbar">' +
                '<div class="mtLibToolbarLeft">' +
                    '<input type="text" class="mtLibInput mtLibActorSearch" placeholder="搜索演员姓名"/>' +
                    '<button type="button" class="mtLibBtn isPrimary mtLibActorSearchBtn">搜索</button>' +
                '</div>' +
                '<div class="mtLibToolbarRight">' +

                    '<select class="mtLibSelect mtLibActorSort">' +
                        '<option value="random">随机</option>' +
                        '<option value="recent">最近更新</option>' +
                        '<option value="count">按作品数量</option>' +
                        '<option value="name">按首字母</option>' +
                        '<option value="plays">按观看次数</option>' +
                    '</select>' +
                '</div>' +
            '</div>' +
            '<div class="mtLibPagerRow">' +
                '<button type="button" class="mtLibBtn mtLibActorPrev">上一页</button>' +
                '<span class="mtLibPagerInfo mtLibActorInfo"></span>' +
                '<button type="button" class="mtLibBtn mtLibActorNext">下一页</button>' +
            '</div>' +
            '<div class="mtLibActorGrid"></div>';
        page.appendChild(panel);
        return panel;
    }

    function createGenrePanel(page) {
        var panel = document.createElement("div");
        panel.className = "metaTubeLibPanel metaTubeLibGenrePanel";
        panel.setAttribute("data-metatube-panel", "genres");
        panel.innerHTML =
            '<div class="mtLibToolbar">' +
                '<div class="mtLibToolbarLeft">' +
                    '<input type="text" class="mtLibInput mtLibGenreSearch" placeholder="查找"/>' +
                    '<span class="mtLibGenreSummary"></span>' +
                '</div>' +
                '<div class="mtLibToolbarRight">' +
                    '<select class="mtLibSelect mtLibGenreCategory"></select>' +
                    '<select class="mtLibSelect mtLibGenreSort">' +
                        '<option value="name">字母排序</option>' +
                        '<option value="count">数量排序</option>' +
                    '</select>' +
                    '<div class="mtLibGenreStyleMenuWrap">' +
                        '<button type="button" class="mtLibBtn mtLibGenreStyleToggle">卡片风格-合并</button>' +
                        '<div class="mtLibGenreStyleMenu" hidden>' +
                            '<button type="button" class="mtLibMenuItem" data-genre-style="list"><span class="mtLibMenuCheck">✓</span>列表风格</button>' +
                            '<button type="button" class="mtLibMenuItem" data-genre-style="chips"><span class="mtLibMenuCheck">✓</span>卡片风格</button>' +
                            '<div class="mtLibMenuDivider"></div>' +
                            '<button type="button" class="mtLibMenuItem" data-genre-group="expanded"><span class="mtLibMenuCheck">✓</span>展开</button>' +
                            '<button type="button" class="mtLibMenuItem" data-genre-group="merged"><span class="mtLibMenuCheck">✓</span>合并</button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            '<div class="mtLibGenreContent"></div>';
        panel.addEventListener("scroll", function () {
            if (state.genre) {
                state.genre.scrollTop = panel.scrollTop || 0;
            }
        });
        page.appendChild(panel);
        return panel;
    }

    function createTagPanel(page) {
        var panel = document.createElement("div");
        panel.className = "metaTubeLibPanel metaTubeLibTagPanel";
        panel.setAttribute("data-metatube-panel", "tags");
        panel.innerHTML =
            '<div class="mtLibToolbar">' +
                '<div class="mtLibToolbarLeft">' +
                    '<input type="text" class="mtLibInput mtLibTagSearch" placeholder="查找"/>' +
                    '<span class="mtLibGenreSummary mtLibTagSummary"></span>' +
                '</div>' +
                '<div class="mtLibToolbarRight">' +
                    '<select class="mtLibSelect mtLibTagSort">' +
                        '<option value="name">字母排序</option>' +
                        '<option value="count">数量排序</option>' +
                    '</select>' +
                    '<button type="button" class="mtLibBtn mtLibTagStyleToggle">卡片风格</button>' +
                '</div>' +
            '</div>' +
            '<div class="mtLibPagerRow">' +
                '<button type="button" class="mtLibBtn mtLibTagPrev">上一页</button>' +
                '<span class="mtLibPagerInfo mtLibTagInfo"></span>' +
                '<button type="button" class="mtLibBtn mtLibTagNext">下一页</button>' +
            '</div>' +
            '<div class="mtLibGenreContent mtLibTagContent"></div>';
        page.appendChild(panel);
        return panel;
    }

    function actorImageUrl(id, tag) {
        var url = "/emby/Items/" + encodeURIComponent(id) + "/Images/Primary?maxWidth=320&quality=90";
        if (tag) {
            url += "&tag=" + encodeURIComponent(tag);
        }
        var token = getToken();
        if (token) {
            url += "&api_key=" + encodeURIComponent(token);
        }
        return url;
    }

    function loadActors() {
        if (!state.page || !state.actor) {
            return;
        }
        var st = state.actor;
        var page = state.page;
        var parentId = state.parentId;
        st.seq++;
        var seq = st.seq;
        st.loading = true;
        var grid = page.querySelector(".mtLibActorGrid");
        if (grid && !st.items.length) {
            grid.innerHTML = '<div class="mtLibEmpty">加载中…</div>';
        }
        apiGet("actors", {
            userId: getUserId(),
            parentId: state.parentId,
            search: st.query,
            sort: st.sort,
            actressOnly: "false",
            startIndex: st.page * st.pageSize,
            limit: st.pageSize
        }).then(function (data) {
            if (seq !== st.seq || state.actor !== st || state.page !== page || state.parentId !== parentId) {
                return;
            }
            if (data && data.error) {
                throw new Error(data.error);
            }
            st.loading = false;
            st.items = (data && data.items) || [];
            st.total = data && typeof data.total === "number" ? data.total : 0;
            st.loadedFor = parentId;
            renderActors();
        }).catch(function (error) {
            if (seq !== st.seq || state.actor !== st || state.page !== page || state.parentId !== parentId) {
                return;
            }
            st.loading = false;
            if (grid) {
                grid.innerHTML = '<div class="mtLibEmpty">读取演员失败：' + escapeHtml(error && error.message ? error.message : String(error)) + '</div>';
            }
        });
    }

    function renderActors() {
        if (!state.page || !state.actor) {
            return;
        }
        var st = state.actor;
        var panel = state.page.querySelector(".metaTubeLibActorPanel");
        if (!panel) {
            return;
        }
        var search = panel.querySelector(".mtLibActorSearch");
        if (search && document.activeElement !== search) {
            search.value = st.query;
        }
        var sort = panel.querySelector(".mtLibActorSort");
        if (sort) {
            sort.value = st.sort;
        }
        var grid = panel.querySelector(".mtLibActorGrid");
        if (!st.items.length) {
            grid.innerHTML = '<div class="mtLibEmpty">' + (st.query ? "没有找到匹配的演员" : "暂无演员") + '</div>';
        } else {
            grid.innerHTML = st.items.map(function (actor) {
                var id = actor.id;
                var name = actor.name || "";
                var count = Number(actor.count) || 0;
                var plays = Number(actor.plays) || 0;
                var img = actor.hasImage
                    ? '<img class="mtLibActorAvatar" loading="lazy" src="' + escapeHtml(actorImageUrl(id, actor.imageTag)) + '" alt=""/>'
                    : '<div class="mtLibActorAvatarPlaceholder">' + escapeHtml((name || "?").charAt(0)) + '</div>';
                var meta = count + " 部作品" + (plays > 0 ? " · " + plays + " 次观看" : "");
                return '<div class="mtLibActorCard" data-id="' + escapeHtml(id) + '" data-name="' + escapeHtml(name) + '">' +
                    img +
                    '<div class="mtLibActorName">' + escapeHtml(name) + '</div>' +
                    '<div class="mtLibActorMeta">' + escapeHtml(meta) + '</div>' +
                    '</div>';
            }).join("");
        }
        var start = st.page * st.pageSize + 1;
        var end = st.page * st.pageSize + st.items.length;
        var info = st.total ? ("第 " + start + "-" + end + " 位 / 共 " + st.total + " 位") : "";
        var infoEl = panel.querySelector(".mtLibActorInfo");
        if (infoEl) {
            infoEl.textContent = info;
        }
        var pagerRow = panel.querySelector(".mtLibPagerRow");
        if (pagerRow) {
            pagerRow.style.display = st.items.length ? "" : "none";
        }
        var prev = panel.querySelector(".mtLibActorPrev");
        var next = panel.querySelector(".mtLibActorNext");
        if (prev) {
            prev.disabled = st.page <= 0;
        }
        if (next) {
            next.disabled = end >= st.total;
        }
    }

    function loadGenres() {
        if (!state.page || !state.genre) {
            return;
        }
        var st = state.genre;
        var page = state.page;
        var parentId = state.parentId;
        st.loading = true;
        var list = page.querySelector(".metaTubeLibGenrePanel .mtLibGenreContent");
        if (list && !st.items.length) {
            list.innerHTML = '<div class="mtLibEmpty">加载中…</div>';
        }
        loadTaxonomy().then(function (tax) {
            if (state.genre !== st || state.page !== page || state.parentId !== parentId) {
                return null;
            }
            state.taxonomyData = tax || { categories: {}, customTags: [], decisions: {} };
            return apiGet("library/genres", { userId: getUserId(), parentId: parentId });
        }).then(function (data) {
            if (!data || state.genre !== st || state.page !== page || state.parentId !== parentId) {
                return;
            }
            if (data.error) {
                throw new Error(data.error);
            }
            var cfg = state.configData || null;
            var mode = cfg ? genreTaxonomyMode(cfg) : ((state.taxonomyData && state.taxonomyData.genreTaxonomyMode) || "auto");
            var rawItems = data.items || [];
            st.collectionType = data.collectionType || st.collectionType || "";
            st.nativeMode = mode === "native" || (mode === "auto" && !genresLookLikeR18(rawItems));
            st.items = st.nativeMode ? buildNativeGenres(rawItems) : buildCanonicalGenres(rawItems);
            st.loading = false;
            st.loadedFor = parentId;
            renderGenres();
        }).catch(function (error) {
            if (state.genre !== st || state.page !== page || state.parentId !== parentId) {
                return;
            }
            st.loading = false;
            if (list) {
                list.innerHTML = '<div class="mtLibEmpty">读取流派失败：' + escapeHtml(error && error.message ? error.message : String(error)) + '</div>';
            }
        });
    }

    function genreCategoryOf(st, name) {
        var key = String(name || "").toLowerCase();
        if (state.taxonomyData && state.taxonomyData.categories &&
            Object.prototype.hasOwnProperty.call(state.taxonomyData.categories, key)) {
            var remote = state.taxonomyData.categories[key];
            if (remote) {
                return remote;
            }
        }
        return TAXONOMY_TAGS[name] || "";
    }

    function hexToRgba(hex, alpha) {
        var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ""));
        if (!m) {
            return "rgba(128, 128, 128, " + alpha + ")";
        }
        var n = parseInt(m[1], 16);
        return "rgba(" + ((n >> 16) & 255) + ", " + ((n >> 8) & 255) + ", " + (n & 255) + ", " + alpha + ")";
    }

    function genreSortCompare(a, b) {
        function rank(name) {
            var ch = (name || "").charAt(0);
            if (ch >= "0" && ch <= "9") {
                return 0;
            }
            if (ch.charCodeAt(0) < 128) {
                return 1;
            }
            return 2;
        }
        return (rank(a) - rank(b)) || a.localeCompare(b, "zh-Hans-CN");
    }

    function genreChipHtml(st, item) {
        var categoryKey = genreCategoryOf(st, item.name);
        var color = item.color || CATEGORY_COLORS[categoryKey] || "#b9b9b9";
        var label = CATEGORY_LABELS[categoryKey] || "";
        var clickable = !!item.id || Number(item.count) > 0;
        return '<span class="mtLibGenreChip' + (clickable ? " isClickable" : "") + '"' +
            (clickable ? ' data-genre-id="' + escapeHtml(item.id) + '"' : "") +
            ' data-genre-name="' + escapeHtml(item.name) + '" title="' + escapeHtml(label) + '" aria-label="' + escapeHtml(item.name) + '，' + Number(item.count || 0) + ' 部" style="border-color:' + hexToRgba(color, 0.5) + ';background:' + hexToRgba(color, 0.13) + ';">' +
            '<span class="mtLibGenreName">' + escapeHtml(item.name) + '</span>' +
            '<span class="mtLibGenreCount">' + Number(item.count || 0) + '</span>' +
            '</span>';
    }

    function genreRowHtml(st, item) {
        var categoryKey = genreCategoryOf(st, item.name);
        var color = item.color || CATEGORY_COLORS[categoryKey] || "#b9b9b9";
        var label = CATEGORY_LABELS[categoryKey] || "";
        var clickable = !!item.id || Number(item.count) > 0;
        return '<div class="mtLibGenreRow' + (clickable ? " isClickable" : "") + '"' +
            (clickable ? ' data-genre-id="' + escapeHtml(item.id) + '"' : "") +
            ' data-genre-name="' + escapeHtml(item.name) + '" title="' + escapeHtml(label) + '" aria-label="' + escapeHtml(item.name) + '，' + Number(item.count || 0) + ' 部">' +
            '<span class="mtLibGenreDot" style="background:' + color + '"></span>' +
            '<span class="mtLibGenreName">' + escapeHtml(item.name) + '</span>' +
            '<span class="mtLibGenreCount">' + Number(item.count || 0) + '</span>' +
            '</div>';
    }

    function genreFilterItemMatches(item) {
        return item && String(item.id || "") !== "";
    }

    function loadGenreFilterItems(entry, reset) {
        var st = state.genre;
        if (!st || !state.parentId || !entry) {
            return;
        }
        var values = [entry.name].concat(entry.rawNames || []).filter(function (n, i, arr) {
            return n && arr.indexOf(n) === i;
        });
        var key = values.join("\n");
        if (!st.filterGenre || st.filterGenre.key !== key) {
            st.filterGenre = { key: key, name: entry.name, values: values, items: [], total: 0, loading: true, error: false };
        } else {
            st.filterGenre.loading = true;
            st.filterGenre.error = false;
        }
        var fg = st.filterGenre;
        var startIndex = reset ? 0 : fg.items.length;
        renderGenres();
        var url = "/emby/MetaTube/library/meta-items?userId=" + encodeURIComponent(getUserId()) +
            "&kind=genre&values=" + encodeURIComponent(fg.values.join("\n")) +
            "&parentId=" + encodeURIComponent(state.parentId) +
            "&startIndex=" + startIndex + "&limit=120";
        fetch(url, { headers: { Accept: "application/json", "X-Emby-Token": getToken() } })
            .then(function (r) { return r.ok ? r.json() : { error: true }; })
            .then(function (data) {
                if (!state.genre || state.genre.filterGenre !== fg) { return; }
                fg.loading = false;
                if (!data || data.error) {
                    fg.error = true;
                } else {
                    fg.total = Number(data.total) || 0;
                    var existing = {};
                    fg.items.forEach(function (x) { existing[String(x.id)] = true; });
                    (data.items || []).forEach(function (x) {
                        if (!existing[String(x.id)]) { fg.items.push(x); }
                    });
                }
                renderGenres();
            })
            .catch(function () {
                if (!state.genre || state.genre.filterGenre !== fg) { return; }
                fg.loading = false;
                fg.error = true;
                renderGenres();
            });
    }

    function renderGenreFilterView(panel, st) {
        var fg = st.filterGenre;
        var toolbar = panel.querySelector(".mtLibToolbar");
        if (toolbar) { toolbar.style.display = "none"; }
        var list = panel.querySelector(".mtLibGenreContent");
        if (!list) { return; }
        var backHtml = '<div class="mtLibTagFilterHeader">' +
            '<div class="mtLibTagFilterTitle">流派：' + escapeHtml(fg.name) + '（共 ' + Number(fg.total || 0) + ' 部）</div>' +
            '<button type="button" class="mtLibBtn mtLibGenreFilterBack">返回流派</button>' +
            '</div>';
        if (fg.loading && !fg.items.length) {
            list.innerHTML = backHtml + '<div class="mtLibEmpty">加载中…</div>';
            return;
        }
        if (fg.error) {
            list.innerHTML = backHtml + '<div class="mtLibEmpty">读取失败</div>';
            return;
        }
        if (!fg.items.length) {
            list.innerHTML = backHtml + '<div class="mtLibEmpty">未找到相关影片</div>';
            return;
        }
        var cardsHtml = fg.items.map(function (it, idx) {
            var loadingAttr = idx < 24 ? "eager" : "lazy";
            return '<div class="mtLibTagVideoCard" data-item-id="' + escapeHtml(String(it.id || "")) +
                '" data-item-type="' + escapeHtml(String(it.type || "Movie")) + '" title="' + escapeHtml(it.name || "") + '">' +
                '<div class="mtLibTagVideoPoster"><img src="/emby/Items/' + encodeURIComponent(String(it.id || "")) +
                '/Images/Primary?maxHeight=360" loading="' + loadingAttr + '" alt="" /></div>' +
                '<div class="mtLibTagVideoName">' + escapeHtml(it.name || "") + '</div>' +
                (it.year ? '<div class="mtLibTagVideoYear">' + escapeHtml(String(it.year)) + '</div>' : "") +
                '</div>';
        }).join("");
        var moreHtml = fg.items.length < fg.total
            ? '<div style="margin-top:1.2em;text-align:center"><button type="button" class="mtLibBtn mtLibGenreFilterMore">加载更多（剩余 ' + (fg.total - fg.items.length) + ' 部）</button></div>'
            : "";
        list.innerHTML = backHtml + '<div class="mtLibTagVideoGrid">' + cardsHtml + '</div>' + moreHtml;
    }

    function renderGenres() {
        if (!state.page || !state.genre) {
            return;
        }
        var st = state.genre;
        var panel = state.page.querySelector(".metaTubeLibGenrePanel");
        if (!panel) {
            return;
        }
        if (st.filterGenre) {
            renderGenreFilterView(panel, st);
            return;
        }
        var genreToolbar = panel.querySelector(".mtLibToolbar");
        if (genreToolbar) { genreToolbar.style.display = ""; }
        var search = panel.querySelector(".mtLibGenreSearch");
        if (search && document.activeElement !== search) {
            search.value = st.query;
        }
        var sort = panel.querySelector(".mtLibGenreSort");
        if (sort) {
            sort.value = st.sort;
        }
        var nativeMode = !!st.nativeMode;
        var sourceItems = st.items.filter(function (item) { return Number(item.count) > 0; });
        var categorySelect = panel.querySelector(".mtLibGenreCategory");
        if (categorySelect) {
            categorySelect.style.display = nativeMode ? "none" : "";
            var categoryCounts = {};
            sourceItems.forEach(function (item) {
                var category = genreCategoryOf(st, item.name);
                if (category) {
                    categoryCounts[category] = (categoryCounts[category] || 0) + 1;
                }
            });
            var options = ['<option value="all">全部类型</option>'];
            Object.keys(CATEGORY_LABELS).forEach(function (key) {
                if (categoryCounts[key]) {
                    options.push('<option value="' + key + '">' + CATEGORY_LABELS[key] + " (" + categoryCounts[key] + ")</option>");
                }
            });
            categorySelect.innerHTML = options.join("");
            if (!categorySelect.querySelector('option[value="' + st.category + '"]')) {
                st.category = "all";
            }
            categorySelect.value = st.category;
        }
        var toggle = panel.querySelector(".mtLibGenreStyleToggle");
        if (toggle) {
            var styleLabel = st.style === "list" ? "列表风格" : "卡片风格";
            var groupLabel = st.grouped ? "展开" : "合并";
            toggle.textContent = nativeMode ? styleLabel : (styleLabel + "-" + groupLabel);
            var styleMenu = panel.querySelector(".mtLibGenreStyleMenu");
            if (styleMenu) {
                Array.prototype.forEach.call(styleMenu.querySelectorAll(".mtLibMenuItem"), function (item) {
                    if (nativeMode && item.hasAttribute("data-genre-group")) {
                        item.style.display = "none";
                        return;
                    }
                    item.style.display = "";
                    var selected = false;
                    if (item.hasAttribute("data-genre-style")) {
                        selected = item.getAttribute("data-genre-style") === (st.style === "list" ? "list" : "chips");
                    } else if (item.hasAttribute("data-genre-group")) {
                        selected = item.getAttribute("data-genre-group") === (st.grouped ? "expanded" : "merged");
                    }
                    item.classList.toggle("isSelected", selected);
                });
            }
        }

        var query = (st.query || "").trim().toLowerCase();
        var category = nativeMode ? "all" : (st.category || "all");
        var tags = sourceItems.filter(function (item) {
            if (category !== "all" && genreCategoryOf(st, item.name) !== category) {
                return false;
            }
            return !query || String(item.name || "").toLowerCase().indexOf(query) >= 0;
        });
        tags.sort(function (a, b) {
            if (st.sort === "count") {
                return (Number(b.count) - Number(a.count)) || genreSortCompare(a.name, b.name);
            }
            return genreSortCompare(a.name, b.name);
        });

        var list = panel.querySelector(".mtLibGenreContent");
        var html = [];
        if (st.grouped && !nativeMode && tags.length) {
            var groups = {};
            tags.forEach(function (item) {
                var key = genreCategoryOf(st, item.name) || "other";
                if (!groups[key]) {
                    groups[key] = [];
                }
                groups[key].push(item);
            });
            var categoryOrder = Object.keys(CATEGORY_LABELS);
            var groupKeys = categoryOrder.filter(function (key) {
                return groups[key] && groups[key].length;
            });
            if (groups.other && groups.other.length) {
                groupKeys.push("other");
            }
            groupKeys.forEach(function (key) {
                var items = groups[key];
                var label = CATEGORY_LABELS[key] || "未分类";
                if (st.style === "chips") {
                    html.push('<div class="mtLibGenreCategorySection">');
                    html.push('<div class="mtLibGenreCategoryTitle">' + escapeHtml(label) +
                        ' <span class="mtLibGenreCount">(' + items.length + ')</span></div>');
                    html.push('<div class="mtLibGenreChips">' + items.map(function (item) {
                        return genreChipHtml(st, item);
                    }).join("") + '</div>');
                    html.push('</div>');
                } else {
                    html.push('<div class="mtLibGenreCategorySection">');
                    html.push('<div class="mtLibGenreGroupTitle">' + escapeHtml(label) +
                        ' <span class="mtLibGenreCount">(' + items.length + ')</span></div>');
                    html.push('<div class="mtLibGenreList">' + items.map(function (item) {
                        return genreRowHtml(st, item);
                    }).join("") + '</div>');
                    html.push('</div>');
                }
            });
        } else if (st.style === "chips") {
            if (tags.length) {
                html.push('<div class="mtLibGenreChips">' + tags.map(function (item) {
                    return genreChipHtml(st, item);
                }).join("") + '</div>');
            } else {
                html.push('<div class="mtLibEmpty">没有匹配的流派</div>');
            }
        } else {
            if (tags.length) {
                html.push('<div class="mtLibGenreGroupTitle">流派 <span class="mtLibGenreCount">' + tags.length + '</span></div>');
                html.push('<div class="mtLibGenreList">');
                tags.forEach(function (item) {
                    html.push(genreRowHtml(st, item));
                });
                html.push('</div>');
            } else {
                html.push('<div class="mtLibEmpty">没有匹配的流派</div>');
            }
        }
        list.innerHTML = html.join("");

        var used = st.items.filter(function (item) { return Number(item.count) > 0; }).length;
        var summary = panel.querySelector(".mtLibGenreSummary");
        if (summary) {
            summary.textContent = nativeMode ? (used + " 个流派") : (used + " 个使用中 / " + st.items.length + " 个标签");
        }
        var restoreTop = state.pendingGenreScrollRestore != null
            ? (Number(state.pendingGenreScrollRestore) || 0)
            : (Number((state.genre && state.genre.scrollTop) || 0));
        state.pendingGenreScrollRestore = null;
        if (restoreTop > 0) {
            requestAnimationFrame(function () {
                if (state.page === panel.closest(".page") && panel.classList.contains("is-active")) {
                    panel.scrollTop = restoreTop;
                    if (state.genre) { state.genre.scrollTop = restoreTop; }
                }
            });
        }
    }

    function loadTags() {
        if (!state.page || !state.tag) {
            return;
        }
        var st = state.tag;
        var page = state.page;
        var parentId = state.parentId;
        st.loading = true;
        var list = page.querySelector(".metaTubeLibTagPanel .mtLibTagContent");
        if (list && !st.items.length) {
            list.innerHTML = '<div class="mtLibEmpty">加载中…</div>';
        }
        apiGet("library/tags", { userId: getUserId(), parentId: parentId }).then(function (data) {
            if (state.tag !== st || state.page !== page || state.parentId !== parentId) {
                return;
            }
            if (data && data.error) {
                throw new Error(data.error);
            }
            st.items = (data && data.items) || [];
            st.loading = false;
            st.loadedFor = parentId;
            renderTags();
        }).catch(function (error) {
            if (state.tag !== st || state.page !== page || state.parentId !== parentId) {
                return;
            }
            st.loading = false;
            if (list) {
                list.innerHTML = '<div class="mtLibEmpty">读取标签失败：' + escapeHtml(error && error.message ? error.message : String(error)) + '</div>';
            }
        });
    }

    function loadTagFilterItems(tagName, reset) {
        var st = state.tag;
        if (!st || !state.parentId || !tagName) {
            return;
        }
        if (!st.filterTag || st.filterTag.name !== tagName) {
            st.filterTag = { name: tagName, items: [], total: 0, loading: true, error: false };
        } else {
            st.filterTag.loading = true;
            st.filterTag.error = false;
        }
        var ft = st.filterTag;
        var startIndex = reset ? 0 : ft.items.length;
        renderTags();
        var url = "/emby/MetaTube/library/meta-items?userId=" + encodeURIComponent(getUserId()) +
            "&kind=tag&value=" + encodeURIComponent(tagName) +
            "&parentId=" + encodeURIComponent(state.parentId) +
            "&startIndex=" + startIndex + "&limit=120";
        fetch(url, { headers: { Accept: "application/json", "X-Emby-Token": getToken() } })
            .then(function (r) { return r.ok ? r.json() : { error: true }; })
            .then(function (data) {
                if (!state.tag || state.tag.filterTag !== ft) {
                    return;
                }
                ft.loading = false;
                if (!data || data.error) {
                    ft.error = true;
                } else {
                    ft.total = Number(data.total) || 0;
                    var existing = {};
                    ft.items.forEach(function (x) { existing[String(x.id)] = true; });
                    (data.items || []).forEach(function (x) {
                        if (!existing[String(x.id)]) {
                            ft.items.push(x);
                        }
                    });
                }
                renderTags();
            })
            .catch(function () {
                if (!state.tag || state.tag.filterTag !== ft) {
                    return;
                }
                ft.loading = false;
                ft.error = true;
                renderTags();
            });
    }

    function renderTags() {
        if (!state.page || !state.tag) {
            return;
        }
        var st = state.tag;
        var panel = state.page.querySelector(".metaTubeLibTagPanel");
        if (!panel) {
            return;
        }
        var search = panel.querySelector(".mtLibTagSearch");
        if (search && document.activeElement !== search) {
            search.value = st.query;
        }
        var sort = panel.querySelector(".mtLibTagSort");
        if (sort) {
            sort.value = st.sort;
        }
        var toggle = panel.querySelector(".mtLibTagStyleToggle");
        if (toggle) {
            toggle.textContent = st.style === "chips" ? "列表风格" : "卡片风格";
        }
        var query = (st.query || "").trim().toLowerCase();
        var tags = st.items.filter(function (item) {
            return !query || String(item.name || "").toLowerCase().indexOf(query) >= 0;
        });
        tags.sort(function (a, b) {
            if (st.sort === "count") {
                return (Number(b.count) - Number(a.count)) || genreSortCompare(a.name, b.name);
            }
            return genreSortCompare(a.name, b.name);
        });
        st.total = tags.length;
        var pageSize = st.pageSize || 60;
        var maxPage = st.total > 0 ? Math.ceil(st.total / pageSize) - 1 : 0;
        if (st.page > maxPage) {
            st.page = maxPage;
        }
        if (st.page < 0) {
            st.page = 0;
        }
        var list = panel.querySelector(".mtLibTagContent");
        var toolbar = panel.querySelector(".mtLibToolbar");
        var pagerRow = panel.querySelector(".mtLibPagerRow");
        if (toolbar) { toolbar.style.display = st.filterTag ? "none" : ""; }
        if (pagerRow) { pagerRow.style.display = st.filterTag ? "none" : ""; }
        if (st.filterTag) {
            var ft = st.filterTag;
            var backHtml = '<div class="mtLibTagFilterHeader">' +
                '<div class="mtLibTagFilterTitle">标签：' + escapeHtml(ft.name) + '（共 ' + Number(ft.total || 0) + ' 部）</div>' +
                '<button type="button" class="mtLibBtn mtLibTagFilterBack">返回标签</button>' +
                '</div>';
            if (ft.loading && !ft.items.length) {
                list.innerHTML = backHtml + '<div class="mtLibEmpty">加载中…</div>';
            } else if (ft.error) {
                list.innerHTML = backHtml + '<div class="mtLibEmpty">读取失败</div>';
            } else if (!ft.items.length) {
                list.innerHTML = backHtml + '<div class="mtLibEmpty">未找到相关影片</div>';
            } else {
                var cardsHtml = ft.items.map(function (it, idx) {
                    var loadingAttr = idx < 24 ? "eager" : "lazy";
                    return '<div class="mtLibTagVideoCard" data-item-id="' + escapeHtml(String(it.id || "")) +
                        '" data-item-type="' + escapeHtml(String(it.type || "Movie")) + '" title="' + escapeHtml(it.name || "") + '">' +
                        '<div class="mtLibTagVideoPoster"><img src="/emby/Items/' + encodeURIComponent(String(it.id || "")) +
                        '/Images/Primary?maxHeight=360" loading="' + loadingAttr + '" alt="" /></div>' +
                        '<div class="mtLibTagVideoName">' + escapeHtml(it.name || "") + '</div>' +
                        (it.year ? '<div class="mtLibTagVideoYear">' + escapeHtml(String(it.year)) + '</div>' : "") +
                        '</div>';
                }).join("");
                var moreHtml = ft.items.length < ft.total
                    ? '<div style="margin-top:1.2em;text-align:center"><button type="button" class="mtLibBtn mtLibTagFilterMore">加载更多（剩余 ' + (ft.total - ft.items.length) + ' 部）</button></div>'
                    : "";
                list.innerHTML = backHtml + '<div class="mtLibTagVideoGrid">' + cardsHtml + '</div>' + moreHtml;
            }
            if (infoEl) { infoEl.textContent = ""; }
            if (prev) { prev.disabled = true; }
            if (next) { next.disabled = true; }
            return;
        }
        var startIndex = st.page * pageSize;
        var pageTags = tags.slice(startIndex, startIndex + pageSize);
        var html = [];
        if (st.style === "chips") {
            if (pageTags.length) {
                html.push('<div class="mtLibGenreChips">' + pageTags.map(function (item) {
                    var clickable = Number(item.id) > 0;
                    return '<span class="mtLibGenreChip' + (clickable ? " isClickable" : "") + '"' +
                        (clickable ? ' data-tag-id="' + escapeHtml(item.id) + '" data-tag-name="' + escapeHtml(item.name || "") + '"' : "") +
                        ' style="border-color:rgba(185,185,185,.35);background:rgba(185,185,185,.09);">' +
                        '<span class="mtLibGenreName">' + escapeHtml(item.name) + '</span>' +
                        '<span class="mtLibGenreCount">' + Number(item.count || 0) + '</span>' +
                        '</span>';
                }).join("") + '</div>');
            } else {
                html.push('<div class="mtLibEmpty">没有匹配的标签</div>');
            }
        } else {
            if (pageTags.length) {
                html.push('<div class="mtLibGenreGroupTitle">标签 <span class="mtLibGenreCount">' + tags.length + '</span></div>');
                html.push('<div class="mtLibGenreList">');
                pageTags.forEach(function (item) {
                    var clickable = Number(item.id) > 0;
                    html.push('<div class="mtLibGenreRow' + (clickable ? " isClickable" : "") + '"' +
                        (clickable ? ' data-tag-id="' + escapeHtml(item.id) + '" data-tag-name="' + escapeHtml(item.name || "") + '"' : "") + '>' +
                        '<span class="mtLibGenreDot" style="background:#b9b9b9"></span>' +
                        '<span class="mtLibGenreName">' + escapeHtml(item.name) + '</span>' +
                        '<span class="mtLibGenreCount">' + Number(item.count || 0) + '</span>' +
                        '</div>');
                });
                html.push('</div>');
            } else {
                html.push('<div class="mtLibEmpty">没有匹配的标签</div>');
            }
        }
        list.innerHTML = html.join("");
        var start = st.total ? (startIndex + 1) : 0;
        var end = Math.min(startIndex + pageTags.length, st.total);
        var info = st.total ? ("第 " + start + "-" + end + " 位 / 共 " + st.total + " 位") : "";
        var infoEl = panel.querySelector(".mtLibTagInfo");
        if (infoEl) {
            infoEl.textContent = info;
        }
        var prev = panel.querySelector(".mtLibTagPrev");
        var next = panel.querySelector(".mtLibTagNext");
        if (prev) {
            prev.disabled = st.page <= 0;
        }
        if (next) {
            next.disabled = st.page >= maxPage;
        }
        var used = st.items.filter(function (item) { return Number(item.count) > 0; }).length;
        var summary = panel.querySelector(".mtLibTagSummary");
        if (summary) {
            summary.textContent = used + " 个使用中 / " + st.items.length + " 个标签";
        }
    }

    function closeLibraryOverlays() {
        Array.prototype.forEach.call(document.querySelectorAll(".mtLibGenreStyleMenu"), function (menu) {
            menu.hidden = true;
        });
        var opened = document.querySelectorAll(".dialogBackdropOpened");
        Array.prototype.forEach.call(opened, function (dialog) {
            var closeBtn = dialog.querySelector(".dialogCloseButton");
            if (closeBtn) {
                closeBtn.click();
            } else {
                dialog.click();
            }
            dialog.style.setProperty("pointer-events", "none", "important");
            dialog.style.setProperty("visibility", "hidden", "important");
            Array.prototype.forEach.call(dialog.querySelectorAll(".dialog, .actionSheet, .dialogContainer"), function (el) {
                el.style.setProperty("pointer-events", "none", "important");
                el.style.setProperty("visibility", "hidden", "important");
            });
        });
        Array.prototype.forEach.call(document.querySelectorAll(".dialog-close, .dialogBackdrop .dialog.hide"), function (el) {
            el.style.setProperty("pointer-events", "none", "important");
            el.style.setProperty("visibility", "hidden", "important");
        });
        setTimeout(function () {
            Array.prototype.forEach.call(document.querySelectorAll(".dialogBackdrop, .dialogContainer .dialog"), function (el) {
                var isOpen = el.classList.contains("dialogBackdropOpened") || el.classList.contains("opened");
                if (isOpen) {
                    el.style.removeProperty("pointer-events");
                    el.style.removeProperty("visibility");
                    Array.prototype.forEach.call(el.querySelectorAll(".dialog, .actionSheet, .dialogContainer"), function (child) {
                        child.style.removeProperty("pointer-events");
                        child.style.removeProperty("visibility");
                    });
                    return;
                }
                if (el.classList.contains("dialogBackdrop") && el.parentNode) {
                    el.parentNode.removeChild(el);
                }
            });
        }, 420);
    }

    function activateCustomTab(kind) {
        if (!state.page) {
            return;
        }
        closeLibraryOverlays();
        var label = customTabLabel(kind);
        if (label && isLibraryTabHiddenByName(label, state.parentId, getCachedLibraryGuid(state.parentId))) {
            storeLibraryTab("");
            return;
        }
        if (kind === "actors" || kind === "genres" || kind === "tags") {
            storeLibraryTab(kind);
        }
        var slider = document.querySelector(".headerMiddle .tabs-viewmenubar-slider");
        if (!slider) {
            return;
        }
        Array.prototype.forEach.call(slider.querySelectorAll(".main-tab-button"), function (btn) {
            btn.classList.remove("emby-tab-button-active");
        });
        var target = kind === "actors"
            ? slider.querySelector(".metaTubeActorTabButton")
            : (kind === "tags" ? findTabButton(slider, "标签") : findGenreButton(slider));
        if (target) {
            target.classList.add("emby-tab-button-active");
        }
        Array.prototype.forEach.call(state.page.querySelectorAll(".tabContent"), function (content) {
            content.classList.remove("is-active");
        });
        Array.prototype.forEach.call(state.page.querySelectorAll(".metaTubeLibPanel"), function (panel) {
            panel.classList.remove("is-active");
        });
        var panel = state.page.querySelector(kind === "actors"
            ? ".metaTubeLibActorPanel"
            : (kind === "tags" ? ".metaTubeLibTagPanel" : ".metaTubeLibGenrePanel"));
        if (panel) {
            panel.classList.add("is-active");
        }
        if (kind === "actors") {
            if (!state.actor || state.actor.loadedFor !== state.parentId) {
                loadActors();
            } else {
                renderActors();
            }
        } else if (kind === "tags") {
            if (!state.tag || state.tag.loadedFor !== state.parentId) {
                loadTags();
            } else {
                renderTags();
            }
        } else {
            if (!state.genre || state.genre.loadedFor !== state.parentId) {
                loadGenres();
            } else {
                renderGenres();
            }
        }
    }

    function syncActiveFromEmby() {
        if (!state.page) {
            return;
        }
        var slider = document.querySelector(".headerMiddle .tabs-viewmenubar-slider");
        if (!slider) {
            return;
        }
        var actorBtn = slider.querySelector(".metaTubeActorTabButton");
        var genreBtn = findGenreButton(slider);
        var tagBtn = findTabButton(slider, "标签");
        var actorPanel = state.page.querySelector(".metaTubeLibActorPanel");
        var genrePanel = state.page.querySelector(".metaTubeLibGenrePanel");
        var tagPanel = state.page.querySelector(".metaTubeLibTagPanel");
        if (!actorPanel && !genrePanel && !tagPanel) {
            return;
        }
        var actorActive = !!(actorBtn && actorBtn.classList.contains("emby-tab-button-active"));
        var genreActive = !!(genreBtn && genreBtn.classList.contains("emby-tab-button-active"));
        var tagActive = !!(tagBtn && tagBtn.classList.contains("emby-tab-button-active"));
        if (actorActive && actorPanel) {
            if (!actorPanel.classList.contains("is-active")) {
                activateCustomTab("actors");
            }
        } else if (genreActive && genrePanel) {
            if (!genrePanel.classList.contains("is-active")) {
                activateCustomTab("genres");
            }
        } else if (tagActive && tagPanel) {
            if (!tagPanel.classList.contains("is-active")) {
                activateCustomTab("tags");
            }
        } else {
            if (actorPanel) { actorPanel.classList.remove("is-active"); }
            if (genrePanel) { genrePanel.classList.remove("is-active"); }
            if (tagPanel) { tagPanel.classList.remove("is-active"); }
        }
    }

    function currentConfigStamp() {
        try {
            return localStorage.getItem("metatube.config.updated") || "";
        } catch (e) {
            return "";
        }
    }

    function loadPluginConfig() {
        var stamp = currentConfigStamp();
        if (state.configPromise && state.configStamp === stamp) {
            return state.configPromise;
        }
        state.configStamp = stamp;
        state.configPromise = waitForToken(6000).then(function () {
            return fetch("/emby/Plugins/" + PLUGIN_ID + "/Configuration", {
                cache: "no-store",
                headers: { Accept: "application/json", "X-Emby-Token": getToken() }
            });
        }).then(function (response) {
            return response.ok ? response.json() : {};
        }).then(function (config) {
            state.configData = config || {};
            syncActorGenreNativeFlag();
            try { applyLibraryTabOrder(state.parentId, getCachedLibraryGuid(state.parentId)); } catch (e) { }
            ensureHomeActorWall();
            ensureActorStills();
            return state.configData;
        }).catch(function () {
            state.configData = {};
            return state.configData;
        });
        return state.configPromise;
    }

    function getServerId() {
        try {
            if (window.ApiClient && ApiClient.serverId) {
                return ApiClient.serverId() || state.serverId || "";
            }
        } catch (e) {
        }
        return state.serverId || "";
    }

    function getActiveHomeView() {
        var candidates = document.querySelectorAll(".view-home-home:not(.hide):not(.page-hidden), .homeView:not(.hide):not(.page-hidden), [data-type='home']:not(.hide):not(.page-hidden)");
        for (var i = 0; i < candidates.length; i++) {
            var el = candidates[i];
            if (el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length)) {
                return el;
            }
        }
        return null;
    }

    function getHomeSections(home) {
        if (!home) {
            return [];
        }
        return Array.prototype.slice.call(home.querySelectorAll(".verticalSection, .homeSections > section, [data-home-section]"))
            .filter(function (section) {
                return section && !section.classList.contains("mtHomeActorWall") &&
                    (section.offsetWidth || section.offsetHeight || section.getClientRects().length);
            });
    }

    function parseLayoutPreset(value) {
        var match = /^(\d+)x(\d+)$/i.exec(String(value || "").trim());
        if (!match) {
            return null;
        }
        var rows = parseInt(match[1], 10);
        var cols = parseInt(match[2], 10);
        if (!isFinite(rows) || !isFinite(cols) || rows < 1 || cols < 1 || rows > 8 || cols > 32) {
            return null;
        }
        return { cols: cols, rows: rows };
    }

    function actorWallLayout(width, mode) {
        var preset = parseLayoutPreset(mode);
        if (preset) {
            return preset;
        }
        if (width >= 2300) return { cols: 24, rows: 2 };
        if (width >= 1900) return { cols: 20, rows: 2 };
        if (width >= 1500) return { cols: 16, rows: 2 };
        if (width >= 1000) return { cols: 12, rows: 2 };
        if (width >= 600) return { cols: 8, rows: 2 };
        return { cols: 6, rows: 2 };
    }

    function actorStillsLayout(width, mode) {
        var preset = parseLayoutPreset(mode);
        if (preset) {
            return preset;
        }
        if (width >= 1260) return { cols: 16, rows: 3 };
        if (width >= 1000) return { cols: 12, rows: 3 };
        if (width >= 600) return { cols: 8, rows: 3 };
        return { cols: 4, rows: 3 };
    }

    function userEnhanceSetting(config, key, fallback) {
        try {
            var userId = getUserId();
            var map = JSON.parse((config && config.UserEnhanceSettings) || "{}") || {};
            var user = userId && map[userId] ? map[userId] : null;
            if (user && typeof user[key] === "boolean") {
                return user[key];
            }
        } catch (e) {
        }
        if (config && typeof config[key] === "boolean") {
            return config[key];
        }
        return fallback;
    }

    function userEnhanceValue(config, key, fallback) {
        try {
            var userId = getUserId();
            var map = JSON.parse((config && config.UserEnhanceSettings) || "{}") || {};
            var user = userId && map[userId] ? map[userId] : null;
            if (user && Object.prototype.hasOwnProperty.call(user, key)) {
                return user[key];
            }
        } catch (e) {
        }
        if (config && Object.prototype.hasOwnProperty.call(config, key)) {
            return config[key];
        }
        return fallback;
    }

    function hiddenLibraryTabNames() {
        var value = userEnhanceValue(state.configData || {}, "HiddenLibraryTabs", []);
        if (Array.isArray(value)) {
            return value.map(function (x) { return String(x || "").trim(); }).filter(Boolean);
        }
        return [];
    }

    var libraryGuidCache = {};
    var libraryGuidRequested = {};

    function deactivateHiddenCustomTab(parentId, guid) {
        if (!state.page) {
            return;
        }
        var activePanel = state.page.querySelector(".metaTubeLibPanel.is-active");
        if (!activePanel) {
            return;
        }
        var label = activePanel.classList.contains("metaTubeLibActorPanel")
            ? "演员"
            : (activePanel.classList.contains("metaTubeLibTagPanel")
                ? "标签"
                : (activePanel.classList.contains("metaTubeLibGenrePanel") ? "流派" : ""));
        if (!label || !isLibraryTabHiddenByName(label, parentId, guid)) {
            return;
        }
        storeLibraryTab("");
        Array.prototype.forEach.call(state.page.querySelectorAll(".metaTubeLibPanel"), function (panel) {
            panel.classList.remove("is-active");
        });
        var slider = document.querySelector(".headerMiddle .tabs-viewmenubar-slider");
        if (!slider) {
            return;
        }
        var buttons = Array.prototype.slice.call(slider.querySelectorAll(".main-tab-button"));
        var firstVisible = null;
        for (var i = 0; i < buttons.length; i++) {
            var btn = buttons[i];
            if (btn.classList.contains("mtLibTabHidden") || btn.classList.contains("metaTubeActorTabButton") || btn.style.display === "none") {
                continue;
            }
            firstVisible = btn;
            break;
        }
        if (firstVisible) {
            try {
                firstVisible.click();
            } catch (e) {
            }
        }
    }

    function libraryTabOrderForScope(parentId, guid) {
        var value = userEnhanceValue(state.configData || {}, "LibraryTabOrder", []);
        var scoped = [];
        var globalOrder = [];
        if (!Array.isArray(value)) {
            return { scoped: scoped, globalOrder: globalOrder };
        }
        parentId = String(parentId || "").toLowerCase();
        guid = String(guid || "").toLowerCase();
        value.forEach(function (raw) {
            raw = String(raw || "").trim();
            if (!raw) { return; }
            var sep = raw.lastIndexOf("|");
            if (sep < 0) {
                var glabel = canonicalTabLabel(raw);
                if (glabel && globalOrder.indexOf(glabel) === -1) { globalOrder.push(glabel); }
                return;
            }
            var scope = raw.slice(0, sep).trim().toLowerCase();
            var label = canonicalTabLabel(raw.slice(sep + 1));
            if (!label) { return; }
            if ((parentId && scope === parentId) || (guid && scope === guid)) {
                if (scoped.indexOf(label) === -1) { scoped.push(label); }
            }
        });
        return { scoped: scoped, globalOrder: globalOrder };
    }

    // 保持各按钮原 data-index 不变，只调整 DOM 顺序，并兼容 selectedIndex(n) 按 data-index 定位。
    function ensureTabsSelectedIndexPatched(slider) {
        var tabsElem = (slider && slider.closest) ? slider.closest('[is="emby-tabs"]') : null;
        if (!tabsElem || typeof tabsElem.selectedIndex !== "function" || tabsElem.__mtSelectedIndexPatched) {
            return;
        }
        var original = tabsElem.selectedIndex;
        tabsElem.__mtOrigSelectedIndex = original;
        tabsElem.__mtSelectedIndexPatched = true;
        tabsElem.selectedIndex = function (selected, triggerEvent) {
            if (selected == null) { return original.call(this); }
            var target = this.querySelector('.main-tab-button[data-index="' + selected + '"]');
            if (!target) { return original.call(this, selected, triggerEvent); }
            if (target === this.querySelector(".emby-tab-button-active")) {
                this.selectedTabIndex = selected;
                return;
            }
            if (triggerEvent === false) {
                var cur = this.querySelector(".emby-tab-button-active");
                if (cur) { cur.classList.remove("emby-tab-button-active"); }
                target.classList.add("emby-tab-button-active");
                this.selectedTabIndex = selected;
                return;
            }
            target.click();
        };
    }

    function applyLibraryTabOrder(parentId, guid) {
        var slider = document.querySelector(".headerMiddle .tabs-viewmenubar-slider");
        if (!slider) { return; }
        parentId = String(parentId || state.parentId || "").toLowerCase();
        try {
            guid = String(guid || getCachedLibraryGuid(parentId) || "").toLowerCase();
        } catch (e) {
            guid = String(guid || "").toLowerCase();
        }
        var buttons = Array.prototype.slice.call(slider.children).filter(function (el) {
            return el && el.classList && el.classList.contains("main-tab-button");
        });
        buttons.forEach(function (btn, idx) {
            if (typeof btn.__mtOrigDomOrder !== "number") { btn.__mtOrigDomOrder = idx; }
        });
        if (!buttons.length) { return; }

        function isSameOrder(a, b) {
            if (a.length !== b.length) { return false; }
            for (var i = 0; i < a.length; i++) { if (a[i] !== b[i]) { return false; } }
            return true;
        }

        var info = libraryTabOrderForScope(parentId, guid);
        if (!info.scoped.length && !info.globalOrder.length) {
            if (slider.__mtLibraryOrderApplied) {
                var originalOrder = buttons.slice().sort(function (a, b) {
                    return a.__mtOrigDomOrder - b.__mtOrigDomOrder;
                });
                if (!isSameOrder(buttons, originalOrder)) {
                    originalOrder.forEach(function (btn) { slider.appendChild(btn); });
                }
                slider.__mtLibraryOrderApplied = false;
            }
            return;
        }

        ensureTabsSelectedIndexPatched(slider);
        var decorated = buttons.map(function (btn, idx) {
            var label = canonicalTabLabel(btn.textContent);
            var rank = 20000 + btn.__mtOrigDomOrder;
            var pos = info.scoped.indexOf(label);
            if (pos !== -1) {
                rank = pos;
            } else {
                var gpos = info.globalOrder.indexOf(label);
                if (gpos !== -1) { rank = 10000 + gpos; }
            }
            return { btn: btn, rank: rank, orig: btn.__mtOrigDomOrder, cur: idx };
        });
        decorated.sort(function (a, b) {
            return (a.rank - b.rank) || (a.orig - b.orig);
        });
        var desired = decorated.map(function (item) { return item.btn; });
        if (!isSameOrder(buttons, desired)) {
            desired.forEach(function (btn) { slider.appendChild(btn); });
            slider.__mtLibraryOrderApplied = true;
        }
    }

    function applyHiddenLibraryTabsWithGuid(parentId, guid) {
        var slider = document.querySelector(".headerMiddle .tabs-viewmenubar-slider");
        if (!slider) {
            return;
        }
        Array.prototype.forEach.call(slider.querySelectorAll(".main-tab-button"), function (btn) {
            var text = (btn.textContent || "").trim();
            var hide = !!text && isLibraryTabHiddenByName(text, parentId, guid);
            if (hide) {
                btn.style.display = "none";
                btn.classList.add("mtLibTabHidden");
            } else if (btn.classList.contains("mtLibTabHidden")) {
                btn.style.display = "";
                btn.classList.remove("mtLibTabHidden");
            }
        });
        deactivateHiddenCustomTab(parentId, guid);
        applyLibraryTabOrder(parentId, guid);
    }

    function applyHiddenLibraryTabs() {
        var hidden = hiddenLibraryTabNames();
        var slider = document.querySelector(".headerMiddle .tabs-viewmenubar-slider");
        if (!slider) {
            return;
        }
        var parentId = String(state.parentId || "").toLowerCase();
        var hasScoped = hidden.some(function (x) { return String(x).indexOf("|") !== -1; });
        var guid = "";
        if (parentId) {
            guid = libraryGuidCache[parentId] || "";
            if (!guid) {
                try {
                    guid = sessionStorage.getItem("metatube.library.guid." + parentId) || "";
                } catch (e) {
                }
            }
        }
        if (hasScoped && parentId && !guid && !libraryGuidRequested[parentId]) {
            libraryGuidRequested[parentId] = true;
            var token = getToken();
            var userId = getUserId();
            if (token && userId) {
                fetch("/emby/Users/" + encodeURIComponent(userId) + "/Items/" + encodeURIComponent(parentId), {
                    headers: { Accept: "application/json", "X-Emby-Token": token }
                }).then(function (response) {
                    return response.ok ? response.json() : null;
                }).then(function (item) {
                    var value = item && item.Guid ? String(item.Guid).replace(/-/g, "").toLowerCase() : "";
                    if (!value) {
                        return;
                    }
                    libraryGuidCache[parentId] = value;
                    try {
                        sessionStorage.setItem("metatube.library.guid." + parentId, value);
                    } catch (e) {
                    }
                    applyHiddenLibraryTabsWithGuid(parentId, value);
                }).catch(function () {
                });
            }
        }
        applyHiddenLibraryTabsWithGuid(parentId, guid);
    }

    function shuffleArray(items) {
        for (var i = items.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var temp = items[i];
            items[i] = items[j];
            items[j] = temp;
        }
        return items;
    }

    function actorWallImageUrl(personId, tag) {
        try {
            if (window.ApiClient && ApiClient.getScaledImageUrl) {
                return ApiClient.getScaledImageUrl(personId, {
                    type: "Primary",
                    maxWidth: 240,
                    quality: 82,
                    tag: tag
                });
            }
        } catch (e) {
        }
        var url = "/emby/Items/" + encodeURIComponent(personId) + "/Images/Primary?maxWidth=240&quality=82";
        if (tag) {
            url += "&tag=" + encodeURIComponent(tag);
        }
        var token = getToken();
        if (token) {
            url += "&api_key=" + encodeURIComponent(token);
        }
        return url;
    }

    function loadHomeActorWallActors(userId, serverId, key, hw) {
        if (hw.loading && hw.loadingKey === key) {
            return;
        }
        hw.loadingKey = key;
        hw.loading = Promise.resolve().then(function () {
            var sortMode = String(userEnhanceValue(state.configData || {}, "ActorWallSort", "random") || "random");
            var apiSort = sortMode === "random" ? "count" : sortMode;
            return apiGet("actors", {
                userId: userId,
                parentId: "",
                sort: apiSort,
                actressOnly: "false",
                startIndex: 0,
                limit: 1000
            }).then(function (data) {
                var actors = [];
                var seen = {};
                ((data && data.items) || []).forEach(function (actor) {
                    if (!actor) {
                        return;
                    }
                    var id = String(actor.id || "").trim();
                    var name = String(actor.name || "").trim();
                    var tag = String(actor.imageTag || "").trim();
                    if (!id || !name || !actor.hasImage || seen[id]) {
                        return;
                    }
                    seen[id] = true;
                    actors.push({
                        id: id,
                        name: name,
                        serverId: serverId,
                        imageUrl: actorWallImageUrl(id, tag)
                    });
                });
                if (sortMode === "random") {
                    actors = shuffleArray(actors);
                }
                return actors;
            }).catch(function () {
                return [];
            });
        }).then(function (actors) {
            if (state.homeWall !== hw || hw.loadingKey !== key) {
                return;
            }
            hw.loading = null;
            hw.key = key;
            hw.actors = actors || [];
            hw.page = 0;
            hw.renderKey = "";
            ensureHomeActorWall();
        }).catch(function () {
            if (state.homeWall === hw) {
                hw.loading = null;
                hw.key = key;
                hw.actors = [];
                hw.renderKey = "";
                ensureHomeActorWall();
            }
        });
    }

    function getStripRowCount(storageKey) {
        try {
            var n = parseInt(window.localStorage.getItem(storageKey), 10);
            return (n === 2 || n === 3) ? n : 1;
        } catch (e) {
            return 1;
        }
    }

    function getAutoStripCols(width) {
        if (width >= 2300) return 24;
        if (width >= 1900) return 20;
        if (width >= 1500) return 16;
        if (width >= 1000) return 12;
        if (width >= 600) return 8;
        return 6;
    }

    function getAutoStillsCols(width) {
        if (width >= 2300) return 16;
        if (width >= 1900) return 12;
        if (width >= 1500) return 10;
        if (width >= 1000) return 8;
        if (width >= 600) return 6;
        return 4;
    }

    function applyStripColumns(grid, width, gapPx, isStills) {
        if (!grid) return;
        var w = width || grid.clientWidth || window.innerWidth || 1200;
        var cols = isStills ? getAutoStillsCols(w) : getAutoStripCols(w);
        var prevCols = grid.getAttribute("data-strip-cols");
        var gap = gapPx || 12;
        if (prevCols === String(cols) && grid.getAttribute("data-strip-gap") === String(gap)) return;
        grid.style.gridAutoColumns = "calc((100% - " + ((cols - 1) * gap) + "px) / " + cols + ")";
        grid.setAttribute("data-strip-cols", String(cols));
        grid.setAttribute("data-strip-gap", String(gap));
    }

    function stripRowsIconSvg(rows) {
        var rects = "";
        var xs = [2.9, 9.8, 16.7];
        var ys = rows === 3 ? [2.9, 9.8, 16.7] : (rows === 2 ? [6.35, 13.25] : [9.8]);
        for (var r = 0; r < ys.length; r++) {
            for (var c = 0; c < xs.length; c++) {
                rects += '<rect x="' + xs[c] + '" y="' + ys[r] + '" width="4.4" height="4.4" rx="1.1"></rect>';
            }
        }
        return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + rects + '</svg>';
    }

    function applyStripRows(grid, btn, storageKey, rows) {
        var count = (rows === 2 || rows === 3) ? rows : 1;
        if (grid.getAttribute("data-strip-rows") !== String(count)) {
            grid.style.gridTemplateRows = "repeat(" + count + ", auto)";
            grid.setAttribute("data-strip-rows", String(count));
        }
        if (btn && btn.getAttribute("data-icon-rows") !== String(count)) {
            btn.innerHTML = stripRowsIconSvg(count);
            btn.setAttribute("data-icon-rows", String(count));
            btn.title = "当前 " + count + " 行，点击切换为 " + (count % 3 + 1) + " 行";
            btn.setAttribute("aria-label", btn.title);
        }
    }

    function createStripRowToggleButton(grid, navClass, storageKey) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mtStripRowsBtn";
        applyStripRows(grid, btn, storageKey, getStripRowCount(storageKey));
        btn.addEventListener("click", function () {
            var nextRows = (Number(grid.getAttribute("data-strip-rows")) || 1) % 3 + 1;
            applyStripRows(grid, btn, storageKey, nextRows);
            try { window.localStorage.setItem(storageKey, String(nextRows)); } catch (e) {}
        });
        return btn;
    }

    function createHomeActorWallSection() {
        var section = document.createElement("section");
        section.className = "verticalSection mtHomeActorWall";
        section.hidden = true;
        section.innerHTML =
            '<div class="mtHomeActorWallHeading padded-left padded-left-page padded-right">' +
                '<h2>演员</h2>' +
                '<div class="mtHomeActorWallNav"></div>' +
            '</div>' +
            '<div class="mtHomeActorWallGrid padded-left padded-left-page padded-right"></div>';
        var grid = section.querySelector(".mtHomeActorWallGrid");
        section.querySelector(".mtHomeActorWallNav").appendChild(createStripRowToggleButton(grid, "mtHomeActorWallNav", "metatube.actorWallRows"));
        enableStripDragScroll(grid);
        grid.addEventListener("click", function (event) {
            var card = event.target && event.target.closest ? event.target.closest(".mtHomeActorWallCard") : null;
            if (!card) {
                return;
            }
            var id = card.getAttribute("data-id");
            var name = card.getAttribute("data-name") || "";
            var serverId = card.getAttribute("data-server-id") || getServerId();
            if (!id) {
                return;
            }
            try {
                if (window.Emby && Emby.Page && Emby.Page.showItem) {
                    Emby.Page.showItem({ Id: id, Name: name, Type: "Person", ServerId: serverId });
                    return;
                }
            } catch (e) {
            }
            window.location.hash = "#!/item?id=" + encodeURIComponent(id) + (serverId ? "&serverId=" + encodeURIComponent(serverId) : "");
        });
        return section;
    }

    function renderHomeActorWall(hw, home) {
        if (!hw || !hw.section || !hw.actors || !hw.actors.length) {
            if (hw && hw.section) {
                hw.section.remove();
                hw.section = null;
                hw.renderKey = "";
            }
            return;
        }
        var renderKey = hw.actors.length + "|" + (hw.actors[0] && hw.actors[0].id) + "|" + (hw.actors[hw.actors.length - 1] && hw.actors[hw.actors.length - 1].id);
        var grid = hw.section.querySelector(".mtHomeActorWallGrid");
        applyStripColumns(grid, (hw.section.parentElement && hw.section.parentElement.clientWidth) || window.innerWidth || 1200, 14);
        applyStripRows(grid, hw.section.querySelector(".mtStripRowsBtn"), "metatube.actorWallRows", getStripRowCount("metatube.actorWallRows"));
        var savedLeft = grid.scrollLeft;
        if (hw.renderKey === renderKey && grid.querySelector(".mtHomeActorWallCard")) {
            return;
        }
        hw.renderKey = renderKey;
        hw.section.hidden = false;
        // Render the wall in chunks: the full list can be hundreds of actors, and a single-shot
        // render left most avatars permanently pending (never inside the lazy-load threshold) while
        // inflating the DOM by thousands of nodes
        grid.innerHTML = "";
        grid.__mtActors = hw.actors;
        grid.__mtRendered = 0;
        appendActorWallCards(grid);
        bindActorWallScroll(grid);
        grid.scrollLeft = savedLeft;
    }

    var ACTOR_WALL_CHUNK = 60;

    function actorWallCardHtml(actor) {
        return '<button type="button" class="mtHomeActorWallCard" data-id="' + escapeHtml(actor.id) +
            '" data-name="' + escapeHtml(actor.name) + '" data-server-id="' + escapeHtml(actor.serverId || "") + '" aria-label="查看演员：' + escapeHtml(actor.name) + '">' +
            '<span class="mtHomeActorWallAvatar"><img alt="" decoding="async" loading="lazy" src="' + escapeHtml(actor.imageUrl) + '"/></span>' +
            '<span class="mtHomeActorWallName" title="' + escapeHtml(actor.name) + '">' + escapeHtml(actor.name) + '</span>' +
            '</button>';
    }

    function appendActorWallCards(grid) {
        var actors = grid.__mtActors || [];
        var from = grid.__mtRendered || 0;
        if (from >= actors.length) {
            return 0;
        }
        var to = Math.min(actors.length, from + ACTOR_WALL_CHUNK);
        var html = "";
        for (var i = from; i < to; i++) {
            html += actorWallCardHtml(actors[i]);
        }
        var holder = document.createElement("div");
        holder.innerHTML = html;
        var frag = document.createDocumentFragment();
        while (holder.firstChild) {
            var card = holder.firstChild;
            var img = card.querySelector ? card.querySelector("img") : null;
            if (img) {
                img.addEventListener("error", function (ev) {
                    var node = ev.currentTarget.closest(".mtHomeActorWallCard");
                    if (node) { node.remove(); }
                });
            }
            frag.appendChild(card);
        }
        grid.appendChild(frag);
        grid.__mtRendered = to;
        return to - from;
    }

    function bindActorWallScroll(grid) {
        if (grid.__mtActorScrollBound) {
            return;
        }
        grid.__mtActorScrollBound = true;
        grid.addEventListener("scroll", function () {
            if (!grid.__mtActors || grid.__mtRendered >= grid.__mtActors.length) {
                return;
            }
            if (grid.scrollLeft + grid.clientWidth * 2 >= grid.scrollWidth) {
                appendActorWallCards(grid);
            }
        }, { passive: true });
    }

    function ensureHomeActorWall() {
        if (!state.configData) {
            loadPluginConfig();
            return;
        }
        if (!state.homeWall) {
            state.homeWall = {
                actors: null,
                key: "",
                loading: null,
                loadingKey: "",
                page: 0,
                section: null,
                renderKey: ""
            };
        }
        var hw = state.homeWall;
        var home = getActiveHomeView();
        if (!home) {
            if (hw.section) {
                hw.section.remove();
                hw.section = null;
                hw.renderKey = "";
            }
            return;
        }
        if (!userEnhanceSetting(state.configData, "EnableActorWall", false)) {
            if (hw.section) {
                hw.section.remove();
                hw.section = null;
                hw.renderKey = "";
            }
            return;
        }
        var sections = getHomeSections(home);
        var mistyBanner = home.querySelector(".misty-banner");
        var hasMistyBanner = !!(mistyBanner && mistyBanner.parentNode);
        if (!sections.length && !hasMistyBanner) {
            return;
        }
        var hero = sections.filter(function (section) {
            return section.classList.contains("avdbMagicToolsHomeHero");
        })[0] || null;
        var parent = null;
        var anchor = null;
        if (hasMistyBanner) {
            parent = mistyBanner.parentNode;
            anchor = mistyBanner.nextSibling;
            if (anchor === hw.section) {
                anchor = hw.section.nextSibling;
            }
        } else {
            anchor = hero ? hero.nextSibling : sections[0];
            if (anchor === hw.section) {
                anchor = hw.section.nextSibling;
            }
            if (!anchor && !hero) {
                return;
            }
            parent = anchor && anchor.parentNode ? anchor.parentNode : (hero && hero.parentNode ? hero.parentNode : null);
        }
        if (!parent) {
            return;
        }
        if (!hw.section || !hw.section.parentNode) {
            hw.section = createHomeActorWallSection();
            hw.renderKey = "";
        }
        if (hw.section.parentNode !== parent || (anchor && hw.section.nextSibling !== anchor) ||
            (!anchor && parent.lastChild !== hw.section)) {
            parent.insertBefore(hw.section, anchor || null);
        }
        hw.section.classList.toggle("is-top", !hero && !hasMistyBanner);
        var userId = getUserId();
        var serverId = getServerId();
        var key = serverId + "|" + userId + "|" + String(userEnhanceValue(state.configData || {}, "ActorWallSort", "random") || "random");
        if (!userId) {
            return;
        }
        if (hw.key !== key || !hw.actors) {
            if (!hw.loading || hw.loadingKey !== key) {
                hw.actors = null;
                hw.page = 0;
                loadHomeActorWallActors(userId, serverId, key, hw);
            }
            return;
        }
        renderHomeActorWall(hw, home);
    }

    function getActiveItemDetailView() {
        var candidates = document.querySelectorAll(".itemView:not(.hide):not(.page-hidden), [data-type='detail']:not(.hide):not(.page-hidden), .detailPage:not(.hide):not(.page-hidden), .itemDetailPage:not(.hide):not(.page-hidden), .detailPageContent:not(.hide):not(.page-hidden)");
        for (var i = 0; i < candidates.length; i++) {
            var el = candidates[i];
            if (el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length)) {
                return el;
            }
        }
        return null;
    }

    function findStillsAnchor(detail) {
        if (!detail) {
            return null;
        }
        var sections = Array.prototype.slice.call(detail.querySelectorAll(".linkedItems .verticalSection, .verticalSection"));
        for (var i = 0; i < sections.length; i++) {
            var section = sections[i];
            if (!section || !(section.offsetWidth || section.offsetHeight || section.getClientRects().length)) {
                continue;
            }
            var heading = section.querySelector("h1,h2,h3,h4,.sectionTitle");
            var text = heading ? String(heading.textContent || "").trim() : "";
            text = text.replace(/[\s\u00a0›»>\uE000-\uF8FF]+$/g, "").trim();
            if (/^(影片|Movies|Videos)$/i.test(text)) {
                return section;
            }
        }
        return null;
    }

    function stillImageUrl(path) {
        var raw = String(path || "").replace(/^\/+/, "");
        if (!raw) {
            return "";
        }
        if (/^https?:\/\//i.test(raw)) {
            return raw;
        }
        var url = "/emby/" + raw;
        var token = getToken();
        if (token) {
            url += (url.indexOf("?") >= 0 ? "&" : "?") + "api_key=" + encodeURIComponent(token);
        }
        return url;
    }

    function openStillsGallery(urls, startIndex, itemId) {
        if (!urls || !urls.length) {
            return;
        }
        var serverId = getServerId();
        var items = urls.map(function (url, index) {
            return {
                Id: itemId,
                ServerId: serverId,
                Type: "Photo",
                MediaType: "Photo",
                Name: "写真 " + (index + 1),
                ImageUrl: url,
                PrimaryImageAspectRatio: 3 / 4
            };
        });
        var fallback = function () {
            try {
                window.open(urls[startIndex] || urls[0], "_blank");
            } catch (e) {
            }
        };
        try {
            if (window.Emby && Emby.importModule) {
                Emby.importModule("./modules/slideshow/slideshow.js").then(function (mod) {
                    var slideshow = mod && (mod.default || mod);
                    var options = {
                        items: items,
                        startIndex: startIndex || 0,
                        interactive: true,
                        autoplay: false,
                        interval: 10000,
                        cardFields: []
                    };
                    if (typeof slideshow === "function") {
                        new slideshow(options).show();
                    } else if (slideshow && typeof slideshow.show === "function") {
                        slideshow.show(options);
                    } else {
                        fallback();
                    }
                }).catch(fallback);
                return;
            }
        } catch (e) {
        }
        fallback();
    }

    function createActorStillsSection() {
        var section = document.createElement("section");
        section.className = "verticalSection mtActorStillsSection";
        section.innerHTML =
            '<div class="mtActorStillsHeader padded-left padded-left-page padded-right">' +
                '<h2>写真</h2>' +
                '<span class="mtActorStillsCount"></span>' +
                '<div class="mtActorStillsNav"></div>' +
            '</div>' +
            '<div class="mtActorStillsGrid padded-left padded-left-page padded-right"></div>';
        var grid = section.querySelector(".mtActorStillsGrid");
        section.querySelector(".mtActorStillsNav").appendChild(createStripRowToggleButton(grid, "mtActorStillsNav", "metatube.stillsRows"));
        enableStripDragScroll(grid);
        grid.addEventListener("click", function (event) {
            var card = event.target && event.target.closest ? event.target.closest(".mtActorStillsCard") : null;
            if (!card) {
                return;
            }
            var st = state.stills;
            if (!st || !st.photos || !st.photos.length) {
                return;
            }
            var index = Number(card.getAttribute("data-index"));
            if (!isFinite(index)) {
                index = 0;
            }
            openStillsGallery(st.photos.map(stillImageUrl), index, st.itemId);
        });
        return section;
    }

    function removeActorStillsSection(st) {
        if (st && st.section && st.section.parentNode) {
            st.section.parentNode.removeChild(st.section);
        }
        if (st) {
            st.section = null;
            st.renderKey = "";
        }
    }

    function renderActorStillsSection(st, anchor, detail, itemId) {
        if (!st.photos || !st.photos.length) {
            removeActorStillsSection(st);
            return;
        }
        var host = st.section && st.section.parentNode ? st.section.parentNode : (anchor && anchor.parentNode ? anchor.parentNode : detail);
        if (!st.section || !st.section.parentNode) {
            st.section = createActorStillsSection();
            st.renderKey = "";
        }
        if (st.section.parentNode !== anchor.parentNode || st.section.nextSibling !== anchor) {
            anchor.parentNode.insertBefore(st.section, anchor);
        }
        var renderKey = st.photos.length + "|" + st.key;
        var grid = st.section.querySelector(".mtActorStillsGrid");
        applyStripColumns(grid, (st.section.parentElement && st.section.parentElement.clientWidth) || (host && host.clientWidth) || window.innerWidth || 1200, 12, true);
        applyStripRows(grid, st.section.querySelector(".mtStripRowsBtn"), "metatube.stillsRows", getStripRowCount("metatube.stillsRows"));
        var savedLeft = grid.scrollLeft;
        if (st.renderKey === renderKey && st.section.querySelector(".mtActorStillsCard")) {
            return;
        }
        st.renderKey = renderKey;
        var count = st.section.querySelector(".mtActorStillsCount");
        if (count) {
            count.textContent = "共 " + st.photos.length + " 张";
        }
        grid.innerHTML = st.photos.map(function (path, globalIndex) {
            return '<button type="button" class="mtActorStillsCard" data-index="' + globalIndex + '" aria-label="查看写真 ' + (globalIndex + 1) + '">' +
                '<img alt="" loading="lazy" decoding="async" src="' + escapeHtml(stillImageUrl(path)) + '"/>' +
                '</button>';
        }).join("");
        grid.scrollLeft = savedLeft;
    }

    function ensureActorStills() {
        if (!state.configData) {
            loadPluginConfig();
            return;
        }
        if (!state.stills) {
            state.stills = {
                itemId: "",
                item: null,
                itemLoading: "",
                key: "",
                photos: null,
                page: 0,
                section: null,
                renderKey: "",
                loadingKey: ""
            };
        }
        var st = state.stills;
        var detail = getActiveItemDetailView();
        var params = parseHashParams();
        var itemId = params.id || "";
        if (!detail || !itemId) {
            removeActorStillsSection(st);
            st.itemId = "";
            st.item = null;
            st.key = "";
            st.photos = null;
            return;
        }
        if (st.itemId !== itemId) {
            removeActorStillsSection(st);
            st.itemId = itemId;
            st.item = null;
            st.itemLoading = "";
            st.key = "";
            st.photos = null;
            st.page = 0;
            st.renderKey = "";
            st.loadingKey = "";
        }
        if (!userEnhanceSetting(state.configData, "EnableActorStills", false)) {
            removeActorStillsSection(st);
            return;
        }
        if (!st.item) {
            if (st.itemLoading === itemId) {
                return;
            }
            st.itemLoading = itemId;
            var userId = getUserId();
            Promise.resolve().then(function () {
                if (window.ApiClient && ApiClient.getItem) {
                    return ApiClient.getItem(userId, itemId);
                }
                return null;
            }).then(function (item) {
                if (st.itemId !== itemId) {
                    return;
                }
                st.item = item || null;
                st.itemLoading = "";
                ensureActorStills();
            }).catch(function () {
                if (st.itemId === itemId) {
                    st.itemLoading = "";
                }
            });
            return;
        }
        if (!st.item || st.item.Type !== "Person" || !st.item.Name) {
            removeActorStillsSection(st);
            return;
        }
        var anchor = findStillsAnchor(detail);
        if (!anchor) {
            return;
        }
        var key = (getServerId() || "") + ":" + itemId;
        if (st.key !== key || !st.photos) {
            if (st.loadingKey === key) {
                return;
            }
            st.loadingKey = key;
            apiGet("actors/stills", { name: st.item.Name }).then(function (data) {
                if (st.loadingKey !== key) {
                    return;
                }
                st.loadingKey = "";
                st.key = key;
                st.photos = (data && data.images) || [];
                st.page = 0;
                st.renderKey = "";
                ensureActorStills();
            }).catch(function () {
                if (st.loadingKey === key) {
                    st.loadingKey = "";
                    st.key = key;
                    st.photos = [];
                    removeActorStillsSection(st);
                }
            });
            return;
        }
        renderActorStillsSection(st, anchor, detail, itemId);
    }

    function restoreActorGenreNative(st) {
        var nodes = [];
        if (st && Object.prototype.toString.call(st.hiddenNativeNodes) === "[object Array]") {
            nodes = nodes.concat(st.hiddenNativeNodes);
        }
        var detail = getActiveItemDetailView();
        if (detail && detail.querySelectorAll) {
            Array.prototype.forEach.call(detail.querySelectorAll('[data-mt-genre-hidden="1"]'), function (n) {
                nodes.push(n);
            });
        }
        nodes.forEach(function (node) {
            if (!node || !node.style || node.getAttribute("data-mt-genre-hidden") !== "1") {
                return;
            }
            node.removeAttribute("data-mt-genre-hidden");
            node.style.display = node.__mtPrevDisplay || "";
            try { delete node.__mtPrevDisplay; } catch (e) { node.__mtPrevDisplay = undefined; }
        });
        if (st) {
            st.hiddenNativeNodes = [];
        }
    }

    function syncActorGenreNative(st, detail) {
        if (!detail || !detail.querySelectorAll) {
            return;
        }
        if (!st || !st.section || !st.section.parentNode) {
            restoreActorGenreNative(st);
            return;
        }
        // Keep native "影片 >" section header link visible, hide only its horizontal card row.
        var nativeSections = detail.querySelectorAll(".linked-Movie-section");
        Array.prototype.forEach.call(nativeSections, function (sec) {
            var scrollers = sec.querySelectorAll(".emby-scroller");
            Array.prototype.forEach.call(scrollers, function (node) {
                if (node.getAttribute("data-mt-genre-hidden") !== "1") {
                    node.__mtPrevDisplay = node.style.display || "";
                    node.setAttribute("data-mt-genre-hidden", "1");
                    node.style.display = "none";
                }
                if (st.hiddenNativeNodes.indexOf(node) < 0) {
                    st.hiddenNativeNodes.push(node);
                }
            });
        });
        var grid = st.section.querySelector(".mtActorGenreGrid");
        var footer = st.section.querySelector(".mtActorGenreFooter");
        if (grid) {
            grid.style.display = "";
        }
        if (footer) {
            footer.style.display = "";
        }
    }

    function removeActorGenreSection(st) {
        restoreActorGenreNative(st);
        if (st && st.section && st.section.parentNode) {
            st.section.parentNode.removeChild(st.section);
        }
        if (st) {
            st.section = null;
            st.renderKey = "";
            st.pillStructureKey = "";
            st.gridRenderKey = "";
            st.footerRenderKey = "";
        }
    }

    function freshActorGenreState() {
        return {
            itemId: "",
            item: null,
            itemLoading: "",
            key: "",
            genresData: null,
            selected: [],
            items: [],
            total: 0,
            loading: false,
            error: false,
            section: null,
            renderKey: "",
            requestSeq: 0,
            totalWorks: null,
            taxonomyLoaded: false,
            lastGroups: "",
            errorAppend: false,
            pills: [],
            pillStructureKey: "",
            gridRenderKey: "",
            footerRenderKey: "",
            hiddenNativeNodes: [],
            suppressClickUntil: 0
        };
    }

    function resetActorGenreState(st, itemId) {
        st.requestSeq++;
        removeActorGenreSection(st);
        st.itemId = itemId || "";
        st.item = null;
        st.itemLoading = "";
        st.key = itemId ? ((getServerId() || "") + ":" + itemId) : "";
        st.genresData = null;
        st.totalWorks = null;
        st.selected = [];
        st.items = [];
        st.total = 0;
        st.loading = false;
        st.error = false;
        st.errorAppend = false;
        st.lastGroups = "";
        st.pills = [];
        st.suppressClickUntil = 0;
    }

    function sanitizeActorGenreRawName(name) {
        return String(name == null ? "" : name).replace(/[|\r\n]/g, "").trim();
    }

    function buildActorGenreGroups(st) {
        var selected = st.selected || [];
        var pills = st.pills || [];
        var groups = [];
        selected.forEach(function (key) {
            var pill = null;
            for (var i = 0; i < pills.length; i++) {
                if (pills[i].name === key) {
                    pill = pills[i];
                    break;
                }
            }
            if (!pill) {
                return;
            }
            var rawNames = (pill.rawNames && pill.rawNames.length ? pill.rawNames : [pill.name]).map(sanitizeActorGenreRawName).filter(function (n) { return !!n; });
            if (rawNames.length) {
                groups.push(rawNames.join("|"));
            }
        });
        return groups.join("\n");
    }

    function buildActorGenrePills(rawGenres) {
        var useCanonical = genresLookLikeR18(rawGenres);
        var entries = useCanonical ? buildCanonicalGenres(rawGenres) : buildNativeGenres(rawGenres);
        var pills = [];
        (entries || []).forEach(function (entry) {
            var name = String((entry && entry.name) || "").trim();
            var count = Number(entry && entry.count) || 0;
            if (!name || count <= 0) {
                return;
            }
            var rawNames = entry.rawNames && entry.rawNames.length ? entry.rawNames.slice() : [name];
            pills.push({ key: name, name: name, count: count, rawNames: rawNames });
        });
        pills.sort(function (a, b) {
            if (b.count !== a.count) {
                return b.count - a.count;
            }
            return a.name.localeCompare(b.name);
        });
        return pills.slice(0, 36);
    }

    function createActorGenreSection(st) {
        var section = document.createElement("section");
        section.className = "mtActorGenreSection";
        section.innerHTML =
            '<div class="mtActorGenreBar" hidden>' +
                '<span class="mtActorStillsCount"></span>' +
                '<button type="button" class="mtLibBtn mtActorGenreClear">清除筛选</button>' +
            '</div>' +
            '<div class="padded-left padded-left-page padded-right"><div class="mtActorGenrePills"></div></div>' +
            '<div class="mtActorGenreGrid padded-left padded-left-page padded-right"></div>' +
            '<div class="mtActorGenreFooter padded-left padded-left-page padded-right"></div>';
        var pillsEl = section.querySelector(".mtActorGenrePills");

        section.addEventListener("click", function (event) {
            var target = event.target;
            if (!target || !target.closest) {
                return;
            }
            var current = state.actorGenres;
            if (!current || current.section !== section) {
                return;
            }
            var clearBtn = target.closest(".mtActorGenreClear");
            if (clearBtn && section.contains(clearBtn)) {
                if (current.selected.length) {
                    current.selected = [];
                    requestActorGenres(current, { groups: "" });
                }
                return;
            }
            var moreBtn = target.closest(".mtActorGenreMore");
            if (moreBtn && section.contains(moreBtn)) {
                if (!current.loading) {
                    requestActorGenres(current, { append: true, groups: current.lastGroups });
                }
                return;
            }
            var retryBtn = target.closest(".mtActorGenreRetry");
            if (retryBtn && section.contains(retryBtn)) {
                if (!current.loading) {
                    requestActorGenres(current, { append: !!current.errorAppend, groups: current.lastGroups });
                }
                return;
            }
            var pillBtn = target.closest(".mtActorGenrePill");
            if (pillBtn && section.contains(pillBtn)) {
                if (Date.now() < current.suppressClickUntil) {
                    event.preventDefault();
                    return;
                }
                var idx = Number(pillBtn.getAttribute("data-index"));
                var pill = current.pills[idx];
                if (!pill) {
                    return;
                }
                var pos = current.selected.indexOf(pill.name);
                if (pos >= 0) {
                    current.selected.splice(pos, 1);
                } else {
                    current.selected.push(pill.name);
                }
                var groups = buildActorGenreGroups(current);
                pillBtn.setAttribute("aria-pressed", pos >= 0 ? "false" : "true");
                if (groups !== current.lastGroups) {
                    requestActorGenres(current, { groups: groups });
                } else {
                    renderActorGenreSection(current);
                }
            }
        });

        pillsEl.addEventListener("wheel", function (event) {
            if (pillsEl.scrollWidth <= pillsEl.clientWidth) {
                return;
            }
            var delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
            if (!delta) {
                return;
            }
            var maxScroll = pillsEl.scrollWidth - pillsEl.clientWidth;
            var canScroll = (delta < 0 && pillsEl.scrollLeft > 0) || (delta > 0 && pillsEl.scrollLeft < maxScroll - 1);
            if (canScroll) {
                event.preventDefault();
                pillsEl.scrollLeft = Math.max(0, Math.min(maxScroll, pillsEl.scrollLeft + delta));
            }
        }, { passive: false });

        pillsEl.addEventListener("mousedown", function (event) {
            if (event.button !== 0 || pillsEl.scrollWidth <= pillsEl.clientWidth) {
                return;
            }
            var startX = event.clientX;
            var startScroll = pillsEl.scrollLeft;
            var moved = false;
            function onMove(e) {
                var dx = e.clientX - startX;
                if (Math.abs(dx) > 5) {
                    moved = true;
                    pillsEl.classList.add("is-dragging");
                }
                if (moved) {
                    pillsEl.scrollLeft = startScroll - dx;
                }
            }
            function onUp() {
                window.removeEventListener("mousemove", onMove, true);
                window.removeEventListener("mouseup", onUp, true);
                pillsEl.classList.remove("is-dragging");
                if (moved) {
                    st.suppressClickUntil = Date.now() + 120;
                }
            }
            window.addEventListener("mousemove", onMove, true);
            window.addEventListener("mouseup", onUp, true);
        });

        return section;
    }

    function placeActorGenreSection(st, anchor) {
        var parent = anchor && anchor.parentNode;
        if (!parent) {
            return false;
        }
        if (anchor.classList && anchor.classList.contains("linked-Movie-section")) {
            // Sit right under native "影片 >" entry (native horizontal scroller stays hidden).
            if (st.section.parentNode !== parent || st.section.previousElementSibling !== anchor) {
                parent.insertBefore(st.section, anchor.nextSibling);
            }
            return true;
        }
        if (st.section.parentNode !== parent) {
            parent.insertBefore(st.section, anchor);
        }
        return true;
    }

    function renderActorGenreSection(st) {
        if (state.actorGenres !== st) {
            return;
        }
        var detail = getActiveItemDetailView();
        var anchor = detail && detail.querySelector ? detail.querySelector(".linkedItems .linked-Movie-section, .linked-Movie-section") : null;
        if (!anchor) {
            anchor = findStillsAnchor(detail);
        }
        if (!anchor || !anchor.parentNode) {
            syncActorGenreNative(st, detail);
            return;
        }
        if (st.genresData !== null) {
            st.pills = buildActorGenrePills(st.genresData);
            if (st.totalWorks === 0 || !st.pills.length) {
                removeActorGenreSection(st);
                return;
            }
        } else if (!st.error) {
            return;
        } else {
            st.pills = [];
        }

        if (!st.section) {
            st.section = createActorGenreSection(st);
        }
        if (!placeActorGenreSection(st, anchor)) {
            return;
        }

        var countEl = st.section.querySelector(".mtActorStillsCount");
        if (countEl) {
            if (st.genresData === null) {
                countEl.textContent = "";
            } else {
                countEl.textContent = "共 " + st.total + " 部";
            }
        }
        var barEl = st.section.querySelector(".mtActorGenreBar");
        if (barEl) {
            barEl.hidden = !st.selected.length;
        }

        var pillsEl = st.section.querySelector(".mtActorGenrePills");
        var structureSig = st.pills.map(function (p) { return p.name + ":" + p.count; }).join("|");
        if (st.pillStructureKey !== structureSig) {
            pillsEl.innerHTML = st.pills.map(function (p, idx) {
                return '<button type="button" class="mtActorGenrePill" data-index="' + idx + '" data-genre-name="' + escapeHtml(p.name) +
                    '" aria-pressed="false">' + escapeHtml(p.name) +
                    '<span class="mtActorGenrePillCount">' + p.count + '</span></button>';
            }).join("");
            st.pillStructureKey = structureSig;
        }
        var pillButtons = pillsEl.querySelectorAll(".mtActorGenrePill");
        for (var i = 0; i < pillButtons.length; i++) {
            var pname = pillButtons[i].getAttribute("data-genre-name") || "";
            var pressed = st.selected.indexOf(pname) >= 0;
            if (pillButtons[i].getAttribute("aria-pressed") !== (pressed ? "true" : "false")) {
                pillButtons[i].setAttribute("aria-pressed", pressed ? "true" : "false");
            }
        }

        var grid = st.section.querySelector(".mtActorGenreGrid");
        var gridSig = st.items.map(function (it) { return String(it && it.id); }).join(",");
        if (st.gridRenderKey !== gridSig) {
            grid.innerHTML = st.items.map(function (it, index) {
                var id = String((it && it.id) || "");
                var loadingAttr = index < 24 ? "eager" : "lazy";
                return '<div class="mtLibTagVideoCard" data-item-id="' + escapeHtml(id) +
                    '" data-item-type="' + escapeHtml(String((it && it.type) || "Movie")) + '" title="' + escapeHtml((it && it.name) || "") + '">' +
                    '<div class="mtLibTagVideoPoster"><img src="/emby/Items/' + encodeURIComponent(id) +
                    '/Images/Primary?maxHeight=360" loading="' + loadingAttr + '" alt="" /></div>' +
                    '<div class="mtLibTagVideoName">' + escapeHtml((it && it.name) || "") + '</div>' +
                    (it && it.year ? '<div class="mtLibTagVideoYear">' + escapeHtml(String(it.year)) + '</div>' : "") +
                    '</div>';
            }).join("");
            st.gridRenderKey = gridSig;
        }

        var footerHtml = "";
        if (st.loading) {
            footerHtml = '<div class="mtLibEmpty" style="text-align:center">加载中…</div>';
        } else if (st.error) {
            footerHtml = '<div style="margin-top:1.2em;text-align:center"><button type="button" class="mtLibBtn mtActorGenreRetry">读取失败，点击重试</button></div>';
        } else if (!st.items.length && st.selected.length) {
            footerHtml = '<div class="mtLibEmpty" style="text-align:center">没有同时包含这些流派的作品</div>';
        } else if (st.items.length < st.total) {
            footerHtml = '<div style="margin-top:1.2em;text-align:center"><button type="button" class="mtLibBtn mtActorGenreMore">加载更多（剩余 ' +
                (st.total - st.items.length) + ' 部）</button></div>';
        }
        if (st.footerRenderKey !== footerHtml) {
            st.section.querySelector(".mtActorGenreFooter").innerHTML = footerHtml;
            st.footerRenderKey = footerHtml;
        }
        syncActorGenreNative(st, detail);
    }

    function requestActorGenres(st, opts) {
        opts = opts || {};
        var append = !!opts.append;
        if (append && st.items.length >= st.total && st.genresData !== null && !st.error) {
            return;
        }
        var groups = opts.groups !== undefined ? String(opts.groups || "") : buildActorGenreGroups(st);
        var startIndex = append ? st.items.length : 0;
        var itemId = st.itemId;
        var seq = ++st.requestSeq;
        st.loading = true;
        st.error = false;
        st.errorAppend = false;
        st.lastGroups = groups;
        renderActorGenreSection(st);

        var personId = (st.item && st.item.InternalId) || itemId;
        var prep = st.taxonomyLoaded
            ? Promise.resolve()
            : loadTaxonomy().then(function (tax) {
                state.taxonomyData = tax || { categories: {}, customTags: [], decisions: {} };
                st.taxonomyLoaded = true;
            }).catch(function () {
                st.taxonomyLoaded = true;
            });

        prep.then(function () {
            if (state.actorGenres !== st || st.itemId !== itemId || st.requestSeq !== seq) {
                return null;
            }
            return apiGet("actors/genre-items", {
                userId: getUserId(),
                personId: personId,
                parentId: "",
                groups: groups,
                startIndex: startIndex,
                limit: 60
            });
        }).then(function (data) {
            if (!data || state.actorGenres !== st || st.itemId !== itemId || st.requestSeq !== seq) {
                return;
            }
            if (data.error) {
                throw new Error(data.error);
            }
            st.loading = false;
            st.error = false;
            if (Object.prototype.toString.call(data.genres) === "[object Array]") {
                st.genresData = data.genres;
            } else if (st.genresData === null) {
                st.genresData = [];
            }
            if (typeof data.totalWorks === "number") {
                st.totalWorks = data.totalWorks;
            }
            st.total = Number(data.total) || 0;
            var items = Object.prototype.toString.call(data.items) === "[object Array]" ? data.items : [];
            st.items = append ? st.items.concat(items) : items;
            st.gridAppend = append;
            renderActorGenreSection(st);
        }).catch(function () {
            if (state.actorGenres !== st || st.itemId !== itemId || st.requestSeq !== seq) {
                return;
            }
            st.loading = false;
            st.error = true;
            st.errorAppend = append;
            renderActorGenreSection(st);
        });
    }

    function ensureActorGenreFilter() {
        if (!state.configData) {
            loadPluginConfig();
            return;
        }
        if (!state.actorGenres) {
            state.actorGenres = freshActorGenreState();
        }
        var st = state.actorGenres;
        var detail = getActiveItemDetailView();
        var params = parseHashParams();
        var itemId = params.id || "";
        if (!detail || !itemId) {
            if (st.itemId || st.section) {
                resetActorGenreState(st, "");
            } else {
                removeActorGenreSection(st);
            }
            return;
        }
        if (st.itemId !== itemId) {
            resetActorGenreState(st, itemId);
        }
        if (!userEnhanceSetting(state.configData, "EnableActorGenreFilter", true)) {
            removeActorGenreSection(st);
            return;
        }
        if (!st.item) {
            if (st.itemLoading === itemId) {
                return;
            }
            st.itemLoading = itemId;
            Promise.resolve().then(function () {
                if (window.ApiClient && ApiClient.getItem) {
                    return ApiClient.getItem(getUserId(), itemId);
                }
                return null;
            }).then(function (item) {
                if (st.itemId !== itemId) {
                    return;
                }
                st.item = item || null;
                st.itemLoading = "";
                ensureActorGenreFilter();
            }).catch(function () {
                if (st.itemId === itemId) {
                    st.itemLoading = "";
                }
            });
            return;
        }
        if (st.item.Type !== "Person") {
            removeActorGenreSection(st);
            return;
        }
        if (st.genresData === null) {
            if (!st.loading && !st.error) {
                requestActorGenres(st, { groups: "" });
            }
            renderActorGenreSection(st);
            return;
        }
        var groups = buildActorGenreGroups(st);
        if (groups !== st.lastGroups && !st.loading) {
            requestActorGenres(st, { groups: groups });
            return;
        }
        renderActorGenreSection(st);
    }

    function removeCustomLibraryTabs() {
        Array.prototype.forEach.call(document.querySelectorAll(".metaTubeActorTabButton"), function (btn) {
            btn.remove();
        });
        Array.prototype.forEach.call(document.querySelectorAll(".metaTubeLibPanel"), function (panel) {
            panel.remove();
        });
        if (state.page) {
            Array.prototype.forEach.call(state.page.querySelectorAll(".tabContent"), function (content) {
                content.classList.remove("is-active");
            });
        }
    }

    function isLibraryPage(page) {
        if (!page) {
            return false;
        }
        if (/\bview-(?:videos|movies|tv|tvshows|music|mixed)-/i.test(page.className || "")) {
            return true;
        }
        var hash = window.location.hash || "";
        return /^#!\/(?:videos|movies|tv|tvshows|music|mixed)(?:[?&\/]|$)/i.test(hash);
    }

    function getActiveLibraryPage() {
        var pages = Array.prototype.slice.call(document.querySelectorAll(".page"));
        for (var i = 0; i < pages.length; i++) {
            var page = pages[i];
            if (!page || page.classList.contains("hide") || page.classList.contains("page-hidden")) {
                continue;
            }
            if (!page.querySelector(".tabContent")) {
                continue;
            }
            if (page.offsetWidth || page.offsetHeight || page.getClientRects().length) {
                return page;
            }
        }
        return null;
    }

    function updateGenreFilterBanner(page, genreId, parentId) {
        if (!page) {
            return;
        }
        var existing = page.querySelectorAll(".mtLibGenreFilterBanner");
        if (!genreId) {
            Array.prototype.forEach.call(document.querySelectorAll(".mtLibGenreFilterBanner"), function (el) { el.remove(); });
            try {
                sessionStorage.removeItem("metatube.genre.filter." + (parentId || ""));
            } catch (e) {
            }
            return;
        }
        var slider = page.querySelector(".scrollSlider");
        if (!slider) {
            return;
        }
        var banner = slider.querySelector(".mtLibGenreFilterBanner");
        if (!banner) {
            banner = document.createElement("div");
            banner.className = "mtLibGenreFilterBanner";
            banner.innerHTML = '<strong></strong><span class="mtLibGenreFilterCount"></span>' +
                '<button type="button" class="mtLibBtn mtLibGenreFilterClear">清除筛选</button>';
            slider.insertBefore(banner, slider.firstChild);
        }
        var name = "";
        try {
            var raw = sessionStorage.getItem("metatube.genre.filter." + (parentId || ""));
            if (raw) {
                var parsed = JSON.parse(raw);
                if (String(parsed.id) === String(genreId)) {
                    name = parsed.name || "";
                }
            }
        } catch (e) {
        }
        var title = banner.querySelector("strong");
        if (title) {
            title.textContent = name ? ("流派：" + name) : "流派筛选";
        }
        var count = banner.querySelector(".mtLibGenreFilterCount");
        if (count) {
            var viewText = (page.querySelector(".itemsView") || page).textContent || "";
            var m = /共\s*(\d+)\s*项/.exec(viewText);
            count.textContent = m ? ("共 " + m[1] + " 项") : "";
        }
    }

    var bannerRefl = {
        host: null,
        trackVeil: null,
        trackMir: null,
        body: null,
        mbWithLoad: null,
        mbHTarget: null,
        bodyObserver: null,
        homeObserver: null,
        homeObsTarget: null,
        syncTimer: 0,
        resizeBound: false,
        building: false,
        buildReleaseTimer: 0,
        firstSeenAt: 0,
        geomSeeded: false,
        cssDone: false,
        topStable: 0,
        topPoll: 0,
        bootPoll: 0,
        inHLast: 0,
        inHStableAt: 0,
        settleUntil: 0,
        inHPending: 0,
        outHPending: 0,
        inHTimer: 0,
        srcKey: "",
        winKey: "",
        geomKey: "",
        trackCache: (typeof WeakMap !== "undefined" ? new WeakMap() : null)
    };

    // Progressive Gaussian defocus of cover bottom + clean external mirror reflection
    // (single masked stage; no backdrop-filter so Blink and Gecko render identically)
    var BANNER_REFL_PARAMS = {
        inH: 307,
        mbH: 0,
        bandExtra: 15,
        // Fade-in length of the band's top edge (px below the band top): the whole band above the
        // seam is heavy blur, only its top edge eases in so it never starts with a hard line
        lightPx: 15,
        // one merged blur canvas per carousel cell (all blurred layers composited inside it)
        mergedScale: 0.08,
        bleed: 64,
        outH: 1050,
        outRatio: 1.31,
        midBlur: 15,
        midSat: 1.0,
        midMask: [[0, 0], [1, 0.10], [1, 1]],
        strongBlur: 36,
        strongSat: 0.95,
        strongMask: [[0, 0], [0.30, 0.15], [0.70, 0.30], [1, 0.443], [1, 1]],
        mirNearBlur: 36,
        mirNearSat: 0.95,
        mirNearMask: [[1, 0], [1, 0.10], [0.55, 0.22], [0.2, 0.34], [0, 0.44]],
        mirFarBlur: 52,
        mirFarSat: 0.42,
        mirFarMask: [[0, 0], [0.5, 0.10], [1, 0.22], [1, 1]],
        // Frosted band straddling the seam (strong in the middle, fading to both sides) so the
        // cover/reflection hand-over has no visible line
        frostBlur: 52,
        frostSat: 0.95,
        frostAbove: 150,
        frostBelow: 380,
        // ramp over the cover bottom band: light blur at the top of the band, heavy blur from the
        // library-cover top (middle line) down to the seam
        ramp: [[0.18, 0.107], [0.42, 0.20], [0.68, 0.32], [0.88, 0.40], [1, 0.443], [1, 1]],
        // seam tone matching: the cover bottom is veiled toward the page background colour so its tone
        // equals the reflection tone right below the seam (reflection colour is the reference)
        shadeColor: "30,30,30",
        shadeTopK: 0.58,
        shadeA: 0.30,
        shadeA2: 0.40,
        shadePow: 1.5,
        // reflection opacity tail (fractions of outH), derived so the combined "veil + fade" darkening
        // stays C1-continuous across the seam (see shadeA) and ends fully transparent
        tail: [[1, 0], [0.947, 0.029], [0.837, 0.067], [0.698, 0.124], [0.560, 0.210], [0.419, 0.314], [0.274, 0.429], [0.156, 0.571], [0.064, 0.762], [0, 1]]
    };

    function markBannerReflBuilding() {
        bannerRefl.building = true;
        if (bannerRefl.buildReleaseTimer) {
            clearTimeout(bannerRefl.buildReleaseTimer);
        }
        bannerRefl.buildReleaseTimer = setTimeout(function () {
            bannerRefl.building = false;
            bannerRefl.buildReleaseTimer = 0;
        }, 50);
    }

    function reflEvalStops(arr, y) {
        if (!arr || !arr.length) return 1;
        if (y <= arr[0][1]) return arr[0][0];
        for (var i = 1; i < arr.length; i++) {
            if (y <= arr[i][1]) {
                var t = (y - arr[i - 1][1]) / Math.max(1e-6, arr[i][1] - arr[i - 1][1]);
                return arr[i - 1][0] + (arr[i][0] - arr[i - 1][0]) * t;
            }
        }
        return arr[arr.length - 1][0];
    }

    function injectBannerReflCss() {
        var o = BANNER_REFL_PARAMS;
        var inH = o.inH, outH = o.outH, total = inH + outH;
        // Band profile derived from the light/heavy boundary so the shape survives any band height
        var lightPx = Math.max(8, Math.min(inH * 0.85, o.lightPx || 60));
        var f2 = lightPx / inH;
        var ramp = [[0.18, f2 * 0.25], [0.42, f2 * 0.50], [0.68, f2 * 0.75], [0.88, f2 * 0.90], [1, f2], [1, 1]];
        var midMaskS = [[0, 0], [1, f2], [1, 1]];
        // No light-blur zone any more: the whole band is heavy blur, fading in over its top edge
        // (f2 = fade-in length) so the band top never starts with a hard line
        var strongMaskS = [[0, 0], [0.30, f2 * 0.35], [0.70, f2 * 0.65], [1, f2], [1, 1]];
        o.frostAbovePx = Math.max(0, inH - lightPx);
        // Monotone cubic (PCHIP) sampling of a piecewise control curve: keeps the mask C1-smooth so
        // there are no slope kinks -> no visible banding / colour steps at the seam
        var denseArr = function (stops, totalPx, offsetPx, step) {
            var xs = [], ys = [], i;
            for (i = 0; i < stops.length; i++) { xs.push(Math.round(totalPx * stops[i][1])); ys.push(stops[i][0]); }
            var n = xs.length - 1, h = [], d = [], m = [];
            for (i = 0; i < n; i++) { h.push(Math.max(1, xs[i + 1] - xs[i])); d.push((ys[i + 1] - ys[i]) / h[i]); }
            m[0] = d[0]; m[n] = d[n - 1];
            for (i = 1; i < n; i++) {
                if (d[i - 1] * d[i] <= 0) m[i] = 0;
                else { var w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1]; m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]); }
            }
            var out = [];
            for (i = 0; i < n; i++) {
                var seg = xs[i + 1] - xs[i], k = Math.max(1, Math.round(seg / step));
                for (var j = 0; j < k; j++) {
                    var u = j / k, u2 = u * u, u3 = u2 * u;
                    var y = (2 * u3 - 3 * u2 + 1) * ys[i] + (u3 - 2 * u2 + u) * h[i] * m[i] + (-2 * u3 + 3 * u2) * ys[i + 1] + (u3 - u2) * h[i] * m[i + 1];
                    out.push([Math.max(0, Math.min(1, y)), offsetPx + Math.round(xs[i] + seg * u)]);
                }
            }
            out.push([ys[n], offsetPx + xs[n]]);
            return out;
        };
        var cssFromArr = function (arr, rgb) {
            var col = rgb || "0,0,0";
            var parts = [];
            for (var q = 0; q < arr.length; q++) {
                parts.push("rgba(" + col + "," + Math.max(0, Math.min(1, arr[q][0])).toFixed(3) + ") " + arr[q][1] + "px");
            }
            return "linear-gradient(to bottom," + parts.join(",") + ")";
        };
        var denseStops = function (stops, totalPx, offsetPx, step, rgb) {
            return cssFromArr(denseArr(stops, totalPx, offsetPx, step), rgb);
        };
        // Piecewise-linear product of two stop lists (used to fold the band ramp into the layer masks)
        var mulStops = function (A, B, n) {
            var ev = function (stops, f) {
                for (var i = 1; i < stops.length; i++) {
                    if (f <= stops[i][1]) {
                        var t = (f - stops[i - 1][1]) / Math.max(1e-6, stops[i][1] - stops[i - 1][1]);
                        return stops[i - 1][0] + (stops[i][0] - stops[i - 1][0]) * Math.max(0, Math.min(1, t));
                    }
                }
                return stops[stops.length - 1][0];
            };
            var out = [];
            for (var i = 0; i <= n; i++) {
                var f = i / n;
                out.push([ev(A, f) * ev(B, f), f]);
            }
            return out;
        };
        // Wrapper mask: fully opaque down to the seam, then the reflection fades out over the long
        // tail (~1.3x banner height). The tail is derived from the target "veil + fade" darkening so
        // the tone stays continuous across the seam
        // The band fades in from nothing at its top edge up to full strength at the middle line (the
        // same fraction the blur ramp reaches 1), so the band never starts with a hard edge over the
        // still-opaque native cover above it
        var bandFullF = ramp[ramp.length - 2][1];
        var maskAllArr = denseArr([[0, 0], [1, bandFullF * inH / total], [1, inH / total]]
            .concat(o.tail.map(function (t) { return [t[0], inH / total + t[1] * outH / total]; })), total, 0, 12);
        var maskAll = cssFromArr(maskAllArr, "0,0,0");
        // Progressive defocus of the cover bottom: band ramp x per-layer mask, mid blur first then
        // strong blur, so the defocus deepens monotonically downward to the seam
        var maskMid = denseStops(mulStops(ramp, midMaskS, 14), inH, 0, 12);
        var maskStrong = denseStops(mulStops(ramp, strongMaskS, 14), inH, 0, 12);
        // Reflection: strong blur at the seam, cross-fading into an even softer, desaturated wash
        // for the long tail
        var maskMirNear = denseStops(o.mirNearMask, outH, inH, 12);
        var maskMirFar = denseStops(o.mirFarMask, outH, inH, 12);
        // Frosted band centred on the seam: 0 above/below, 1 at the seam (bell-shaped in px)
        var frostStops = [[0, (inH - o.frostAbovePx) / total], [0.35, (inH - o.frostAbovePx * 0.6) / total],
            [0.85, (inH - o.frostAbovePx * 0.2) / total], [1, inH / total], [0.85, (inH + o.frostBelow * 0.16) / total],
            [0.5, (inH + o.frostBelow * 0.37) / total], [0.15, (inH + o.frostBelow * 0.68) / total], [0, (inH + o.frostBelow) / total]];
        var maskFrost = denseStops(frostStops, total, 0, 12);
        // Same curves as numeric stops: baked into the pre-blurred canvases so no per-layer CSS mask
        // has to be rasterised on every slide/scroll frame
        bannerRefl.maskStops = {
            all: maskAllArr,
            mid: denseArr(mulStops(ramp, midMaskS, 14), inH, 0, 12),
            strong: denseArr(mulStops(ramp, strongMaskS, 14), inH, 0, 12),
            mirNear: denseArr(o.mirNearMask, outH, inH, 12),
            mirFar: denseArr(o.mirFarMask, outH, inH, 12),
            frost: denseArr(frostStops, total, 0, 12)
        };
        // Frost layer box/clip is derived from the mask's zero points in reflLayerBox()
        // Tone matching veil: transparent at the band top, page-background colour (shadeA) at the seam
        // and a touch deeper below it, so cover bottom and reflection share the same tone at the seam
        // The native cover carries its own bottom fade (transparent 0% -> opaque 30% of the banner
        // height), so the cover right above the band top is already darkened. Start the veil at that
        // same darkness and let it converge on shadeA at the seam: otherwise the heavy blur would pop
        // in at full brightness right below the line and read as a bright step along the card tops.
        var fadeLen = 0.3 * (o.mbH || 0);
        var nativeFade = function (d) {
            if (!(fadeLen > 0)) return 0;
            // shadeTopK calibrated against FX-off screenshots: the blurred band is slightly darker
            // than the sharp cover it replaces, so a full-strength native fade overshoots
            return (o.shadeTopK || 0.58) * Math.max(0, Math.min(0.85, 1 - (inH - d) / fadeLen));
        };
        var cardD = Math.max(0, Math.min(inH, o.bandExtra || 0));
        var shadeCard = nativeFade(cardD);
        var shadeStops = [];
        var sIdx;
        for (sIdx = 0; sIdx <= 10; sIdx++) {
            var sf = sIdx / 10;
            var dd = sf * cardD;
            shadeStops.push([nativeFade(dd), dd / total]);
        }
        for (sIdx = 1; sIdx <= 10; sIdx++) {
            var gf = sIdx / 10;
            shadeStops.push([shadeCard + (o.shadeA - shadeCard) * gf, (cardD + gf * (inH - cardD)) / total]);
        }
        for (sIdx = 1; sIdx <= 10; sIdx++) {
            var df = sIdx / 10;
            shadeStops.push([o.shadeA + (o.shadeA2 - o.shadeA) * df, (inH + df * outH) / total]);
        }
        var shadeCss = denseStops(shadeStops, total, 0, 12, o.shadeColor);
        var cssText =
            // Definite pixel height chain (--mtBannerH set by JS) so short 16:9 covers also reach banner bottom
            "body.mtBannerReflOn .misty-banner-body{height:var(--mtBannerH,100%)!important;align-items:stretch!important;}" +
            "body.mtBannerReflOn .misty-banner-body>.misty-banner-item{height:var(--mtBannerH,100%)!important;}" +
            "body.mtBannerReflOn .misty-banner-body>.misty-banner-item>.misty-banner-cover{height:var(--mtBannerH,100%)!important;max-height:var(--mtBannerH,100%)!important;}" +
            "body.mtBannerReflOn .misty-banner-info{z-index:3!important;}" +
            "body.mtBannerReflOn .mtHomeActorWall{position:relative;z-index:2;}" +
            "body:not(.mtBannerReflOn) .mtBannerRefl{display:none!important;}" +
            ".mtBannerRefl{position:relative;width:100%;height:0;margin:0;padding:0;z-index:0;pointer-events:none;overflow:visible;opacity:0;}" +
            ".mtBannerRefl.mtRReady{opacity:1;}" +
            // will-change keeps the blurred subtree on its own composited layer: without it every
            // scroll frame re-rasterises all blur layers (measured p95 250ms -> 17ms)
            ".mtBannerReflStage{position:absolute;left:0;top:0;height:" + total + "px;overflow:visible;z-index:0;pointer-events:none;will-change:transform;}" +
            ".mtBannerReflWrap{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;-webkit-mask-image:" + maskAll + ";mask-image:" + maskAll + ";}" +
            ".mtBannerReflTrack{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;transition-property:left;}" +
            ".mtBannerTopTrack{z-index:2;}" +
            ".mtBannerMirTrack{z-index:1;}" +
            ".mtBannerReflCell{position:absolute;top:0;height:100%;overflow:hidden;pointer-events:none;}" +
            ".mtBannerReflLay{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;}" +
            ".mtBannerReflBlur{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;pointer-events:none;}" +
            ".mtBannerLayBase{-webkit-mask-image:none;mask-image:none;}" +
            ".mtBannerLayBase .mtBannerReflBlur{filter:none;}" +
            // Blur + saturation + layer mask are all pre-baked into a small canvas per layer, so the
            // browser only composites low-res bitmaps (no runtime filter, no per-layer mask)
            ".mtBannerReflPre{position:absolute;left:0;width:100%;display:block;pointer-events:none;}" +
            ".mtBannerReflImg{position:absolute;left:0;width:100%;max-width:none;object-fit:cover;pointer-events:none;user-select:none;}" +
            ".mtBannerHalfMir{transform:scaleY(-1);transform-origin:50% 50%;}" +
            ".mtBannerTopShade{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:3;background:" + shadeCss + ";}" +
            // Scrim carries the library row's side gradient; the wrapper mask already fades it in and
            // out, so it needs no mask of its own (any extra mask made the band brighter than the
            // cover right above it and produced a visible edge)
            ".mtBannerReflScrim{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:4;}";
        var st = document.getElementById("mtBannerReflStyle");
        if (st && st.textContent === cssText) {
            return;
        }
        if (st && st.parentNode) {
            st.parentNode.removeChild(st);
        }
        st = document.createElement("style");
        st.id = "mtBannerReflStyle";
        st.textContent = cssText;
        (document.head || document.documentElement).appendChild(st);
    }

    function onBannerReflImgLoad() {
        bannerRefl.geomKey = "";
        scheduleBannerReflEnsure();
    }

    function clearBannerReflDom() {
        if (bannerRefl.bodyObserver) {
            try { bannerRefl.bodyObserver.disconnect(); } catch (e) {}
            bannerRefl.bodyObserver = null;
        }
        if (bannerRefl.mbWithLoad) {
            try { bannerRefl.mbWithLoad.removeEventListener("load", onBannerReflImgLoad, true); } catch (e2) {}
            bannerRefl.mbWithLoad = null;
        }
        if (bannerRefl.host && bannerRefl.host.parentNode) {
            bannerRefl.host.parentNode.removeChild(bannerRefl.host);
        }
        // Clean stray hosts & legacy layers from earlier versions
        var strayHosts = document.querySelectorAll(".mtBannerRefl");
        for (var s = 0; s < strayHosts.length; s++) {
            if (strayHosts[s].parentNode) strayHosts[s].parentNode.removeChild(strayHosts[s]);
        }
        var oldLayers = document.querySelectorAll(".mtFxLayer");
        for (var i = 0; i < oldLayers.length; i++) {
            if (oldLayers[i].parentNode) oldLayers[i].parentNode.removeChild(oldLayers[i]);
        }
        var readyMbs = document.querySelectorAll(".misty-banner");
        for (var j = 0; j < readyMbs.length; j++) {
            readyMbs[j].classList.remove("mtFxReady");
            if (readyMbs[j].style) readyMbs[j].style.removeProperty("--mtBannerH");
        }
        if (bannerRefl.mbHTarget && bannerRefl.mbHTarget.style) {
            bannerRefl.mbHTarget.style.removeProperty("--mtBannerH");
        }
        bannerRefl.mbHTarget = null;
        bannerRefl.host = null;
        bannerRefl.trackVeil = null;
        bannerRefl.trackMir = null;
        bannerRefl.body = null;
        bannerRefl.srcKey = "";
        bannerRefl.winKey = "";
        bannerRefl.geomKey = "";
    }

    // Band height / reflection length keep drifting while the page settles (entrance animations,
    // --mtBannerH, actor wall). Applying each change eagerly re-injected the whole FX stylesheet and
    // re-rasterised every blur layer several times per load, which showed up as the frosted mask
    // "loading" repeatedly (and cost frames). Seed once, then coalesce later changes.
    function scheduleBannerReflGeomApply() {
        if (bannerRefl.inHTimer) {
            clearTimeout(bannerRefl.inHTimer);
        }
        var wait = 450;
        if (bannerRefl.settleUntil && Date.now() < bannerRefl.settleUntil) {
            wait = (bannerRefl.settleUntil - Date.now()) + 250;
        }
        bannerRefl.inHTimer = setTimeout(function () {
            bannerRefl.inHTimer = 0;
            var changed = false;
            if (bannerRefl.inHPending && Math.abs(bannerRefl.inHPending - BANNER_REFL_PARAMS.inH) > 1) {
                BANNER_REFL_PARAMS.inH = bannerRefl.inHPending;
                changed = true;
            }
            if (bannerRefl.outHPending && Math.abs(bannerRefl.outHPending - BANNER_REFL_PARAMS.outH) > 2) {
                BANNER_REFL_PARAMS.outH = bannerRefl.outHPending;
                changed = true;
            }
            if (!changed) {
                return;
            }
            bannerRefl.geomKey = "";
            injectBannerReflCss();
            scheduleBannerReflEnsure();
        }, 450);
    }

    function teardownBannerRefl() {
        if (bannerRefl.syncTimer) {
            clearTimeout(bannerRefl.syncTimer);
            bannerRefl.syncTimer = 0;
        }
        if (bannerRefl.inHTimer) {
            clearTimeout(bannerRefl.inHTimer);
            bannerRefl.inHTimer = 0;
        }
        if (bannerRefl.bootPoll) {
            clearTimeout(bannerRefl.bootPoll);
            bannerRefl.bootPoll = 0;
        }
        if (bannerRefl.topPoll) {
            clearTimeout(bannerRefl.topPoll);
            bannerRefl.topPoll = 0;
        }
        bannerRefl.firstSeenAt = 0;
        bannerRefl.geomSeeded = false;
        bannerRefl.cssDone = false;
        bannerRefl.topStable = 0;
        bannerRefl.inHLast = 0;
        bannerRefl.inHStableAt = 0;
        bannerRefl.settleUntil = 0;
        bannerRefl.inHPending = 0;
        bannerRefl.outHPending = 0;
        clearBannerReflDom();
        if (bannerRefl.homeObserver) {
            try { bannerRefl.homeObserver.disconnect(); } catch (e) {}
            bannerRefl.homeObserver = null;
            bannerRefl.homeObsTarget = null;
        }
        if (document.body) {
            document.body.classList.remove("mtBannerReflOn");
        }
    }

    function scheduleBannerReflEnsure() {
        if (bannerRefl.syncTimer) {
            return;
        }
        bannerRefl.syncTimer = setTimeout(function () {
            bannerRefl.syncTimer = 0;
            ensureBannerReflection();
        }, 30);
    }

    function getRealBannerItems(rb) {
        var out = [];
        for (var i = 0; i < rb.children.length; i++) {
            var c = rb.children[i];
            if (c.classList && c.classList.contains("misty-banner-item")) out.push(c);
        }
        return out;
    }

    function mbSafeWidth(rb) {
        var mb = rb.closest && rb.closest(".misty-banner");
        return (mb && mb.offsetWidth) || 1185;
    }

    function syncBannerReflTrackLeft(track, rb, force) {
        if (!track || !rb) return;
        var cs = getComputedStyle(rb);
        var hostWidth = (rb.parentElement ? rb.parentElement.clientWidth : 0) || mbSafeWidth(rb);
        var wPx = hostWidth + "px";
        var c = (bannerRefl.trackCache ? bannerRefl.trackCache.get(track) : null) || {};
        if (force || c.w !== wPx) {
            track.style.width = wPx;
            c.w = wPx;
        }
        if (force || c.d !== cs.transitionDuration) {
            track.style.transitionDuration = cs.transitionDuration;
            c.d = cs.transitionDuration;
        }
        if (force || c.tf !== cs.transitionTimingFunction) {
            track.style.transitionTimingFunction = cs.transitionTimingFunction;
            c.tf = cs.transitionTimingFunction;
        }
        if (force || c.dl !== cs.transitionDelay) {
            track.style.transitionDelay = cs.transitionDelay;
            c.dl = cs.transitionDelay;
        }
        // Only `left` is ever animated on the tracks: normalise the body's computed "all" down to
        // "left" so width/other property changes cannot leak into a 1.5s transition
        var prop = cs.transitionProperty || "left";
        var useLeftOnly = (prop === "all" || prop.indexOf("left") !== -1) ? "left" : prop;
        if (force || c.tp !== useLeftOnly) {
            track.style.transitionProperty = useLeftOnly;
            c.tp = useLeftOnly;
        }
        var l = rb.style.left || "0px";
        if (force || c.l !== l) {
            track.style.left = l;
            c.l = l;
        }
        if (bannerRefl.trackCache) bannerRefl.trackCache.set(track, c);
    }

    function makeReflImg(cls, src) {
        var img = document.createElement("img");
        img.className = cls;
        img.alt = "";
        img.setAttribute("aria-hidden", "true");
        img.draggable = false;
        img.setAttribute("src", src);
        return img;
    }

    function makeReflLay(cls, src) {
        var lay = document.createElement("div");
        lay.className = "mtBannerReflLay " + cls;
        var bl = document.createElement("div");
        bl.className = "mtBannerReflBlur";
        if (cls.indexOf("mtBannerLayBase") !== -1) {
            // Sharp layer: joined pair of the cover (above the seam) and its vertical mirror (below)
            bl.appendChild(makeReflImg("mtBannerReflImg mtBannerHalfTop", src));
            bl.appendChild(makeReflImg("mtBannerReflImg mtBannerHalfMir", src));
        } else {
            var cv = document.createElement("canvas");
            cv.className = "mtBannerReflPre";
            bl.appendChild(cv);
        }
        lay.appendChild(bl);
        return lay;
    }

    function reflBlurSpec(cls) {
        var o = BANNER_REFL_PARAMS;
        if (cls.indexOf("mtBannerLayMid") !== -1) return { key: "mid", r: o.midBlur, sat: o.midSat, scale: 0.30 };
        if (cls.indexOf("mtBannerLayStrong") !== -1) return { key: "strong", r: o.strongBlur, sat: o.strongSat, scale: 0.18 };
        if (cls.indexOf("mtBannerLayFrost") !== -1) return { key: "frost", r: o.frostBlur, sat: o.frostSat, scale: 0.14 };
        if (cls.indexOf("mtBannerLayMirNear") !== -1) return { key: "mirNear", r: o.mirNearBlur, sat: o.mirNearSat, scale: 0.18 };
        if (cls.indexOf("mtBannerLayMirFar") !== -1) return { key: "mirFar", r: o.mirFarBlur, sat: o.mirFarSat, scale: 0.14 };
        return null;
    }

    // Pre-render one blur layer into a small canvas: blur + saturate + the layer's alpha mask are all
    // baked once per (poster, geometry). Runtime cost drops to a plain bitmap composite, which is what
    // made carousel slides and scrolling drop frames before (every frame re-ran 5 gaussian blurs per
    // visible cell at full resolution).
    function paintReflPre(cv, srcImg, o, H, W, total, spec) {
        var nw = (srcImg && srcImg.naturalWidth) || 0;
        var nh = (srcImg && srcImg.naturalHeight) || 0;
        var src = srcImg ? (srcImg.getAttribute("src") || srcImg.src || "") : "";
        var key = spec.key + "|" + src + "|" + W + "x" + H + "|" + o.inH + "x" + total + "|" + spec.r + "|" + spec.sat;
        if (cv.__key === key && cv.width > 0) return;
        if (!nw || !nh) { cv.__key = ""; return; }
        var s = spec.scale;
        var cw = Math.max(8, Math.round(W * s));
        var ch = Math.max(8, Math.round(total * s));
        if (cv.width !== cw) cv.width = cw;
        if (cv.height !== ch) cv.height = ch;
        var ctx = cv.getContext("2d");
        if (!ctx) return;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, cw, ch);
        var boxW = W * s, boxH = H * s;
        var sc = Math.max(boxW / nw, boxH / nh);
        var dw = nw * sc, dh = nh * sc;
        var dx = (boxW - dw) / 2;
        var seamY = o.inH * s;
        // Draw the joined pair (cover above the seam + mirrored copy below) unblurred into an offscreen
        // canvas first, then blur the whole pair in one pass: blurring each half separately made the
        // kernel see nothing across the seam and left a faint step there
        var off = bannerRefl.pairCanvas;
        if (!off) {
            off = document.createElement("canvas");
            bannerRefl.pairCanvas = off;
        }
        if (off.width !== cw) off.width = cw;
        if (off.height !== ch) off.height = ch;
        var octx = off.getContext("2d");
        if (!octx) return;
        octx.setTransform(1, 0, 0, 1, 0, 0);
        octx.clearRect(0, 0, cw, ch);
        octx.drawImage(srcImg, dx, seamY - boxH, dw, dh);
        octx.save();
        octx.translate(0, seamY + boxH);
        octx.scale(1, -1);
        octx.drawImage(srcImg, dx, 0, dw, dh);
        octx.restore();
        ctx.filter = "blur(" + (spec.r * s).toFixed(2) + "px) saturate(" + spec.sat + ")";
        ctx.drawImage(off, 0, 0);
        ctx.filter = "none";
        var stops = bannerRefl.maskStops && bannerRefl.maskStops[spec.key];
        var allStops = bannerRefl.maskStops && bannerRefl.maskStops.all;
        if (stops && stops.length) {
            var g = ctx.createLinearGradient(0, 0, 0, ch);
            for (var i = 0; i < stops.length; i++) {
                var f = Math.max(0, Math.min(1, stops[i][1] / total));
                g.addColorStop(f, "rgba(0,0,0," + Math.max(0, Math.min(1, stops[i][0])).toFixed(3) + ")");
            }
            ctx.globalCompositeOperation = "destination-in";
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, cw, ch);
            ctx.globalCompositeOperation = "source-over";
        }
        cv.__key = key;
    }

    // One canvas per cell carries every blurred layer (far/near mirror below the seam, light/heavy
    // band + frosted band above it), composited in z-order with each layer's own baked mask. That
    // replaces 5 layers x 1 bitmap with 1 bitmap per cell and keeps the runtime cost at a single
    // plain image composite.
    function reflMergedSpecs() {
        var o = BANNER_REFL_PARAMS;
        return [
            { key: "mirFar", r: o.mirFarBlur, sat: o.mirFarSat },
            { key: "mirNear", r: o.mirNearBlur, sat: o.mirNearSat },
            { key: "strong", r: o.strongBlur, sat: o.strongSat },
            { key: "frost", r: o.frostBlur, sat: o.frostSat }
        ];
    }

    function paintReflMerged(cv, srcImg, o, H, W, total, scale) {
        var nw = (srcImg && srcImg.naturalWidth) || 0;
        var nh = (srcImg && srcImg.naturalHeight) || 0;
        var src = srcImg ? (srcImg.getAttribute("src") || srcImg.src || "") : "";
        var specs = reflMergedSpecs();
        var key = "merged|" + src + "|" + W + "x" + H + "|" + o.inH + "x" + total + "|" + scale + "|" +
            specs.map(function (sp) { return sp.r + "/" + sp.sat; }).join(",");
        if (cv.__key === key && cv.width > 0) return;
        if (!nw || !nh) { cv.__key = ""; return; }
        var s = scale;
        var cw = Math.max(8, Math.round(W * s));
        var ch = Math.max(8, Math.round(total * s));
        if (cv.width !== cw) cv.width = cw;
        if (cv.height !== ch) cv.height = ch;
        var ctx = cv.getContext("2d");
        if (!ctx) return;
        var off = bannerRefl.pairCanvas;
        if (!off) { off = document.createElement("canvas"); bannerRefl.pairCanvas = off; }
        if (off.width !== cw) off.width = cw;
        if (off.height !== ch) off.height = ch;
        var octx = off.getContext("2d");
        if (!octx) return;
        var boxW = W * s, boxH = H * s;
        var sc = Math.max(boxW / nw, boxH / nh);
        var dw = nw * sc, dh = nh * sc;
        var dx = (boxW - dw) / 2;
        var seamY = o.inH * s;
        octx.setTransform(1, 0, 0, 1, 0, 0);
        octx.clearRect(0, 0, cw, ch);
        octx.drawImage(srcImg, dx, seamY - boxH, dw, dh);
        octx.save();
        octx.translate(0, seamY + boxH);
        octx.scale(1, -1);
        octx.drawImage(srcImg, dx, 0, dw, dh);
        octx.restore();
        var tmp = bannerRefl.tmpCanvas;
        if (!tmp) { tmp = document.createElement("canvas"); bannerRefl.tmpCanvas = tmp; }
        if (tmp.width !== cw) tmp.width = cw;
        if (tmp.height !== ch) tmp.height = ch;
        var tctx = tmp.getContext("2d");
        if (!tctx) return;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, cw, ch);
        var stopsAll = bannerRefl.maskStops || {};
        for (var k = 0; k < specs.length; k++) {
            var sp = specs[k];
            var stops = stopsAll[sp.key];
            if (!stops || !stops.length) continue;
            tctx.setTransform(1, 0, 0, 1, 0, 0);
            tctx.globalCompositeOperation = "source-over";
            tctx.clearRect(0, 0, cw, ch);
            tctx.filter = "blur(" + (sp.r * s).toFixed(2) + "px) saturate(" + sp.sat + ")";
            tctx.drawImage(off, 0, 0);
            tctx.filter = "none";
            var g = tctx.createLinearGradient(0, 0, 0, ch);
            for (var i = 0; i < stops.length; i++) {
                var f = Math.max(0, Math.min(1, stops[i][1] / total));
                g.addColorStop(f, "rgba(0,0,0," + Math.max(0, Math.min(1, stops[i][0])).toFixed(3) + ")");
            }
            tctx.globalCompositeOperation = "destination-in";
            tctx.fillStyle = g;
            tctx.fillRect(0, 0, cw, ch);
            tctx.globalCompositeOperation = "source-over";
            ctx.drawImage(tmp, 0, 0);
        }
        cv.__key = key;
    }

    function currentBannerIdx(rb, count) {
        var raw = (rb && rb.style ? (rb.style.left || "") : "").trim();
        var v = parseFloat(raw);
        if (!isFinite(v)) v = 0;
        var idx;
        if (raw.indexOf("%") !== -1) {
            idx = Math.round(-v / 100);
        } else {
            var w = (rb && rb.clientWidth) || 1;
            idx = Math.round(-v / w);
        }
        if (!(idx >= 0)) idx = 0;
        if (count > 0 && idx >= count) idx = idx % count;
        return idx;
    }

    function reflWindowSet(idx, count) {
        var set = {};
        if (!count) return set;
        set[idx] = 1;
        set[(idx + 1) % count] = 1;
        set[(idx - 1 + count) % count] = 1;
        return set;
    }

    function fillReflCell(cell, kind, src) {
        cell.textContent = "";
        if (kind === "mir") {
            // Sharp mirror below the seam + one merged canvas holding every blurred layer
            cell.appendChild(makeReflLay("mtBannerLayBase", src));
            cell.appendChild(makeReflLay("mtBannerLayMerged", src));
        }
        // The band track stays empty: above the seam the merged canvas covers everything
        cell.__src = src;
    }

    function ensureTrackCells(track, items, srcs, kind, win) {
        var wantCount = 0;
        for (var k = 0; k < items.length; k++) if (srcs[k]) wantCount++;
        if (track.children.length !== wantCount) {
            track.textContent = "";
            var frag = document.createDocumentFragment();
            for (var i = 0; i < items.length; i++) {
                if (!srcs[i]) continue;
                var cell = document.createElement("div");
                cell.className = "mtBannerReflCell";
                cell.__src = "";
                frag.appendChild(cell);
            }
            track.appendChild(frag);
        }
        // Only the banner items that can actually be on screen keep their layers (current ± 1):
        // 10 cells x 7 layers x 2 images was ~113 Mpx of blurred surfaces, which is far beyond the
        // compositor's texture budget and made carousel slides / scrolling drop frames
        var ci = 0;
        for (var j = 0; j < items.length; j++) {
            if (!srcs[j]) continue;
            var cellE = track.children[ci++];
            if (!cellE) continue;
            if (!win || win[j]) {
                if (cellE.__src !== srcs[j]) {
                    fillReflCell(cellE, kind, srcs[j]);
                }
            } else if (cellE.__src) {
                cellE.textContent = "";
                cellE.__src = "";
            }
        }
    }

    // Box each blur layer only needs to cover: its visible band plus 3 sigma of kernel support.
    // Sizing them to the full cell (1359px) meant the 52px layers filtered ~2x more pixels than the
    // band they actually show.
    function reflLayerBox(o, kind, layCls, total) {
        var padMid = 60;
        var padStrong = 110;
        var padFar = 156;
        if (layCls.indexOf("mtBannerLayBase") !== -1) {
            return kind === "mir"
                ? { top: o.inH, height: o.outH, clip: "" }
                : { top: 0, height: o.inH, clip: "" };
        }
        if (layCls.indexOf("mtBannerLayMerged") !== -1) {
            var ext = Math.max(o.inH + o.frostBelow, 0.80 * o.outH);
            return { top: 0, height: Math.max(1, Math.min(total, ext)), clip: "" };
        }
        if (layCls.indexOf("mtBannerLayFrost") !== -1) {
            var ft = Math.max(0, o.inH - (o.frostAbovePx || 0));
            var fb = Math.min(total, o.inH + o.frostBelow);
            var h = Math.max(1, fb - ft);
            return { top: ft - padFar, height: h + 2 * padFar, clip: "inset(" + padFar + "px 0px " + padFar + "px 0px)" };
        }
        if (kind === "mir") {
            var pm = layCls.indexOf("mtBannerLayMirFar") !== -1 ? padFar : padStrong;
            return { top: o.inH - pm, height: o.outH + pm, clip: "inset(" + pm + "px 0px 0px 0px)" };
        }
        var pt = layCls.indexOf("mtBannerLayMid") !== -1 ? padMid : padStrong;
        return { top: -pt, height: o.inH + 2 * pt, clip: "inset(" + pt + "px 0px " + pt + "px 0px)" };
    }

    function layoutTrackCells(track, items, srcs, H, kind) {
        var o = BANNER_REFL_PARAMS;
        var total = (o.inH || 0) + (o.outH || 0);
        var trackLeft = track.getBoundingClientRect().left;
        var ci = 0;
        for (var i = 0; i < items.length; i++) {
            if (!srcs[i]) continue;
            var cell = track.children[ci++];
            if (!cell) break;
            var ir = items[i].getBoundingClientRect();
            var cw = ir.width || items[i].offsetWidth || mbSafeWidth(items[i].parentElement);
            cell.style.left = (ir.left - trackLeft).toFixed(3) + "px";
            cell.style.width = cw.toFixed(3) + "px";
            var lays = cell.children;
            for (var li = 0; li < lays.length; li++) {
                var lay = lays[li];
                var bl = lay.firstElementChild;
                if (!bl) continue;
                var box = reflLayerBox(o, kind, lay.className, total);
                var boxTop = box.top;
                if (bl.style.top !== boxTop + "px") bl.style.top = boxTop + "px";
                if (bl.style.height !== box.height + "px") bl.style.height = box.height + "px";
                var clipCss = box.clip || "none";
                if (bl.style.clipPath !== clipCss) {
                    bl.style.clipPath = clipCss;
                    bl.style.webkitClipPath = clipCss;
                }
                var preCv = bl.firstElementChild;
                if (preCv && preCv.tagName === "CANVAS" && lay.className.indexOf("mtBannerLayMerged") !== -1) {
                    var cwPxM = Math.max(1, Math.round(cw));
                    if (preCv.style.top !== (-boxTop) + "px") preCv.style.top = (-boxTop) + "px";
                    if (preCv.style.height !== total + "px") preCv.style.height = total + "px";
                    var srcImgM = items[i].querySelector("img.misty-banner-cover") || items[i].querySelector("img");
                    paintReflMerged(preCv, srcImgM, o, H, cwPxM, total, (o.mergedScale || 0.10));
                    continue;
                }
                if (preCv && preCv.tagName === "CANVAS") {
                    var spec = reflBlurSpec(lay.className);
                    if (spec) {
                        var cwPx = Math.max(1, Math.round(cw));
                        if (preCv.style.top !== (-boxTop) + "px") preCv.style.top = (-boxTop) + "px";
                        if (preCv.style.height !== total + "px") preCv.style.height = total + "px";
                        var srcImg = items[i].querySelector("img.misty-banner-cover") || items[i].querySelector("img");
                        paintReflPre(preCv, srcImg, o, H, cwPx, total, spec);
                    }
                    continue;
                }
                var imgsM = bl.children;
                var bleed = o.bleed || 0;
                for (var q = 0; q < imgsM.length; q++) {
                    var imgM = imgsM[q];
                    var isTopHalf = imgM.className.indexOf("mtBannerHalfTop") !== -1;
                    imgM.style.top = ((isTopHalf ? (o.inH - H) : o.inH) - boxTop) + "px";
                    imgM.style.height = H + "px";
                    // Horizontal bleed: for height-bound (wide) artwork the object-fit:cover scale is
                    // unchanged when the box grows sideways, so the blurred layer keeps real content past
                    // the cell edges instead of fading to transparent there
                    var nw = imgM.naturalWidth || 0, nh = imgM.naturalHeight || 0;
                    if (bleed && nw > 0 && nh > 0 && nw / nh >= (cw + 2 * bleed) / H) {
                        imgM.style.left = (-bleed) + "px";
                        imgM.style.width = (cw + 2 * bleed).toFixed(3) + "px";
                    } else {
                        imgM.style.left = "0px";
                        imgM.style.width = "100%";
                    }
                }
            }
        }
    }

    function isOwnReflNode(node) {
        return !!(node && node.nodeType === 1 && (node.classList.contains("mtBannerRefl") || (node.closest && node.closest(".mtBannerRefl"))));
    }

    function ensureBannerReflection() {
        try {
            if (!window.ApiClient || !getToken()) {
                return;
            }
            var cfgEnabled = state.configData ? (userEnhanceSetting(state.configData, "EnableBannerReflection", true) !== false) : true;
            try { localStorage.setItem("mtBannerReflEnabled", cfgEnabled ? "1" : "0"); } catch (e0) {}
            var hashNow = location.hash || "";
            var isHomeRoute = hashNow.indexOf("!/home") !== -1 || hashNow === "" || hashNow === "#!/" || hashNow === "#!";
            var homeView = document.querySelector(".view[data-type=home]:not(.hide)");
            var onHome = isHomeRoute && !!homeView;
            if (!cfgEnabled || !isHomeRoute) {
                if (document.body && (document.body.classList.contains("mtBannerReflOn") || bannerRefl.homeObserver || bannerRefl.host)) {
                    teardownBannerRefl();
                }
                return;
            }
            if (!onHome) {
                if (bannerRefl.host || document.querySelector(".mtFxLayer")) {
                    clearBannerReflDom();
                }
                return;
            }

            if (!bannerRefl.resizeBound) {
                bannerRefl.resizeBound = true;
                window.addEventListener("resize", function () {
                    if (bannerRefl.mbHTarget && bannerRefl.mbHTarget.style) {
                        bannerRefl.mbHTarget.style.removeProperty("--mtBannerH");
                    }
                    scheduleBannerReflEnsure();
                });
            }

            if (bannerRefl.homeObsTarget !== homeView) {
                if (bannerRefl.homeObserver) {
                    try { bannerRefl.homeObserver.disconnect(); } catch (e1) {}
                }
                bannerRefl.homeObserver = new MutationObserver(function (muts) {
                    if (bannerRefl.building) return;
                    for (var m = 0; m < muts.length; m++) {
                        var mu = muts[m];
                        if (mu.target && mu.target.closest && mu.target.closest(".mtBannerRefl")) continue;
                        if (mu.type === "childList") {
                            var nodes = Array.prototype.concat(Array.prototype.slice.call(mu.addedNodes), Array.prototype.slice.call(mu.removedNodes));
                            var onlyOwn = nodes.length > 0;
                            for (var n = 0; n < nodes.length; n++) {
                                if (!isOwnReflNode(nodes[n])) { onlyOwn = false; break; }
                            }
                            if (onlyOwn) continue;
                        }
                        scheduleBannerReflEnsure();
                        return;
                    }
                });
                bannerRefl.homeObserver.observe(homeView, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
                bannerRefl.homeObsTarget = homeView;
            }

            var mb = homeView.querySelector(".misty-banner") || document.querySelector(".misty-banner");
            var rb = mb ? mb.querySelector(".misty-banner-body") : null;
            if (!mb || !rb || !mb.parentNode) {
                clearBannerReflDom();
                return;
            }
            // Blur band spans from the top of the library cover images down to the banner bottom
            var blurH = 0;
            var cardImg = mb.querySelector(".misty-banner-library .cardBox img") || mb.querySelector(".misty-banner-library img");
            if (cardImg) {
                // Measure with layout offsets (offsetTop chain) instead of client rects: the library row
                // slides in with a transform, so rects keep changing for ~2s and the FX used to be built
                // only after that animation finished (band popping in late = jarring)
                var ch = -1;
                var oy = 0, on = cardImg, reached = false;
                while (on && on !== mb) {
                    oy += on.offsetTop || 0;
                    on = on.offsetParent;
                    if (on === mb) { reached = true; break; }
                }
                if (reached) {
                    ch = (mb.offsetHeight || 0) - oy;
                } else {
                    ch = mb.getBoundingClientRect().bottom - cardImg.getBoundingClientRect().top;
                }
                if (ch > 40 && ch < 500) blurH = Math.round(ch) + (BANNER_REFL_PARAMS.bandExtra || 0);
            }
            if (bannerRefl.firstSeenAt === 0) {
                bannerRefl.firstSeenAt = Date.now();
            }
            // Banner height drives the native cover fade length (30% of it); the veil mirrors that fade
            var mbHNow = mb.offsetHeight || 0;
            if (mbHNow > 100 && Math.abs(mbHNow - (BANNER_REFL_PARAMS.mbH || 0)) > 1) {
                BANNER_REFL_PARAMS.mbH = mbHNow;
                bannerRefl.geomKey = "";
                if (bannerRefl.cssDone) scheduleBannerReflGeomApply();
            }
            if (blurH) {
                if (blurH !== bannerRefl.inHLast) {
                    bannerRefl.inHLast = blurH;
                    bannerRefl.inHStableAt = 0;
                } else if (!bannerRefl.inHStableAt) {
                    bannerRefl.inHStableAt = Date.now();
                }
            }
            if (blurH && Math.abs(blurH - BANNER_REFL_PARAMS.inH) > 1) {
                bannerRefl.inHPending = blurH;
                if (!bannerRefl.geomSeeded) {
                    if (bannerRefl.inHStableAt && Date.now() - bannerRefl.inHStableAt > 200) {
                        BANNER_REFL_PARAMS.inH = blurH;
                        bannerRefl.geomKey = "";
                    }
                } else {
                    scheduleBannerReflGeomApply();
                }
            }
            // Inject the FX stylesheet only once there is a real, stable measurement to build it from
            // (or after a grace period, in case this layout never exposes a library card image)
            // The layout-based measurement is transform-independent, so it is trustworthy on the first
            // pass: build the FX as soon as it exists instead of waiting for the entrance animation
            var geomReady = blurH > 0 || (bannerRefl.firstSeenAt && Date.now() - bannerRefl.firstSeenAt > 2600);
            if (!geomReady) {
                // Poll a bit faster while waiting for the layout to settle so the FX appears as soon
                // as the measurement is stable (the periodic ensure alone is too coarse for that)
                if (!bannerRefl.bootPoll) {
                    bannerRefl.bootPoll = setTimeout(function () {
                        bannerRefl.bootPoll = 0;
                        scheduleBannerReflEnsure();
                    }, 250);
                }
                return;
            }
            if (!bannerRefl.geomSeeded) {
                bannerRefl.geomSeeded = true;
                bannerRefl.settleUntil = Date.now() + 4000;
                if (bannerRefl.inHPending) {
                    BANNER_REFL_PARAMS.inH = bannerRefl.inHPending;
                    bannerRefl.geomKey = "";
                }
            }
            // Inject the stylesheet exactly once here; later geometry corrections go through the
            // coalescing timer below
            if (!bannerRefl.cssDone) {
                bannerRefl.cssDone = true;
                injectBannerReflCss();
                if (document.body && !document.body.classList.contains("mtBannerReflOn")) {
                    document.body.classList.add("mtBannerReflOn");
                }
            }

            if (bannerRefl.mbWithLoad !== mb) {
                if (bannerRefl.mbWithLoad) {
                    try { bannerRefl.mbWithLoad.removeEventListener("load", onBannerReflImgLoad, true); } catch (e2) {}
                }
                mb.addEventListener("load", onBannerReflImgLoad, true);
                bannerRefl.mbWithLoad = mb;
            }

            if (bannerRefl.body !== rb) {
                if (bannerRefl.bodyObserver) {
                    try { bannerRefl.bodyObserver.disconnect(); } catch (e3) {}
                }
                bannerRefl.bodyObserver = new MutationObserver(function (muts) {
                    var changed = false;
                    for (var k = 0; k < muts.length; k++) {
                        if (muts[k].attributeName === "style") { changed = true; break; }
                    }
                    if (!changed) return;
                    if (!bannerRefl.trackVeil || !bannerRefl.trackMir || !bannerRefl.body) return;
                    markBannerReflBuilding();
                    syncBannerReflTrackLeft(bannerRefl.trackMir, bannerRefl.body, false);
                    syncBannerReflTrackLeft(bannerRefl.trackVeil, bannerRefl.body, false);
                    scheduleBannerReflEnsure();
                });
                bannerRefl.bodyObserver.observe(rb, { attributes: true, attributeFilter: ["style"] });
                bannerRefl.body = rb;
            }

            var items = getRealBannerItems(rb);
            if (!items.length) {
                clearBannerReflDom();
                return;
            }
            // Set definite pixel height from current natural banner height (driven by tallest item) so every
            // cover & item bottom lands exactly on mbBottom regardless of native aspect ratio.
            markBannerReflBuilding();
            // Pin the banner height once: removing and re-setting --mtBannerH on every ensure pass
            // forced a full layout + FX repaint every 600ms for a value that never changed
            var W = mb.offsetWidth || 0;
            var pinned = mb.style.getPropertyValue("--mtBannerH");
            var H = pinned ? (parseFloat(pinned) || 0) : 0;
            if (!H) {
                mb.style.removeProperty("--mtBannerH");
                H = mb.offsetHeight || 0;
                if (H) mb.style.setProperty("--mtBannerH", H + "px");
            }
            if (!H || !W) return;
            // Reflection length scales with banner height (long fade like a mirrored panel)
            var outTarget = Math.round(H * BANNER_REFL_PARAMS.outRatio);
            if (outTarget < 200) outTarget = 200;
            if (outTarget > 2000) outTarget = 2000;
            if (Math.abs(outTarget - BANNER_REFL_PARAMS.outH) > 2) {
                bannerRefl.outHPending = outTarget;
                if (!bannerRefl.geomSeeded) {
                    BANNER_REFL_PARAMS.outH = outTarget;
                    bannerRefl.geomKey = "";
                } else {
                    scheduleBannerReflGeomApply();
                }
            }
            if (bannerRefl.mbHTarget !== mb) {
                if (bannerRefl.mbHTarget && bannerRefl.mbHTarget.style) {
                    bannerRefl.mbHTarget.style.removeProperty("--mtBannerH");
                }
                bannerRefl.mbHTarget = mb;
            }


            var srcs = [];
            var geomKey = H + "x" + W + ":";
            for (var i = 0; i < items.length; i++) {
                var im = items[i].querySelector("img.misty-banner-cover") || items[i].querySelector("img");
                srcs.push(im ? (im.getAttribute("src") || im.src || "") : "");
                geomKey += items[i].offsetWidth + ",";
            }
            var srcKey = srcs.join("|") + "#" + items.length;
            var wantCells = 0;
            for (var wc = 0; wc < srcs.length; wc++) if (srcs[wc]) wantCells++;
            var o = BANNER_REFL_PARAMS;

            var host = bannerRefl.host && bannerRefl.host.isConnected ? bannerRefl.host : null;
            if (!host) {
                var oldHost = document.querySelector(".mtBannerRefl");
                if (oldHost && oldHost.parentNode) oldHost.parentNode.removeChild(oldHost);
                host = document.createElement("div");
                host.className = "mtBannerRefl";
                host.setAttribute("aria-hidden", "true");
                host.innerHTML = '<div class="mtBannerReflStage"><div class="mtBannerReflWrap"><div class="mtBannerReflTrack mtBannerTopTrack"></div><div class="mtBannerReflTrack mtBannerMirTrack"></div><div class="mtBannerTopShade"></div><div class="mtBannerReflScrim"></div></div></div>';
                mb.parentNode.insertBefore(host, mb.nextSibling);
                bannerRefl.host = host;
                bannerRefl.trackMir = host.querySelector(".mtBannerMirTrack");
                bannerRefl.trackVeil = host.querySelector(".mtBannerTopTrack");
                bannerRefl.srcKey = "";
        bannerRefl.winKey = "";
                bannerRefl.geomKey = "";
            }

            var stage = host.querySelector(".mtBannerReflStage");
            // Layout-based offsets (offsetTop chains) so entrance transforms of the page container
            // cannot shift the stage; fall back to client rects if the chain does not line up
            // Both nodes live in the same container, so ancestor transforms (entrance animations) cancel
            // out and only real layout shifts (e.g. the actor wall being inserted between them) matter
            var hostTop = host.getBoundingClientRect().top;
            var mbBottom = mb.getBoundingClientRect().bottom;
            var newTop = (mbBottom - hostTop) - o.inH;
            var curTop = parseFloat(stage.style.top);
            var widthPx = (mb.clientWidth || W) + "px";
            if (!isFinite(curTop) || Math.abs(curTop - newTop) > 0.5) {
                stage.style.top = newTop + "px";
                bannerRefl.topStable = 0;
            } else if (!bannerRefl.topStable) {
                bannerRefl.topStable = Date.now();
            }
            if (!bannerRefl.topStable && bannerRefl.firstSeenAt && Date.now() - bannerRefl.firstSeenAt < 6000) {
                if (!bannerRefl.topPoll) {
                    bannerRefl.topPoll = setTimeout(function () {
                        bannerRefl.topPoll = 0;
                        scheduleBannerReflEnsure();
                    }, 80);
                }
            }
            if (stage.style.width !== widthPx) { stage.style.width = widthPx; }

            var curIdx = currentBannerIdx(rb, items.length);
            var win = reflWindowSet(curIdx, items.length);
            var winKey = Object.keys(win).sort().join(",");
            if (bannerRefl.srcKey !== srcKey || bannerRefl.winKey !== winKey || bannerRefl.trackMir.children.length !== wantCells || bannerRefl.trackVeil.children.length !== wantCells) {
                ensureTrackCells(bannerRefl.trackMir, items, srcs, "mir", win);
                ensureTrackCells(bannerRefl.trackVeil, items, srcs, "veil", win);
                bannerRefl.srcKey = srcKey;
                bannerRefl.winKey = winKey;
                bannerRefl.geomKey = "";
            }
            if (bannerRefl.geomKey !== geomKey) {
                layoutTrackCells(bannerRefl.trackMir, items, srcs, H, "mir");
                layoutTrackCells(bannerRefl.trackVeil, items, srcs, H, "veil");
                bannerRefl.geomKey = geomKey;
            }
            // Continue the library row's side scrim (e.g. its left dark gradient) across the FX, so the
            // cover and the reflection keep the same side shading on both sides of the seam
            var scrimEl = host.querySelector(".mtBannerReflScrim");
            if (scrimEl) {
                var libEl = document.querySelector(".misty-banner-library");
                var libBg = libEl ? getComputedStyle(libEl).backgroundImage : "none";
                if (libEl && libBg && libBg !== "none") {
                    var libW = Math.round(libEl.getBoundingClientRect().width);
                    if (scrimEl.style.backgroundImage !== libBg) {
                        scrimEl.style.backgroundImage = libBg;
                    }
                    if (libW > 0 && scrimEl.style.width !== libW + "px") {
                        scrimEl.style.width = libW + "px";
                    }
                    if (scrimEl.style.display === "none") {
                        scrimEl.style.display = "";
                    }
                } else if (scrimEl.style.display !== "none") {
                    scrimEl.style.display = "none";
                }
            }

            syncBannerReflTrackLeft(bannerRefl.trackMir, rb, false);
            syncBannerReflTrackLeft(bannerRefl.trackVeil, rb, false);
            void stage.offsetHeight;

            // Atomic one-way reveal: native mask stays until cover is decoded and FX geometry flushed
            var activeItem = null;
            for (var a = 0; a < items.length; a++) {
                if (items[a].classList.contains("active")) { activeItem = items[a]; break; }
            }
            var activeCov = (activeItem || items[0]).querySelector("img.misty-banner-cover");
            if (activeCov && activeCov.complete && activeCov.naturalWidth > 0 && bannerRefl.topStable) {
                if (!mb.classList.contains("mtFxReady")) mb.classList.add("mtFxReady");
                if (!host.classList.contains("mtRReady")) host.classList.add("mtRReady");
            }
        } catch (e) {
        }
    }

    // Home library rows are titled "最新<library>" with a trailing ">" see-all chevron; both the
    // locale prefix and the chevron are dropped so the heading matches the library card labels
    function tidyHomeSectionTitles() {
        var view = document.querySelector(".view[data-type=home]:not(.hide)");
        if (!view) {
            return;
        }
        var titles = view.querySelectorAll(".sectionTitle");
        for (var i = 0; i < titles.length; i++) {
            var h = titles[i];
            var raw = h.textContent || "";
            if (!/^\s*最新/.test(raw)) {
                continue;
            }
            var next = raw.replace(/^\s*最新\s*/, "").trim();
            if (!next) {
                continue;
            }
            if (h.childNodes.length === 1 && h.firstChild && h.firstChild.nodeType === 3) {
                h.firstChild.nodeValue = next;
            } else {
                h.textContent = next;
            }
            var holder = h.parentElement;
            var icon = holder ? holder.querySelector(".sectionTitleMoreIcon") : null;
            if (icon && icon.style.display !== "none") {
                icon.style.display = "none";
            }
        }
    }

    function ensure() {
        if (!window.ApiClient || !getToken() || !getUserId()) {
            return;
        }
        var hashNow = window.location.hash || "";
        if (hashNow === "#!/home" || /^#!\/home(?:$|[?&/])/.test(hashNow) || hashNow === "" || hashNow === "#!/") {
            try {
                Object.keys(sessionStorage).forEach(function (key) {
                    if (key.indexOf("metatube.library.tab.") === 0) {
                        sessionStorage.removeItem(key);
                    }
                });
            } catch (e) {
            }
            Array.prototype.forEach.call(document.querySelectorAll(".metaTubeLibPanel.is-active"), function (panel) {
                panel.classList.remove("is-active");
            });
            state.suppressStoredActivate = false;
        }
        ensureHomeActorWall();
        ensureBannerReflection();
        tidyHomeSectionTitles();
        ensureActorStills();
        ensureActorGenreFilter();
        var configStamp = currentConfigStamp();
        if (!state.configData || (configStamp && state.configStamp !== configStamp)) {
            loadPluginConfig().then(function () {
                ensure();
            });
            return;
        }
        var config = state.configData || {};
        var showActorTab = userEnhanceSetting(config, "EnableLibraryActorTab", false) === true;
        var showGenreTagTabs = userEnhanceSetting(config, "EnableLibraryGenreTagTabs", false) === true;
        var activePage = getActiveLibraryPage();
        var libraryPage = !!activePage && isLibraryPage(activePage);
        if (document.body) {
            document.body.classList.toggle("mtLibraryPage", libraryPage);
        }
        if (!activePage) {
            var currentHash = window.location.hash || "";
            if (/^#!\/home(?:$|[?&/])/.test(currentHash) || currentHash === "" || currentHash === "#!/") {
                storeLibraryTab("");
            }
            return;
        }
        if (!libraryPage) {
            return;
        }
        var slider = document.querySelector(".headerMiddle .tabs-viewmenubar-slider");
        if (!slider) {
            return;
        }
        applyLibraryTabOrder(state.parentId, getCachedLibraryGuid(state.parentId));
        var genreBtn = findGenreButton(slider);
        if (!genreBtn) {
            return;
        }
        var params = parseHashParams();
        if (params.genreId) {
            Array.prototype.forEach.call(activePage.querySelectorAll(".metaTubeLibPanel.is-active"), function (panel) {
                panel.classList.remove("is-active");
            });
        }
        var parentId = params.parentId || "";
        if (!parentId) {
            return;
        }
        updateGenreFilterBanner(activePage, params.genreId || "", parentId);
        var serverId = params.serverId || "";
        if (state.page !== activePage || state.parentId !== parentId) {
            state.page = activePage;
            state.parentId = parentId;
            state.serverId = serverId;
            state.actor = freshActorState();
            state.genre = freshGenreState();
            state.tag = freshTagState();
            Array.prototype.forEach.call(document.querySelectorAll(".metaTubeLibPanel"), function (panel) {
                if (panel.closest(".page") !== activePage) {
                    panel.remove();
                }
            });
            Array.prototype.forEach.call(activePage.querySelectorAll(".metaTubeLibPanel"), function (panel) {
                panel.remove();
            });
        } else if (serverId) {
            state.serverId = serverId;
        }
        if (showActorTab && !slider.querySelector(".metaTubeActorTabButton")) {
            var actorBtn = document.createElement("button");
            actorBtn.type = "button";
            actorBtn.className = "emby-button secondaryText main-tab-button metaTubeActorTabButton";
            actorBtn.textContent = "演员";
            genreBtn.insertAdjacentElement("beforebegin", actorBtn);
        } else if (!showActorTab) {
            Array.prototype.forEach.call(slider.querySelectorAll(".metaTubeActorTabButton"), function (btn) {
                btn.remove();
            });
            Array.prototype.forEach.call(activePage.querySelectorAll(".metaTubeLibActorPanel"), function (panel) {
                panel.remove();
            });
        }
        if (showActorTab && !activePage.querySelector(".metaTubeLibActorPanel")) {
            createActorPanel(activePage);
        }
        if (showGenreTagTabs && !activePage.querySelector(".metaTubeLibGenrePanel")) {
            createGenrePanel(activePage);
        }
        if (showGenreTagTabs && !activePage.querySelector(".metaTubeLibTagPanel")) {
            createTagPanel(activePage);
        }
        if (!showGenreTagTabs) {
            Array.prototype.forEach.call(activePage.querySelectorAll(".metaTubeLibGenrePanel, .metaTubeLibTagPanel"), function (panel) {
                panel.remove();
            });
        }
        var storedKind = readStoredLibraryTab();
        if ((storedKind === "actors" && !showActorTab) ||
            ((storedKind === "genres" || storedKind === "tags") && !showGenreTagTabs)) {
            storeLibraryTab("");
        }
        var tabsElem = slider.closest('[is="emby-tabs"]') || document.querySelector(".headerMiddle [is='emby-tabs']");
        if (tabsElem && state.tabsElem !== tabsElem) {
            state.tabsElem = tabsElem;
            tabsElem.addEventListener("tabchange", function () {
                setTimeout(syncActiveFromEmby, 0);
            });
        }
        syncActiveFromEmby();
        applyHiddenLibraryTabs();
        if (!params.genreId) {
            var storedTab = readStoredLibraryTab();
            if (storedTab && storedTab !== "actors" && storedTab !== "genres" && storedTab !== "tags") {
                storeLibraryTab("");
                storedTab = "";
            }
            if (storedTab) {
                var storedLabel = customTabLabel(storedTab);
                if (storedLabel && isLibraryTabHiddenByName(storedLabel, state.parentId, getCachedLibraryGuid(state.parentId))) {
                    storeLibraryTab("");
                    storedTab = "";
                }
            }
            var storedPanel = storedTab === "actors"
                ? (showActorTab ? state.page.querySelector(".metaTubeLibActorPanel") : null)
                : (storedTab === "genres"
                    ? (showGenreTagTabs ? state.page.querySelector(".metaTubeLibGenrePanel") : null)
                    : (storedTab === "tags"
                        ? (showGenreTagTabs ? state.page.querySelector(".metaTubeLibTagPanel") : null)
                        : null));
            if (storedTab && storedPanel && !state.page.querySelector(".metaTubeLibPanel.is-active") &&
                !state.suppressStoredActivate) {
                activateCustomTab(storedTab);
            }
        }
    }

    document.addEventListener("click", function (event) {
        var target = event.target;
        var btn = target && target.closest
            ? target.closest(".headerMiddle .tabs-viewmenubar-slider .main-tab-button")
            : null;
        if (!btn) {
            return;
        }
        closeLibraryOverlays();
        var clickConfig = state.configData || {};
        var clickActorTab = userEnhanceSetting(clickConfig, "EnableLibraryActorTab", false) === true;
        var clickGenreTagTabs = userEnhanceSetting(clickConfig, "EnableLibraryGenreTagTabs", false) === true;
        var clickPage = getActiveLibraryPage();
        var clickSlider = document.querySelector(".headerMiddle .tabs-viewmenubar-slider");
        if (btn.classList.contains("metaTubeActorTabButton")) {
            if (!clickActorTab) {
                return;
            }
            if (!clickPage || state.page !== clickPage || !clickPage.querySelector(".metaTubeLibActorPanel")) {
                return;
            }
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
            storeLibraryTab("actors");
            activateCustomTab("actors");
            return;
        }
        var tabLabel = canonicalTabLabel(btn.textContent);
        var canUseGenrePanel = clickGenreTagTabs && state.page === clickPage && clickPage &&
            clickPage.querySelector(".metaTubeLibGenrePanel") && clickSlider && findGenreButton(clickSlider);
        if (tabLabel === "流派" && canUseGenrePanel) {
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
            storeLibraryTab("genres");
            activateCustomTab("genres");
            return;
        }
        var canUseTagPanel = clickGenreTagTabs && state.page === clickPage && clickPage &&
            clickPage.querySelector(".metaTubeLibTagPanel") && clickSlider && findTabButton(clickSlider, "标签");
        if (tabLabel === "标签" && canUseTagPanel) {
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
            storeLibraryTab("tags");
            activateCustomTab("tags");
            return;
        }
        // Native tab click: clear custom actor button state so syncActiveFromEmby won't jump back.
        state.pendingGenreScrollRestore = null;
        var slider = document.querySelector(".headerMiddle .tabs-viewmenubar-slider");
        var actorBtn = slider ? slider.querySelector(".metaTubeActorTabButton") : null;
        if (actorBtn) {
            actorBtn.classList.remove("emby-tab-button-active");
        }
        storeLibraryTab("");
        if (state.page) {
            Array.prototype.forEach.call(state.page.querySelectorAll(".metaTubeLibPanel"), function (panel) {
                panel.classList.remove("is-active");
            });
        }
    }, true);

    document.addEventListener("keydown", function (event) {
        if (event.key !== "Enter") {
            return;
        }
        var target = event.target;
        if (!target || !target.classList) {
            return;
        }
        if (target.classList.contains("mtLibActorSearch")) {
            event.preventDefault();
            if (state.actor) {
                state.actor.query = target.value || "";
                state.actor.page = 0;
                loadActors();
            }
        } else if (target.classList.contains("mtLibGenreSearch")) {
            event.preventDefault();
            if (state.genre) {
                state.genre.query = target.value || "";
                renderGenres();
            }
        } else if (target.classList.contains("mtLibTagSearch")) {
            event.preventDefault();
            if (state.tag) {
                state.tag.query = target.value || "";
                state.tag.page = 0;
                renderTags();
            }
        }
    });

    var searchTimer = null;
    document.addEventListener("input", function (event) {
        var target = event.target;
        if (!target || !target.classList) {
            return;
        }
        if (target.classList.contains("mtLibActorSearch")) {
            clearTimeout(searchTimer);
            searchTimer = setTimeout(function () {
                if (state.actor) {
                    state.actor.query = target.value || "";
                    state.actor.page = 0;
                    loadActors();
                }
            }, 350);
        } else if (target.classList.contains("mtLibGenreSearch")) {
            if (state.genre) {
                state.genre.query = target.value || "";
                renderGenres();
            }
        } else if (target.classList.contains("mtLibTagSearch")) {
            if (state.tag) {
                state.tag.query = target.value || "";
                state.tag.page = 0;
                renderTags();
            }
        }
    });

    document.addEventListener("change", function (event) {
        var target = event.target;
        if (!target || !target.classList) {
            return;
        }
        if (target.classList.contains("mtLibActorSort") && state.actor) {
            state.actor.sort = target.value || "count";
            state.actor.page = 0;
            loadActors();
        } else if (target.classList.contains("mtLibGenreCategory") && state.genre) {
            state.genre.category = target.value || "all";
            try {
                localStorage.setItem("metatube.library.genre.category", state.genre.category);
            } catch (e) {
            }
            renderGenres();
        } else if (target.classList.contains("mtLibGenreSort") && state.genre) {
            state.genre.sort = target.value === "count" ? "count" : "name";
            try {
                localStorage.setItem("metatube.library.genre.sort", state.genre.sort);
            } catch (e) {
            }
            renderGenres();
        } else if (target.classList.contains("mtLibTagSort") && state.tag) {
            state.tag.sort = target.value || "name";
            state.tag.page = 0;
            renderTags();
        }
    });

    document.addEventListener("click", function (event) {
        var target = event.target;
        if (!target || !target.closest) {
            return;
        }
        var clearBtn = target.closest(".mtLibGenreFilterClear");
        if (clearBtn) {
            var server = state.serverId || "";
            var clearPath = "/videos?serverId=" + encodeURIComponent(server) +
                "&parentId=" + encodeURIComponent(state.parentId || "");
            if (window.Emby && Emby.Page && Emby.Page.show) {
                Emby.Page.show(clearPath);
            } else {
                window.location.hash = "#!" + clearPath;
            }
            return;
        }
        Array.prototype.forEach.call(document.querySelectorAll(".mtLibGenreStyleMenu:not([hidden])"), function (menu) {
            var wrap = menu.closest(".mtLibGenreStyleMenuWrap");
            if (!wrap || !wrap.contains(target)) {
                menu.hidden = true;
            }
        });
        // Actor detail page movie grid lives in .mtActorGenreSection (not inside .metaTubeLibPanel),
        // so open its cards before the panel guard below would drop the click
        var actorVideoCard = target.closest(".mtActorGenreSection .mtLibTagVideoCard");
        if (actorVideoCard) {
            var actorVid = actorVideoCard.getAttribute("data-item-id");
            if (actorVid && window.Emby && Emby.Page && Emby.Page.showItem) {
                Emby.Page.showItem({
                    Id: actorVid,
                    ServerId: state.serverId || getServerId(),
                    Type: actorVideoCard.getAttribute("data-item-type") || "Movie"
                });
            }
            return;
        }
        if (!target.closest(".metaTubeLibPanel")) {
            return;
        }
        var styleMenuItem = target.closest(".mtLibGenreStyleMenu .mtLibMenuItem");
        if (styleMenuItem && state.genre) {
            if (styleMenuItem.hasAttribute("data-genre-style")) {
                state.genre.style = styleMenuItem.getAttribute("data-genre-style") === "list" ? "list" : "chips";
                try {
                    localStorage.setItem("metatube.library.genre.style", state.genre.style);
                } catch (e) {
                }
            } else if (styleMenuItem.hasAttribute("data-genre-group")) {
                state.genre.grouped = styleMenuItem.getAttribute("data-genre-group") === "expanded";
                try {
                    localStorage.setItem("metatube.library.genre.grouped", state.genre.grouped ? "1" : "0");
                } catch (e) {
                }
            }
            var openMenu = styleMenuItem.closest(".mtLibGenreStyleMenu");
            if (openMenu) {
                openMenu.hidden = true;
            }
            renderGenres();
            return;
        }
        var btn = target.closest(".mtLibBtn");
        if (btn && btn.classList.contains("mtLibActorSearchBtn") && state.actor) {
            var panel = btn.closest(".metaTubeLibActorPanel");
            var input = panel ? panel.querySelector(".mtLibActorSearch") : null;
            state.actor.query = input ? (input.value || "") : "";
            state.actor.page = 0;
            loadActors();
            return;
        }
        if (btn && btn.classList.contains("mtLibActorPrev") && state.actor) {
            if (state.actor.page > 0) {
                state.actor.page--;
                loadActors();
            }
            return;
        }
        if (btn && btn.classList.contains("mtLibActorNext") && state.actor) {
            if ((state.actor.page + 1) * state.actor.pageSize < state.actor.total) {
                state.actor.page++;
                loadActors();
            }
            return;
        }
        if (btn && btn.classList.contains("mtLibGenreStyleToggle") && state.genre) {
            var wrap = btn.closest(".mtLibGenreStyleMenuWrap");
            var menu = wrap ? wrap.querySelector(".mtLibGenreStyleMenu") : null;
            if (menu) {
                var willOpen = menu.hidden;
                Array.prototype.forEach.call(document.querySelectorAll(".mtLibGenreStyleMenu"), function (item) {
                    item.hidden = true;
                });
                Array.prototype.forEach.call(document.querySelectorAll(".dialogBackdropOpened"), function (dialog) {
                    dialog.click();
                });
                menu.hidden = !willOpen;
            }
            return;
        }
        if (btn && btn.classList.contains("mtLibTagStyleToggle") && state.tag) {
            state.tag.style = state.tag.style === "chips" ? "list" : "chips";
            try {
                localStorage.setItem("metatube.library.tag.style", state.tag.style);
            } catch (e) {
            }
            renderTags();
            return;
        }
        if (btn && btn.classList.contains("mtLibTagPrev") && state.tag) {
            if (state.tag.page > 0) {
                state.tag.page--;
                renderTags();
            }
            return;
        }
        if (btn && btn.classList.contains("mtLibTagNext") && state.tag) {
            if ((state.tag.page + 1) * state.tag.pageSize < state.tag.total) {
                state.tag.page++;
                renderTags();
            }
            return;
        }
        var actorCard = target.closest(".mtLibActorCard");
        if (actorCard) {
            var actorId = actorCard.getAttribute("data-id");
            if (actorId) {
                var serverId = state.serverId || "";
                if (window.Emby && Emby.Page && Emby.Page.showItem) {
                    Emby.Page.showItem({
                        Id: actorId,
                        ServerId: serverId,
                        Type: "Person",
                        Name: actorCard.getAttribute("data-name") || ""
                    });
                } else {
                    var hash = "#!/item?id=" + encodeURIComponent(actorId) + (serverId ? "&serverId=" + encodeURIComponent(serverId) : "");
                    window.location.hash = hash;
                }
            }
            return;
        }
        var genreBackBtn = target.closest ? target.closest(".mtLibGenreFilterBack") : null;
        if (genreBackBtn && state.genre) {
            state.genre.filterGenre = null;
            renderGenres();
            return;
        }
        var genreMoreBtn = target.closest ? target.closest(".mtLibGenreFilterMore") : null;
        if (genreMoreBtn && state.genre && state.genre.filterGenre && !state.genre.filterGenre.loading) {
            loadGenreFilterItems(state.genre.filterGenre, false);
            return;
        }
        var genreEl = target.closest("[data-genre-id]");
        if (genreEl) {
            var genreId = genreEl.getAttribute("data-genre-id");
            if (state.genre && state.genre.collectionType === "tvshows") {
                var chipName = genreEl.getAttribute("data-genre-name") || "";
                var foundItem = (state.genre.items || []).filter(function (it) { return it.name === chipName; })[0];
                if (foundItem) {
                    loadGenreFilterItems(foundItem, true);
                    return;
                }
            }
            if (!genreId && state.genre) {
                var chipName2 = genreEl.getAttribute("data-genre-name") || "";
                var foundItem2 = (state.genre.items || []).filter(function (it) { return it.name === chipName2; })[0];
                if (foundItem2) {
                    loadGenreFilterItems(foundItem2, true);
                    return;
                }
            }
            if (genreId && state.parentId) {
                try {
                    sessionStorage.setItem("metatube.genre.filter." + state.parentId, JSON.stringify({
                        id: genreId,
                        name: genreEl.getAttribute("data-genre-name") || ""
                    }));
                } catch (e) {
                }
                var server = state.serverId || "";
                var gpath = "/videos?serverId=" + encodeURIComponent(server) +
                    "&parentId=" + encodeURIComponent(state.parentId) +
                    "&genreId=" + encodeURIComponent(genreId).replace(/%2C/gi, ",");
                state.suppressStoredActivate = true;
                var genrePanelBefore = state.page ? state.page.querySelector(".metaTubeLibGenrePanel") : null;
                if (genrePanelBefore && genrePanelBefore.classList.contains("is-active")) {
                    state.pendingGenreScrollRestore = genrePanelBefore.scrollTop || 0;
                    if (state.genre) { state.genre.scrollTop = genrePanelBefore.scrollTop || 0; }
                }
                setTimeout(function () {
                    if (!/[?&]genreId=/.test(window.location.hash || "")) {
                        state.suppressStoredActivate = false;
                    }
                }, 1200);
                if (state.page) {
                    Array.prototype.forEach.call(state.page.querySelectorAll(".metaTubeLibPanel.is-active"), function (panel) {
                        panel.classList.remove("is-active");
                    });
                }
                if (window.Emby && Emby.Page && Emby.Page.show) {
                    Emby.Page.show(gpath);
                } else {
                    window.location.hash = "#!" + gpath;
                }
            }
            return;
        }
        var backFilterBtn = target.closest ? target.closest(".mtLibTagFilterBack") : null;
        if (backFilterBtn) {
            if (state.tag) {
                state.tag.filterTag = null;
                renderTags();
            }
            return;
        }
        var moreFilterBtn = target.closest ? target.closest(".mtLibTagFilterMore") : null;
        if (moreFilterBtn) {
            if (state.tag && state.tag.filterTag && !state.tag.filterTag.loading) {
                loadTagFilterItems(state.tag.filterTag.name, false);
            }
            return;
        }
        var genreFilterClear = target.closest ? target.closest(".mtLibGenreFilterClear") : null;
        if (genreFilterClear) {
            var server = state.serverId || "";
            try {
                sessionStorage.removeItem("metatube.genre.filter." + (state.parentId || ""));
            } catch (e) {
            }
            Array.prototype.forEach.call(document.querySelectorAll(".mtLibGenreFilterBanner"), function (el) {
                el.remove();
            });
            var clearPath = "/videos?serverId=" + encodeURIComponent(server) +
                "&parentId=" + encodeURIComponent(state.parentId || "");
            if (window.Emby && Emby.Page && Emby.Page.show) {
                Emby.Page.show(clearPath);
            } else {
                window.location.hash = "#!" + clearPath;
            }
            return;
        }
        var videoCard = target.closest ? target.closest(".mtLibTagVideoCard") : null;
        if (videoCard) {
            var vid = videoCard.getAttribute("data-item-id");
            if (vid && window.Emby && Emby.Page && Emby.Page.showItem) {
                Emby.Page.showItem({
                    Id: vid,
                    ServerId: state.serverId || "",
                    Type: videoCard.getAttribute("data-item-type") || "Movie"
                });
            }
            return;
        }
        var tagEl = target.closest("[data-tag-id]");
        if (tagEl) {
            var tagName = tagEl.getAttribute("data-tag-name") || "";
            if (tagName) {
                loadTagFilterItems(tagName, true);
            }
        }
    });

    injectStyle();
    try {
        var cachedBannerRefl = localStorage.getItem("mtBannerReflEnabled");
        if (cachedBannerRefl !== "0" && document.body) {
            document.body.classList.add("mtBannerReflOn");
        }
    } catch (eInitRefl) {}
    window.addEventListener("hashchange", function () {
        if (!/[?&]genreId=/.test(window.location.hash || "")) {
            state.suppressStoredActivate = false;
        }
        setTimeout(ensure, 30);
    });
    window.addEventListener("resize", function () {
        setTimeout(function () {
            ensureHomeActorWall();
            ensureActorStills();
        }, 120);
    });
    setInterval(ensure, 1200);
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", ensure);
    } else {
        ensure();
    }
})();
