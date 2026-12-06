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
    とり | птица | bird
    うま | лошадь | horse
    うし | корова | cow
    くま | медведь | bear
    さる | обезьяна | monkey
    かめ | черепаха | turtle
    あし | нога | leg; foot
    あたま | голова | head
    かお | лицо | face
    いえ | дом | house
    みち | дорога | road
    もり | лес | forest
    いし | камень | stone
    かぜ | ветер | wind
    くも | облако; паук | cloud; spider
    にく | мясо | meat
    たまご | яйцо | egg
    りんご | яблоко | apple
    みかん | мандарин | mandarin orange
    いちご | клубника | strawberry
    ねずみ | мышь | mouse
    きいろ | жёлтый | yellow
    みどり | зелёный | green
    あさ | утро | morning
    よる | ночь | night
    ひる | полдень | noon
    いち | один | one
    さん | три | three
    よん | четыре | four
    ろく | шесть | six
    なな | семь | seven
    はち | восемь | eight
    きゅう | девять | nine
    じゅう | десять | ten
    はい | да | yes
    いいえ | нет | no
    カメラ | фотоаппарат | camera
    バナナ | банан | banana
    ケーキ | торт | cake
    ピザ | пицца | pizza
    バス | автобус | bus
    ホテル | гостиница | hotel
    メロン | дыня | melon
    トマト | помидор | tomato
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
    鳥[とり] | птица | bird
    魚[さかな] | рыба | fish
    木[き] | дерево | tree
    森[もり] | лес | forest
    石[いし] | камень | stone
    風[かぜ] | ветер | wind
    目[め] | глаз | eye
    口[くち] | рот | mouth
    耳[みみ] | ухо | ear
    手[て] | рука | hand
    足[あし] | нога | leg
    頭[あたま] | голова | head
    顔[かお] | лицо | face
    家[いえ] | дом | house
    道[みち] | дорога | road
    肉[にく] | мясо | meat
    卵[たまご] | яйцо | egg
    赤[あか] | красный | red
    青[あお] | синий | blue
    白[しろ] | белый | white
    黒[くろ] | чёрный | black
    朝[あさ] | утро | morning
    夜[よる] | ночь | night
    春[はる] | весна | spring
    夏[なつ] | лето | summer
    秋[あき] | осень | autumn
    冬[ふゆ] | зима | winter
    百[ひゃく] | сто | hundred
    千[せん] | тысяча | thousand
    円[えん] | иена | yen
    父[ちち] | отец | father
    母[はは] | мать | mother
    子供[こども] | ребёнок | child
    大[おお]きい | большой | big
    小[ちい]さい | маленький | small
    新[あたら]しい | новый | new
    古[ふる]い | старый | old
    高[たか]い | высокий; дорогой | tall; expensive
    安[やす]い | дешёвый | cheap
    寒[さむ]い | холодно | cold
    暑[あつ]い | жарко | hot
    アイスクリーム | мороженое | ice cream
    パーティー | вечеринка | party
    ミルク | молоко | milk
    レストラン | ресторан | restaurant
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
    病院[びょういん] | больница | hospital
    空港[くうこう] | аэропорт | airport
    図書館[としょかん] | библиотека | library
    映画[えいが] | фильм | film
    旅行[りょこう] | путешествие | travel
    家族[かぞく] | семья | family
    料理[りょうり] | готовка; кухня | cooking; cuisine
    仕事[しごと] | работа | work
    誕生日[たんじょうび] | день рождения | birthday
    月曜日[げつようび] | понедельник | Monday
    火曜日[かようび] | вторник | Tuesday
    水曜日[すいようび] | среда | Wednesday
    木曜日[もくようび] | четверг | Thursday
    金曜日[きんようび] | пятница | Friday
    土曜日[どようび] | суббота | Saturday
    日曜日[にちようび] | воскресенье | Sunday
    地球[ちきゅう] | Земля | Earth
    太陽[たいよう] | солнце | sun
    惑星[わくせい] | планета | planet
    銀河[ぎんが] | галактика | galaxy
    宇宙人[うちゅうじん] | инопланетянин | alien
    敵[てき] | враг | enemy
    戦闘機[せんとうき] | истребитель | fighter
    危険[きけん] | опасность | danger
    勝利[しょうり] | победа | victory
    未来[みらい] | будущее | future
    自転車[じてんしゃ] | велосипед | bicycle
    冷蔵庫[れいぞうこ] | холодильник | refrigerator
    辞書[じしょ] | словарь | dictionary
    大学[だいがく] | университет | university
    博物館[はくぶつかん] | музей | museum
    郵便局[ゆうびんきょく] | почта | post office
    京都[きょうと] | Киото | Kyoto
    大阪[おおさか] | Осака | Osaka
    富士山[ふじさん] | гора Фудзи | Mount Fuji
    北海道[ほっかいどう] | Хоккайдо | Hokkaido
    桜[さくら] | сакура | cherry blossom
    お弁当[べんとう] | бэнто | bento
    天[てん]ぷら | тэмпура | tempura
    お寿司[すし] | суши | sushi
    エレベーター | лифт | elevator
    スーパー | супермаркет | supermarket
    アニメ | аниме | anime
    ミッション | миссия | mission
    レーザー | лазер | laser
    ミサイル | ракета (оружие) | missile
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
    どういたしまして | не за что | you're welcome
    ごめんなさい | простите | I'm sorry
    よろしくお願[ねが]いします | прошу любить и жаловать | nice to meet you
    お疲[つか]れ様[さま]です | спасибо за работу | thanks for your hard work
    いってきます | я пошёл (и вернусь) | I'm off
    ただいま | я дома | I'm home
    おかえりなさい | с возвращением | welcome home
    お願[ねが]いします | пожалуйста (прошу) | please
    ちょっと待[ま]って | подожди минутку | wait a moment
    がんばって | держись; удачи | hang in there; good luck
    気[き]をつけて | будь осторожен | take care
    本当[ほんとう]ですか | правда? | really?
    もちろん | конечно | of course
    わかりました | понятно | understood
    すごい | круто | amazing
    かわいい | милый | cute
    おいしい | вкусно | delicious
    トイレはどこですか | где туалет? | where is the toilet?
    あけましておめでとう | с Новым годом | Happy New Year
    お誕生日[たんじょうび]おめでとう | с днём рождения | happy birthday
    いい考[かんが]えですね | хорошая идея | good idea
    助[たす]けて | помогите | help
    危[あぶ]ない | осторожно! | watch out
    燃料[ねんりょう]が少[すく]ない | мало топлива | low fuel
    発射[はっしゃ] | пуск! | launch!
    準備[じゅんび]はいいですか | готов? | are you ready?
    ミッション完了[かんりょう] | миссия выполнена | mission complete
    敵[てき]が来[く]る | враг приближается | the enemy is coming
    また後[あと]で | до встречи | see you later
    お名前[なまえ]は | как вас зовут? | your name?
    何歳[なんさい]ですか | сколько вам лет? | how old are you?
    どこから来[き]ましたか | откуда вы? | where are you from?
    ロシアから来[き]ました | я из России | I'm from Russia
    お会計[かいけい]お願[ねが]いします | счёт, пожалуйста | the bill, please
    カードで払[はら]えますか | можно оплатить картой? | can I pay by card?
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
    毎朝[まいあさ]六時[ろくじ]に起[お]きます | я встаю каждое утро в шесть | I get up at six every morning
    パンと牛乳[ぎゅうにゅう]を買[か]いました | я купил хлеб и молоко | I bought bread and milk
    姉[あね]は大阪[おおさか]に住[す]んでいます | старшая сестра живёт в Осаке | my older sister lives in Osaka
    冬[ふゆ]はよく雪[ゆき]が降[ふ]ります | зимой часто идёт снег | it often snows in winter
    子供[こども]たちは公園[こうえん]で遊[あそ]んでいます | дети играют в парке | the children are playing in the park
    日本語[にほんご]は難[むずか]しいけど面白[おもしろ]いです | японский трудный, но интересный | Japanese is hard but interesting
    敵[てき]の宇宙船[うちゅうせん]が近[ちか]づいています | вражеские корабли приближаются | enemy ships are approaching
    もっと速[はや]く打[う]ってください | печатай быстрее | please type faster
    正[ただ]しい文字[もじ]で燃料[ねんりょう]がもらえます | за верные буквы даётся топливо | correct letters give you fuel
    日曜日[にちようび]はおばあちゃんの家[いえ]で昼[ひる]ご飯[はん]を食[た]べます | в воскресенье мы обедаем у бабушки | on Sunday we have lunch at Grandma's
    お茶[ちゃ]をもう一杯[いっぱい]いかがですか | ещё чашку чая? | would you like another cup of tea?
    博物館[はくぶつかん]は九時[くじ]に開[ひら]きます | музей открывается в девять | the museum opens at nine
    鍵[かぎ]が見[み]つかりません | не могу найти ключи | I can't find my keys
    兄[あに]は病院[びょういん]で働[はたら]いています | старший брат работает в больнице | my older brother works at a hospital
    夏休[なつやす]みに山[やま]へ行[い]きます | на летних каникулах поеду в горы | I'll go to the mountains in the summer holidays
    昨日[きのう]は一日中[いちにちじゅう]雨[あめ]でした | вчера весь день шёл дождь | it rained all day yesterday
    今夜[こんや]は星[ほし]がきれいです | сегодня ночью красивые звёзды | the stars are beautiful tonight
    窓[まど]を開[あ]けてもいいですか | можно открыть окно? | may I open the window?
    傘[かさ]を家[いえ]に忘[わす]れました | я забыл зонт дома | I forgot my umbrella at home
    六時[ろくじ]に駅[えき]で会[あ]いましょう | встретимся в шесть на станции | let's meet at the station at six
    私[わたし]たちのチームが勝[か]ちました | наша команда победила | our team won
    ドアを閉[し]めてください | закройте дверь, пожалуйста | please close the door
    宇宙船[うちゅうせん]にはもっと燃料[ねんりょう]が必要[ひつよう]です | кораблю нужно больше топлива | the spaceship needs more fuel
    ボスが来[く]るから準備[じゅんび]して | идёт босс, готовься | the boss is coming, get ready
    東京[とうきょう]は大[おお]きい町[まち]です | Токио — большой город | Tokyo is a big city
    ひらがなとカタカナを練習[れんしゅう]します | я тренирую хирагану и катакану | I practise hiragana and katakana
    `,
  ],
});
