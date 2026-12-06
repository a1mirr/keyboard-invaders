/* Ukrainian word pack. Format: text | Russian | English.
 * Words avoid the apostrophe and ґ, whose position differs between Windows Ukrainian layouts.
 */
KI.registerWordPack({
  id: 'uk',
  lang: 'uk',
  name: 'Українська',
  layout: 'uk',
  trLangs: ['ru', 'en'],
  fold: {},
  tiers: [
    `
    дім | дом | house
    кіт | кот | cat
    пес | пёс | dog
    ліс | лес | forest
    вода | вода | water
    хліб | хлеб | bread
    сир | сыр | cheese
    сік | сок | juice
    риба | рыба | fish
    ніч | ночь | night
    день | день | day
    рік | год | year
    око | глаз | eye
    рука | рука | hand
    нога | нога | leg
    ніс | нос | nose
    вухо | ухо | ear
    мама | мама | mum
    тато | папа | dad
    брат | брат | brother
    літо | лето | summer
    зима | зима | winter
    сніг | снег | snow
    дощ | дождь | rain
    море | море | sea
    гора | гора | mountain
    птах | птица | bird
    кінь | конь | horse
    так | да | yes
    ні | нет | no
    малий | маленький | small
    новий | новый | new
    білий | белый | white
    небо | небо | sky
    зірка | звезда | star
    стіл | стол | table
    вікно | окно | window
    їжа | еда | food
    їжак | ёж | hedgehog
    яйце | яйцо | egg
    `,
    `
    молоко | молоко | milk
    голова | голова | head
    сестра | сестра | sister
    осінь | осень | autumn
    весна | весна | spring
    сонце | солнце | sun
    річка | река | river
    добрий | добрый | kind
    великий | большой | big
    чорний | чёрный | black
    зелений | зелёный | green
    жовтий | жёлтый | yellow
    червоний | красный | red
    місяць | луна; месяц | moon; month
    вогонь | огонь | fire
    вітер | ветер | wind
    двері | дверь | door
    пальне | топливо | fuel
    родина | семья | family
    школа | школа | school
    вчитель | учитель | teacher
    вокзал | вокзал | railway station
    сніданок | завтрак | breakfast
    обід | обед | lunch
    вечеря | ужин | dinner
    четвер | четверг | Thursday
    субота | суббота | Saturday
    неділя | воскресенье | Sunday
    щастя | счастье | happiness
    подорож | путешествие | journey
    читати | читать | to read
    писати | писать | to write
    `,
    `
    клавіатура | клавиатура | keyboard
    космічний корабель | космический корабль | spaceship
    аеропорт | аэропорт | airport
    понеділок | понедельник | Monday
    вівторок | вторник | Tuesday
    середа | среда | Wednesday
    Україна | Украина | Ukraine
    Київ | Киев | Kyiv
    Дніпро | Днепр | Dnipro
    бібліотека | библиотека | library
    лікарня | больница | hospital
    холодильник | холодильник | fridge
    українська | украинский язык | Ukrainian
    європейський | европейский | European
    `,
    `
    Доброго ранку! | Доброе утро! | Good morning!
    Добрий день! | Добрый день! | Good afternoon!
    Добрий вечір! | Добрый вечер! | Good evening!
    На добраніч! | Спокойной ночи! | Good night!
    До побачення! | До свидания! | Goodbye!
    Привіт! | Привет! | Hi!
    Як справи? | Как дела? | How are you?
    Все добре. | Всё хорошо. | Everything is fine.
    Дуже дякую! | Большое спасибо! | Thank you very much!
    Будь ласка. | Пожалуйста. | Please. / You're welcome.
    Я не знаю. | Я не знаю. | I don't know.
    Я не розумію. | Я не понимаю. | I don't understand.
    Скільки це коштує? | Сколько это стоит? | How much is it?
    Де вокзал? | Где вокзал? | Where is the station?
    Смачного! | Приятного аппетита! | Enjoy your meal!
    Мене звати Олена. | Меня зовут Елена. | My name is Olena.
    `,
    `
    Я вивчаю українську мову. | Я учу украинский язык. | I'm learning Ukrainian.
    Сьогодні дуже гарна погода. | Сегодня очень хорошая погода. | The weather is very nice today.
    Кіт спить на дивані. | Кот спит на диване. | The cat is sleeping on the sofa.
    Завтра ми їдемо до моря. | Завтра мы едем на море. | Tomorrow we're going to the sea.
    Корабель летить до зірок. | Корабль летит к звёздам. | The ship flies to the stars.
    Я люблю читати книжки ввечері. | Я люблю читать книги вечером. | I love reading books in the evening.
    `,
  ],
});
