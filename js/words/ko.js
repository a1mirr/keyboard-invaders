/* Korean word pack, 2-set (Dubeolsik) keyboard. Format: text | Russian | English.
 * Each syllable is typed as its jamo; the line under the word shows them.
 */
KI.registerWordPack({
  id: 'ko',
  lang: 'ko',
  name: '한국어',
  layout: 'ko',
  segmenter: 'ko',
  match: 'code',
  reading: true,
  trLangs: ['ru', 'en'],
  tiers: [
    `
    물 | вода | water
    불 | огонь | fire
    산 | гора | mountain
    별 | звезда | star
    달 | луна | moon
    해 | солнце | sun
    집 | дом | house
    차 | машина; чай | car; tea
    책 | книга | book
    눈 | глаз; снег | eye; snow
    손 | рука | hand
    발 | ступня | foot
    개 | собака | dog
    꽃 | цветок | flower
    밥 | рис; еда | rice; meal
    빵 | хлеб | bread
    새 | птица | bird
    돈 | деньги | money
    우유 | молоко | milk
    사과 | яблоко | apple
    바다 | море | sea
    하늘 | небо | sky
    나무 | дерево | tree
    친구 | друг | friend
    말 | лошадь; речь | horse; speech
    소 | корова | cow
    곰 | медведь | bear
    쥐 | мышь | mouse
    귀 | ухо | ear
    코 | нос | nose
    입 | рот | mouth
    머리 | голова | head
    얼굴 | лицо | face
    다리 | нога; мост | leg; bridge
    문 | дверь | door
    길 | дорога | road
    강 | река | river
    섬 | остров | island
    비 | дождь | rain
    바람 | ветер | wind
    구름 | облако | cloud
    돌 | камень | stone
    숲 | лес | forest
    고기 | мясо | meat
    쌀 | рис (зерно) | rice (grain)
    물고기 | рыба | fish
    김치 | кимчи | kimchi
    달걀 | яйцо | egg
    엄마 | мама | mum
    아빠 | папа | dad
    아기 | малыш | baby
    하나 | один | one
    둘 | два | two
    셋 | три | three
    넷 | четыре | four
    다섯 | пять | five
    아침 | утро; завтрак | morning; breakfast
    저녁 | вечер; ужин | evening; dinner
    밤 | ночь; каштан | night; chestnut
    봄 | весна | spring
    여름 | лето | summer
    가을 | осень | autumn
    겨울 | зима | winter
    네 | да | yes
    아니요 | нет | no
    `,
    `
    학교 | школа | school
    사랑 | любовь | love
    시간 | время | time
    고양이 | кошка | cat
    커피 | кофе | coffee
    의자 | стул | chair
    우주 | космос | space
    키보드 | клавиатура | keyboard
    학생 | студент | student
    음악 | музыка | music
    영화 | фильм | film
    날씨 | погода | weather
    가족 | семья | family
    회사 | компания | company
    병원 | больница | hospital
    공항 | аэропорт | airport
    연료 | топливо | fuel
    서울 | Сеул | Seoul
    사람 | человек | person
    남자 | мужчина | man
    여자 | женщина | woman
    아이 | ребёнок | child
    동생 | младший брат или сестра | younger sibling
    언니 | старшая сестра (для девушки) | older sister (said by a woman)
    오빠 | старший брат (для девушки) | older brother (said by a woman)
    형 | старший брат (для парня) | older brother (said by a man)
    누나 | старшая сестра (для парня) | older sister (said by a man)
    할머니 | бабушка | grandmother
    할아버지 | дедушка | grandfather
    의사 | врач | doctor
    가방 | сумка | bag
    시계 | часы | clock
    안경 | очки | glasses
    창문 | окно | window
    침대 | кровать | bed
    라면 | рамён | ramyeon
    김밥 | кимпаб | gimbap
    비빔밥 | пибимпап | bibimbap
    불고기 | пулькоги | bulgogi
    과일 | фрукты | fruit
    딸기 | клубника | strawberry
    수박 | арбуз | watermelon
    바나나 | банан | banana
    포도 | виноград | grapes
    빨간색 | красный цвет | red
    파란색 | синий цвет | blue
    노란색 | жёлтый цвет | yellow
    초록색 | зелёный цвет | green
    오늘 | сегодня | today
    내일 | завтра | tomorrow
    어제 | вчера | yesterday
    버스 | автобус | bus
    택시 | такси | taxi
    기차 | поезд | train
    비행기 | самолёт | plane
    로켓 | ракета | rocket
    레이저 | лазер | laser
    행성 | планета | planet
    지구 | Земля | Earth
    태양 | солнце | sun
    적 | враг | enemy
    은행 | банк | bank
    시장 | рынок | market
    공원 | парк | park
    부산 | Пусан | Busan
    한국 | Корея | Korea
    `,
    `
    우주선 | космический корабль | spaceship
    컴퓨터 | компьютер | computer
    선생님 | учитель | teacher
    한국어 | корейский язык | Korean
    지하철 | метро | subway
    월요일 | понедельник | Monday
    일요일 | воскресенье | Sunday
    떡볶이 | токпокки | tteokbokki
    안녕하세요 | здравствуйте | hello
    감사합니다 | спасибо | thank you
    미안합니다 | извините | I'm sorry
    괜찮아요 | всё в порядке | it's okay
    화요일 | вторник | Tuesday
    수요일 | среда | Wednesday
    목요일 | четверг | Thursday
    금요일 | пятница | Friday
    토요일 | суббота | Saturday
    도서관 | библиотека | library
    박물관 | музей | museum
    우체국 | почта | post office
    편의점 | круглосуточный магазин | convenience store
    대학교 | университет | university
    백화점 | универмаг | department store
    냉장고 | холодильник | refrigerator
    자전거 | велосипед | bicycle
    여권 | паспорт | passport
    여행 | путешествие | travel
    우산 | зонт | umbrella
    생일 | день рождения | birthday
    사진 | фотография | photo
    전화 | телефон | phone
    휴대폰 | мобильный телефон | mobile phone
    아이스크림 | мороженое | ice cream
    초콜릿 | шоколад | chocolate
    은하수 | Млечный Путь | the Milky Way
    우주 정거장 | космическая станция | space station
    외계인 | инопланетянин | alien
    조종사 | пилот | pilot
    우주비행사 | космонавт | astronaut
    위험 | опасность | danger
    승리 | победа | victory
    미래 | будущее | future
    사전 | словарь | dictionary
    발음 | произношение | pronunciation
    문법 | грамматика | grammar
    제주도 | остров Чеджу | Jeju Island
    경복궁 | дворец Кёнбоккун | Gyeongbokgung Palace
    한글 | хангыль | Hangul
    태권도 | тхэквондо | taekwondo
    삼겹살 | самгёпсаль | grilled pork belly
    대한민국 | Республика Корея | Republic of Korea
    아르바이트 | подработка | part-time job
    노래방 | караоке | karaoke
    `,
    `
    사랑해요 | я люблю тебя | I love you
    잘 자요 | спокойной ночи | good night
    안녕히 가세요 | до свидания (уходящему) | goodbye
    맛있어요 | вкусно | it's delicious
    반갑습니다 | рад познакомиться | nice to meet you
    축하합니다 | поздравляю | congratulations
    내일 만나요 | увидимся завтра | see you tomorrow
    이름이 뭐예요? | как вас зовут? | what's your name?
    이거 얼마예요? | сколько это стоит? | how much is this?
    안녕 | привет | hi
    고마워요 | спасибо | thanks
    천만에요 | не за что | you're welcome
    죄송합니다 | прошу прощения | I apologize
    처음 뵙겠습니다 | рад встрече (при знакомстве) | how do you do
    잘 지냈어요? | как поживаете? | how have you been?
    잘 지내요 | у меня всё хорошо | I'm doing well
    몰라요 | не знаю | I don't know
    알겠어요 | понятно | got it
    잠깐만요 | минутку | just a moment
    괜찮아요? | ты в порядке? | are you okay?
    도와주세요! | помогите! | help!
    조심하세요 | будьте осторожны | be careful
    빨리빨리 | быстрее-быстрее | hurry, hurry
    물론이죠 | конечно | of course
    문제없어요 | без проблем | no problem
    화이팅! | давай! держись! | go for it!
    행운을 빌어요 | желаю удачи | good luck
    새해 복 많이 받으세요 | с Новым годом | Happy New Year
    생일 축하해요 | с днём рождения | happy birthday
    보고 싶어요 | скучаю по тебе | I miss you
    배고파요 | я голоден | I'm hungry
    정말요? | правда? | really?
    좋은 생각이에요 | хорошая идея | good idea
    저도요 | я тоже | me too
    걱정하지 마세요 | не волнуйтесь | don't worry
    발사! | огонь! | fire!
    연료가 부족해요 | мало топлива | low fuel
    임무 완료! | миссия выполнена! | mission complete!
    적이 와요! | враг идёт! | the enemy is coming!
    준비됐어요? | готов? | are you ready?
    다시 말해 주세요 | повторите, пожалуйста | please say it again
    천천히 말해 주세요 | говорите медленнее | please speak slowly
    길을 잃었어요 | я заблудился | I'm lost
    메뉴 주세요 | меню, пожалуйста | the menu, please
    계산해 주세요 | счёт, пожалуйста | the bill, please
    카드 돼요? | можно картой? | do you take cards?
    어디에서 왔어요? | откуда вы? | where are you from?
    러시아에서 왔어요 | я из России | I'm from Russia
    몇 살이에요? | сколько вам лет? | how old are you?
    뭐 해요? | что делаешь? | what are you doing?
    또 만나요 | ещё увидимся | see you again
    수고하셨습니다 | спасибо за работу | thank you for your hard work
    `,
    `
    저는 학생입니다 | я студент | I am a student
    한국어를 공부해요 | я учу корейский | I study Korean
    오늘 날씨가 좋아요 | сегодня хорошая погода | the weather is nice today
    화장실이 어디예요? | где туалет? | where is the restroom?
    커피 한 잔 주세요 | чашку кофе, пожалуйста | a cup of coffee, please
    고양이가 소파에서 자요 | кошка спит на диване | the cat sleeps on the sofa
    우주선이 별을 향해 날아가요 | корабль летит к звёздам | the ship flies toward the stars
    매일 아침 여섯 시에 일어나요 | каждое утро встаю в шесть | I get up at six every morning
    빵하고 우유를 샀어요 | я купил хлеб и молоко | I bought bread and milk
    언니는 부산에 살아요 | старшая сестра живёт в Пусане | my older sister lives in Busan
    겨울에는 눈이 많이 와요 | зимой много снега | it snows a lot in winter
    아이들이 공원에서 놀아요 | дети играют в парке | the children play in the park
    한국어는 어렵지만 재미있어요 | корейский трудный, но интересный | Korean is hard but fun
    적의 우주선이 다가와요 | вражеские корабли приближаются | enemy ships are approaching
    더 빨리 쳐 주세요 | печатайте быстрее | please type faster
    맞는 글자마다 연료를 받아요 | за каждую верную букву получаем топливо | we get fuel for every correct letter
    일요일에는 할머니 댁에서 점심을 먹어요 | в воскресенье обедаем у бабушки | on Sunday we have lunch at Grandma's
    차 한 잔 더 드릴까요? | налить ещё чашку чая? | shall I get you another cup of tea?
    박물관은 아홉 시에 열어요 | музей открывается в девять | the museum opens at nine
    열쇠를 못 찾겠어요 | не могу найти ключи | I can't find my keys
    형은 병원에서 일해요 | старший брат работает в больнице | my older brother works at a hospital
    이번 여름에 산에 가요 | этим летом едем в горы | we're going to the mountains this summer
    어제는 하루 종일 비가 왔어요 | вчера весь день шёл дождь | it rained all day yesterday
    오늘 밤에는 별이 많아요 | сегодня ночью много звёзд | there are many stars tonight
    창문을 열어도 돼요? | можно открыть окно? | may I open the window?
    우산을 집에 두고 왔어요 | я оставил зонт дома | I left my umbrella at home
    여섯 시에 역에서 만나요 | встретимся в шесть на станции | let's meet at the station at six
    우리 팀이 이겼어요 | наша команда победила | our team won
    문 좀 닫아 주세요 | закройте дверь, пожалуйста | please close the door
    우주선에 연료가 더 필요해요 | кораблю нужно больше топлива | the spaceship needs more fuel
    그는 세 가지 언어를 해요 | он говорит на трёх языках | he speaks three languages
    보스가 와요 준비하세요 | идёт босс, готовьтесь | the boss is coming, get ready
    서울은 한국의 수도예요 | Сеул — столица Кореи | Seoul is the capital of Korea
    간장 공장 공장장은 강 공장장이다 | директор соевой фабрики — директор Кан (скороговорка) | the soy sauce factory manager is manager Kang (tongue twister)
    `,
  ],
});
