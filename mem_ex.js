/* 給我記住：每個說法 3 個例句
   [方括號] = 填空時要填的部分（說法本身，照句子裡的形式）
   以後新增說法時，在這裡用同樣的 key（英文說法）加 3 句 */
const EX = {
/* ===== 第一集 ===== */
"improve one's spoken English":[
 ["I watch English dramas every night to [improve my spoken English].","我每天晚上看英文影集來提升英文口說。"],
 ["Joining a conversation club really [improved her spoken English].","參加會話社真的讓她的英文口說進步了。"],
 ["What's the best way to [improve your spoken English]?","提升英文口說最好的方法是什麼？"]],
"get better at doing something":[
 ["I'm trying to [get better at] cooking.","我正在努力變得更會煮飯。"],
 ["She [got better at] public speaking after a few months.","幾個月後她變得更擅長公開演講。"],
 ["You'll [get better at] it if you keep practising.","只要持續練習，你會越來越上手。"]],
"take up a new hobby":[
 ["I [took up a new hobby] last year — pottery.","我去年培養了一個新興趣——陶藝。"],
 ["Moving to a new city is a good chance to [take up a new hobby].","搬到新城市是培養新興趣的好機會。"],
 ["He's thinking about [taking up a new hobby] to relax.","他在考慮培養一個新興趣來放鬆。"]],
"try out new sports":[
 ["At uni, I [tried out new sports] like rock climbing.","在大學時我嘗試了攀岩之類的新運動。"],
 ["Summer camp lets kids [try out new sports].","夏令營讓孩子嘗試新的運動。"],
 ["I love [trying out new sports] with my friends.","我喜歡和朋友一起嘗試新運動。"]],
"spend time alone":[
 ["Sometimes I just need to [spend time alone].","有時候我就是需要一個人獨處。"],
 ["She [spent time alone] at the beach to think.","她一個人在海邊待著想事情。"],
 ["[Spending time alone] helps me recharge.","獨處能幫我充電。"]],
"love the atmosphere":[
 ["I [love the atmosphere] in this café.","我很喜歡這間咖啡廳的氛圍。"],
 ["We [loved the atmosphere] at the night market.","我們很喜歡夜市的氣氛。"],
 ["Everyone [loves the atmosphere] of Melbourne's laneways.","大家都喜歡墨爾本巷弄的氛圍。"]],
"get into the habit of doing something":[
 ["I've [got into the habit of] reading before bed.","我養成了睡前閱讀的習慣。"],
 ["Try to [get into the habit of] drinking more water.","試著養成多喝水的習慣。"],
 ["She [got into the habit of] checking her phone every morning.","她養成了每天早上看手機的習慣。"]],
"plan things in advance":[
 ["I like to [plan things in advance] so I don't feel stressed.","我喜歡提前規劃，這樣才不會有壓力。"],
 ["We [planned things in advance] for the trip to Japan.","我們提前規劃了日本之旅。"],
 ["It's hard to [plan things in advance] when your schedule keeps changing.","行程一直變動時很難提前規劃。"]],
"go with the flow":[
 ["I didn't have a plan, so I just [went with the flow].","我沒什麼計畫，就順其自然了。"],
 ["Travelling is more fun when you [go with the flow].","旅行時順其自然會更好玩。"],
 ["I'm trying to learn to [go with the flow].","我正在學著順其自然。"]],
"have the courage to do something":[
 ["I finally [had the courage to] ask her out.","我終於鼓起勇氣約她出去。"],
 ["Not everyone [has the courage to] quit a stable job.","不是每個人都有勇氣辭掉穩定的工作。"],
 ["I wish I [had the courage to] speak up in class.","我希望我有勇氣在課堂上發言。"]],
"step out of one's comfort zone":[
 ["Studying abroad made me [step out of my comfort zone].","出國讀書讓我走出了舒適圈。"],
 ["You need to [step out of your comfort zone] to grow.","你需要走出舒適圈才能成長。"],
 ["She [stepped out of her comfort zone] and joined the debate team.","她走出舒適圈加入了辯論隊。"]],
"discover one's potential":[
 ["This internship helped me [discover my potential].","這份實習幫我發掘了自己的潛力。"],
 ["Good teachers help students [discover their potential].","好老師會幫學生發掘他們的潛力。"],
 ["You'll never [discover your potential] if you don't try.","不去嘗試，你永遠不會發現自己的潛力。"]],
"miss opportunities to grow":[
 ["If you're afraid of failing, you'll [miss opportunities to grow].","如果你害怕失敗，就會錯過成長的機會。"],
 ["I don't want to [miss opportunities to grow] just because I'm shy.","我不想因為害羞而錯過成長的機會。"],
 ["He [missed opportunities to grow] by staying in the same job.","他一直待在同一份工作，錯過了成長的機會。"]],
"keep in touch with each other":[
 ["We still [keep in touch with each other] after graduation.","畢業後我們還是保持聯繫。"],
 ["Social media makes it easy to [keep in touch with each other].","社群媒體讓彼此保持聯繫變得很容易。"],
 ["Let's [keep in touch with each other] when you move back to Taiwan.","你搬回台灣後我們要保持聯絡喔。"]],
"face-to-face interaction":[
 ["Online classes don't have much [face-to-face interaction].","線上課程沒有太多面對面的交流。"],
 ["I prefer [face-to-face interaction] to texting.","比起傳訊息，我更喜歡面對面交流。"],
 ["[Face-to-face interaction] helps build trust in a team.","面對面交流有助於建立團隊信任。"]],
"find a balance between A and B":[
 ["It's hard to [find a balance between] work [and] study.","要在工作和讀書之間取得平衡很難。"],
 ["I'm trying to [find a balance between] my social life [and] my health.","我正努力在社交生活和健康之間取得平衡。"],
 ["She finally [found a balance between] family [and] career.","她終於在家庭和事業之間找到了平衡。"]],
"stay at a hotel":[
 ["We [stayed at a hotel] near the station.","我們住在車站附近的飯店。"],
 ["I'd rather [stay at a hotel] than an Airbnb.","比起 Airbnb，我寧願住飯店。"],
 ["Are you [staying at a hotel] in Sydney?","你在雪梨是住飯店嗎？"]],
"I had an amazing time.":[
 ["Thanks for inviting me — [I had an amazing time].","謝謝你邀請我，我玩得很開心。"],
 ["[I had an amazing time] in Melbourne last summer.","我去年夏天在墨爾本度過了很棒的時光。"],
 ["[I had an amazing time] at your party!","你的派對我玩得超開心！"]],
"eat out":[
 ["We usually [eat out] on Friday nights.","我們通常星期五晚上出去吃。"],
 ["I'm trying to save money, so I don't [eat out] much.","我在存錢，所以不太常外食。"],
 ["Do you want to [eat out] tonight?","今晚想出去吃嗎？"]],
"try Taiwanese food":[
 ["You should [try Taiwanese food] at the night market.","你應該去夜市嚐嚐台灣菜。"],
 ["My Australian friends want to [try Taiwanese food].","我的澳洲朋友想吃吃看台灣菜。"],
 ["Have you ever [tried Taiwanese food]?","你吃過台灣菜嗎？"]],
"Do you need some help with that?":[
 ["That box looks heavy. [Do you need some help with that]?","那個箱子看起來很重，需要幫忙嗎？"],
 ["[Do you need some help with that] assignment?","那份作業你需要幫忙嗎？"],
 ["You look busy. [Do you need some help with that]?","你看起來很忙，需要幫忙嗎？"]],
"build confidence":[
 ["Presenting in class helped me [build confidence].","在課堂上報告幫我建立了自信。"],
 ["Small wins can help you [build confidence].","小小的成功能幫你建立自信。"],
 ["She [built confidence] by practising every day.","她每天練習，慢慢建立起自信。"]],
"express myself fluently":[
 ["I want to [express myself fluently] in job interviews.","我希望面試時能流利地表達自己。"],
 ["I still can't [express myself fluently] when I'm nervous.","我緊張時還是沒辦法流利表達自己。"],
 ["Reading aloud helps me [express myself fluently].","大聲朗讀幫助我流利地表達自己。"]],
"spend more time practising writing":[
 ["I need to [spend more time practising writing] before the exam.","考試前我需要花更多時間練習寫作。"],
 ["My tutor told me to [spend more time practising writing].","我的家教叫我多花時間練習寫作。"],
 ["This semester I'll [spend more time practising writing] essays.","這學期我會花更多時間練習寫論文。"]],
"clear my mind":[
 ["I go for a walk to [clear my mind].","我去散步讓腦袋放空。"],
 ["Yoga helps me [clear my mind] after a long day.","漫長的一天後，瑜伽幫我清空思緒。"],
 ["I need a few minutes to [clear my mind] before the exam.","考試前我需要幾分鐘清空思緒。"]],
"develop a new hobby":[
 ["During the lockdown, I [developed a new hobby] — baking.","封城期間我培養了一個新興趣——烘焙。"],
 ["It's never too late to [develop a new hobby].","培養新興趣永遠不嫌晚。"],
 ["I'd like to [develop a new hobby] that gets me outdoors.","我想培養一個能讓我出門的新興趣。"]],
"gain business knowledge":[
 ["I took this course to [gain business knowledge].","我修這門課是為了獲得商業知識。"],
 ["Working at a start-up helped me [gain business knowledge].","在新創公司工作幫我累積了商業知識。"],
 ["She reads the news every day to [gain business knowledge].","她每天看新聞來獲得商業知識。"]],
"work in a corporate environment":[
 ["I'd like to [work in a corporate environment] after I graduate.","畢業後我想在企業環境工作。"],
 ["He doesn't enjoy [working in a corporate environment].","他不喜歡在企業環境工作。"],
 ["This internship lets students [work in a corporate environment].","這份實習讓學生在企業環境中工作。"]],
"discover potential":[
 ["Volunteering helped me [discover potential] I didn't know I had.","當志工讓我發掘了自己都不知道的潛力。"],
 ["The program aims to [discover potential] in young people.","這個計畫的目標是發掘年輕人的潛力。"],
 ["Managers should help staff [discover potential] in themselves.","主管應該幫員工發掘自身的潛力。"]],
"broaden my horizons":[
 ["Travelling alone really [broadened my horizons].","一個人旅行真的開闊了我的視野。"],
 ["I came to Australia to [broaden my horizons].","我來澳洲是為了開闊視野。"],
 ["Reading different books helps [broaden my horizons].","讀各種書有助於開闊我的視野。"]],
"make progress":[
 ["I've [made progress] with my English this year.","我今年英文有進步。"],
 ["We're [making progress] on the group project.","我們的小組報告有進展了。"],
 ["It takes time to [make progress], so be patient.","進步需要時間，要有耐心。"]],
"Things don't go according to plan.":[
 ["Sometimes [things don't go according to plan], and that's okay.","有時候事情不照計畫走，那也沒關係。"],
 ["When [things don't go according to plan], I try to stay calm.","事情沒照計畫進行時，我會試著保持冷靜。"],
 ["Travelling teaches you what to do when [things don't go according to plan].","旅行會教你事情不照計畫走時該怎麼辦。"]],
"seek help from professionals":[
 ["If you feel stressed for a long time, [seek help from professionals].","如果長期感到壓力，要向專業人士求助。"],
 ["She [sought help from professionals] when she felt depressed.","她感到憂鬱時向專業人士求助。"],
 ["There's nothing wrong with [seeking help from professionals].","向專業人士求助一點也沒有錯。"]],
"read every day":[
 ["I try to [read every day], even for ten minutes.","我盡量每天閱讀，就算只有十分鐘。"],
 ["My goal this year is to [read every day].","我今年的目標是每天閱讀。"],
 ["People who [read every day] often have a bigger vocabulary.","每天閱讀的人通常詞彙量比較大。"]],
"time and patience":[
 ["Learning a language takes [time and patience].","學語言需要時間和耐心。"],
 ["Building trust requires [time and patience].","建立信任需要時間和耐心。"],
 ["With [time and patience], you'll get there.","只要有時間和耐心，你一定會做到。"]],
"gain exposure to something":[
 ["The internship helped me [gain exposure to] real business problems.","實習讓我接觸到真實的商業問題。"],
 ["Living abroad lets you [gain exposure to] different cultures.","住在國外讓你接觸到不同的文化。"],
 ["I joined the club to [gain exposure to] public speaking.","我加入社團是為了累積公開演講的經驗。"]],
"improve ourselves":[
 ["We should always try to [improve ourselves].","我們應該一直努力提升自己。"],
 ["Making mistakes is part of how we [improve ourselves].","犯錯是我們提升自己的一部分。"],
 ["We can [improve ourselves] by learning from others.","我們可以透過向別人學習來提升自己。"]],
/* ===== 第二集 ===== */
"take responsibility for something":[
 ["You need to [take responsibility for] your own decisions.","你要為自己的決定負責。"],
 ["The manager [took responsibility for] the mistake.","經理為這個錯誤負起了責任。"],
 ["Who's going to [take responsibility for] the budget?","誰要負責預算？"]],
"handle pressure":[
 ["She [handles pressure] really well during exams.","她考試時很能應對壓力。"],
 ["This job requires someone who can [handle pressure].","這份工作需要能承受壓力的人。"],
 ["I'm learning how to [handle pressure] at work.","我正在學習如何應對工作壓力。"]],
"reach a compromise":[
 ["After a long discussion, we [reached a compromise].","經過一番長談，我們達成了妥協。"],
 ["The two sides are trying to [reach a compromise].","雙方正努力達成妥協。"],
 ["It's important to [reach a compromise] in a group project.","在小組報告中達成妥協很重要。"]],
"resolve conflicts":[
 ["A good leader knows how to [resolve conflicts].","好的領導者懂得如何解決衝突。"],
 ["We [resolved conflicts] by talking openly.","我們透過坦誠溝通解決了衝突。"],
 ["Communication skills help you [resolve conflicts] at work.","溝通技巧能幫你解決職場上的衝突。"]],
"demanding":[
 ["Nursing is a [demanding] job.","護理是一份很費心力的工作。"],
 ["My boss is quite [demanding].","我老闆要求很高。"],
 ["This course is more [demanding] than I expected.","這門課比我預期的還要吃重。"]],
"rewarding":[
 ["Teaching kids is tiring but [rewarding].","教小孩很累，但很有成就感。"],
 ["Volunteering was one of the most [rewarding] experiences of my life.","當志工是我人生中最有成就感的經驗之一。"],
 ["Learning a new language is hard but [rewarding].","學新語言很難，但很值得。"]],
"reliable":[
 ["He's a [reliable] team member.","他是很可靠的團隊成員。"],
 ["Is the train here [reliable]?","這裡的火車準時可靠嗎？"],
 ["I need a [reliable] laptop for uni.","我需要一台可靠的筆電上大學用。"]],
"cost-effective":[
 ["Taking the train is more [cost-effective] than driving.","搭火車比開車更划算。"],
 ["We need a [cost-effective] solution.","我們需要一個具成本效益的解決方案。"],
 ["Buying in bulk can be [cost-effective].","大量購買可能比較划算。"]],
"convenient":[
 ["Living near campus is really [convenient].","住在學校附近真的很方便。"],
 ["Is Monday morning [convenient] for you?","星期一早上你方便嗎？"],
 ["Online shopping is [convenient], but I spend too much.","網購很方便，但我花太多錢了。"]],
"stick to a budget":[
 ["I'm trying to [stick to a budget] this month.","我這個月努力遵守預算。"],
 ["It's hard to [stick to a budget] when you travel.","旅行時很難守住預算。"],
 ["We [stuck to a budget] and saved enough for the trip.","我們守住預算，存夠了旅費。"]],
"make informed decisions":[
 ["Reading reviews helps me [make informed decisions].","看評論能幫我做出有根據的決定。"],
 ["Managers need data to [make informed decisions].","主管需要數據來做出明智的決定。"],
 ["I want to [make informed decisions] about my career.","我想在職涯上做出有充分依據的決定。"]],
"take something into consideration":[
 ["Please [take] my schedule [into consideration].","請把我的時間安排納入考量。"],
 ["We [took] the cost [into consideration] before deciding.","決定之前我們有把成本納入考量。"],
 ["You should [take] everyone's opinion [into consideration].","你應該把每個人的意見都納入考量。"]],
"maintain meaningful relationships":[
 ["It's hard to [maintain meaningful relationships] when you move a lot.","經常搬家時，很難維持有意義的人際關係。"],
 ["I try to [maintain meaningful relationships] with old friends.","我努力和老朋友維持有意義的關係。"],
 ["[Maintaining meaningful relationships] takes effort.","維持有意義的人際關係需要用心。"]],
"respect personal boundaries":[
 ["Good friends [respect personal boundaries].","好朋友會尊重個人界線。"],
 ["At work, it's important to [respect personal boundaries].","在職場上，尊重個人界線很重要。"],
 ["He doesn't [respect personal boundaries] — he always reads my messages.","他不尊重個人界線，總是看我的訊息。"]],
"take something for granted":[
 ["Don't [take] your health [for granted].","不要把健康視為理所當然。"],
 ["I used to [take] my parents' support [for granted].","我以前把父母的支持當作理所當然。"],
 ["We often [take] clean water [for granted].","我們常把乾淨的水視為理所當然。"]],
"adapt to new environments":[
 ["Kids usually [adapt to new environments] quickly.","小孩通常很快就能適應新環境。"],
 ["Studying abroad taught me how to [adapt to new environments].","出國讀書教會我如何適應新環境。"],
 ["She finds it hard to [adapt to new environments].","她覺得適應新環境很難。"]],
};
