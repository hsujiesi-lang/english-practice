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
"take something into consideration":[
 ["Please [take] my schedule [into consideration].","請把我的時間安排納入考量。"],
 ["We [took] the cost [into consideration] before deciding.","決定之前我們有把成本納入考量。"],
 ["You should [take] everyone's opinion [into consideration].","你應該把每個人的意見都納入考量。"]],
"maintain meaningful relationships":[
 ["It's hard to [maintain meaningful relationships] when you move a lot.","經常搬家時，很難維持有意義的人際關係。"],
 ["I try to [maintain meaningful relationships] with old friends.","我努力和老朋友維持有意義的關係。"],
 ["[Maintaining meaningful relationships] takes effort.","維持有意義的人際關係需要用心。"]],
"take something for granted":[
 ["Don't [take] your health [for granted].","不要把健康視為理所當然。"],
 ["I used to [take] my parents' support [for granted].","我以前把父母的支持當作理所當然。"],
 ["We often [take] clean water [for granted].","我們常把乾淨的水視為理所當然。"]],
"adapt to new environments":[
 ["Kids usually [adapt to new environments] quickly.","小孩通常很快就能適應新環境。"],
 ["Studying abroad taught me how to [adapt to new environments].","出國讀書教會我如何適應新環境。"],
 ["She finds it hard to [adapt to new environments].","她覺得適應新環境很難。"]],
};

/* ===== 分類整理後新增 ===== */
Object.assign(EX,{
/* 1 思考與決策 */
"make an informed decision":[
 ["Reading reviews helps me [make an informed decision].","看評論能幫我做出有根據的決定。"],
 ["You need all the facts to [make an informed decision].","你需要掌握所有事實才能做出明智的決定。"],
 ["I want to [make an informed decision] about my career.","我想在職涯上做出有充分依據的決定。"]],
"make a rational decision":[
 ["It's hard to [make a rational decision] when you're angry.","生氣時很難做出理性的決定。"],
 ["Let's look at the numbers and [make a rational decision].","我們看看數字，做出理性的決定吧。"],
 ["She [made a rational decision] to stay in her current job.","她理性地決定留在現在的工作。"]],
"make a hasty decision":[
 ["Don't [make a hasty decision] — sleep on it.","別倉促做決定，睡一覺再說。"],
 ["I [made a hasty decision] and regretted it later.","我倉促做了決定，後來很後悔。"],
 ["Stress can cause people to [make a hasty decision].","壓力會讓人倉促做決定。"]],
"reconsider one's decisions":[
 ["The feedback made me [reconsider my decisions].","這些回饋讓我重新審視自己的決定。"],
 ["It's never too late to [reconsider your decisions].","重新審視自己的決定永遠不嫌晚。"],
 ["After the meeting, the manager [reconsidered his decisions].","開完會後，經理重新審視了他的決定。"]],
"jump to conclusions":[
 ["Don't [jump to conclusions] before you hear the whole story.","聽完整件事之前別妄下結論。"],
 ["I [jumped to conclusions] and blamed the wrong person.","我妄下結論，怪錯了人。"],
 ["People often [jump to conclusions] on social media.","大家在社群媒體上常常妄下結論。"]],
"draw a conclusion":[
 ["It's too early to [draw a conclusion].","現在下結論還太早。"],
 ["From the data, we can [draw a conclusion] about customer needs.","從數據我們可以得出關於顧客需求的結論。"],
 ["The researchers [drew a conclusion] after three years of study.","研究人員經過三年研究後得出結論。"]],
"take something into account":[
 ["Please [take] the weather [into account] when you plan the trip.","規劃旅行時請把天氣納入考量。"],
 ["We need to [take] everyone's budget [into account].","我們要把每個人的預算都考慮進去。"],
 ["The teacher [took] my illness [into account] when marking.","老師評分時有考慮到我生病的狀況。"]],
"overlook potential risks":[
 ["Investors sometimes [overlook potential risks].","投資人有時會忽略潛在風險。"],
 ["Don't [overlook potential risks] just because you're excited.","別因為興奮就忽略潛在風險。"],
 ["The plan [overlooked potential risks] and failed.","這個計畫忽略了潛在風險，結果失敗了。"]],
"adopt a different approach":[
 ["If this doesn't work, we'll [adopt a different approach].","如果這樣行不通，我們就採取不同的方法。"],
 ["The company [adopted a different approach] to marketing.","公司在行銷上採取了不同的方法。"],
 ["Sometimes you need to [adopt a different approach] to learning.","有時候你需要用不同的方法學習。"]],
"re-evaluate a proposal":[
 ["The board asked us to [re-evaluate a proposal] from last year.","董事會要我們重新評估去年的一項提案。"],
 ["After the budget cut, we had to [re-evaluate a proposal].","預算刪減後，我們必須重新評估一項提案。"],
 ["It's normal to [re-evaluate a proposal] when costs change.","成本改變時重新評估提案是很正常的。"]],
"short-term benefits":[
 ["Don't focus only on [short-term benefits].","別只看短期利益。"],
 ["The policy brings [short-term benefits] but long-term problems.","這項政策帶來短期利益，卻有長期問題。"],
 ["Many people choose [short-term benefits] over long-term goals.","很多人選擇短期利益而非長期目標。"]],
"long-term consequences":[
 ["We need to think about the [long-term consequences].","我們需要考慮長期後果。"],
 ["Lack of sleep can have serious [long-term consequences].","睡眠不足可能帶來嚴重的長期後果。"],
 ["Every decision has [long-term consequences].","每個決定都有長期的後果。"]],
"keep an open mind":[
 ["Try to [keep an open mind] when you travel.","旅行時試著保持開放的心態。"],
 ["I [kept an open mind] and tried the local food.","我保持開放的心態，嘗試了當地食物。"],
 ["A good researcher [keeps an open mind].","好的研究者會保持開放的心態。"]],
"avoid unnecessary mistakes":[
 ["Check your work twice to [avoid unnecessary mistakes].","把作業檢查兩次以避免不必要的錯誤。"],
 ["Good planning helps us [avoid unnecessary mistakes].","好的規劃能幫我們避免不必要的錯誤。"],
 ["Read the instructions carefully to [avoid unnecessary mistakes].","仔細閱讀說明以避免不必要的錯誤。"]],
/* 2 個人成長 */
"make substantial progress":[
 ["She has [made substantial progress] in her English.","她的英文有了實質的進步。"],
 ["We [made substantial progress] on the project this week.","這週我們的專案取得了實質進展。"],
 ["It takes months to [make substantial progress].","要幾個月才能取得實質性的進展。"]],
"acknowledge one's shortcomings":[
 ["It takes courage to [acknowledge your shortcomings].","承認自己的不足需要勇氣。"],
 ["He [acknowledged his shortcomings] and asked for help.","他承認了自己的不足並尋求協助。"],
 ["Good leaders [acknowledge their shortcomings].","好的領導者會承認自己的不足。"]],
"acknowledge one's mistakes":[
 ["I [acknowledged my mistakes] and apologised.","我承認了自己的錯誤並道歉。"],
 ["It's hard for some people to [acknowledge their mistakes].","對有些人來說承認錯誤很難。"],
 ["You'll grow faster if you [acknowledge your mistakes].","承認自己的錯誤，你會成長得更快。"]],
"overcome difficulties":[
 ["She [overcame difficulties] to finish her degree.","她克服了困難，完成了學位。"],
 ["Teamwork helps us [overcome difficulties].","團隊合作幫助我們克服困難。"],
 ["Learning to [overcome difficulties] makes you stronger.","學會克服困難會讓你更堅強。"]],
"seek professional assistance":[
 ["If you feel overwhelmed, [seek professional assistance].","如果覺得負荷不了，就尋求專業協助。"],
 ["We [sought professional assistance] with our tax return.","我們報稅時尋求了專業協助。"],
 ["There's no shame in [seeking professional assistance].","尋求專業協助一點也不丟臉。"]],
"hinder personal growth":[
 ["Fear of failure can [hinder personal growth].","害怕失敗會阻礙個人成長。"],
 ["Staying in your comfort zone [hinders personal growth].","待在舒適圈會阻礙個人成長。"],
 ["Negative friends may [hinder personal growth].","負面的朋友可能會阻礙個人成長。"]],
"accept constructive criticism":[
 ["I'm learning to [accept constructive criticism].","我正在學習接受建設性的批評。"],
 ["Good employees [accept constructive criticism] well.","好員工能好好接受建設性的批評。"],
 ["She [accepted constructive criticism] from her tutor.","她接受了家教給的建設性批評。"]],
"develop problem-solving skills":[
 ["Group projects help students [develop problem-solving skills].","小組報告幫學生培養問題解決能力。"],
 ["I [developed problem-solving skills] working in customer service.","我在客服工作中培養了解決問題的能力。"],
 ["Puzzles are a fun way to [develop problem-solving skills].","解謎是培養問題解決能力的有趣方法。"]],
"lack relevant experience":[
 ["Many graduates [lack relevant experience].","很多畢業生缺乏相關經驗。"],
 ["I didn't get the job because I [lacked relevant experience].","我沒得到那份工作，因為我缺乏相關經驗。"],
 ["If you [lack relevant experience], try an internship first.","如果你缺乏相關經驗，先試試實習。"]],
"handle pressure effectively":[
 ["She [handles pressure effectively] during exams.","她考試時能有效應對壓力。"],
 ["This job requires someone who can [handle pressure effectively].","這份工作需要能有效應對壓力的人。"],
 ["Exercise helps me [handle pressure effectively].","運動幫我有效地應對壓力。"]],
"be faced with challenges":[
 ["New students [are faced with challenges] in their first year.","新生在第一年會面臨挑戰。"],
 ["When I [was faced with challenges], I asked my mentor for help.","我面臨挑戰時會向導師求助。"],
 ["Every business [is faced with challenges].","每間公司都會面臨挑戰。"]],
"be faced with difficulties":[
 ["International students often [are faced with difficulties] at first.","國際學生一開始常面臨困難。"],
 ["We [were faced with difficulties] during the move.","搬家時我們遇到了困難。"],
 ["If you [are faced with difficulties], don't give up.","如果你面臨困難，不要放棄。"]],
"meet someone's expectations":[
 ["I hope my work will [meet] my manager's [expectations].","希望我的工作能符合主管的期望。"],
 ["The hotel didn't [meet] our [expectations].","這家飯店沒有達到我們的期望。"],
 ["It's stressful trying to [meet] everyone's [expectations].","要符合每個人的期望壓力很大。"]],
"exceed someone's expectations":[
 ["The results [exceeded] everyone's [expectations].","結果超出了所有人的期望。"],
 ["The trip [exceeded] my [expectations].","這趟旅行超出了我的期待。"],
 ["She always tries to [exceed] her clients' [expectations].","她總是努力超越客戶的期望。"]],
/* 3 職場與管理 */
"pursue a career in management":[
 ["I want to [pursue a career in management] after my degree.","畢業後我想從事管理相關的工作。"],
 ["She decided to [pursue a career in management].","她決定往管理職涯發展。"],
 ["This course is for people who [pursue a career in management].","這門課是給想走管理職涯的人。"]],
"accept a job offer":[
 ["I [accepted a job offer] from a bank in Melbourne.","我接受了墨爾本一家銀行的工作邀約。"],
 ["Think carefully before you [accept a job offer].","接受工作邀約前要仔細考慮。"],
 ["He's not sure whether to [accept a job offer] overseas.","他不確定要不要接受海外的工作邀約。"]],
"develop leadership skills":[
 ["Leading a club helped me [develop leadership skills].","帶領社團幫我培養了領導能力。"],
 ["The program helps young staff [develop leadership skills].","這個計畫幫助年輕員工培養領導能力。"],
 ["You can [develop leadership skills] through volunteering.","你可以透過當志工培養領導能力。"]],
"delegate tasks effectively":[
 ["A good manager knows how to [delegate tasks effectively].","好主管懂得有效地分配任務。"],
 ["She [delegated tasks effectively], so the team finished early.","她有效地分配任務，所以團隊提早完成了。"],
 ["If you can't [delegate tasks effectively], you'll burn out.","如果你不會有效分配任務，你會累垮。"]],
"expand one's professional network":[
 ["Networking events help you [expand your professional network].","交流活動能幫你擴展職場人脈。"],
 ["I joined LinkedIn to [expand my professional network].","我加入 LinkedIn 來擴展職場人脈。"],
 ["She [expanded her professional network] during her internship.","她在實習期間擴展了職場人脈。"]],
"apply theory to practice":[
 ["Internships let students [apply theory to practice].","實習讓學生將理論應用於實務。"],
 ["It's not easy to [apply theory to practice].","將理論應用於實務並不容易。"],
 ["In this course, we [apply theory to practice] through case studies.","這門課我們透過個案研究把理論應用到實務。"]],
"participate in professional training":[
 ["All new staff must [participate in professional training].","所有新進員工都必須參與專業培訓。"],
 ["I [participated in professional training] last month.","我上個月參加了專業培訓。"],
 ["Employees who [participate in professional training] get promoted faster.","參與專業培訓的員工升遷更快。"]],
"participate in activities":[
 ["Students are encouraged to [participate in activities] on campus.","學校鼓勵學生參加校園活動。"],
 ["I [participated in activities] to make new friends.","我參加活動來交新朋友。"],
 ["Kids who [participate in activities] tend to be more confident.","參加活動的小孩通常比較有自信。"]],
"value employees' well-being":[
 ["Good companies [value employees' well-being].","好公司重視員工的福祉。"],
 ["Our manager really [values employees' well-being].","我們主管真的很重視員工的福祉。"],
 ["Firms that [value employees' well-being] keep their staff longer.","重視員工福祉的公司留得住人。"]],
"flexible working arrangements":[
 ["Many companies now offer [flexible working arrangements].","現在很多公司提供彈性工作安排。"],
 ["[Flexible working arrangements] help parents balance work and family.","彈性工作安排幫助父母平衡工作與家庭。"],
 ["I asked my boss about [flexible working arrangements].","我問了老闆關於彈性工作安排的事。"]],
"maintain a healthy work-life balance":[
 ["It's important to [maintain a healthy work-life balance].","維持健康的工作與生活平衡很重要。"],
 ["I try to [maintain a healthy work-life balance] by not working on weekends.","我週末不工作，來維持工作與生活的平衡。"],
 ["Remote work makes it harder to [maintain a healthy work-life balance].","遠端工作讓人更難維持工作與生活的平衡。"]],
"reduce employees' workload":[
 ["The new software will [reduce employees' workload].","新軟體會減輕員工的工作負擔。"],
 ["Hiring more staff can [reduce employees' workload].","多聘人可以減輕員工的工作負擔。"],
 ["The manager promised to [reduce employees' workload].","主管承諾會減輕員工的工作負擔。"]],
"improve overall efficiency":[
 ["Automation can [improve overall efficiency].","自動化可以提升整體效率。"],
 ["The new system [improved overall efficiency] by 20%.","新系統讓整體效率提升了 20%。"],
 ["We need to [improve overall efficiency] to cut costs.","我們需要提升整體效率來降低成本。"]],
"implement a policy":[
 ["The government plans to [implement a policy] on housing.","政府計畫實施一項住房政策。"],
 ["It takes time to [implement a policy] properly.","要好好實施一項政策需要時間。"],
 ["The school [implemented a policy] banning phones in class.","學校實施了上課禁用手機的政策。"]],
"fulfil one's responsibilities":[
 ["Everyone needs to [fulfil their responsibilities] in the team.","團隊裡每個人都要履行自己的職責。"],
 ["He [fulfilled his responsibilities] as a team leader.","他盡了身為組長的職責。"],
 ["I always try to [fulfil my responsibilities] at work.","我在工作上總是努力履行自己的職責。"]],
/* 4 人際關係 */
"respect other people's boundaries":[
 ["Good friends [respect other people's boundaries].","好朋友會尊重他人的界線。"],
 ["At work, it's important to [respect other people's boundaries].","在職場上，尊重他人的界線很重要。"],
 ["Children need to learn to [respect other people's boundaries].","小孩需要學習尊重別人的界線。"]],
"undermine someone's trust in something":[
 ["Fake news can [undermine] people's [trust in] the media.","假新聞會削弱大眾對媒體的信任。"],
 ["The scandal [undermined] the public's [trust in] the government.","這起醜聞削弱了大眾對政府的信任。"],
 ["Broken promises [undermine] customers' [trust in] a brand.","不守承諾會削弱顧客對品牌的信任。"]],
"trust in someone":[
 ["I have complete [trust in] my teammates.","我完全信任我的隊友。"],
 ["Her [trust in] him grew over time.","她對他的信任隨著時間增加。"],
 ["Children need to have [trust in] their parents.","孩子需要信任他們的父母。"]],
"dismiss other people's opinions":[
 ["Don't [dismiss other people's opinions] too quickly.","別太快否定別人的意見。"],
 ["He tends to [dismiss other people's opinions] in meetings.","他開會時常常不理會別人的意見。"],
 ["A good leader doesn't [dismiss other people's opinions].","好的領導者不會無視他人的意見。"]],
"reach an agreement":[
 ["After hours of talks, they [reached an agreement].","談了好幾個小時後，他們達成了共識。"],
 ["We need to [reach an agreement] before Friday.","我們要在星期五前達成共識。"],
 ["It's hard to [reach an agreement] when everyone is stubborn.","大家都很固執時很難達成共識。"]],
"disagree with someone":[
 ["It's okay to [disagree with] your boss politely.","有禮貌地和老闆意見不同是可以的。"],
 ["I [disagreed with] my friend about the movie.","我和朋友對那部電影看法不同。"],
 ["She often [disagrees with] her parents about her future.","她常常和父母對她的未來意見不合。"]],
"seek advice from someone":[
 ["I [sought advice from] my tutor about my essay.","我向家教請教了論文的事。"],
 ["You should [seek advice from] a lawyer.","你應該向律師尋求建議。"],
 ["It's smart to [seek advice from] people with more experience.","向更有經驗的人請教是聰明的做法。"]],
"put oneself in someone else's shoes":[
 ["Try to [put yourself in] her [shoes].","試著站在她的立場想想。"],
 ["When I [put myself in] my mum's [shoes], I understood her worries.","當我站在媽媽的角度想，就理解她的擔心了。"],
 ["Good customer service means [putting yourself in] the customer's [shoes].","好的客服就是要設身處地為顧客著想。"]],
"strike a balance between A and B":[
 ["It's hard to [strike a balance between] work [and] study.","要在工作和讀書之間取得平衡很難。"],
 ["Parents need to [strike a balance between] freedom [and] rules.","父母需要在自由和規矩之間取得平衡。"],
 ["The city tries to [strike a balance between] growth [and] the environment.","城市努力在發展和環境之間取得平衡。"]],
"strike a balance between the two":[
 ["Work and rest are both important, so try to [strike a balance between the two].","工作和休息都很重要，試著在兩者之間取得平衡。"],
 ["Price and quality matter, and we need to [strike a balance between the two].","價格和品質都重要，我們要在兩者之間取得平衡。"],
 ["I love both cities, so I [strike a balance between the two] by living in each for half a year.","兩個城市我都愛，所以各住半年來平衡。"]],
/* 5 學術與研究 */
"provide reliable evidence":[
 ["Your essay must [provide reliable evidence] for each claim.","你的論文每個論點都要提供可靠的證據。"],
 ["The study [provided reliable evidence] that exercise reduces stress.","這項研究提供了運動能減壓的可靠證據。"],
 ["Journalists should [provide reliable evidence] for their stories.","記者應該為報導提供可靠的證據。"]],
"lack sufficient evidence":[
 ["The theory [lacks sufficient evidence].","這個理論缺乏充分的證據。"],
 ["The police dropped the case because they [lacked sufficient evidence].","警方因為缺乏充分證據而撤案。"],
 ["Arguments that [lack sufficient evidence] are not convincing.","缺乏充分證據的論點沒有說服力。"]],
"support an argument":[
 ["Use statistics to [support an argument].","用統計數據來支持論點。"],
 ["This example doesn't [support the argument] well enough.","這個例子不太足以支持論點。"],
 ["She found three studies to [support her argument].","她找到三篇研究來支持她的論點。"]],
"underlying causes":[
 ["We need to find the [underlying causes] of the problem.","我們要找出問題的潛在原因。"],
 ["The report explores the [underlying causes] of poverty.","這份報告探討了貧窮的潛在原因。"],
 ["Treating symptoms doesn't fix the [underlying causes].","治標不能解決根本原因。"]],
"alternative explanations":[
 ["The researchers considered [alternative explanations] for the results.","研究人員考慮了結果的其他可能解釋。"],
 ["Are there any [alternative explanations]?","還有其他可能的解釋嗎？"],
 ["A good essay discusses [alternative explanations].","好的論文會討論其他可能的解釋。"]],
"take individual differences into account":[
 ["Teachers should [take individual differences into account].","老師應該將個體差異納入考量。"],
 ["The study didn't [take individual differences into account].","這項研究沒有考慮到個體差異。"],
 ["Good training programs [take individual differences into account].","好的培訓計畫會考慮個體差異。"]],
"the representativeness of the sample":[
 ["Critics questioned [the representativeness of the sample].","批評者質疑樣本的代表性。"],
 ["A small sample size can affect [the representativeness of the sample].","樣本數太小會影響樣本的代表性。"],
 ["Discuss [the representativeness of the sample] in your limitations section.","在研究限制的段落裡討論樣本的代表性。"]],
"the reliability of the measurement instruments":[
 ["We tested [the reliability of the measurement instruments] first.","我們先檢驗了測量工具的可靠性。"],
 ["Results depend on [the reliability of the measurement instruments].","結果取決於測量工具的可靠性。"],
 ["The reviewers asked about [the reliability of the measurement instruments].","審稿人詢問了測量工具的可靠性。"]],
"the accuracy of the information":[
 ["Always check [the accuracy of the information] online.","網路上的資訊一定要查證準確性。"],
 ["I'm not sure about [the accuracy of the information] in this article.","我不確定這篇文章資訊的準確性。"],
 ["Decisions depend on [the accuracy of the information] we have.","決策取決於我們所掌握資訊的準確性。"]],
"the effectiveness of the strategy":[
 ["We measured [the effectiveness of the strategy] after six months.","六個月後我們評估了策略的有效性。"],
 ["Managers doubted [the effectiveness of the strategy].","主管們懷疑這個策略的有效性。"],
 ["The data shows [the effectiveness of the strategy].","數據顯示了這個策略的有效性。"]],
"conduct research":[
 ["We [conducted research] on students' sleep habits.","我們針對學生的睡眠習慣做了研究。"],
 ["Universities [conduct research] in many fields.","大學在許多領域進行研究。"],
 ["You need ethics approval to [conduct research] with people.","以人為對象做研究需要倫理審查通過。"]],
"critical thinking skills":[
 ["University helps you develop [critical thinking skills].","大學幫你培養批判性思考能力。"],
 ["Employers value [critical thinking skills].","雇主很重視批判性思考能力。"],
 ["Debating improves your [critical thinking skills].","辯論能提升你的批判性思考能力。"]],
"the reliability of the sources":[
 ["Check [the reliability of the sources] before you cite them.","引用之前先檢查資料來源的可靠性。"],
 ["My tutor questioned [the reliability of the sources] in my essay.","家教質疑我論文中資料來源的可靠性。"],
 ["[The reliability of the sources] affects the quality of your work.","資料來源的可靠性會影響你作品的品質。"]],
/* 6 消費與資源 */
"have a limited budget":[
 ["We [have a limited budget], so we can't hire more staff.","我們預算有限，所以無法多聘人。"],
 ["As a student, I [have a limited budget].","身為學生，我的預算有限。"],
 ["If you [have a limited budget], cook at home.","如果預算有限，就在家煮飯。"]],
"be on a tight budget":[
 ["I'm [on a tight budget] this month.","我這個月手頭很緊。"],
 ["We [were on a tight budget], so we stayed in a hostel.","我們預算很緊，所以住青年旅館。"],
 ["Many students [are on a tight budget].","很多學生預算都很緊。"]],
"exceed the budget":[
 ["The project [exceeded the budget] by 10%.","專案超出預算 10%。"],
 ["Be careful not to [exceed the budget].","小心不要超出預算。"],
 ["If we [exceed the budget], we'll need approval.","如果超出預算，我們需要經過核准。"]],
"second-hand equipment":[
 ["We bought [second-hand equipment] to save money.","我們買了二手設備來省錢。"],
 ["[Second-hand equipment] can be cheaper but less reliable.","二手設備可能比較便宜，但比較不可靠。"],
 ["The gym is full of [second-hand equipment].","這間健身房都是二手設備。"]],
"maintenance costs":[
 ["Old cars have high [maintenance costs].","舊車的維護成本很高。"],
 ["We need to consider the [maintenance costs] too.","我們也要考慮維護成本。"],
 ["Solar panels have low [maintenance costs].","太陽能板的維護成本很低。"]],
"postpone a purchase":[
 ["I decided to [postpone a purchase] until the sale.","我決定等到特價時再買。"],
 ["Higher prices made many people [postpone a purchase].","價格上漲讓很多人延後購買。"],
 ["It's sometimes wise to [postpone a purchase].","有時候延後購買是明智的。"]],
"compare prices":[
 ["I always [compare prices] before I buy anything.","我買任何東西前都會比價。"],
 ["Apps make it easy to [compare prices].","有了 app 比價變得很容易。"],
 ["We [compared prices] at three different shops.","我們在三間店比了價格。"]],
"read customer reviews":[
 ["I [read customer reviews] before booking a hotel.","我訂飯店前會看顧客評論。"],
 ["It's a good idea to [read customer reviews] first.","先看看顧客評論是個好主意。"],
 ["She [read customer reviews] and decided not to buy it.","她看了顧客評論後決定不買了。"]],
"purchase equipment":[
 ["The school plans to [purchase equipment] for the lab.","學校打算為實驗室購買設備。"],
 ["We need approval to [purchase equipment].","我們購買設備需要核准。"],
 ["They [purchased equipment] worth $5,000.","他們購買了價值五千元的設備。"]],
"feasible":[
 ["Is this plan [feasible]?","這個計畫可行嗎？"],
 ["It's not [feasible] to finish it in one day.","一天內完成不太可行。"],
 ["We need a [feasible] solution.","我們需要一個可行的解決方案。"]],
"meet one's long-term needs":[
 ["This laptop will [meet my long-term needs].","這台筆電能滿足我的長期需求。"],
 ["Choose a plan that [meets your long-term needs].","選一個能滿足你長期需求的方案。"],
 ["The new house doesn't [meet our long-term needs].","新房子無法滿足我們的長期需求。"]],
/* 7 日常生活與休閒 */
"start travelling":[
 ["I [started travelling] alone when I was twenty.","我二十歲開始一個人旅行。"],
 ["When did you [start travelling]?","你什麼時候開始旅行的？"],
 ["After retiring, my parents [started travelling].","退休後，我爸媽開始到處旅行。"]],
});
