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
    `,
    `
    我爱你 | wǒ ài nǐ | я тебя люблю | I love you
    我不知道 | wǒ bù zhī dào | я не знаю | I don't know
    我听不懂 | wǒ tīng bu dǒng | я не понимаю (на слух) | I don't understand
    生日快乐 | shēng rì kuài lè | с днём рождения | happy birthday
    我是学生 | wǒ shì xué sheng | я студент | I am a student
    你叫什么名字 | nǐ jiào shén me míng zi | как тебя зовут | what's your name
    `,
    `
    今天天气很好 | jīn tiān tiān qì hěn hǎo | сегодня хорошая погода | the weather is nice today
    我学习中文 | wǒ xué xí zhōng wén | я учу китайский | I study Chinese
    猫在沙发上睡觉 | māo zài shā fā shang shuì jiào | кошка спит на диване | the cat is sleeping on the sofa
    飞船飞向星星 | fēi chuán fēi xiàng xīng xing | корабль летит к звёздам | the ship flies toward the stars
    我想喝一杯茶 | wǒ xiǎng hē yì bēi chá | я хочу выпить чашку чая | I'd like a cup of tea
    火车八点出发 | huǒ chē bā diǎn chū fā | поезд отправляется в восемь | the train leaves at eight
    `,
  ],
});
