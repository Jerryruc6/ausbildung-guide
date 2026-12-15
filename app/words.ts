import added from './lexicon.json' with {type:'json'}
export type Word={id:string,word:string,zh:string,level:string,example:string,translation:string,topic:string}
const lexicon=[
['初到德国',`die Anmeldung|住址登记，报名|Für die Anmeldung brauche ich einen Termin.|办理登记需要预约。|A2
der Bahnhof|火车站|Wo ist der nächste Bahnhof?|最近的火车站在哪里？
der Termin|预约，约定|Ich habe morgen einen Termin.|我明天有个预约。
die Wohnung|公寓，住宅|Die Wohnung ist noch frei.|这套房还空着。
der Schlüssel|钥匙|Hier ist Ihr Schlüssel.|这是您的钥匙。
das Gepäck|行李|Wo kann ich mein Gepäck lassen?|我可以把行李放在哪儿？
umsteigen|换乘|Muss ich in Köln umsteigen?|我要在科隆换车吗？|A2
die Fahrkarte|车票|Ist die Fahrkarte noch gültig?|这张车票还有效吗？
das Gleis|站台股道|Der Zug fährt von Gleis drei ab.|火车从三号站台发车。
ankommen|到达|Wann kommen wir in Berlin an?|我们什么时候到柏林？
der Ausgang|出口|Der Ausgang ist links.|出口在左边。
die Verspätung|晚点，延误|Wir haben zehn Minuten Verspätung.|我们晚点十分钟。|A2
der Reisepass|护照|Mein Reisepass ist im Rucksack.|我的护照在背包里。
das Formular|表格|Bitte füllen Sie das Formular aus.|请填写表格。|A2
die Adresse|地址|Wie ist Ihre neue Adresse?|您的新地址是什么？
unterschreiben|签字|Wo muss ich unterschreiben?|我要在哪里签字？|A2
der Schalter|服务窗口|Gehen Sie bitte zu Schalter vier.|请到四号窗口。|A2
die Haltestelle|车站，停靠站|Wir steigen an der nächsten Haltestelle aus.|我们下一站下车。
die Richtung|方向|Fährt die Bahn Richtung Zentrum?|这趟车往市中心开吗？|A2
die Auskunft|问讯处，信息|Danke für die Auskunft.|谢谢您提供的信息。|A2`],
['超市与餐厅',`das Brot|面包|Ich hätte gern ein halbes Brot.|我想买半个面包。
die Kasse|收银台|Ist diese Kasse geöffnet?|这个收银台开着吗？
das Pfand|押金|Ist das Pfand im Preis enthalten?|标价含押金吗？|A2
der Kassenbon|购物小票|Brauchen Sie den Kassenbon?|您需要购物小票吗？|A2
die Tüte|袋子|Eine Tüte, bitte.|请给我一个袋子。
die Instantnudeln|方便面（复数）|Wo finde ich Instantnudeln?|我在哪里能找到方便面？
die Zutaten|配料（复数）|Die Zutaten stehen auf der Rückseite.|配料写在背面。|A2
scharf|辣的，锋利的|Ist das sehr scharf?|这个很辣吗？
die Rechnung|账单|Die Rechnung, bitte.|请结账。
getrennt|分开地|Wir zahlen getrennt.|我们分开付。|A2
das Angebot|特价，报价|Die Äpfel sind im Angebot.|苹果在打折。
die Flasche|瓶子|Eine Flasche Wasser, bitte.|请来一瓶水。
das Leitungswasser|自来水|Kann ich Leitungswasser bekommen?|能给我一杯自来水吗？|A2
das Wechselgeld|找零|Hier ist Ihr Wechselgeld.|这是找您的零钱。|A2
die Öffnungszeiten|营业时间（复数）|Die Öffnungszeiten stehen an der Tür.|营业时间贴在门上。|A2
bar|用现金|Kann ich bar bezahlen?|我可以付现金吗？
die Packung|一包，一盒|Wie viel kostet eine Packung?|一包多少钱？
das Gemüse|蔬菜|Das Gemüse ist frisch.|蔬菜很新鲜。
die Speisekarte|菜单|Können wir die Speisekarte haben?|能给我们菜单吗？
bestellen|点餐，订购|Ich möchte etwas bestellen.|我想点餐。`],
['租房与办事',`die Miete|房租|Wie hoch ist die Miete?|房租是多少？|A2
die Kaution|租房押金|Wie hoch ist die Kaution?|押金是多少？|B1
die Nebenkosten|附加费用（复数）|Sind die Nebenkosten enthalten?|包含杂费吗？|B1
die Besichtigung|看房，参观|Wann ist eine Besichtigung möglich?|什么时候可以看房？|B1
der Mietvertrag|租赁合同|Bitte lesen Sie den Mietvertrag genau.|请仔细阅读租约。|B1
der Vermieter|男房东，出租方|Der Vermieter ruft morgen an.|房东明天打来。|A2
die Wohngemeinschaft|合租住房，简称 WG|Ich wohne in einer WG.|我和别人合租。|A2
einziehen|搬入|Wann kann ich einziehen?|我什么时候能搬进来？|A2
kündigen|解约，辞职|Ich möchte den Vertrag kündigen.|我想解除合同。|B1
die Frist|期限|Die Frist endet am Montag.|期限到周一结束。|B1
das Konto|账户|Ich möchte ein Konto eröffnen.|我想开个账户。|A2
die Überweisung|转账，转诊单|Ist die Überweisung angekommen?|转账到账了吗？|B1
die Versicherung|保险|Welche Versicherung brauche ich?|我需要哪种保险？|B1
die Behörde|政府机关|Welche Behörde ist zuständig?|由哪个部门负责？|B1
der Antrag|申请，申请表|Wo kann ich den Antrag stellen?|我在哪里提出申请？|B1
die Aufenthaltserlaubnis|居留许可|Ich muss meine Aufenthaltserlaubnis verlängern.|我需要延长居留许可。|B2
die Meldebescheinigung|住址登记证明|Hier ist meine Meldebescheinigung.|这是我的住址证明。|B2
vereinbaren|约定，商定|Ich möchte einen Termin vereinbaren.|我想预约。|A2
die Heizung|暖气|Die Heizung funktioniert nicht.|暖气坏了。|A2
der Briefkasten|信箱|Mein Name steht am Briefkasten.|信箱上有我的名字。|A2`],
['留学与校园',`die Zulassung|录取，准入|Ich habe die Zulassung erhalten.|我收到了录取通知。|B1
der Studiengang|学位课程，专业|Der Studiengang beginnt im Oktober.|这个专业十月开学。|B1
die Hochschule|高等院校|An welcher Hochschule studierst du?|你在哪所高校读书？|A2
das Zeugnis|证书，成绩单|Ich brauche eine Kopie des Zeugnisses.|我需要一份证书复印件。|B1
die Note|成绩，分数|Welche Note hast du bekommen?|你得了多少分？|A2
das Stipendium|奖学金|Sie hat sich um ein Stipendium beworben.|她申请了奖学金。|B1
die Vorlesung|大学讲座课|Die Vorlesung fällt heute aus.|今天的课取消了。|B1
die Mensa|学生食堂|Wir essen in der Mensa.|我们在学生食堂吃饭。|A2
das Wohnheim|宿舍|Gibt es noch Zimmer im Wohnheim?|宿舍还有房间吗？|A2
die Prüfung|考试|Wann findet die Prüfung statt?|考试什么时候举行？|A2
bestehen|通过，存在|Ich habe die Prüfung bestanden.|我通过了考试。|A2
die Voraussetzung|先决条件|Welche Voraussetzungen muss ich erfüllen?|我需要满足哪些条件？|B2
sich einschreiben|注册入学|Bis wann muss ich mich einschreiben?|我最迟要在什么时候注册？|B1
die Sprechstunde|答疑时间，门诊时间|Wann ist Ihre Sprechstunde?|您的答疑时间是什么时候？|B1
die Bibliothek|图书馆|Die Bibliothek schließt um acht.|图书馆八点关门。
die Unterlagen|材料，文件（复数）|Sind meine Unterlagen vollständig?|我的材料齐全吗？|B1
beglaubigen|认证，公证|Wo kann ich die Kopie beglaubigen lassen?|在哪里能认证复印件？|B2
die Anerkennung|认可，认证|Wie lange dauert die Anerkennung?|认证需要多久？|B2
der Schwerpunkt|重点，专业方向|Mein Schwerpunkt ist Informatik.|我的方向是计算机科学。|B2
die Rückmeldung|反馈，学期续注册|Vielen Dank für Ihre Rückmeldung.|感谢您的回复。|B1`],
['双元制与职场',`die Ausbildung|职业培训|Ich mache eine Ausbildung bei der Bahn.|我在铁路公司接受职业培训。|A2
der Betrieb|企业，运营|Ich arbeite in einem kleinen Betrieb.|我在一家小企业上班。|B1
die Berufsschule|职业学校|Montags bin ich in der Berufsschule.|每周一我去职业学校。|B1
die Bewerbung|求职申请|Ich schicke meine Bewerbung per E-Mail.|我用电子邮件发求职材料。|A2
der Lebenslauf|简历|Mein Lebenslauf ist im Anhang.|附件里是我的简历。|B1
das Anschreiben|求职信|An wen soll ich das Anschreiben richten?|求职信抬头该写谁？|B1
das Vorstellungsgespräch|面试|Ich bin zum Vorstellungsgespräch eingeladen.|我收到了面试邀请。|B1
die Stelle|职位，地点|Ist die Stelle noch frei?|这个职位还空着吗？|A2
die Vergütung|报酬|Wie hoch ist die monatliche Vergütung?|每月报酬是多少？|B2
die Probezeit|试用期|Wann endet die Probezeit?|试用期何时结束？|B1
die Schicht|班次|Meine Schicht beginnt um sechs.|我六点上班。|B1
der Feierabend|下班后的时间|Schönen Feierabend!|祝你下班愉快！|A2
die Erfahrung|经验|Ich habe Erfahrung im Verkauf.|我有销售经验。|A2
die Aufgabe|任务，练习|Wer übernimmt diese Aufgabe?|谁来负责这项任务？|A2
zuverlässig|可靠的|Sie arbeitet sehr zuverlässig.|她工作很可靠。|B1
der Nachweis|证明，凭证|Reicht dieser Nachweis aus?|这份证明够吗？|B2
die Gelegenheit|机会|Danke für die Gelegenheit.|感谢这次机会。|B1
sich vorbereiten|做准备|Ich bereite mich auf das Gespräch vor.|我在为会谈做准备。|A2
der Vertrag|合同|Ich habe den Vertrag unterschrieben.|我签了合同。|A2
die Zusammenarbeit|合作|Ich freue mich auf die Zusammenarbeit.|期待与您合作。|B1`],
['打招呼与时间',`Guten Morgen!|早上好！|Guten Morgen! Wie geht es Ihnen?|早上好！您好吗？
Auf Wiedersehen!|再见！|Vielen Dank und auf Wiedersehen!|非常感谢，再见！
bitte|请，不客气|Einen Tee, bitte.|请给我一杯茶。
danke|谢谢|Nein, danke.|不了，谢谢。
Entschuldigung|对不起，劳驾|Entschuldigung, ist hier noch frei?|请问，这里还有空位吗？
heißen|名叫|Wie heißt du?|你叫什么名字？
wohnen|居住|Ich wohne jetzt in Bremen.|我现在住在不来梅。
sprechen|说，讲话|Sprechen Sie Deutsch?|您说德语吗？
verstehen|理解，听懂|Ich verstehe das nicht.|我听不懂这个。
wiederholen|重复|Könnten Sie das bitte wiederholen?|您能重复一遍吗？
langsam|慢，慢慢地|Sprechen Sie bitte etwas langsamer.|请您说慢一点。
heute|今天|Heute habe ich frei.|今天我休息。
morgen|明天|Morgen komme ich früher.|明天我早点来。
gestern|昨天|Gestern war ich im Park.|昨天我去了公园。
das Wochenende|周末|Was machst du am Wochenende?|你周末做什么？
die Uhrzeit|时刻，时间|Um welche Uhrzeit beginnt der Kurs?|课程几点开始？
halb|一半，半点|Wir treffen uns um halb drei.|我们两点半见。
zusammen|一起|Wollen wir zusammen essen?|我们一起吃饭好吗？
die Nachricht|消息，留言|Schreib mir bitte eine Nachricht.|请给我发条消息。
sich freuen|高兴，期待|Ich freue mich auf morgen.|我期待明天。|A2`],
['德国厨房',`der Reis|米，米饭|Der Reis ist schon fertig.|米饭已经好了。
die Sojasoße|酱油|Wo finde ich die Sojasoße?|酱油在哪里？
das Mehl|面粉|Wir brauchen noch etwas Mehl.|我们还需要一点面粉。
das Öl|油|Gib etwas Öl in die Pfanne.|往锅里倒一点油。
die Pfanne|平底锅|Die Pfanne ist noch heiß.|平底锅还烫。
der Topf|锅|Der Topf steht auf dem Herd.|锅在灶上。
das Messer|刀，餐刀|Darf ich noch ein Messer haben?|可以再给我一把餐刀吗？
das Schneidebrett|切菜板|Ich brauche ein sauberes Schneidebrett.|我需要一块干净的切菜板。|A2
der Wasserkocher|电热水壶|Der Wasserkocher steht am Fenster.|电热水壶放在窗边。
die Mikrowelle|微波炉|Kann ich das in der Mikrowelle warm machen?|这个能放进微波炉加热吗？
die Umluft|热风循环|Bei Umluft wird die Pizza knusprig.|用热风模式烤的披萨会很脆。|B1
die Scheibe|薄片，一片|Ich nehme zwei Scheiben Brot.|我要两片面包。
der Knoblauch|蒜|Ich koche gern mit Knoblauch.|我做饭喜欢放蒜。
der Ingwer|生姜|Für die Suppe brauche ich frischen Ingwer.|这道汤我需要新鲜的姜。
der Tofu|豆腐|Haben Sie auch festen Tofu?|你们也有老豆腐吗？
die Frühlingszwiebel|小葱|Schneide die Frühlingszwiebel in Ringe.|把小葱切成圈。
das Gefrierfach|冰箱冷冻格|Die Erbsen liegen im Gefrierfach.|豌豆在冷冻格里。|A2
aufwärmen|重新加热|Ich wärme die Suppe auf.|我把汤热一下。|A2
mild|口味温和，不辣|Ist das Gericht mild oder scharf?|这道菜是清淡的还是辣的？
haltbar|可保存的|Wie lange ist die Milch haltbar?|牛奶能保存多久？|A2`],
['看病与药房',`die Praxis|诊所|Wann öffnet die Praxis?|诊所什么时候开门？
der Hausarzt|家庭医生（男）|Mein Hausarzt ist im Urlaub.|我的家庭医生休假了。|A2
die Ärztin|女医生|Ich möchte mit der Ärztin sprechen.|我想跟女医生谈谈。
die Apotheke|药房|Wo ist die nächste Apotheke?|最近的药房在哪里？
das Rezept|处方，食谱|Brauche ich dafür ein Rezept?|这个需要处方吗？|A2
das Wartezimmer|候诊室|Bitte nehmen Sie im Wartezimmer Platz.|请在候诊室坐一下。|A2
die Versichertenkarte|医保卡|Hier ist meine Versichertenkarte.|这是我的医保卡。|A2
die Überweisung zum Facharzt|专科转诊单|Ich habe eine Überweisung zum Facharzt.|我有一张专科转诊单。|B1
der Husten|咳嗽|Ich habe seit drei Tagen Husten.|我咳了三天了。
das Fieber|发烧|Haben Sie Fieber?|您发烧吗？
die Kopfschmerzen|头痛|Ich habe Kopfschmerzen.|我头疼。
die Allergie|过敏|Haben Sie eine Allergie gegen Nüsse?|您对坚果过敏吗？|A2
der Schmerz|疼痛|Wann hat der Schmerz angefangen?|疼痛是从什么时候开始的？|A2
die Untersuchung|检查|Wie lange dauert die Untersuchung?|检查需要多久？|A2
die Krankmeldung|病假通知|An wen schicke ich die Krankmeldung?|我该把病假通知发给谁？|B1
die Sprechzeiten|门诊时间|Die Sprechzeiten stehen im Internet.|网上能查到门诊时间。|A2
der Notfall|紧急情况|Es ist ein Notfall.|这是紧急情况。|A2
die Zuzahlung|个人需另付的费用|Wie hoch ist die Zuzahlung?|我自己还要付多少钱？|B1
verschieben|推迟，改期|Ich muss den Termin verschieben.|我需要改一下预约时间。|A2
absagen|取消|Leider muss ich für heute absagen.|很遗憾，我今天得取消安排。|A2`],
['签证与材料',`das Visum|签证|Ich möchte ein Visum beantragen.|我想申请签证。|A2
die Botschaft|大使馆|Ich habe einen Termin bei der Botschaft.|我在大使馆有个预约。|A2
das Konsulat|领事馆|Welches Konsulat ist zuständig?|哪个领事馆负责？|A2
das Sperrkonto|限制提款账户|Ich habe eine Frage zu meinem Sperrkonto.|我有个关于限制提款账户的问题。|B1
die Verpflichtungserklärung|正式经济担保声明|Wer kann eine Verpflichtungserklärung abgeben?|谁可以出具经济担保声明？|B2
der Finanzierungsnachweis|资金证明|Wird dieser Finanzierungsnachweis akzeptiert?|这份资金证明可以被接受吗？|B2
die Übersetzung|译文，翻译|Ich brauche eine deutsche Übersetzung.|我需要一份德语译文。|A2
das Original|原件|Muss ich das Original mitbringen?|我必须带上原件吗？|A2
die Kopie|复印件|Eine Kopie reicht aus.|一份复印件就够了。
die Unterschrift|签名|Hier fehlt noch Ihre Unterschrift.|这里还缺您的签名。|A2
der Wohnsitz|住所，居住地|Mein Wohnsitz hat sich geändert.|我的住址变了。|B1
die Einreise|入境|Wann ist die Einreise geplant?|计划何时入境？|A2
die Gültigkeit|有效期，有效性|Bitte prüfen Sie die Gültigkeit Ihres Passes.|请检查您护照的有效期。|B1
die Verlängerung|延长，续期|Wo beantrage ich die Verlängerung?|我在哪里申请续期？|B1
die Ausländerbehörde|外国人管理局|Ich erwarte eine Antwort von der Ausländerbehörde.|我在等外国人管理局的回复。|B1
einreichen|递交|Ich reiche die Unterlagen online ein.|我在线递交材料。|B1
nachreichen|补交|Kann ich den Nachweis nächste Woche nachreichen?|我下周可以补交证明吗？|B1
zuständig|主管的，负责的|Wer ist dafür zuständig?|这件事由谁负责？|B1
vollständig|完整的|Sind meine Unterlagen vollständig?|我的材料齐全吗？|A2
die Bearbeitungszeit|处理时间|Wie lang ist die aktuelle Bearbeitungszeit?|现在的处理时间是多久？|B1`],
['高级表达',`allerdings|不过，然而|Die Idee ist gut, allerdings fehlt uns die Zeit.|想法很好，不过我们没时间。|B1
dennoch|尽管如此|Es regnete, dennoch gingen wir spazieren.|下雨了，但我们还是去散步了。|B2
hingegen|与此相对|Im Süden ist es warm, im Norden hingegen kalt.|南边很暖和，北边却很冷。|B2
insofern|就这点而言|Insofern stimme ich Ihnen zu.|在这一点上我赞同您。|C1
vorausgesetzt|在……前提下|Ich komme, vorausgesetzt, ich bin rechtzeitig fertig.|只要能及时做完，我就来。|B2
demzufolge|因此，由此看来|Der Termin fällt aus. Demzufolge bleibt das Büro geschlossen.|预约取消了，因此办公室不开门。|C1
die Annahme|假设|Diese Annahme lässt sich überprüfen.|这个假设是可以验证的。|B2
der Einwand|异议|Ich verstehe Ihren Einwand.|我理解您的异议。|B2
die Auswirkung|影响，后果|Welche Auswirkungen hat die Reform?|这项改革会带来哪些影响？|B2
die Stichprobe|抽样，样本|Die Stichprobe ist zu klein.|样本量太小。|C1
repräsentativ|有代表性的|Die Ergebnisse sind nicht repräsentativ.|这些结果没有代表性。|C1
nachvollziehbar|可以理解的，有理可循的|Ihre Entscheidung ist für mich nachvollziehbar.|我能理解您的决定。|C1
berücksichtigen|考虑到|Wir sollten auch die Kosten berücksichtigen.|我们也应考虑费用。|B2
ausschlaggebend|决定性的|Die Lage war für uns ausschlaggebend.|对我们来说地段是决定性因素。|C1
abwägen|权衡|Wir müssen die Vor- und Nachteile abwägen.|我们必须权衡利弊。|C1
widerlegen|反驳，证伪|Die Daten widerlegen diese These.|数据推翻了这一论点。|C1
belegen|证实，举证|Wie können Sie diese Aussage belegen?|您如何证明这个说法？|B2
in Betracht ziehen|纳入考虑|Wir ziehen mehrere Möglichkeiten in Betracht.|我们在考虑几种可能性。|C1
der Zusammenhang|关联，语境|In diesem Zusammenhang ist die Frage wichtig.|在这一背景下，这个问题很重要。|B2
die Schlussfolgerung|结论，推断|Welche Schlussfolgerung ziehen Sie daraus?|您由此得出什么结论？|C1`]]
const core:Word[]=lexicon.flatMap(([topic,list],i)=>list.split('\n').map((line,j)=>{
 const [word,zh,example,translation,level='A1']=line.split('|')
 return {id:'w'+i+'-'+j,word,zh,level,example,translation,topic}
}))
export const words:Word[]=[...core,...added]
