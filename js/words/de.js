/* German word pack. Format: text | Russian | English. Nouns are capitalised — good Shift practice. */
KI.registerWordPack({
  id: 'de',
  lang: 'de',
  name: 'Deutsch',
  layout: 'de',
  trLangs: ['ru', 'en'],
  fold: { ä: 'a', ö: 'o', ü: 'u', Ä: 'A', Ö: 'O', Ü: 'U' },
  tiers: [
    `
    Haus | дом | house
    Hund | собака | dog
    Katze | кошка | cat
    Baum | дерево | tree
    Wald | лес | forest
    Brot | хлеб | bread
    Milch | молоко | milk
    Käse | сыр | cheese
    Tag | день | day
    Jahr | год | year
    Hand | рука | hand
    Kopf | голова | head
    Auge | глаз | eye
    Mund | рот | mouth
    Tür | дверь | door
    Bett | кровать | bed
    Auto | машина | car
    Zug | поезд | train
    Bus | автобус | bus
    Meer | море | sea
    See | озеро | lake
    Berg | гора | mountain
    Mond | луна | moon
    Eis | лёд; мороженое | ice; ice cream
    Wind | ветер | wind
    gut | хороший | good
    groß | большой | big
    neu | новый | new
    alt | старый | old
    rot | красный | red
    blau | синий | blue
    grün | зелёный | green
    weiß | белый | white
    ja | да | yes
    nein | нет | no
    Tee | чай | tea
    Buch | книга | book
    Kind | ребёнок | child
    Maus | мышь | mouse
    Fisch | рыба | fish
    `,
    `
    Wasser | вода | water
    Apfel | яблоко | apple
    Nacht | ночь | night
    Tisch | стол | table
    Stuhl | стул | chair
    Fluss | река | river
    Sonne | солнце | sun
    Stern | звезда | star
    Feuer | огонь | fire
    Schnee | снег | snow
    Regen | дождь | rain
    klein | маленький | small
    schwarz | чёрный | black
    heute | сегодня | today
    Vogel | птица | bird
    Kaffee | кофе | coffee
    Stadt | город | city
    Straße | улица | street
    Schule | школа | school
    Freund | друг | friend
    Mutter | мать | mother
    Vater | отец | father
    Mädchen | девочка | girl
    Brötchen | булочка | bread roll
    Gemüse | овощи | vegetables
    schön | красивый | beautiful
    müde | усталый | tired
    früh | рано | early
    spät | поздно | late
    Glück | счастье; удача | happiness; luck
    Größe | размер | size
    Füße | ступни | feet
    Tschüss | пока | bye
    Montag | понедельник | Monday
    Freitag | пятница | Friday
    Sonntag | воскресенье | Sunday
    `,
    `
    Tastatur | клавиатура | keyboard
    Raumschiff | космический корабль | spaceship
    Treibstoff | топливо | fuel
    Flughafen | аэропорт | airport
    Bahnhof | вокзал | railway station
    Frühstück | завтрак | breakfast
    Mittagessen | обед | lunch
    Abendessen | ужин | dinner
    Kühlschrank | холодильник | fridge
    Krankenhaus | больница | hospital
    Geburtstag | день рождения | birthday
    Wochenende | выходные | weekend
    Dienstag | вторник | Tuesday
    Mittwoch | среда | Wednesday
    Donnerstag | четверг | Thursday
    Samstag | суббота | Saturday
    Deutschland | Германия | Germany
    Österreich | Австрия | Austria
    Schweiz | Швейцария | Switzerland
    Entschuldigung | извините | excuse me
    Weltraum | космос | outer space
    Sternschnuppe | падающая звезда | shooting star
    Schmetterling | бабочка | butterfly
    Eichhörnchen | белка | squirrel
    Übung | упражнение | exercise
    Fußball | футбол | football
    `,
    `
    Guten Morgen! | Доброе утро! | Good morning!
    Guten Tag! | Добрый день! | Good day!
    Guten Abend! | Добрый вечер! | Good evening!
    Gute Nacht! | Спокойной ночи! | Good night!
    Auf Wiedersehen! | До свидания! | Goodbye!
    Wie geht es dir? | Как у тебя дела? | How are you?
    Mir geht es gut. | У меня всё хорошо. | I'm fine.
    Danke schön! | Большое спасибо! | Thank you very much!
    Bitte schön. | Пожалуйста. | You're welcome.
    Ich weiß nicht. | Я не знаю. | I don't know.
    Ich verstehe nicht. | Я не понимаю. | I don't understand.
    Wie viel kostet das? | Сколько это стоит? | How much is it?
    Wo ist der Bahnhof? | Где вокзал? | Where is the station?
    Ich heiße Anna. | Меня зовут Анна. | My name is Anna.
    Guten Appetit! | Приятного аппетита! | Enjoy your meal!
    Alles Gute! | Всего хорошего! | All the best!
    Sprechen Sie Englisch? | Вы говорите по-английски? | Do you speak English?
    Ein bisschen. | Немного. | A little.
    `,
    `
    Ich lerne jeden Tag Deutsch. | Я учу немецкий каждый день. | I learn German every day.
    Das Wetter ist heute schön. | Сегодня хорошая погода. | The weather is nice today.
    Die Katze schläft auf dem Sofa. | Кошка спит на диване. | The cat is sleeping on the sofa.
    Morgen fahren wir ans Meer. | Завтра мы едем на море. | Tomorrow we're going to the seaside.
    Das Raumschiff fliegt zu den Sternen. | Корабль летит к звёздам. | The spaceship flies to the stars.
    Ich hätte gern einen Kaffee. | Я бы хотел кофе. | I'd like a coffee.
    Der Zug fährt um acht Uhr ab. | Поезд отправляется в восемь часов. | The train leaves at eight o'clock.
    Übung macht den Meister. | Повторение — мать учения. | Practice makes perfect.
    Zwölf Boxkämpfer jagen Viktor quer über den großen Sylter Deich. | Двенадцать боксёров гонят Виктора через большую дамбу на Зюльте. | Twelve boxers chase Viktor across the great Sylt dike.
    `,
  ],
});
