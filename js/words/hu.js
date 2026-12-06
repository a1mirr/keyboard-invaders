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
    én | я | I
    te | ты | you
    ő | он; она | he; she
    mi | мы | we
    ti | вы | you (plural)
    ők | они | they
    és | и | and
    de | но | but
    vagy | или | or
    csak | только | only
    már | уже | already
    hol | где | where
    ki | кто | who
    mit | что | what
    hogy | как; что | how; that
    hány | сколько | how many
    kevés | мало | few
    lent | внизу | below
    fent | наверху | above
    bent | внутри | inside
    kint | снаружи | outside
    jobb | правый; лучше | right; better
    bal | левый | left
    űr | космос | space
    bab | фасоль | beans
    dió | орех | walnut
    méz | мёд | honey
    rizs | рис | rice
    tál | миска | bowl
    villa | вилка | fork
    kanál | ложка | spoon
    pohár | стакан | glass
    torta | торт | cake
    répa | морковь | carrot
    gomba | гриб | mushroom
    fal | стена | wall
    tető | крыша | roof
    kapu | ворота | gate
    tér | площадь | square
    rét | луг | meadow
    part | берег | shore
    domb | холм | hill
    völgy | долина | valley
    föld | земля | earth
    zaj | шум | noise
    csend | тишина | silence
    fény | свет | light
    szín | цвет | colour
    hang | звук; голос | sound; voice
    íz | вкус | taste
    szag | запах | smell
    doboz | коробка | box
    kulcs | ключ | key
    zár | замок; закрывает | lock; closes
    lámpa | лампа | lamp
    pad | скамейка | bench
    zsák | мешок | sack
    kalap | шляпа | hat
    sapka | шапка | cap
    öv | ремень | belt
    zokni | носки | socks
    haj | волосы | hair
    fog | зуб; держит | tooth; holds
    has | живот | belly
    hát | спина | back
    váll | плечо | shoulder
    ujj | палец | finger
    szív | сердце | heart
    vér | кровь | blood
    bőr | кожа | skin
    csont | кость | bone
    gyár | завод | factory
    nulla | ноль | zero
    mély | глубокий | deep
    magas | высокий | tall
    rövid | короткий | short
    tiszta | чистый | clean
    üres | пустой | empty
    tele | полный | full
    erős | сильный | strong
    okos | умный | clever
    buta | глупый | silly
    vidám | весёлый | cheerful
    bátor | смелый | brave
    vesz | берёт; покупает | takes; buys
    kér | просит | asks for
    hall | слышит | hears
    él | живёт | lives
    ül | сидит | sits
    áll | стоит | stands
    sír | плачет | cries
    fáj | болит | hurts
    kap | получает | gets
    hoz | приносит | brings
    visz | несёт | carries
    tesz | кладёт | puts
    mos | моет | washes
    nyit | открывает | opens
    dob | бросает | throws
    húz | тянет | pulls
    tol | толкает | pushes
    lő | стреляет | shoots
    lép | шагает | steps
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
    tányér | тарелка | plate
    sziget | остров | island
    árnyék | тень | shadow
    uborka | огурец | cucumber
    eper | клубника | strawberry
    málna | малина | raspberry
    barack | персик; абрикос | peach; apricot
    sütemény | пирожное | pastry
    gulyás | гуляш | goulash
    lángos | лангош | langos
    pörkölt | пёркёльт (рагу) | stew
    kolbász | колбаса | sausage
    szalonna | сало | bacon
    olaj | растительное масло | oil
    bors | чёрный перец | black pepper
    liszt | мука | flour
    tészta | тесто; макароны | dough; pasta
    hosszú | длинный | long
    széles | широкий | wide
    keskeny | узкий | narrow
    piszkos | грязный | dirty
    gyenge | слабый | weak
    szomorú | грустный | sad
    boldog | счастливый | happy
    fáradt | усталый | tired
    éhes | голодный | hungry
    szomjas | испытывающий жажду | thirsty
    beteg | больной | ill
    mikor | когда | when
    miért | почему | why
    hogyan | как | how
    mennyi | сколько | how much
    hirtelen | вдруг | suddenly
    gyorsan | быстро | quickly
    lassan | медленно | slowly
    ugrik | прыгает | jumps
    fizet | платит | pays
    vásárol | покупает | shops
    takarít | убирает | cleans
    segít | помогает | helps
    gondol | думает | thinks
    érez | чувствует | feels
    felel | отвечает | answers
    kérdez | спрашивает | asks
    mond | говорит | says
    ismer | знает (кого-то) | knows (someone)
    keres | ищет | searches
    talál | находит | finds
    nyer | выигрывает | wins
    veszít | проигрывает | loses
    indul | отправляется | departs
    érkezik | прибывает | arrives
    utazik | путешествует | travels
    táncol | танцует | dances
    énekel | поёт | sings
    rajzol | рисует | draws
    épít | строит | builds
    január | январь | January
    február | февраль | February
    március | март | March
    április | апрель | April
    május | май | May
    június | июнь | June
    július | июль | July
    október | октябрь | October
    november | ноябрь | November
    december | декабрь | December
    tizenegy | одиннадцать | eleven
    harminc | тридцать | thirty
    negyven | сорок | forty
    ötven | пятьдесят | fifty
    hatvan | шестьдесят | sixty
    hetven | семьдесят | seventy
    nyolcvan | восемьдесят | eighty
    kilencven | девяносто | ninety
    állat | животное | animal
    egér | мышь | mouse
    medve | медведь | bear
    farkas | волк | wolf
    róka | лиса | fox
    nyúl | кролик; заяц | rabbit; hare
    tehén | корова | cow
    disznó | свинья | pig
    kecske | коза | goat
    bárány | ягнёнок | lamb
    csirke | курица | chicken
    kacsa | утка | duck
    béka | лягушка | frog
    kígyó | змея | snake
    pók | паук | spider
    méh | пчела | bee
    lepke | бабочка | butterfly
    hangya | муравей | ant
    elefánt | слон | elephant
    majom | обезьяна | monkey
    zsiráf | жираф | giraffe
    tigris | тигр | tiger
    meteor | метеор | meteor
    lézer | лазер | laser
    radar | радар | radar
    kapitány | капитан | captain
    pilóta | пилот | pilot
    csata | битва | battle
    lövés | выстрел | shot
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
    paradicsom | помидор | tomato
    cseresznye | черешня | cherry
    palacsinta | блинчик | pancake
    egészséges | здоровый | healthy
    augusztus | август | August
    szeptember | сентябрь | September
    oroszlán | лев | lion
    támadás | атака | attack
    robbanás | взрыв | explosion
    sebesség | скорость | speed
    csendben | тихо | quietly
    gyakorlat | упражнение | exercise
    szótár | словарь | dictionary
    mondat | предложение | sentence
    kiejtés | произношение | pronunciation
    helyesírás | орфография | spelling
    tolmács | устный переводчик | interpreter
    fordító | переводчик | translator
    utazás | путешествие | journey
    nyaralás | отпуск; каникулы | holiday
    bőrönd | чемодан | suitcase
    útlevél | паспорт | passport
    megálló | остановка | stop
    közlekedés | транспорт | transport
    autópálya | автомагистраль | motorway
    parkoló | парковка | car park
    benzinkút | заправка | petrol station
    gyógyszertár | аптека | pharmacy
    postahivatal | почта | post office
    rendőrség | полиция | police
    tűzoltó | пожарный | firefighter
    mentőautó | скорая помощь | ambulance
    szemüveg | очки | glasses
    fogkefe | зубная щётка | toothbrush
    törölköző | полотенце | towel
    mosógép | стиральная машина | washing machine
    porszívó | пылесос | vacuum cleaner
    kanapé | диван | sofa
    könyvespolc | книжная полка | bookshelf
    íróasztal | письменный стол | desk
    nappali | гостиная | living room
    előszoba | прихожая | hallway
    erkély | балкон | balcony
    lépcső | лестница | stairs
    felvonó | лифт | lift
    Debrecen | Дебрецен | Debrecen
    Szeged | Сегед | Szeged
    Pécs | Печ | Pécs
    Győr | Дьёр | Győr
    Eger | Эгер | Eger
    Tisza | Тиса | Tisza
    Hortobágy | Хортобадь | Hortobágy
    magyar | венгерский | Hungarian
    orosz | русский | Russian
    angol | английский | English
    német | немецкий | German
    francia | французский | French
    lengyel | польский | Polish
    csillagászat | астрономия | astronomy
    világűr | космическое пространство | outer space
    űrállomás | космическая станция | space station
    űrhajós | космонавт | astronaut
    naprendszer | Солнечная система | solar system
    műhold | спутник | satellite
    Föld | Земля | Earth
    Mars | Марс | Mars
    holdfény | лунный свет | moonlight
    napfelkelte | восход солнца | sunrise
    naplemente | закат | sunset
    szivárvány | радуга | rainbow
    villámlás | молния | lightning
    mennydörgés | гром | thunder
    hóember | снеговик | snowman
    karácsony | Рождество | Christmas
    húsvét | Пасха | Easter
    szilveszter | канун Нового года | New Year's Eve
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
    Tűz! | Огонь! | Fire!
    Hogy hívnak? | Как тебя зовут? | What's your name?
    Örvendek! | Очень приятно! | Pleased to meet you!
    Oroszországból jövök. | Я из России. | I'm from Russia.
    Hány éves vagy? | Сколько тебе лет? | How old are you?
    Huszonöt éves vagyok. | Мне двадцать пять лет. | I'm twenty-five.
    Mit csinálsz? | Что ты делаешь? | What are you doing?
    Mit kérsz? | Что тебе дать? | What would you like?
    Kérek egy sört. | Пиво, пожалуйста. | A beer, please.
    A számlát, kérem. | Счёт, пожалуйста. | The bill, please.
    Fizetni szeretnék. | Я хотел бы расплатиться. | I'd like to pay.
    Kártyával fizetek. | Я заплачу картой. | I'll pay by card.
    Hol van a szálloda? | Где гостиница? | Where is the hotel?
    Merre van a központ? | В какой стороне центр? | Which way is the centre?
    Balra, aztán jobbra. | Налево, потом направо. | Left, then right.
    Egyenesen előre. | Прямо вперёд. | Straight ahead.
    Messze van? | Это далеко? | Is it far?
    Nincs messze. | Недалеко. | It's not far.
    Segítség! | Помогите! | Help!
    Hívjon orvost! | Вызовите врача! | Call a doctor!
    Rosszul vagyok. | Мне плохо. | I feel unwell.
    Fáj a fejem. | У меня болит голова. | I have a headache.
    Nem baj. | Ничего страшного. | Never mind.
    Semmi gond. | Никаких проблем. | No worries.
    Persze! | Конечно! | Of course!
    Talán. | Может быть. | Maybe.
    Egy pillanat! | Минутку! | Just a moment!
    Mindjárt jövök. | Сейчас приду. | I'll be right back.
    Sok szerencsét! | Удачи! | Good luck!
    Jó utat! | Счастливого пути! | Have a good trip!
    Jó szórakozást! | Хорошо повеселиться! | Have fun!
    Jobbulást! | Выздоравливай! | Get well soon!
    Boldog új évet! | С Новым годом! | Happy New Year!
    Kellemes ünnepeket! | Хороших праздников! | Happy holidays!
    Gratulálok! | Поздравляю! | Congratulations!
    Nagyon jó! | Очень хорошо! | Very good!
    Ez nagyon szép. | Это очень красиво. | This is very beautiful.
    Szeretlek. | Я тебя люблю. | I love you.
    Hiányzol. | Я скучаю по тебе. | I miss you.
    Hol a kulcs? | Где ключ? | Where's the key?
    Nyitva van? | Открыто? | Is it open?
    Zárva van. | Закрыто. | It's closed.
    Késik a vonat. | Поезд опаздывает. | The train is late.
    Siess! | Поторопись! | Hurry up!
    Vigyázz! | Осторожно! | Watch out!
    Célpont bemérve! | Цель захвачена! | Target locked!
    Teljes sebességgel előre! | Полный вперёд! | Full speed ahead!
    Kevés az üzemanyag! | Мало топлива! | Fuel is low!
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
    Minden nap fél órát gyakorolok. | Я тренируюсь по полчаса каждый день. | I practise for half an hour every day.
    A vonat tíz perc múlva indul. | Поезд отправляется через десять минут. | The train leaves in ten minutes.
    Tegnap este sokáig olvastam. | Вчера вечером я долго читал. | Last night I read for a long time.
    Holnap reggel korán kelek. | Завтра утром я рано встаю. | Tomorrow morning I'm getting up early.
    A boltban kenyeret és tejet vettem. | В магазине я купил хлеб и молоко. | I bought bread and milk at the shop.
    A testvérem Debrecenben lakik. | Мой брат живёт в Дебрецене. | My brother lives in Debrecen.
    Ez a város nagyon szép és tiszta. | Этот город очень красивый и чистый. | This city is very beautiful and clean.
    A kávé túl forró, várok egy kicsit. | Кофе слишком горячий, я немного подожду. | The coffee is too hot, I'll wait a bit.
    Nyáron a Balatonon nyaralunk. | Летом мы отдыхаем на Балатоне. | In summer we holiday at Lake Balaton.
    Télen sokszor esik a hó. | Зимой часто идёт снег. | It often snows in winter.
    A gyerekek a parkban fociznak. | Дети играют в футбол в парке. | The children are playing football in the park.
    Szeretnék egy jegyet Bécsbe. | Я бы хотел билет до Вены. | I'd like a ticket to Vienna.
    Melyik busz megy a pályaudvarra? | Какой автобус идёт на вокзал? | Which bus goes to the railway station?
    Elnézést, beszél ön angolul? | Простите, вы говорите по-английски? | Excuse me, do you speak English?
    Magyarul még csak keveset értek. | По-венгерски я пока понимаю немного. | I only understand a little Hungarian so far.
    A magyar nyelv nehéz, de érdekes. | Венгерский язык трудный, но интересный. | Hungarian is difficult but interesting.
    Az ellenség hajói közelednek. | Вражеские корабли приближаются. | Enemy ships are approaching.
    A kapitány új parancsot adott. | Капитан отдал новый приказ. | The captain gave a new order.
    Az űrhajó pajzsa még működik. | Щит корабля ещё работает. | The ship's shield still works.
    Gépelj gyorsan, mert fogy az üzemanyag! | Печатай быстро, топливо заканчивается! | Type fast, the fuel is running out!
    Minden helyes betű üzemanyagot ad. | Каждая правильная буква даёт топливо. | Every correct letter gives fuel.
    A csillagok fényesen ragyognak az égen. | Звёзды ярко сияют в небе. | The stars shine brightly in the sky.
    A Duna Európa második leghosszabb folyója. | Дунай — вторая по длине река Европы. | The Danube is Europe's second-longest river.
    Budapest a Duna két partján fekszik. | Будапешт лежит на обоих берегах Дуная. | Budapest lies on both banks of the Danube.
    A Parlament épülete nagyon híres. | Здание парламента очень знаменито. | The Parliament building is very famous.
    Vasárnap a nagymamámnál ebédelünk. | В воскресенье мы обедаем у бабушки. | On Sunday we have lunch at my grandmother's.
    A nagymamám nagyon finom levest főz. | Моя бабушка варит очень вкусный суп. | My grandmother makes very tasty soup.
    Este a család együtt vacsorázik. | Вечером семья ужинает вместе. | In the evening the family has dinner together.
    Péntek este moziba megyünk. | В пятницу вечером мы идём в кино. | On Friday evening we're going to the cinema.
    Kérsz még egy kis teát? | Хочешь ещё немного чаю? | Would you like a little more tea?
    Köszönöm, már nem kérek. | Спасибо, больше не хочу. | Thank you, no more for me.
    A boltok vasárnap zárva vannak. | По воскресеньям магазины закрыты. | The shops are closed on Sundays.
    Mikor nyit ki a múzeum? | Когда открывается музей? | When does the museum open?
    A múzeum kilenc órakor nyit. | Музей открывается в девять. | The museum opens at nine.
    Az utcán sok ember sétál. | По улице гуляет много людей. | Many people are walking in the street.
    A barátom jól beszél magyarul. | Мой друг хорошо говорит по-венгерски. | My friend speaks Hungarian well.
    Jövőre Magyarországra utazom. | В следующем году я поеду в Венгрию. | Next year I'm travelling to Hungary.
    A hegyekben friss a levegő. | В горах свежий воздух. | The air is fresh in the mountains.
    Ma délután esni fog az eső. | Сегодня днём пойдёт дождь. | It will rain this afternoon.
    Nem találom a kulcsomat. | Я не могу найти свой ключ. | I can't find my key.
    `,
  ],
});
