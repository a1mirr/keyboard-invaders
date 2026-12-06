/* Hungarian word pack.
 * Format: text | Russian | English. Tiers go from easy to hard; the game mixes
 * tiers by level (see TIER_WEIGHTS in js/typing.js).
 */
KI.registerWordPack({
  id: 'hu',
  lang: 'hu',
  name: 'Magyar',
  layout: 'hu',
  trLangs: ['ru', 'en'],
  // Used by the "accept letters without accents" option.
  fold: {
    á: 'a', é: 'e', í: 'i', ó: 'o', ö: 'o', ő: 'o', ú: 'u', ü: 'u', ű: 'u',
    Á: 'A', É: 'E', Í: 'I', Ó: 'O', Ö: 'O', Ő: 'O', Ú: 'U', Ü: 'U', Ű: 'U',
  },
  tiers: [
    // ---- Tier 1: short everyday words
    `
    ház | дом | house
    víz | вода | water
    tej | молоко | milk
    kéz | рука | hand
    láb | нога | leg
    fej | голова | head
    szem | глаз | eye
    száj | рот | mouth
    fül | ухо | ear
    orr | нос | nose
    nap | солнце; день | sun; day
    hold | луна | moon
    ég | небо | sky
    fa | дерево | tree
    kő | камень | stone
    só | соль | salt
    bor | вино | wine
    sör | пиво | beer
    hal | рыба | fish
    ló | лошадь | horse
    út | дорога | road
    tó | озеро | lake
    hó | снег | snow
    tűz | огонь | fire
    jég | лёд | ice
    szél | ветер | wind
    eső | дождь | rain
    jó | хороший | good
    kis | маленький | small
    nagy | большой | big
    új | новый | new
    igen | да | yes
    nem | нет | no
    ma | сегодня | today
    még | ещё | still
    itt | здесь | here
    ott | там | there
    egy | один | one
    két | два | two
    öt | пять | five
    hat | шесть | six
    hét | семь; неделя | seven; week
    tíz | десять | ten
    év | год | year
    óra | час; часы | hour; clock
    perc | минута | minute
    szó | слово | word
    kép | картина | picture
    alma | яблоко | apple
    sajt | сыр | cheese
    hús | мясо | meat
    tea | чай | tea
    kávé | кофе | coffee
    ágy | кровать | bed
    szék | стул | chair
    ajtó | дверь | door
    busz | автобус | bus
    autó | машина | car
    dal | песня | song
    zene | музыка | music
    pénz | деньги | money
    bolt | магазин | shop
    sok | много | many
    szép | красивый | beautiful
    lány | девушка | girl
    fiú | мальчик | boy
    apa | папа | dad
    anya | мама | mum
    név | имя | name
    nő | женщина | woman
    toll | ручка | pen
    kés | нож | knife
    híd | мост | bridge
    vár | замок; ждёт | castle; waits
    erdő | лес | forest
    cipő | обувь | shoes
    kert | сад | garden
    falu | деревня | village
    este | вечер | evening
    nyár | лето | summer
    ősz | осень | autumn
    tél | зима | winter
    kék | синий | blue
    vaj | сливочное масло | butter
    megy | идёт | goes
    jön | приходит | comes
    lát | видит | sees
    tud | знает; умеет | knows; can
    ad | даёт | gives
    fut | бежит | runs
    ír | пишет | writes
    főz | готовит | cooks
    `,

    // ---- Tier 2: medium words
    `
    kutya | собака | dog
    macska | кошка | cat
    kenyér | хлеб | bread
    leves | суп | soup
    vonat | поезд | train
    asztal | стол | table
    ablak | окно | window
    város | город | city
    iskola | школа | school
    barát | друг | friend
    család | семья | family
    reggel | утро | morning
    éjszaka | ночь | night
    tavasz | весна | spring
    hétfő | понедельник | Monday
    kedd | вторник | Tuesday
    szerda | среда | Wednesday
    péntek | пятница | Friday
    szombat | суббота | Saturday
    piros | красный | red
    zöld | зелёный | green
    sárga | жёлтый | yellow
    fehér | белый | white
    fekete | чёрный | black
    barna | коричневый | brown
    szürke | серый | grey
    narancs | апельсин | orange
    körte | груша | pear
    szőlő | виноград | grapes
    banán | банан | banana
    citrom | лимон | lemon
    paprika | перец | pepper
    hagyma | лук | onion
    krumpli | картошка | potato
    tojás | яйцо | egg
    cukor | сахар | sugar
    ebéd | обед | lunch
    vacsora | ужин | dinner
    reggeli | завтрак | breakfast
    konyha | кухня | kitchen
    szoba | комната | room
    lakás | квартира | flat
    utca | улица | street
    folyó | река | river
    tenger | море | sea
    hegy | гора | mountain
    felhő | облако | cloud
    csillag | звезда | star
    virág | цветок | flower
    madár | птица | bird
    ember | человек | person
    férfi | мужчина | man
    gyerek | ребёнок | child
    orvos | врач | doctor
    tanár | учитель | teacher
    diák | ученик | student
    munka | работа | work
    könyv | книга | book
    levél | письмо; лист | letter; leaf
    újság | газета | newspaper
    telefon | телефон | phone
    kérem | прошу; пожалуйста | please
    szia | привет | hi
    helló | привет | hello
    kicsi | маленький | little
    nagyon | очень | very
    mindig | всегда | always
    soha | никогда | never
    holnap | завтра | tomorrow
    tegnap | вчера | yesterday
    most | сейчас | now
    később | позже | later
    korán | рано | early
    gyors | быстрый | fast
    lassú | медленный | slow
    meleg | тёплый | warm
    hideg | холодный | cold
    édes | сладкий | sweet
    drága | дорогой | expensive
    olcsó | дешёвый | cheap
    könnyű | лёгкий | easy
    nehéz | трудный | difficult
    három | три | three
    négy | четыре | four
    nyolc | восемь | eight
    kilenc | девять | nine
    húsz | двадцать | twenty
    száz | сто | hundred
    ezer | тысяча | thousand
    űrhajó | космический корабль | spaceship
    bolygó | планета | planet
    rakéta | ракета | rocket
    pajzs | щит | shield
    eszik | ест | eats
    iszik | пьёт | drinks
    alszik | спит | sleeps
    olvas | читает | reads
    beszél | говорит | speaks
    tanul | учится | learns
    szeret | любит | loves
    akar | хочет | wants
    úszik | плавает | swims
    repül | летит | flies
    játszik | играет | plays
    nevet | смеётся | laughs
    kabát | пальто | coat
    nadrág | брюки | trousers
    szoknya | юбка | skirt
    főnök | начальник | boss
    fontos | важный | important
    `,

    // ---- Tier 3: longer words, capitals
    `
    köszönöm | спасибо | thank you
    szívesen | пожалуйста (не за что) | you're welcome
    vasárnap | воскресенье | Sunday
    csütörtök | четверг | Thursday
    dolgozik | работает | works
    étterem | ресторан | restaurant
    egyetem | университет | university
    szálloda | гостиница | hotel
    pályaudvar | вокзал | railway station
    repülőtér | аэропорт | airport
    villamos | трамвай | tram
    kerékpár | велосипед | bicycle
    számítógép | компьютер | computer
    billentyűzet | клавиатура | keyboard
    gyümölcs | фрукты | fruit
    zöldség | овощи | vegetables
    születésnap | день рождения | birthday
    barátság | дружба | friendship
    szerelem | любовь | love
    egészség | здоровье | health
    szabadság | свобода; отпуск | freedom; holiday
    boldogság | счастье | happiness
    nyelvtan | грамматика | grammar
    magyarul | по-венгерски | in Hungarian
    oroszul | по-русски | in Russian
    angolul | по-английски | in English
    ellenség | враг | enemy
    üzemanyag | топливо | fuel
    győzelem | победа | victory
    Magyarország | Венгрия | Hungary
    Budapest | Будапешт | Budapest
    Duna | Дунай | Danube
    Balaton | Балатон | Lake Balaton
    gyönyörű | прекрасный | gorgeous
    különböző | разный | different
    tökéletes | идеальный | perfect
    érdekes | интересный | interesting
    hűtőszekrény | холодильник | fridge
    fürdőszoba | ванная | bathroom
    hálószoba | спальня | bedroom
    nagymama | бабушка | grandmother
    nagypapa | дедушка | grandfather
    testvér | брат или сестра | sibling
    szomszéd | сосед | neighbour
    kolléga | коллега | colleague
    időjárás | погода | weather
    esernyő | зонт | umbrella
    napszemüveg | солнечные очки | sunglasses
    délután | после обеда | afternoon
    csillagos ég | звёздное небо | starry sky
    `,

    // ---- Tier 4: short phrases
    `
    Jó reggelt! | Доброе утро! | Good morning!
    Jó napot! | Добрый день! | Good day!
    Jó estét! | Добрый вечер! | Good evening!
    Jó éjszakát! | Спокойной ночи! | Good night!
    Viszontlátásra! | До свидания! | Goodbye!
    Szia! | Привет! | Hi!
    Hogy vagy? | Как дела? | How are you?
    Jól vagyok. | У меня всё хорошо. | I'm fine.
    Köszönöm szépen! | Большое спасибо! | Thank you very much!
    Nagyon szívesen. | Не за что. | You're very welcome.
    Bocsánat! | Извините! | Sorry!
    Elnézést! | Простите! | Excuse me!
    Nem tudom. | Я не знаю. | I don't know.
    Nem értem. | Я не понимаю. | I don't understand.
    Értem. | Понятно. | I see.
    Igen, persze. | Да, конечно. | Yes, of course.
    Egy kávét kérek. | Один кофе, пожалуйста. | A coffee, please.
    Mennyibe kerül? | Сколько стоит? | How much is it?
    Hol van a mosdó? | Где туалет? | Where is the restroom?
    Hány óra van? | Который час? | What time is it?
    Mennyi az idő? | Сколько времени? | What's the time?
    Mi a neved? | Как тебя зовут? | What's your name?
    A nevem Anna. | Меня зовут Анна. | My name is Anna.
    Honnan jöttél? | Откуда ты? | Where are you from?
    Magyarul tanulok. | Я учу венгерский. | I'm learning Hungarian.
    Beszélsz angolul? | Ты говоришь по-английски? | Do you speak English?
    Egy kicsit. | Немного. | A little.
    Lassabban, kérem. | Помедленнее, пожалуйста. | More slowly, please.
    Szép idő van. | Хорошая погода. | The weather is nice.
    Esik az eső. | Идёт дождь. | It's raining.
    Hideg van. | Холодно. | It's cold.
    Meleg van. | Тепло. | It's warm.
    Éhes vagyok. | Я голоден. | I'm hungry.
    Szomjas vagyok. | Я хочу пить. | I'm thirsty.
    Fáradt vagyok. | Я устал. | I'm tired.
    Egészségedre! | Будь здоров! | Cheers! / Bless you!
    Jó étvágyat! | Приятного аппетита! | Enjoy your meal!
    Boldog születésnapot! | С днём рождения! | Happy birthday!
    Minden rendben. | Всё в порядке. | Everything is fine.
    Hol laksz? | Где ты живёшь? | Where do you live?
    Budapesten lakom. | Я живу в Будапеште. | I live in Budapest.
    Itt vagyok. | Я здесь. | I'm here.
    Gyere ide! | Иди сюда! | Come here!
    Várj egy kicsit! | Подожди немного! | Wait a moment!
    Nagyon finom. | Очень вкусно. | It's delicious.
    Kérek egy jegyet. | Один билет, пожалуйста. | One ticket, please.
    Indulás! | Поехали! | Let's go!
    `,

    // ---- Tier 5: sentences
    `
    Örülök, hogy megismertelek. | Рад с тобой познакомиться. | Nice to meet you.
    Hol van a pályaudvar? | Где вокзал? | Where is the railway station?
    A kávé nagyon finom. | Кофе очень вкусный. | The coffee is very good.
    Holnap moziba megyünk. | Завтра мы идём в кино. | Tomorrow we're going to the cinema.
    Szeretem a magyar zenét. | Я люблю венгерскую музыку. | I love Hungarian music.
    Minden reggel teát iszom. | Каждое утро я пью чай. | I drink tea every morning.
    A macska az ágyon alszik. | Кошка спит на кровати. | The cat is sleeping on the bed.
    Ma nagyon szép idő van. | Сегодня очень хорошая погода. | The weather is very nice today.
    Nem beszélek jól magyarul. | Я плохо говорю по-венгерски. | I don't speak Hungarian well.
    Kérem, ismételje meg! | Пожалуйста, повторите! | Please say that again!
    Mikor indul a vonat? | Когда отправляется поезд? | When does the train leave?
    A villamos a híd mellett áll meg. | Трамвай останавливается у моста. | The tram stops by the bridge.
    Az űrhajó a csillagok felé repül. | Корабль летит к звёздам. | The spaceship flies toward the stars.
    Kérek egy pohár vizet. | Стакан воды, пожалуйста. | A glass of water, please.
    Ez a könyv nagyon érdekes. | Эта книга очень интересная. | This book is very interesting.
    Szombaton a Balatonra megyünk. | В субботу мы едем на Балатон. | On Saturday we're going to Lake Balaton.
    A Duna Budapesten folyik keresztül. | Дунай протекает через Будапешт. | The Danube flows through Budapest.
    Hétvégén sokat pihenek. | На выходных я много отдыхаю. | I rest a lot at the weekend.
    Gyakorolni kell minden nap. | Нужно тренироваться каждый день. | You have to practise every day.
    A gyerekek a kertben játszanak. | Дети играют в саду. | The children are playing in the garden.
    Az ebéd tizenkét órakor lesz. | Обед будет в двенадцать. | Lunch will be at twelve.
    Holnap is jössz? | Ты и завтра придёшь? | Are you coming tomorrow too?
    Köszönöm a segítséget! | Спасибо за помощь! | Thanks for the help!
    Elnézést, hol van a metró? | Простите, где метро? | Excuse me, where is the metro?
    Ez a leves túl sós. | Этот суп слишком солёный. | This soup is too salty.
    Szeretnék egy asztalt két főre. | Я бы хотел столик на двоих. | I'd like a table for two.
    `,
  ],
});
