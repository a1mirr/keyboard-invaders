/* Chinese (simplified) word pack, pinyin input. Format: text | pinyin | Russian | English.
 * The pinyin has tone marks for reading; only the letters are typed (ü is typed as v).
 */
KI.registerWordPack({
  id: 'zh',
  lang: 'zh',
  name: '中文',
  layout: 'zh-pinyin',
  segmenter: 'zh',
  match: 'code',
  reading: true,
  fields: ['text', 'reading', 'ru', 'en'],
  trLangs: ['ru', 'en'],
  tiers: [
    `
    水 | shuǐ | вода | water
    火 | huǒ | огонь | fire
    山 | shān | гора | mountain
    人 | rén | человек | person
    大 | dà | большой | big
    小 | xiǎo | маленький | small
    天 | tiān | небо; день | sky; day
    月 | yuè | луна; месяц | moon; month
    猫 | māo | кошка | cat
    狗 | gǒu | собака | dog
    鱼 | yú | рыба | fish
    茶 | chá | чай | tea
    书 | shū | книга | book
    车 | chē | машина | car
    家 | jiā | дом; семья | home; family
    爱 | ài | любовь | love
    好 | hǎo | хороший | good
    我 | wǒ | я | I
    你 | nǐ | ты | you
    绿 | lǜ | зелёный | green
    你好 | nǐ hǎo | привет | hello
    谢谢 | xiè xie | спасибо | thank you
    星星 | xīng xing | звезда | star
    米饭 | mǐ fàn | рис | rice
    口 | kǒu | рот | mouth
    手 | shǒu | рука | hand
    目 | mù | глаз | eye
    心 | xīn | сердце | heart
    木 | mù | дерево (материал) | wood
    石 | shí | камень | stone
    田 | tián | поле | field
    马 | mǎ | лошадь | horse
    牛 | niú | корова | cow
    羊 | yáng | овца | sheep
    鸟 | niǎo | птица | bird
    肉 | ròu | мясо | meat
    蛋 | dàn | яйцо | egg
    红 | hóng | красный | red
    白 | bái | белый | white
    黑 | hēi | чёрный | black
    蓝 | lán | синий | blue
    女 | nǚ | женщина | woman
    去 | qù | идти | to go
    一 | yī | один | one
    二 | èr | два | two
    三 | sān | три | three
    四 | sì | четыре | four
    五 | wǔ | пять | five
    六 | liù | шесть | six
    七 | qī | семь | seven
    八 | bā | восемь | eight
    九 | jiǔ | девять | nine
    十 | shí | десять | ten
    雨 | yǔ | дождь | rain
    雪 | xuě | снег | snow
    风 | fēng | ветер | wind
    花 | huā | цветок | flower
    妈妈 | mā ma | мама | mum
    爸爸 | bà ba | папа | dad
    哥哥 | gē ge | старший брат | elder brother
    姐姐 | jiě jie | старшая сестра | elder sister
    弟弟 | dì di | младший брат | younger brother
    妹妹 | mèi mei | младшая сестра | younger sister
    `,
    `
    苹果 | píng guǒ | яблоко | apple
    朋友 | péng you | друг | friend
    中国 | zhōng guó | Китай | China
    老师 | lǎo shī | учитель | teacher
    学生 | xué sheng | студент | student
    女孩 | nǚ hái | девочка | girl
    飞船 | fēi chuán | космический корабль | spaceship
    宇宙 | yǔ zhòu | вселенная | universe
    键盘 | jiàn pán | клавиатура | keyboard
    电脑 | diàn nǎo | компьютер | computer
    手机 | shǒu jī | мобильный телефон | mobile phone
    学校 | xué xiào | школа | school
    医生 | yī shēng | врач | doctor
    北京 | běi jīng | Пекин | Beijing
    上海 | shàng hǎi | Шанхай | Shanghai
    天气 | tiān qì | погода | weather
    时间 | shí jiān | время | time
    音乐 | yīn yuè | музыка | music
    电影 | diàn yǐng | фильм | film
    咖啡 | kā fēi | кофе | coffee
    燃料 | rán liào | топливо | fuel
    旅行 | lǚ xíng | путешествие | travel
    飞机 | fēi jī | самолёт | plane
    火车 | huǒ chē | поезд | train
    面条 | miàn tiáo | лапша | noodles
    饺子 | jiǎo zi | пельмени цзяоцзы | dumplings
    牛奶 | niú nǎi | молоко | milk
    鸡蛋 | jī dàn | куриное яйцо | egg
    水果 | shuǐ guǒ | фрукты | fruit
    香蕉 | xiāng jiāo | банан | banana
    西瓜 | xī guā | арбуз | watermelon
    草莓 | cǎo méi | клубника | strawberry
    熊猫 | xióng māo | панда | panda
    老虎 | lǎo hǔ | тигр | tiger
    兔子 | tù zi | кролик | rabbit
    月亮 | yuè liang | луна | moon
    太阳 | tài yáng | солнце | sun
    地球 | dì qiú | Земля | Earth
    星球 | xīng qiú | планета | planet
    火箭 | huǒ jiàn | ракета | rocket
    激光 | jī guāng | лазер | laser
    敌人 | dí rén | враг | enemy
    颜色 | yán sè | цвет | colour
    红色 | hóng sè | красный цвет | red
    蓝色 | lán sè | синий цвет | blue
    黄色 | huáng sè | жёлтый цвет | yellow
    今天 | jīn tiān | сегодня | today
    明天 | míng tiān | завтра | tomorrow
    昨天 | zuó tiān | вчера | yesterday
    早上 | zǎo shang | утро | morning
    晚上 | wǎn shang | вечер | evening
    春天 | chūn tiān | весна | spring
    夏天 | xià tiān | лето | summer
    秋天 | qiū tiān | осень | autumn
    冬天 | dōng tiān | зима | winter
    房子 | fáng zi | дом | house
    桌子 | zhuō zi | стол | table
    椅子 | yǐ zi | стул | chair
    衣服 | yī fu | одежда | clothes
    眼睛 | yǎn jing | глаза | eyes
    头发 | tóu fa | волосы | hair
    学习 | xué xí | учиться | to study
    工作 | gōng zuò | работа | work
    睡觉 | shuì jiào | спать | to sleep
    吃饭 | chī fàn | есть, обедать | to eat
    喝水 | hē shuǐ | пить воду | to drink water
    商店 | shāng diàn | магазин | shop
    医院 | yī yuàn | больница | hospital
    银行 | yín háng | банк | bank
    公园 | gōng yuán | парк | park
    汉字 | hàn zì | иероглиф | Chinese character
    汉语 | hàn yǔ | китайский язык | Chinese language
    长城 | cháng chéng | Великая стена | Great Wall
    `,
    `
    星期一 | xīng qī yī | понедельник | Monday
    星期天 | xīng qī tiān | воскресенье | Sunday
    早上好 | zǎo shang hǎo | доброе утро | good morning
    晚上好 | wǎn shang hǎo | добрый вечер | good evening
    对不起 | duì bu qǐ | извините | sorry
    没关系 | méi guān xi | ничего страшного | it doesn't matter
    再见 | zài jiàn | до свидания | goodbye
    不客气 | bú kè qi | не за что | you're welcome
    欢迎 | huān yíng | добро пожаловать | welcome
    多少钱 | duō shao qián | сколько стоит | how much is it
    星期二 | xīng qī èr | вторник | Tuesday
    星期三 | xīng qī sān | среда | Wednesday
    星期四 | xīng qī sì | четверг | Thursday
    星期五 | xīng qī wǔ | пятница | Friday
    星期六 | xīng qī liù | суббота | Saturday
    飞行员 | fēi xíng yuán | пилот | pilot
    宇航员 | yǔ háng yuán | космонавт | astronaut
    外星人 | wài xīng rén | инопланетянин | alien
    银河系 | yín hé xì | Млечный Путь | the Milky Way
    太空站 | tài kōng zhàn | космическая станция | space station
    图书馆 | tú shū guǎn | библиотека | library
    博物馆 | bó wù guǎn | музей | museum
    飞机场 | fēi jī chǎng | аэропорт | airport
    火车站 | huǒ chē zhàn | вокзал | railway station
    超市 | chāo shì | супермаркет | supermarket
    大学 | dà xué | университет | university
    自行车 | zì xíng chē | велосипед | bicycle
    出租车 | chū zū chē | такси | taxi
    冰箱 | bīng xiāng | холодильник | fridge
    冰淇淋 | bīng qí lín | мороженое | ice cream
    巧克力 | qiǎo kè lì | шоколад | chocolate
    西红柿 | xī hóng shì | помидор | tomato
    大熊猫 | dà xióng māo | большая панда | giant panda
    长颈鹿 | cháng jǐng lù | жираф | giraffe
    动物园 | dòng wù yuán | зоопарк | zoo
    生日 | shēng rì | день рождения | birthday
    春节 | chūn jié | Праздник весны | Spring Festival
    中秋节 | zhōng qiū jié | Праздник середины осени | Mid-Autumn Festival
    小笼包 | xiǎo lóng bāo | сяолунбао | soup dumplings
    北京烤鸭 | běi jīng kǎo yā | утка по-пекински | Peking duck
    请问 | qǐng wèn | позвольте спросить | excuse me, may I ask
    危险 | wēi xiǎn | опасность | danger
    胜利 | shèng lì | победа | victory
    未来 | wèi lái | будущее | future
    朋友们 | péng you men | друзья | friends
    厨房 | chú fáng | кухня | kitchen
    护照 | hù zhào | паспорт | passport
    行李箱 | xíng li xiāng | чемодан | suitcase
    雨伞 | yǔ sǎn | зонт | umbrella
    词典 | cí diǎn | словарь | dictionary
    语法 | yǔ fǎ | грамматика | grammar
    发音 | fā yīn | произношение | pronunciation
    `,
    `
    我爱你 | wǒ ài nǐ | я тебя люблю | I love you
    我不知道 | wǒ bù zhī dào | я не знаю | I don't know
    我听不懂 | wǒ tīng bu dǒng | я не понимаю (на слух) | I don't understand
    生日快乐 | shēng rì kuài lè | с днём рождения | happy birthday
    我是学生 | wǒ shì xué sheng | я студент | I am a student
    你叫什么名字 | nǐ jiào shén me míng zi | как тебя зовут | what's your name
    新年快乐 | xīn nián kuài lè | с Новым годом | Happy New Year
    你好吗 | nǐ hǎo ma | как дела? | how are you?
    我很好 | wǒ hěn hǎo | у меня всё хорошо | I'm fine
    很高兴认识你 | hěn gāo xìng rèn shi nǐ | рад познакомиться | nice to meet you
    你是哪国人 | nǐ shì nǎ guó rén | из какой ты страны? | what country are you from?
    我是俄罗斯人 | wǒ shì é luó sī rén | я из России | I'm Russian
    你几岁了 | nǐ jǐ suì le | сколько тебе лет? | how old are you?
    你在做什么 | nǐ zài zuò shén me | что ты делаешь? | what are you doing?
    请买单 | qǐng mǎi dān | счёт, пожалуйста | the bill, please
    可以刷卡吗 | kě yǐ shuā kǎ ma | можно картой? | can I pay by card?
    厕所在哪里 | cè suǒ zài nǎ lǐ | где туалет? | where is the toilet?
    救命 | jiù mìng | помогите! | help!
    小心 | xiǎo xīn | осторожно | be careful
    快点 | kuài diǎn | быстрее | hurry up
    没问题 | méi wèn tí | без проблем | no problem
    当然 | dāng rán | конечно | of course
    等一下 | děng yí xià | подожди минутку | wait a moment
    祝你好运 | zhù nǐ hǎo yùn | удачи | good luck
    一路平安 | yí lù píng ān | счастливого пути | have a safe trip
    我想你 | wǒ xiǎng nǐ | я скучаю по тебе | I miss you
    真的吗 | zhēn de ma | правда? | really?
    太好了 | tài hǎo le | отлично | great
    好主意 | hǎo zhǔ yi | хорошая идея | good idea
    我也是 | wǒ yě shì | я тоже | me too
    别担心 | bié dān xīn | не волнуйся | don't worry
    加油 | jiā yóu | давай! держись! | come on! go for it!
    开火 | kāi huǒ | огонь! | fire!
    燃料不足 | rán liào bù zú | мало топлива | low fuel
    任务完成 | rèn wu wán chéng | миссия выполнена | mission complete
    敌人来了 | dí rén lái le | враг идёт | the enemy is coming
    准备好了吗 | zhǔn bèi hǎo le ma | готов? | are you ready?
    请再说一遍 | qǐng zài shuō yí biàn | повторите, пожалуйста | please say it again
    请说慢一点 | qǐng shuō màn yì diǎn | говорите помедленнее | please speak more slowly
    这是什么意思 | zhè shì shén me yì si | что это значит? | what does this mean?
    我迷路了 | wǒ mí lù le | я заблудился | I'm lost
    好吃 | hǎo chī | вкусно | tasty
    明天见 | míng tiān jiàn | до завтра | see you tomorrow
    回头见 | huí tóu jiàn | до встречи | see you later
    `,
    `
    今天天气很好 | jīn tiān tiān qì hěn hǎo | сегодня хорошая погода | the weather is nice today
    我学习中文 | wǒ xué xí zhōng wén | я учу китайский | I study Chinese
    猫在沙发上睡觉 | māo zài shā fā shang shuì jiào | кошка спит на диване | the cat is sleeping on the sofa
    飞船飞向星星 | fēi chuán fēi xiàng xīng xing | корабль летит к звёздам | the ship flies toward the stars
    我想喝一杯茶 | wǒ xiǎng hē yì bēi chá | я хочу выпить чашку чая | I'd like a cup of tea
    火车八点出发 | huǒ chē bā diǎn chū fā | поезд отправляется в восемь | the train leaves at eight
    我每天早上六点起床 | wǒ měi tiān zǎo shang liù diǎn qǐ chuáng | я каждый день встаю в шесть утра | I get up at six every morning
    我买了面包和牛奶 | wǒ mǎi le miàn bāo hé niú nǎi | я купил хлеб и молоко | I bought bread and milk
    我姐姐住在上海 | wǒ jiě jie zhù zài shàng hǎi | моя старшая сестра живёт в Шанхае | my elder sister lives in Shanghai
    冬天这里常常下雪 | dōng tiān zhè lǐ cháng cháng xià xuě | зимой здесь часто идёт снег | it often snows here in winter
    孩子们在公园里玩 | hái zi men zài gōng yuán lǐ wán | дети играют в парке | the children are playing in the park
    中文很难但是很有意思 | zhōng wén hěn nán dàn shì hěn yǒu yì si | китайский трудный, но интересный | Chinese is hard but interesting
    敌人的飞船来了 | dí rén de fēi chuán lái le | вражеские корабли приближаются | the enemy ships are coming
    请打得快一点 | qǐng dǎ de kuài yì diǎn | печатай быстрее, пожалуйста | please type faster
    每个正确的字都给我们燃料 | měi gè zhèng què de zì dōu gěi wǒ men rán liào | каждый верный знак даёт нам топливо | every correct character gives us fuel
    星期天我们去奶奶家吃饭 | xīng qī tiān wǒ men qù nǎi nai jiā chī fàn | в воскресенье мы обедаем у бабушки | on Sunday we eat at Grandma's
    你还要喝茶吗 | nǐ hái yào hē chá ma | ещё чаю? | would you like more tea?
    博物馆九点开门 | bó wù guǎn jiǔ diǎn kāi mén | музей открывается в девять | the museum opens at nine
    我找不到钥匙 | wǒ zhǎo bu dào yào shi | не могу найти ключи | I can't find my keys
    我哥哥在医院工作 | wǒ gē ge zài yī yuàn gōng zuò | мой старший брат работает в больнице | my elder brother works at a hospital
    今年夏天我们去爬山 | jīn nián xià tiān wǒ men qù pá shān | этим летом мы пойдём в горы | this summer we're going hiking in the mountains
    昨天下了一整天雨 | zuó tiān xià le yì zhěng tiān yǔ | вчера весь день шёл дождь | it rained all day yesterday
    今晚天上有很多星星 | jīn wǎn tiān shàng yǒu hěn duō xīng xing | сегодня на небе много звёзд | there are many stars in the sky tonight
    我可以开窗户吗 | wǒ kě yǐ kāi chuāng hu ma | можно открыть окно? | may I open the window?
    我把雨伞忘在家里了 | wǒ bǎ yǔ sǎn wàng zài jiā lǐ le | я забыл зонт дома | I left my umbrella at home
    我们六点在车站见面吧 | wǒ men liù diǎn zài chē zhàn jiàn miàn ba | встретимся в шесть на станции | let's meet at the station at six
    我们队赢了 | wǒ men duì yíng le | наша команда победила | our team won
    请关门 | qǐng guān mén | закройте дверь, пожалуйста | please close the door
    飞船需要更多燃料 | fēi chuán xū yào gèng duō rán liào | кораблю нужно больше топлива | the ship needs more fuel
    他会说三种语言 | tā huì shuō sān zhǒng yǔ yán | он говорит на трёх языках | he speaks three languages
    北京是中国的首都 | běi jīng shì zhōng guó de shǒu dū | Пекин — столица Китая | Beijing is the capital of China
    四是四十是十 | sì shì sì shí shì shí | четыре — это четыре, десять — это десять (скороговорка) | four is four, ten is ten (tongue twister)
    吃葡萄不吐葡萄皮 | chī pú tao bù tǔ pú tao pí | есть виноград, не выплёвывая кожуру (скороговорка) | eat grapes without spitting out the skins (tongue twister)
    `,
  ],
});
