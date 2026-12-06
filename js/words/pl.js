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
    `,
  ],
});
