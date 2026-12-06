/* Japanese word pack, romaji input. Format: text | Russian | English.
 * Kanji carry their reading in brackets: 日本[にほん]. Type the kana in romaji as with an IME
 * (こんにちは = konnnichiha, は is typed "ha" even as a particle). Alternatives like si/shi work.
 */
KI.registerWordPack({
  id: 'ja',
  lang: 'ja',
  name: '日本語',
  layout: 'ja-romaji',
  segmenter: 'ja',
  match: 'code',
  reading: true,
  trLangs: ['ru', 'en'],
  tiers: [
    `
    ねこ | кошка | cat
    いぬ | собака | dog
    さかな | рыба | fish
    みず | вода | water
    やま | гора | mountain
    かわ | река | river
    そら | небо | sky
    はな | цветок; нос | flower; nose
    あめ | дождь | rain
    ゆき | снег | snow
    ほし | звезда | star
    つき | луна | moon
    うみ | море | sea
    くるま | машина | car
    ほん | книга | book
    て | рука | hand
    め | глаз | eye
    みみ | ухо | ear
    くち | рот | mouth
    あか | красный | red
    あお | синий | blue
    しろ | белый | white
    くろ | чёрный | black
    すし | суши | sushi
    おちゃ | зелёный чай | green tea
    ごはん | рис; еда | rice; meal
    パン | хлеб | bread
    テレビ | телевизор | TV
    ゲーム | игра | game
    きっぷ | билет | ticket
    `,
    `
    猫[ねこ] | кошка | cat
    犬[いぬ] | собака | dog
    水[みず] | вода | water
    山[やま] | гора | mountain
    川[かわ] | река | river
    空[そら] | небо | sky
    花[はな] | цветок | flower
    雨[あめ] | дождь | rain
    雪[ゆき] | снег | snow
    星[ほし] | звезда | star
    月[つき] | луна | moon
    海[うみ] | море | sea
    車[くるま] | машина | car
    本[ほん] | книга | book
    火[ひ] | огонь | fire
    人[ひと] | человек | person
    ラーメン | рамен | ramen
    コーヒー | кофе | coffee
    ロケット | ракета | rocket
    にっき | дневник | diary
    `,
    `
    学校[がっこう] | школа | school
    先生[せんせい] | учитель | teacher
    友達[ともだち] | друг | friend
    電車[でんしゃ] | электричка | train
    日本[にほん] | Япония | Japan
    東京[とうきょう] | Токио | Tokyo
    宇宙[うちゅう] | космос | space
    時間[じかん] | время | time
    天気[てんき] | погода | weather
    音楽[おんがく] | музыка | music
    会社[かいしゃ] | компания | company
    勉強[べんきょう] | учёба | study
    写真[しゃしん] | фотография | photo
    燃料[ねんりょう] | топливо | fuel
    宇宙船[うちゅうせん] | космический корабль | spaceship
    新聞[しんぶん] | газета | newspaper
    キーボード | клавиатура | keyboard
    コンピューター | компьютер | computer
    `,
    `
    ありがとう | спасибо | thank you
    おはよう | доброе утро | good morning
    こんにちは | здравствуйте | hello
    こんばんは | добрый вечер | good evening
    さようなら | до свидания | goodbye
    すみません | извините | excuse me
    おやすみなさい | спокойной ночи | good night
    いただきます | приятного аппетита (перед едой) | let's eat
    ごちそうさま | спасибо за еду | thanks for the meal
    はじめまして | приятно познакомиться | nice to meet you
    だいじょうぶ | всё в порядке | it's okay
    おめでとう | поздравляю | congratulations
    日本語[にほんご] | японский язык | Japanese
    お元気[げんき]ですか | как поживаете? | how are you?
    元気[げんき]です | у меня всё хорошо | I'm fine
    わかりません | я не понимаю | I don't understand
    いくらですか | сколько стоит? | how much is it?
    また明日[あした] | до завтра | see you tomorrow
    `,
    `
    駅[えき]はどこですか | где станция? | where is the station?
    私[わたし]は学生[がくせい]です | я студент | I am a student
    水[みず]をください | воды, пожалуйста | water, please
    いい天気[てんき]ですね | хорошая погода, правда? | nice weather, isn't it?
    毎日[まいにち]日本語[にほんご]を勉強[べんきょう]します | я каждый день учу японский | I study Japanese every day
    猫[ねこ]はソファで寝[ね]ています | кошка спит на диване | the cat is sleeping on the sofa
    宇宙船[うちゅうせん]は星[ほし]へ飛[と]んでいます | корабль летит к звёздам | the spaceship is flying to the stars
    明日[あした]海[うみ]に行[い]きます | завтра я поеду на море | tomorrow I'll go to the sea
    コーヒーを一杯[いっぱい]ください | чашку кофе, пожалуйста | a cup of coffee, please
    電車[でんしゃ]は八時[はちじ]に出[で]ます | поезд отправляется в восемь | the train leaves at eight
    `,
  ],
});
