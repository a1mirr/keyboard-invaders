/* Turkish word pack (Turkish Q layout). Format: text | Russian | English. Mind ı/I and i/İ. */
KI.registerWordPack({
  id: 'tr',
  lang: 'tr',
  name: 'Türkçe',
  layout: 'tr',
  trLangs: ['ru', 'en'],
  fold: { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', Ç: 'C', Ğ: 'G', İ: 'I', Ö: 'O', Ş: 'S', Ü: 'U' },
  tiers: [
    `
    ev | дом | house
    kedi | кошка | cat
    su | вода | water
    süt | молоко | milk
    çay | чай | tea
    elma | яблоко | apple
    deniz | море | sea
    gök | небо | sky
    ay | луна; месяц | moon; month
    ateş | огонь | fire
    kar | снег | snow
    ağaç | дерево | tree
    çiçek | цветок | flower
    kuş | птица | bird
    el | рука | hand
    baş | голова | head
    göz | глаз | eye
    mavi | синий | blue
    yeşil | зелёный | green
    beyaz | белый | white
    siyah | чёрный | black
    evet | да | yes
    hayır | нет | no
    gün | день | day
    gece | ночь | night
    yıl | год | year
    kitap | книга | book
    şehir | город | city
    anne | мама | mother
    baba | папа | father
    okul | школа | school
    iyi | хороший | good
    kötü | плохой | bad
    dün | вчера | yesterday
    `,
    `
    köpek | собака | dog
    ekmek | хлеб | bread
    kahve | кофе | coffee
    peynir | сыр | cheese
    güneş | солнце | sun
    yıldız | звезда | star
    yağmur | дождь | rain
    rüzgar | ветер | wind
    kırmızı | красный | red
    büyük | большой | big
    küçük | маленький | small
    arkadaş | друг | friend
    sokak | улица | street
    bugün | сегодня | today
    yarın | завтра | tomorrow
    klavye | клавиатура | keyboard
    yakıt | топливо | fuel
    kahvaltı | завтрак | breakfast
    salı | вторник | Tuesday
    cuma | пятница | Friday
    pazar | воскресенье | Sunday
    çocuk | ребёнок | child
    müzik | музыка | music
    güzel | красивый | beautiful
    ışık | свет | light
    Türkçe | турецкий язык | Turkish
    `,
    `
    uzay gemisi | космический корабль | spaceship
    bilgisayar | компьютер | computer
    havalimanı | аэропорт | airport
    istasyon | станция | station
    hastane | больница | hospital
    kütüphane | библиотека | library
    doğum günü | день рождения | birthday
    pazartesi | понедельник | Monday
    çarşamba | среда | Wednesday
    perşembe | четверг | Thursday
    cumartesi | суббота | Saturday
    öğretmen | учитель | teacher
    öğrenci | студент | student
    teşekkürler | спасибо | thanks
    Türkiye | Турция | Türkiye
    İstanbul | Стамбул | Istanbul
    `,
    `
    Merhaba! | Привет! | Hello!
    Günaydın! | Доброе утро! | Good morning!
    İyi akşamlar! | Добрый вечер! | Good evening!
    İyi geceler! | Спокойной ночи! | Good night!
    Hoşça kal! | Пока! | Goodbye!
    Nasılsın? | Как дела? | How are you?
    İyiyim. | Я в порядке. | I'm fine.
    Çok teşekkür ederim! | Большое спасибо! | Thank you very much!
    Rica ederim. | Не за что. | You're welcome.
    Bilmiyorum. | Я не знаю. | I don't know.
    Anlamıyorum. | Я не понимаю. | I don't understand.
    Bu ne kadar? | Сколько это стоит? | How much is this?
    İstasyon nerede? | Где станция? | Where is the station?
    Benim adım Ayşe. | Меня зовут Айше. | My name is Ayşe.
    Afiyet olsun! | Приятного аппетита! | Enjoy your meal!
    Biraz. | Немного. | A little.
    İyi ki doğdun! | С днём рождения! | Happy birthday!
    `,
    `
    Her gün Türkçe öğreniyorum. | Я учу турецкий каждый день. | I learn Turkish every day.
    Bugün hava çok güzel. | Сегодня очень хорошая погода. | The weather is very nice today.
    Kedi kanepede uyuyor. | Кошка спит на диване. | The cat is sleeping on the sofa.
    Yarın denize gidiyoruz. | Завтра мы едем на море. | Tomorrow we're going to the seaside.
    Gemi yıldızlara doğru uçuyor. | Корабль летит к звёздам. | The ship flies toward the stars.
    Bir çay lütfen. | Один чай, пожалуйста. | A tea, please.
    Tren saat sekizde kalkıyor. | Поезд отправляется в восемь. | The train leaves at eight.
    `,
  ],
});
