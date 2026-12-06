/* Portuguese (Brazil) word pack, ABNT2 layout. Format: text | Russian | English.
 * Accents are dead keys: ´ (á), ~ (ã), Shift+~ = ^ (â), Shift+´ = ` (à).
 */
KI.registerWordPack({
  id: 'pt',
  lang: 'pt',
  name: 'Português (Brasil)',
  layout: 'pt-br',
  trLangs: ['ru', 'en'],
  fold: { á: 'a', à: 'a', â: 'a', ã: 'a', é: 'e', ê: 'e', í: 'i', ó: 'o', ô: 'o', õ: 'o', ú: 'u', ü: 'u', ç: 'c' },
  tiers: [
    `
    casa | дом | house
    gato | кот | cat
    água | вода | water
    pão | хлеб | bread
    leite | молоко | milk
    café | кофе | coffee
    chá | чай | tea
    maçã | яблоко | apple
    mar | море | sea
    céu | небо | sky
    sol | солнце | sun
    lua | луна | moon
    fogo | огонь | fire
    chuva | дождь | rain
    vento | ветер | wind
    flor | цветок | flower
    mão | рука | hand
    pé | ступня | foot
    olho | глаз | eye
    azul | синий | blue
    verde | зелёный | green
    preto | чёрный | black
    sim | да | yes
    não | нет | no
    amigo | друг | friend
    dia | день | day
    noite | ночь | night
    ano | год | year
    livro | книга | book
    rua | улица | street
    praia | пляж | beach
    mãe | мать | mother
    pai | отец | father
    avô | дедушка | grandfather
    avó | бабушка | grandmother
    você | ты; вы | you
    `,
    `
    cachorro | собака | dog
    queijo | сыр | cheese
    estrela | звезда | star
    árvore | дерево | tree
    pássaro | птица | bird
    cabeça | голова | head
    vermelho | красный | red
    branco | белый | white
    grande | большой | big
    pequeno | маленький | small
    cidade | город | city
    irmão | брат | brother
    coração | сердце | heart
    teclado | клавиатура | keyboard
    estação | станция; вокзал | station
    almoço | обед | lunch
    jantar | ужин | dinner
    sábado | суббота | Saturday
    domingo | воскресенье | Sunday
    Brasil | Бразилия | Brazil
    obrigado | спасибо | thank you
    lição | урок | lesson
    ônibus | автобус | bus
    avião | самолёт | plane
    futebol | футбол | football
    música | музыка | music
    família | семья | family
    saudade | тоска | longing
    `,
    `
    nave espacial | космический корабль | spaceship
    combustível | топливо | fuel
    computador | компьютер | computer
    aeroporto | аэропорт | airport
    hospital | больница | hospital
    biblioteca | библиотека | library
    aniversário | день рождения | birthday
    segunda-feira | понедельник | Monday
    terça-feira | вторник | Tuesday
    quarta-feira | среда | Wednesday
    quinta-feira | четверг | Thursday
    sexta-feira | пятница | Friday
    português | португальский | Portuguese
    informação | информация | information
    café da manhã | завтрак | breakfast
    `,
    `
    Olá! | Привет! | Hello!
    Bom dia! | Доброе утро! | Good morning!
    Boa tarde! | Добрый день! | Good afternoon!
    Boa noite! | Добрый вечер! / Спокойной ночи! | Good evening! / Good night!
    Tchau! | Пока! | Bye!
    Tudo bem? | Как дела? | How are you?
    Tudo ótimo. | Всё отлично. | All great.
    Muito obrigado! | Большое спасибо! | Thank you very much!
    De nada. | Не за что. | You're welcome.
    Não sei. | Не знаю. | I don't know.
    Não entendo. | Я не понимаю. | I don't understand.
    Quanto custa? | Сколько стоит? | How much is it?
    Onde fica a estação? | Где вокзал? | Where is the station?
    Meu nome é Ana. | Меня зовут Ана. | My name is Ana.
    Bom apetite! | Приятного аппетита! | Enjoy your meal!
    Você fala inglês? | Вы говорите по-английски? | Do you speak English?
    Um pouco. | Немного. | A little.
    Feliz aniversário! | С днём рождения! | Happy birthday!
    `,
    `
    Eu estudo português todos os dias. | Я учу португальский каждый день. | I study Portuguese every day.
    Hoje o tempo está ótimo. | Сегодня отличная погода. | The weather is great today.
    O gato dorme no sofá. | Кот спит на диване. | The cat is sleeping on the sofa.
    Amanhã vamos à praia. | Завтра мы идём на пляж. | Tomorrow we're going to the beach.
    A nave voa em direção às estrelas. | Корабль летит к звёздам. | The ship flies toward the stars.
    Eu queria um café, por favor. | Кофе, пожалуйста. | I'd like a coffee, please.
    O ônibus sai às oito. | Автобус отправляется в восемь. | The bus leaves at eight.
    Que horas são? | Который час? | What time is it?
    `,
  ],
});
