/* Russian word pack. Format: text | English.
 * Words are chosen without «ё» so that players used to typing «е» are not punished.
 */
KI.registerWordPack({
  id: 'ru',
  lang: 'ru',
  name: 'Русский',
  layout: 'ru',
  trLangs: ['en'],
  fold: { ё: 'е', Ё: 'Е' },
  tiers: [
    `
    дом | house
    кот | cat
    сок | juice
    лес | forest
    мир | world
    нос | nose
    рот | mouth
    сад | garden
    сон | dream
    суп | soup
    чай | tea
    мяч | ball
    лук | onion
    сыр | cheese
    хлеб | bread
    вода | water
    рука | hand
    нога | leg
    окно | window
    луна | moon
    река | river
    гора | mountain
    небо | sky
    море | sea
    зима | winter
    лето | summer
    мама | mum
    папа | dad
    друг | friend
    снег | snow
    ночь | night
    день | day
    звук | sound
    путь | path
    флот | fleet
    бой | battle
    `,
    `
    собака | dog
    машина | car
    дорога | road
    работа | work
    книга | book
    школа | school
    улица | street
    птица | bird
    солнце | sun
    звезда | star
    ракета | rocket
    корабль | ship
    планета | planet
    музыка | music
    погода | weather
    яблоко | apple
    молоко | milk
    комната | room
    учитель | teacher
    топливо | fuel
    капитан | captain
    утро | morning
    вечер | evening
    город | city
    письмо | letter
    неделя | week
    завтра | tomorrow
    сегодня | today
    быстро | quickly
    тихо | quietly
    `,
    `
    клавиатура | keyboard
    компьютер | computer
    космонавт | cosmonaut
    библиотека | library
    холодильник | fridge
    путешествие | journey
    воскресенье | Sunday
    университет | university
    здравствуйте | hello
    пожалуйста | please
    телескоп | telescope
    вселенная | universe
    приключение | adventure
    расписание | timetable
    остановка | bus stop
    понедельник | Monday
    удивительный | amazing
    шоколад | chocolate
    `,
    `
    Доброе утро! | Good morning!
    Как дела? | How are you?
    Спасибо большое! | Thank you very much!
    Где метро? | Where is the metro?
    Сколько стоит? | How much is it?
    Я не понимаю. | I don't understand.
    Добрый вечер! | Good evening!
    До свидания! | Goodbye!
    Приятного аппетита! | Enjoy your meal!
    Очень вкусно. | Very tasty.
    Сегодня тепло. | It's warm today.
    Как тебя зовут? | What's your name?
    `,
    `
    Корабль летит в открытый космос. | The ship flies into open space.
    Мы учим новые слова каждый день. | We learn new words every day.
    На улице холодно и ветрено. | It's cold and windy outside.
    Кошка спит на диване. | The cat is sleeping on the sofa.
    Завтра мы поедем на море. | Tomorrow we'll go to the seaside.
    Я люблю читать книги вечером. | I love reading books in the evening.
    Капитан, нам нужно топливо! | Captain, we need fuel!
    `,
  ],
});
