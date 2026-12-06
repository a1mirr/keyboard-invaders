/* Spanish word pack (Spain layout). Format: text | Russian | English.
 * á é í ó ú are typed with the ´ dead key, ü with ¨ (Shift + ´).
 */
KI.registerWordPack({
  id: 'es',
  lang: 'es',
  name: 'Español',
  layout: 'es',
  trLangs: ['ru', 'en'],
  fold: { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u', ñ: 'n', Á: 'A', É: 'E', Í: 'I', Ó: 'O', Ú: 'U' },
  tiers: [
    `
    casa | дом | house
    perro | собака | dog
    gato | кот | cat
    agua | вода | water
    pan | хлеб | bread
    leche | молоко | milk
    café | кофе | coffee
    té | чай | tea
    queso | сыр | cheese
    mar | море | sea
    cielo | небо | sky
    sol | солнце | sun
    luna | луна | moon
    fuego | огонь | fire
    nieve | снег | snow
    flor | цветок | flower
    mano | рука | hand
    pie | ступня | foot
    ojo | глаз | eye
    rojo | красный | red
    azul | синий | blue
    verde | зелёный | green
    negro | чёрный | black
    sí | да | yes
    no | нет | no
    amigo | друг | friend
    día | день | day
    noche | ночь | night
    año | год | year
    niño | ребёнок | child
    mamá | мама | mum
    papá | папа | dad
    libro | книга | book
    calle | улица | street
    playa | пляж | beach
    mesa | стол | table
    silla | стул | chair
    tren | поезд | train
    hoy | сегодня | today
    árbol | дерево | tree
    `,
    `
    manzana | яблоко | apple
    estrella | звезда | star
    lluvia | дождь | rain
    viento | ветер | wind
    pájaro | птица | bird
    cabeza | голова | head
    blanco | белый | white
    grande | большой | big
    pequeño | маленький | small
    ciudad | город | city
    avión | самолёт | plane
    mañana | завтра; утро | tomorrow; morning
    música | музыка | music
    España | Испания | Spain
    teclado | клавиатура | keyboard
    estación | станция; вокзал | station
    desayuno | завтрак | breakfast
    almuerzo | обед | lunch
    cena | ужин | dinner
    lunes | понедельник | Monday
    martes | вторник | Tuesday
    jueves | четверг | Thursday
    viernes | пятница | Friday
    sábado | суббота | Saturday
    domingo | воскресенье | Sunday
    corazón | сердце | heart
    canción | песня | song
    jardín | сад | garden
    lápiz | карандаш | pencil
    médico | врач | doctor
    montaña | гора | mountain
    otoño | осень | autumn
    verano | лето | summer
    invierno | зима | winter
    `,
    `
    nave espacial | космический корабль | spaceship
    combustible | топливо | fuel
    ordenador | компьютер | computer
    aeropuerto | аэропорт | airport
    hospital | больница | hospital
    biblioteca | библиотека | library
    cumpleaños | день рождения | birthday
    miércoles | среда | Wednesday
    pingüino | пингвин | penguin
    vergüenza | стыд | shame
    murciélago | летучая мышь | bat
    teléfono | телефон | telephone
    película | фильм | film
    español | испанский | Spanish
    primavera | весна | spring
    `,
    `
    ¡Hola! | Привет! | Hello!
    ¡Buenos días! | Доброе утро! | Good morning!
    ¡Buenas tardes! | Добрый день! | Good afternoon!
    ¡Buenas noches! | Добрый вечер! / Спокойной ночи! | Good evening! / Good night!
    ¡Adiós! | До свидания! | Goodbye!
    ¿Cómo estás? | Как дела? | How are you?
    Estoy bien. | У меня всё хорошо. | I'm fine.
    ¡Muchas gracias! | Большое спасибо! | Thank you very much!
    De nada. | Не за что. | You're welcome.
    No lo sé. | Я не знаю. | I don't know.
    No entiendo. | Я не понимаю. | I don't understand.
    ¿Cuánto cuesta? | Сколько стоит? | How much is it?
    ¿Dónde está la estación? | Где вокзал? | Where is the station?
    Me llamo Ana. | Меня зовут Ана. | My name is Ana.
    ¡Buen provecho! | Приятного аппетита! | Enjoy your meal!
    ¿Hablas inglés? | Ты говоришь по-английски? | Do you speak English?
    Un poco. | Немного. | A little.
    ¡Feliz cumpleaños! | С днём рождения! | Happy birthday!
    `,
    `
    Aprendo español todos los días. | Я учу испанский каждый день. | I learn Spanish every day.
    Hoy hace muy buen tiempo. | Сегодня очень хорошая погода. | The weather is very nice today.
    El gato duerme en el sofá. | Кот спит на диване. | The cat is sleeping on the sofa.
    Mañana vamos a la playa. | Завтра мы идём на пляж. | Tomorrow we're going to the beach.
    La nave vuela hacia las estrellas. | Корабль летит к звёздам. | The ship flies toward the stars.
    Quiero un café con leche, por favor. | Кофе с молоком, пожалуйста. | I'd like a coffee with milk, please.
    El tren sale a las ocho. | Поезд отправляется в восемь. | The train leaves at eight.
    ¿A qué hora empieza la película? | Во сколько начинается фильм? | What time does the film start?
    `,
  ],
});
