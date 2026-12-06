/* Polish word pack. Format: text | Russian | English. Polish letters are typed with AltGr. */
KI.registerWordPack({
  id: 'pl',
  lang: 'pl',
  name: 'Polski',
  layout: 'pl',
  trLangs: ['ru', 'en'],
  fold: {
    ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z',
    Ą: 'A', Ć: 'C', Ę: 'E', Ł: 'L', Ń: 'N', Ó: 'O', Ś: 'S', Ź: 'Z', Ż: 'Z',
  },
  tiers: [
    `
    dom | дом | house
    kot | кот | cat
    pies | собака | dog
    las | лес | forest
    woda | вода | water
    chleb | хлеб | bread
    ser | сыр | cheese
    sok | сок | juice
    ryba | рыба | fish
    noc | ночь | night
    dzień | день | day
    rok | год | year
    oko | глаз | eye
    ręka | рука | hand
    noga | нога | leg
    nos | нос | nose
    ucho | ухо | ear
    mama | мама | mum
    tata | папа | dad
    brat | брат | brother
    syn | сын | son
    lato | лето | summer
    zima | зима | winter
    śnieg | снег | snow
    morze | море | sea
    góra | гора | mountain
    rzeka | река | river
    ptak | птица | bird
    koń | лошадь | horse
    mysz | мышь | mouse
    sól | соль | salt
    tak | да | yes
    nie | нет | no
    mały | маленький | small
    duży | большой | big
    nowy | новый | new
    stary | старый | old
    niebo | небо | sky
    lód | лёд | ice
    wiatr | ветер | wind
    stół | стол | table
    okno | окно | window
    drzwi | дверь | door
    auto | машина | car
    mąż | муж | husband
    żona | жена | wife
    pięć | пять | five
    sześć | шесть | six
    jeż | ёж | hedgehog
    gęś | гусь | goose
    wąż | змея | snake
    żaba | лягушка | frog
    łódź | лодка | boat
    ćma | мотылёк | moth
    ja | я | I
    ty | ты | you
    on | он | he
    ona | она | she
    my | мы | we
    oni | они | they
    ale | но | but
    lub | или | or
    gdzie | где | where
    kto | кто | who
    co | что | what
    jak | как | how
    tu | здесь | here
    tam | там | there
    już | уже | already
    teraz | сейчас | now
    dziś | сегодня | today
    sen | сон | dream
    pole | поле | field
    park | парк | park
    plac | площадь | square
    most | мост | bridge
    port | порт | port
    sklep | магазин | shop
    bank | банк | bank
    kino | кино | cinema
    list | письмо | letter
    mapa | карта | map
    lampa | лампа | lamp
    kran | кран | tap
    but | ботинок | shoe
    pas | ремень | belt
    nóż | нож | knife
    ząb | зуб | tooth
    usta | рот | mouth
    szyja | шея | neck
    plecy | спина | back
    serce | сердце | heart
    krew | кровь | blood
    kość | кость | bone
    wilk | волк | wolf
    lis | лиса | fox
    miś | мишка | teddy bear
    kura | курица | hen
    krowa | корова | cow
    owca | овца | sheep
    koza | коза | goat
    mucha | муха | fly
    pająk | паук | spider
    sowa | сова | owl
    orzeł | орёл | eagle
    jajko | яйцо | egg
    masło | сливочное масло | butter
    mięso | мясо | meat
    zupa | суп | soup
    ryż | рис | rice
    piwo | пиво | beer
    wino | вино | wine
    miód | мёд | honey
    lot | полёт | flight
    cel | цель | target
    start | старт | launch
    raz | раз | once
    dwa | два | two
    trzy | три | three
    sto | сто | hundred
    zero | ноль | zero
    iść | идти | to go
    jeść | есть | to eat
    pić | пить | to drink
    spać | спать | to sleep
    mieć | иметь | to have
    być | быть | to be
    dać | дать | to give
    brać | брать | to take
    grać | играть | to play
    żyć | жить | to live
    myć | мыть | to wash
    zimny | холодный | cold
    ładny | красивый | pretty
    miły | милый | nice
    szary | серый | grey
    tani | дешёвый | cheap
    drogi | дорогой | expensive
    `,
    `
    mleko | молоко | milk
    głowa | голова | head
    jesień | осень | autumn
    wiosna | весна | spring
    deszcz | дождь | rain
    słońce | солнце | sun
    cukier | сахар | sugar
    jabłko | яблоко | apple
    dobry | хороший | good
    biały | белый | white
    czarny | чёрный | black
    zielony | зелёный | green
    żółty | жёлтый | yellow
    czerwony | красный | red
    gwiazda | звезда | star
    księżyc | луна | moon
    ogień | огонь | fire
    łóżko | кровать | bed
    krzesło | стул | chair
    pociąg | поезд | train
    paliwo | топливо | fuel
    rodzina | семья | family
    szkoła | школа | school
    obiad | обед | lunch
    kolacja | ужин | dinner
    wtorek | вторник | Tuesday
    środa | среда | Wednesday
    piątek | пятница | Friday
    sobota | суббота | Saturday
    pszczoła | пчела | bee
    źródło | источник | spring (water)
    miasto | город | city
    ulica | улица | street
    książka | книга | book
    kawa | кофе | coffee
    herbata | чай | tea
    szybko | быстро | fast
    wolno | медленно | slowly
    dzisiaj | сегодня | today
    jutro | завтра | tomorrow
    wczoraj | вчера | yesterday
    zawsze | всегда | always
    jeszcze | ещё | still
    czapka | шапка | cap
    kaczka | утка | duck
    makaron | макароны | pasta
    ogórek | огурец | cucumber
    rakieta | ракета | rocket
    cztery | четыре | four
    siedem | семь | seven
    osiem | восемь | eight
    dziewięć | девять | nine
    dziesięć | десять | ten
    lecieć | лететь | to fly
    ciepły | тёплый | warm
    gorący | горячий | hot
    różowy | розовый | pink
    niebieski | голубой; синий | blue
    brązowy | коричневый | brown
    fioletowy | фиолетовый | purple
    pomarańcza | апельсин | orange
    truskawka | клубника | strawberry
    ziemniak | картофель | potato
    kapusta | капуста | cabbage
    marchew | морковь | carrot
    pomidor | помидор | tomato
    czosnek | чеснок | garlic
    kiełbasa | колбаса | sausage
    pierogi | вареники | dumplings
    bigos | бигос | hunter's stew
    barszcz | борщ | beetroot soup
    ciasto | пирог; тесто | cake; dough
    lody | мороженое | ice cream
    cukierek | конфета | sweet
    łyżka | ложка | spoon
    widelec | вилка | fork
    talerz | тарелка | plate
    szklanka | стакан | glass
    kubek | кружка | mug
    butelka | бутылка | bottle
    ręcznik | полотенце | towel
    mydło | мыло | soap
    szafa | шкаф | wardrobe
    lustro | зеркало | mirror
    dywan | ковёр | carpet
    obraz | картина | painting
    zegar | часы | clock
    telefon | телефон | phone
    pieniądze | деньги | money
    kieszeń | карман | pocket
    portfel | кошелёк | wallet
    klucz | ключ | key
    zamek | замок | castle; lock
    ogród | сад | garden
    kwiat | цветок | flower
    drzewo | дерево | tree
    trawa | трава | grass
    liść | лист | leaf
    kamień | камень | stone
    piasek | песок | sand
    chmura | облако | cloud
    burza | гроза | storm
    tęcza | радуга | rainbow
    mgła | туман | fog
    wyspa | остров | island
    jezioro | озеро | lake
    styczeń | январь | January
    luty | февраль | February
    marzec | март | March
    kwiecień | апрель | April
    maj | май | May
    czerwiec | июнь | June
    lipiec | июль | July
    sierpień | август | August
    wrzesień | сентябрь | September
    listopad | ноябрь | November
    grudzień | декабрь | December
    kapitan | капитан | captain
    pilot | пилот | pilot
    wróg | враг | enemy
    bitwa | битва | battle
    tarcza | щит | shield
    strzał | выстрел | shot
    wybuch | взрыв | explosion
    planeta | планета | planet
    kometa | комета | comet
    prędkość | скорость | speed
    uwaga | внимание | attention
    szybki | быстрый | fast
    mądry | умный | wise
    głupi | глупый | silly
    wesoły | весёлый | cheerful
    smutny | грустный | sad
    zmęczony | усталый | tired
    głodny | голодный | hungry
    chory | больной | ill
    zdrowy | здоровый | healthy
    silny | сильный | strong
    słaby | слабый | weak
    czysty | чистый | clean
    brudny | грязный | dirty
    pusty | пустой | empty
    pełny | полный | full
    długi | длинный | long
    krótki | короткий | short
    wysoki | высокий | tall
    ciężki | тяжёлый | heavy
    lekki | лёгкий | light
    pisać | писать | to write
    czytać | читать | to read
    mówić | говорить | to speak
    słuchać | слушать | to listen
    patrzeć | смотреть | to look
    myśleć | думать | to think
    gotować | готовить | to cook
    tańczyć | танцевать | to dance
    śpiewać | петь | to sing
    pływać | плавать | to swim
    biegać | бегать | to run
    skakać | прыгать | to jump
    czekać | ждать | to wait
    szukać | искать | to look for
    znaleźć | найти | to find
    wygrać | выиграть | to win
    rower | велосипед | bicycle
    `,
    `
    dziękuję | спасибо | thank you
    przepraszam | извините | sorry
    proszę | пожалуйста | please
    klawiatura | клавиатура | keyboard
    komputer | компьютер | computer
    statek kosmiczny | космический корабль | spaceship
    przyjaciel | друг | friend
    nauczyciel | учитель | teacher
    lotnisko | аэропорт | airport
    dworzec | вокзал | railway station
    śniadanie | завтрак | breakfast
    poniedziałek | понедельник | Monday
    czwartek | четверг | Thursday
    niedziela | воскресенье | Sunday
    Polska | Польша | Poland
    Warszawa | Варшава | Warsaw
    Kraków | Краков | Kraków
    Wisła | Висла | Vistula
    Gdańsk | Гданьск | Gdańsk
    Łódź | Лодзь | Łódź
    chrząszcz | жук | beetle
    szczęście | счастье | happiness
    wiewiórka | белка | squirrel
    źdźbło | травинка | blade of grass
    gżegżółka | кукушка | cuckoo
    następny | следующий | next
    dziewczyna | девушка | girl
    pogoda | погода | weather
    październik | октябрь | October
    pracować | работать | to work
    kupować | покупать | to buy
    zrozumieć | понять | to understand
    odpoczywać | отдыхать | to rest
    podróżować | путешествовать | to travel
    samochód | автомобиль | car
    autobus | автобус | bus
    tramwaj | трамвай | tram
    samolot | самолёт | plane
    przystanek | остановка | stop
    skrzyżowanie | перекрёсток | crossroads
    apteka | аптека | pharmacy
    szpital | больница | hospital
    policja | полиция | police
    poczta | почта | post office
    biblioteka | библиотека | library
    uniwersytet | университет | university
    restauracja | ресторан | restaurant
    kawiarnia | кафе | café
    mieszkanie | квартира | flat
    łazienka | ванная | bathroom
    sypialnia | спальня | bedroom
    kuchnia | кухня | kitchen
    lodówka | холодильник | fridge
    pralka | стиральная машина | washing machine
    odkurzacz | пылесос | vacuum cleaner
    telewizor | телевизор | TV set
    okulary | очки | glasses
    parasol | зонт | umbrella
    walizka | чемодан | suitcase
    paszport | паспорт | passport
    bilet | билет | ticket
    wycieczka | экскурсия | trip
    wakacje | каникулы | holidays
    urodziny | день рождения | birthday
    Boże Narodzenie | Рождество | Christmas
    Wielkanoc | Пасха | Easter
    Poznań | Познань | Poznań
    Wrocław | Вроцлав | Wrocław
    Zakopane | Закопане | Zakopane
    Tatry | Татры | the Tatras
    Bałtyk | Балтика | the Baltic
    kosmonauta | космонавт | cosmonaut
    galaktyka | галактика | galaxy
    wszechświat | вселенная | universe
    satelita | спутник | satellite
    przestrzeń | пространство | space
    zwycięstwo | победа | victory
    niebezpieczeństwo | опасность | danger
    przyszłość | будущее | future
    wspomnienie | воспоминание | memory
    dżdżownica | дождевой червь | earthworm
    szczypiorek | зелёный лук | chives
    pszenica | пшеница | wheat
    angielski | английский | English
    rosyjski | русский | Russian
    węgierski | венгерский | Hungarian
    niemiecki | немецкий | German
    `,
    `
    Dzień dobry! | Добрый день! | Good morning!
    Dobry wieczór! | Добрый вечер! | Good evening!
    Dobranoc! | Спокойной ночи! | Good night!
    Do widzenia! | До свидания! | Goodbye!
    Cześć! | Привет! | Hi!
    Jak się masz? | Как дела? | How are you?
    Wszystko w porządku. | Всё в порядке. | Everything is fine.
    Nie rozumiem. | Я не понимаю. | I don't understand.
    Nie wiem. | Я не знаю. | I don't know.
    Ile to kosztuje? | Сколько это стоит? | How much is it?
    Gdzie jest dworzec? | Где вокзал? | Where is the station?
    Mam na imię Ola. | Меня зовут Оля. | My name is Ola.
    Smacznego! | Приятного аппетита! | Enjoy your meal!
    Na zdrowie! | Будь здоров! / За здоровье! | Cheers! / Bless you!
    Wszystkiego najlepszego! | Всего наилучшего! | All the best!
    Bardzo dziękuję! | Большое спасибо! | Thank you very much!
    Nie ma za co. | Не за что. | You're welcome.
    Mówisz po polsku? | Ты говоришь по-польски? | Do you speak Polish?
    Trochę. | Немного. | A little.
    Proszę mówić wolniej. | Говорите медленнее, пожалуйста. | Please speak more slowly.
    Jak masz na imię? | Как тебя зовут? | What's your name?
    Miło mi! | Очень приятно! | Nice to meet you!
    Skąd jesteś? | Откуда ты? | Where are you from?
    Jestem z Rosji. | Я из России. | I'm from Russia.
    Ile masz lat? | Сколько тебе лет? | How old are you?
    Co robisz? | Что ты делаешь? | What are you doing?
    Poproszę rachunek. | Счёт, пожалуйста. | The bill, please.
    Płacę kartą. | Я плачу картой. | I'm paying by card.
    Gdzie jest hotel? | Где гостиница? | Where is the hotel?
    Prosto, potem w lewo. | Прямо, потом налево. | Straight on, then left.
    Czy to daleko? | Это далеко? | Is it far?
    To niedaleko. | Это недалеко. | It's not far.
    Pomocy! | Помогите! | Help!
    Proszę wezwać lekarza! | Вызовите врача! | Please call a doctor!
    Boli mnie głowa. | У меня болит голова. | I have a headache.
    Nic nie szkodzi. | Ничего страшного. | Never mind.
    Oczywiście! | Конечно! | Of course!
    Może. | Может быть. | Maybe.
    Chwileczkę! | Минутку! | Just a moment!
    Zaraz wracam. | Сейчас вернусь. | I'll be right back.
    Powodzenia! | Удачи! | Good luck!
    Szczęśliwej podróży! | Счастливого пути! | Have a good trip!
    Wesołych Świąt! | Весёлых праздников! | Happy holidays!
    Szczęśliwego Nowego Roku! | С Новым годом! | Happy New Year!
    Gratulacje! | Поздравляю! | Congratulations!
    Kocham cię. | Я тебя люблю. | I love you.
    Tęsknię za tobą. | Я скучаю по тебе. | I miss you.
    Uwaga! | Внимание! | Watch out!
    Pośpiesz się! | Поторопись! | Hurry up!
    Ognia! | Огонь! | Fire!
    Cel namierzony! | Цель захвачена! | Target locked!
    Mało paliwa! | Мало топлива! | Low fuel!
    Pełna moc! | Полная мощность! | Full power!
    Do zobaczenia jutro! | До завтра! | See you tomorrow!
    Wszystko jasne. | Всё понятно. | All clear.
    Jestem głodny. | Я голоден. | I'm hungry.
    Jest zimno. | Холодно. | It's cold.
    Pada deszcz. | Идёт дождь. | It's raining.
    Która godzina? | Который час? | What time is it?
    `,
    `
    W Szczebrzeszynie chrząszcz brzmi w trzcinie. | В Щебжешине жук жужжит в тростнике. | In Szczebrzeszyn a beetle buzzes in the reeds.
    Uczę się języka polskiego. | Я учу польский язык. | I'm learning Polish.
    Dzisiaj jest piękna pogoda. | Сегодня прекрасная погода. | The weather is beautiful today.
    Kot śpi na łóżku. | Кот спит на кровати. | The cat is sleeping on the bed.
    Jutro jedziemy nad morze. | Завтра мы едем на море. | Tomorrow we're going to the seaside.
    Statek leci do gwiazd. | Корабль летит к звёздам. | The ship flies to the stars.
    Poproszę kawę z mlekiem. | Кофе с молоком, пожалуйста. | A coffee with milk, please.
    Gdzie jest najbliższy sklep? | Где ближайший магазин? | Where is the nearest shop?
    Lubię czytać książki wieczorem. | Я люблю читать книги вечером. | I like reading books in the evening.
    Pociąg odjeżdża o ósmej. | Поезд отправляется в восемь. | The train leaves at eight.
    Codziennie ćwiczę pół godziny. | Я каждый день тренируюсь полчаса. | I practise for half an hour every day.
    Wczoraj wieczorem długo czytałem. | Вчера вечером я долго читал. | Last night I read for a long time.
    Jutro rano wstaję wcześnie. | Завтра утром я встаю рано. | Tomorrow morning I'm getting up early.
    W sklepie kupiłem chleb i mleko. | В магазине я купил хлеб и молоко. | I bought bread and milk at the shop.
    Moja siostra mieszka w Krakowie. | Моя сестра живёт в Кракове. | My sister lives in Kraków.
    To miasto jest bardzo piękne. | Этот город очень красивый. | This city is very beautiful.
    Latem jeździmy nad Bałtyk. | Летом мы ездим на Балтику. | In summer we go to the Baltic.
    Zimą często pada śnieg. | Зимой часто идёт снег. | It often snows in winter.
    Dzieci grają w piłkę w parku. | Дети играют в мяч в парке. | The children are playing ball in the park.
    Poproszę bilet do Gdańska. | Билет до Гданьска, пожалуйста. | A ticket to Gdańsk, please.
    Który autobus jedzie na dworzec? | Какой автобус идёт на вокзал? | Which bus goes to the station?
    Przepraszam, czy mówi pan po angielsku? | Извините, вы говорите по-английски? | Excuse me, do you speak English?
    Język polski jest trudny, ale ciekawy. | Польский язык трудный, но интересный. | Polish is difficult but interesting.
    Wrogie statki się zbliżają. | Вражеские корабли приближаются. | Enemy ships are approaching.
    Kapitan wydał nowy rozkaz. | Капитан отдал новый приказ. | The captain gave a new order.
    Tarcza statku jeszcze działa. | Щит корабля ещё работает. | The ship's shield still works.
    Pisz szybko, bo kończy się paliwo! | Печатай быстро, топливо заканчивается! | Type fast, the fuel is running out!
    Każda poprawna litera daje paliwo. | Каждая правильная буква даёт топливо. | Every correct letter gives fuel.
    Gwiazdy jasno świecą na niebie. | Звёзды ярко сияют в небе. | The stars shine brightly in the sky.
    Wisła jest najdłuższą rzeką w Polsce. | Висла — самая длинная река Польши. | The Vistula is the longest river in Poland.
    W niedzielę jemy obiad u babci. | В воскресенье мы обедаем у бабушки. | On Sunday we have lunch at Grandma's.
    Babcia gotuje bardzo dobrą zupę. | Бабушка варит очень вкусный суп. | Grandma makes very good soup.
    W piątek wieczorem idziemy do kina. | В пятницу вечером мы идём в кино. | On Friday evening we're going to the cinema.
    Chcesz jeszcze trochę herbaty? | Хочешь ещё немного чаю? | Would you like a little more tea?
    Sklepy są zamknięte w niedzielę. | Магазины закрыты в воскресенье. | The shops are closed on Sunday.
    O której otwierają muzeum? | Во сколько открывается музей? | What time does the museum open?
    Mój przyjaciel dobrze mówi po polsku. | Мой друг хорошо говорит по-польски. | My friend speaks Polish well.
    W przyszłym roku pojadę do Polski. | В следующем году я поеду в Польшу. | Next year I'll go to Poland.
    W górach jest świeże powietrze. | В горах свежий воздух. | The air in the mountains is fresh.
    Nie mogę znaleźć klucza. | Не могу найти ключ. | I can't find the key.
    Stół z powyłamywanymi nogami. | Стол с выломанными ножками. | A table with broken-off legs.
    `,
  ],
});
