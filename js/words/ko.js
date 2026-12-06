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
    `,
    `
    저는 학생입니다 | я студент | I am a student
    한국어를 공부해요 | я учу корейский | I study Korean
    오늘 날씨가 좋아요 | сегодня хорошая погода | the weather is nice today
    화장실이 어디예요? | где туалет? | where is the restroom?
    커피 한 잔 주세요 | чашку кофе, пожалуйста | a cup of coffee, please
    고양이가 소파에서 자요 | кошка спит на диване | the cat sleeps on the sofa
    우주선이 별을 향해 날아가요 | корабль летит к звёздам | the ship flies toward the stars
    `,
  ],
});
