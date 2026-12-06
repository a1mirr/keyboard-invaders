/* Italian word pack. Format: text | Russian | English. Accented vowels have their own keys (é = Shift + è). */
KI.registerWordPack({
  id: 'it',
  lang: 'it',
  name: 'Italiano',
  layout: 'it',
  trLangs: ['ru', 'en'],
  fold: { à: 'a', è: 'e', é: 'e', ì: 'i', ò: 'o', ù: 'u' },
  tiers: [
    `
    casa | дом | house
    cane | собака | dog
    gatto | кот | cat
    acqua | вода | water
    pane | хлеб | bread
    latte | молоко | milk
    caffè | кофе | coffee
    tè | чай | tea
    mela | яблоко | apple
    mare | море | sea
    cielo | небо | sky
    sole | солнце | sun
    luna | луна | moon
    fuoco | огонь | fire
    neve | снег | snow
    vento | ветер | wind
    fiore | цветок | flower
    mano | рука | hand
    testa | голова | head
    piede | ступня | foot
    rosso | красный | red
    blu | синий | blue
    verde | зелёный | green
    nero | чёрный | black
    sì | да | yes
    no | нет | no
    amico | друг | friend
    notte | ночь | night
    anno | год | year
    libro | книга | book
    città | город | city
    più | больше | more
    così | так | so
    papà | папа | dad
    età | возраст | age
    `,
    `
    formaggio | сыр | cheese
    stella | звезда | star
    pioggia | дождь | rain
    albero | дерево | tree
    uccello | птица | bird
    occhio | глаз | eye
    bianco | белый | white
    grande | большой | big
    piccolo | маленький | small
    giorno | день | day
    strada | улица; дорога | street; road
    perché | почему; потому что | why; because
    lunedì | понедельник | Monday
    martedì | вторник | Tuesday
    venerdì | пятница | Friday
    sabato | суббота | Saturday
    domenica | воскресенье | Sunday
    tastiera | клавиатура | keyboard
    stazione | вокзал; станция | station
    colazione | завтрак | breakfast
    pranzo | обед | lunch
    cena | ужин | dinner
    gelato | мороженое | ice cream
    montagna | гора | mountain
    finestra | окно | window
    famiglia | семья | family
    bambino | ребёнок | child
    ragazza | девушка | girl
    viaggio | путешествие | journey
    Italia | Италия | Italy
    `,
    `
    astronave | космический корабль | spaceship
    carburante | топливо | fuel
    aeroporto | аэропорт | airport
    ospedale | больница | hospital
    biblioteca | библиотека | library
    compleanno | день рождения | birthday
    mercoledì | среда | Wednesday
    giovedì | четверг | Thursday
    università | университет | university
    felicità | счастье | happiness
    qualità | качество | quality
    italiano | итальянский | Italian
    spaghetti | спагетти | spaghetti
    `,
    `
    Buongiorno! | Добрый день! | Good morning!
    Buonasera! | Добрый вечер! | Good evening!
    Buonanotte! | Спокойной ночи! | Good night!
    Arrivederci! | До свидания! | Goodbye!
    Ciao! | Привет! | Hi!
    Come stai? | Как дела? | How are you?
    Sto bene. | У меня всё хорошо. | I'm fine.
    Grazie mille! | Большое спасибо! | Thank you very much!
    Prego. | Пожалуйста. | You're welcome.
    Non lo so. | Я не знаю. | I don't know.
    Non capisco. | Я не понимаю. | I don't understand.
    Quanto costa? | Сколько стоит? | How much is it?
    Dov'è la stazione? | Где вокзал? | Where is the station?
    Mi chiamo Luca. | Меня зовут Лука. | My name is Luca.
    Buon appetito! | Приятного аппетита! | Enjoy your meal!
    Parli inglese? | Ты говоришь по-английски? | Do you speak English?
    Tanti auguri! | Поздравляю! | Best wishes!
    `,
    `
    Studio l'italiano ogni giorno. | Я учу итальянский каждый день. | I study Italian every day.
    Oggi fa molto bello. | Сегодня очень хорошая погода. | The weather is very nice today.
    Il gatto dorme sul divano. | Кот спит на диване. | The cat is sleeping on the sofa.
    Domani andiamo al mare. | Завтра мы едем на море. | Tomorrow we're going to the seaside.
    L'astronave vola verso le stelle. | Корабль летит к звёздам. | The spaceship flies toward the stars.
    Vorrei un caffè, per favore. | Кофе, пожалуйста. | I'd like a coffee, please.
    Il treno parte alle otto. | Поезд отправляется в восемь. | The train leaves at eight.
    Perché non vieni con noi? | Почему ты не идёшь с нами? | Why don't you come with us?
    `,
  ],
});
