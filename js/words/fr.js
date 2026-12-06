/* French word pack (AZERTY). Format: text | Russian | English.
 * ê, â, î, ô, û, ë, ï are typed with the ^ / ¨ dead key. French puts a space before ! and ?.
 */
KI.registerWordPack({
  id: 'fr',
  lang: 'fr',
  name: 'Français',
  layout: 'fr',
  trLangs: ['ru', 'en'],
  fold: { é: 'e', è: 'e', ê: 'e', ë: 'e', à: 'a', â: 'a', î: 'i', ï: 'i', ô: 'o', ù: 'u', û: 'u', ç: 'c' },
  tiers: [
    `
    chat | кот | cat
    chien | собака | dog
    eau | вода | water
    pain | хлеб | bread
    lait | молоко | milk
    café | кофе | coffee
    thé | чай | tea
    pomme | яблоко | apple
    mer | море | sea
    ciel | небо | sky
    lune | луна | moon
    feu | огонь | fire
    neige | снег | snow
    pluie | дождь | rain
    vent | ветер | wind
    arbre | дерево | tree
    fleur | цветок | flower
    main | рука | hand
    tête | голова | head
    pied | ступня | foot
    nez | нос | nose
    rouge | красный | red
    bleu | синий | blue
    vert | зелёный | green
    blanc | белый | white
    noir | чёрный | black
    grand | большой | big
    petit | маленький | small
    oui | да | yes
    non | нет | no
    ami | друг | friend
    jour | день | day
    nuit | ночь | night
    an | год | year
    livre | книга | book
    rue | улица | street
    ville | город | city
    été | лето | summer
    hiver | зима | winter
    île | остров | island
    fête | праздник | party
    père | отец | father
    mère | мать | mother
    où | где | where
    très | очень | very
    `,
    `
    maison | дом | house
    fromage | сыр | cheese
    soleil | солнце | sun
    étoile | звезда | star
    oiseau | птица | bird
    école | школа | school
    forêt | лес | forest
    garçon | мальчик | boy
    fille | девочка | girl
    frère | брат | brother
    leçon | урок | lesson
    déjà | уже | already
    voilà | вот | there it is
    après | после | after
    fenêtre | окно | window
    goût | вкус | taste
    août | август | August
    âge | возраст | age
    hôtel | гостиница | hotel
    gare | вокзал | railway station
    dîner | ужин | dinner
    lundi | понедельник | Monday
    mardi | вторник | Tuesday
    jeudi | четверг | Thursday
    samedi | суббота | Saturday
    naïf | наивный | naive
    maïs | кукуруза | corn
    clavier | клавиатура | keyboard
    Paris | Париж | Paris
    France | Франция | France
    `,
    `
    vaisseau | корабль | ship
    carburant | топливо | fuel
    ordinateur | компьютер | computer
    aéroport | аэропорт | airport
    déjeuner | обед | lunch
    hôpital | больница | hospital
    château | замок | castle
    bibliothèque | библиотека | library
    anniversaire | день рождения | birthday
    mercredi | среда | Wednesday
    vendredi | пятница | Friday
    dimanche | воскресенье | Sunday
    français | французский | French
    réfrigérateur | холодильник | fridge
    théâtre | театр | theatre
    première | первая | first
    peut-être | может быть | maybe
    petit-déjeuner | завтрак | breakfast
    Noël | Рождество | Christmas
    `,
    `
    Bonjour ! | Здравствуйте! | Hello!
    Bonsoir ! | Добрый вечер! | Good evening!
    Bonne nuit ! | Спокойной ночи! | Good night!
    Au revoir ! | До свидания! | Goodbye!
    Salut ! | Привет! | Hi!
    Comment ça va ? | Как дела? | How are you?
    Je vais bien. | У меня всё хорошо. | I'm fine.
    Merci beaucoup ! | Большое спасибо! | Thank you very much!
    De rien. | Не за что. | You're welcome.
    Je ne sais pas. | Я не знаю. | I don't know.
    Je ne comprends pas. | Я не понимаю. | I don't understand.
    Combien ça coûte ? | Сколько это стоит? | How much is it?
    Où est la gare ? | Где вокзал? | Where is the station?
    Je m'appelle Marie. | Меня зовут Мари. | My name is Marie.
    Bon appétit ! | Приятного аппетита! | Enjoy your meal!
    Excusez-moi. | Извините. | Excuse me.
    Parlez-vous anglais ? | Вы говорите по-английски? | Do you speak English?
    Un peu. | Немного. | A little.
    `,
    `
    J'apprends le français chaque jour. | Я учу французский каждый день. | I learn French every day.
    Il fait très beau aujourd'hui. | Сегодня прекрасная погода. | The weather is lovely today.
    Le chat dort sur le canapé. | Кот спит на диване. | The cat is sleeping on the sofa.
    Demain, nous allons à la mer. | Завтра мы едем на море. | Tomorrow we're going to the seaside.
    Le vaisseau vole vers les étoiles. | Корабль летит к звёздам. | The ship flies toward the stars.
    Je voudrais un café, s'il vous plaît. | Кофе, пожалуйста. | I'd like a coffee, please.
    Le train part à huit heures. | Поезд отправляется в восемь часов. | The train leaves at eight o'clock.
    Où se trouve la bibliothèque ? | Где находится библиотека? | Where is the library?
    `,
  ],
});
