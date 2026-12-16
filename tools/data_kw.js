/* Kingdomworld landing — all content in one place (taken from the app's own data: town.json, characters.json,
   eras.js, lessons.json, school.json, books.json, games.json, kdl-tv.json, townsfolk.js). */
window.KW = {
  play: 'https://sentryxp.github.io/kingdomland-world/?play=1',

  friends: [
    { id: 'rj', from: 'The Marvelous Light', name: 'RJ', tag: 'Brave big brother', color: '#2a4262', model: 'char-rj-v2', bio: 'RJ from the Kingdomland shows. First to explore, first to help — and always looking out for his little sister.' },
    { id: 'rylee', from: 'The Marvelous Light', name: 'Riley', tag: 'Joyful & curious', color: '#ff9ec7', model: 'char-rylee-v3', bio: 'Riley asks the best questions. Give her a Bible story and she’ll want to know what happens next.' },
    { id: 'gabby', from: 'Gabby Galactic', name: 'Gabby', tag: 'Superhero heart', color: '#f0167f', model: 'hero_pink', bio: 'Gabby Galactic in her pink hero suit — brave, bouncy and ready to stand up for what’s right.' },
    { id: 'david', from: 'Kingdomland Bible Stories', name: 'David', tag: 'Shepherd with a brave heart', color: '#c8a46a', model: 'boy_headband', bio: 'Young David, the shepherd boy from Bethlehem. Small, but he trusts God with the giant-sized things.' },
    { id: 'max', name: 'Max', tag: 'Blue Bolt hero', color: '#1d5fd8', model: 'hero_blue', bio: 'Max zooms everywhere as the Blue Bolt. Fast feet, faster smile.' },
    { id: 'violet', name: 'Violet', tag: 'Purple Flash hero', color: '#6a2fcf', model: 'hero_purple', bio: 'Violet, the Purple Flash, never gives up on a friend — or a game.' },
    { id: 'theo', name: 'Kembe', tag: 'Curious inventor', color: '#ff7a2f', model: 'boy_glasses', bio: 'Kembe loves to tinker and figure out how God’s world works.' },
    { id: 'sky', name: 'Sky', tag: 'Calm & kind', color: '#2fb3a6', model: 'girl_ponytail', bio: 'Sky is the friend who notices when someone is sad — and sits right beside them.' },
    { id: 'leo', name: 'Leo', tag: 'Little champion', color: '#e8392f', model: 'boy_red_tank', bio: 'Leo is all about the Sports Field and the Kart Track. Win or lose, he cheers for everyone.' },
  ],

  folk: [
    ['mayor', 'Mayor Hope', 'Mayor of Kingdomland'], ['pastor', 'Pastor Sam', 'Kingdomland Church'], ['ada', 'Librarian Ada', 'Grand Library'],
    ['joy', 'Teacher Joy', 'Learning School'], ['toby', 'Maestro Toby', 'Music & Show Theater'], ['tick', 'Professor Tick', 'Keeper of the Time Portal'],
    ['rose', 'Gardener Rose', 'Prayer Garden'], ['ben', 'Baker Ben', 'The Market Square'], ['kai', 'Coach Kai', 'Sports Field'],
    ['ruby', 'Mechanic Ruby', 'Kart Track'], ['iris', 'Painter Iris', 'Coloring Corner'], ['naomi', 'Grandma Naomi', 'Storyteller'],
    ['gus', 'Postman Gus', 'Kingdomland Mail'], ['lou', 'Lamplighter Lou', 'Keeper of the Lights'],
  ],

  /* the scroll tour: one step per place; `cam` keys live in world3d.js (same ids) */
  tour: [
    { id: 'square', name: 'Town Square', color: '#ffd65c', ic: 'fx-sun', sub: 'Where every adventure starts', text: 'The Fountain of Light sparkles in the middle of town. Praise Parties happen here, the daily news board stands by the fountain, and every path leads somewhere new.', chips: ['Praise Party', 'Today’s News', 'Daily gifts'], thumbs: ['aerial_town_square', 'ui_town_square', 'town_reward_plaza'] },
    { id: 'church', name: 'Kingdomland Church', color: '#8fc8ff', ic: 'fx-cross', sub: 'Bible stories & verses', text: 'Pastor Sam welcomes everyone in. Sit in a pew, hear a Bible story told step by step and learn a verse to keep.', chips: ['30 Bible lessons', 'Verses', 'Story Circle'], thumbs: ['in_church', 'town_church', 'church_front_low'] },
    { id: 'library', name: 'Grand Library', color: '#c9b8ff', ic: 'ic-learn', sub: 'Picture books', text: 'Librarian Ada’s shelves are full of books you can really open — turn the pages of Noah’s Ark, Esther and Zacchaeus.', chips: ['15 books', 'Page-turning', 'Read together'], thumbs: ['in_library', 'town_library'] },
    { id: 'school', name: 'Learning School', color: '#8fe3c0', ic: 'ic-week', sub: 'Letters, numbers & more', text: 'Teacher Joy’s classroom: ABCs, counting, colors, feelings, money and kindness — 20 lessons with pictures and a voice.', chips: ['20 lessons', 'ABC · 123', 'Feelings'], thumbs: ['in_school', 'town_school'] },
    { id: 'theater', name: 'Music & Show Theater', color: '#ff9ec7', ic: 'ic-watch', sub: 'Shows, music & sing-alongs', text: 'Maestro Toby rolls the curtain up on the Kingdomland shows and songs. Grab a seat and sing along.', chips: ['Kingdomland shows', 'Sing-alongs'], thumbs: ['in_theater', 'town_theater'] },
    { id: 'games', name: 'Kingdom Games', color: '#ffc93c', ic: 'ic-play', sub: '20 games on a floating island', text: 'A castle with a floating island of games inside — Catch the Manna, Jericho March, Jonah’s Dive and seventeen more.', chips: ['20 games', 'Stars & coins'], thumbs: ['in_kingdom_games', 'town_kingdom_games'] },
    { id: 'portal', name: 'Time Portal', color: '#8b5cff', ic: 'bd-time-traveler', sub: 'Travel to Bible times', text: 'Professor Tick’s glowing portal. Step through and you’re standing in the story — from the very beginning to the first Easter.', chips: ['9 journeys', 'Christmas & Easter', 'Passport stamps'], thumbs: ['journey_first_christmas', 'journey_jesus_galilee', 'town_time_portal'] },
    { id: 'home', name: 'My Home', color: '#ffb86b', ic: 'ic-home', sub: 'Change friend & outfits', text: 'Your own cozy cottage. Switch friends, try outfits, show off your trophies and say a bedtime prayer.', chips: ['Outfits', 'Trophies', 'Bedtime prayer'], thumbs: ['in_my_home', 'ui_market_wardrobe', 'town_my_home'] },
  ],

  /* map: name, x%, y%, color, icon, line, picture, chips */
  mapPins: [
    ['Town Square', 50, 50, '#ffd65c', '⛲', 'The Fountain of Light, the daily news board and Praise Parties with friends.', 'shots/ui_town_square', ['Praise Party', 'Today’s News']],
    ['Kingdomland Church', 50, 26, '#8fc8ff', '⛪', 'Pastor Sam tells a Bible story step by step — then a verse to keep.', 'shots/in_church', ['30 Bible lessons', 'Verses']],
    ['Grand Library', 28.7, 34.5, '#c9b8ff', '📚', 'Librarian Ada’s page-turning picture books: Noah’s Ark, Esther, Zacchaeus…', 'shots/in_library', ['15 books']],
    ['Learning School', 70, 31, '#8fe3c0', '🎓', 'ABCs, counting, colors, feelings and money with Teacher Joy.', 'shots/in_school', ['20 lessons']],
    ['Music & Show Theater', 13, 49.5, '#ff9ec7', '🎬', 'The Kingdomland shows and sing-alongs on Maestro Toby’s stage.', 'shots/in_theater', ['Shows', 'Songs']],
    ['Kingdom Games', 19.6, 77, '#ffc93c', '🎮', 'A castle with a floating island of 20 games inside.', 'shots/in_kingdom_games', ['20 games']],
    ['My Home', 38.5, 77, '#ffb86b', '🏠', 'Your own cottage: change friends, try outfits, bedtime prayer.', 'shots/in_my_home', ['Outfits', 'Trophies']],
    ['Time Portal', 50, 86, '#8b5cff', '🌀', 'Professor Tick’s portal to Bible times — nine journeys plus Christmas and Easter.', 'shots/journey_first_christmas', ['9 journeys']],
    ['Prayer Garden', 73.4, 59, '#8fe3c0', '🌷', 'A quiet garden with the Jesus statue: “Let the little children come to me.”', 'shots/town_prayer_garden', ['Quiet time']],
    ['Reward Plaza', 88, 47, '#ffd65c', '🏆', 'Stars, badges and unlocks — see how far you’ve come.', 'shots/town_reward_plaza', ['21 badges']],
    ['Sports Field', 86, 80, '#3cc46a', '⚽', 'Soccer and baseball with Coach Kai.', 'img/play-soccer', ['Soccer', 'Baseball']],
    ['Kart Track', 8, 19, '#ff82b6', '🏁', 'Pick a kart, choose a color and race around the lighthouse.', 'img/play-race', ['Karts']],
    ['Galilee Beach', 40.7, 12, '#1fa3e0', '⛵', 'Sand, boats and the Sea of Galilee — where Jesus called His friends.', 'shots/land_galilee_beach', ['Bible land']],
    ['Noah’s Hill', 69.8, 9, '#8b5cff', '🌈', 'The great ark on the hill, with animals lining up two by two.', 'shots/land_noahs_hill', ['Bible land']],
    ['Bethlehem Village', 91.5, 18, '#e0a21c', '⭐', 'The little town where David kept his sheep — and where Jesus was born.', 'shots/land_bethlehem', ['Bible land']],
  ],

  lands: [
    { id: 'forest', name: 'Creation Forest', color: '#6fcf6a', shot: 'land_creation_forest', text: 'In the beginning God made the trees, the animals and the big blue sky!' },
    { id: 'beach', name: 'Galilee Beach', color: '#1fa3e0', shot: 'land_galilee_beach', text: 'Sand, boats and the Sea of Galilee — where Jesus called His friends.' },
    { id: 'noah', name: 'Noah’s Hill', color: '#8b5cff', shot: 'land_noahs_hill', text: 'The great ark on the hill, with animals lining up two by two.' },
    { id: 'bethlehem', name: 'Bethlehem Village', color: '#e0a21c', shot: 'land_bethlehem', text: 'The little town where David watched his sheep — and where Jesus was born.' },
  ],

  eras: [
    { id: 'creation', title: 'The Very Beginning', when: 'In the beginning', place: 'The garden God made', cover: 'era-creation', color: '#2fb37a', blurb: 'See the first light, plant the first garden, gather the animals and meet the first people.' },
    { id: 'noah', title: 'Noah’s Big Boat', when: 'Long, long ago', place: 'The meadow by the ark', cover: 'era-noah', color: '#8b5cff', blurb: 'Help build the ark, lead the animals two by two and see God’s rainbow.' },
    { id: 'joseph', title: 'Joseph and the Colorful Coat', when: '1700 BC', place: 'From Canaan to Egypt', cover: 'era-joseph', color: '#d9742f', blurb: 'Wear the colorful coat, travel to Egypt, fill the storehouses and forgive your brothers.' },
    { id: 'moses', title: 'Moses and the Red Sea', when: '1400 BC', place: 'The shore of the Red Sea', cover: 'era-moses', color: '#e0543c', blurb: 'Lead God’s people, watch the sea split in two, gather manna and see water come from a rock.' },
    { id: 'david', title: 'David the Shepherd Boy', when: '1000 BC', place: 'The hills of Bethlehem', cover: 'era-david', color: '#3cc46a', blurb: 'Find the lost sheep, sing a psalm with David and meet a giant!' },
    { id: 'jonah', title: 'Jonah and the Big Fish', when: '760 BC', place: 'The port of Joppa', cover: 'era-jonah', color: '#0f9bd7', blurb: 'Sail into a storm, meet a very big fish and carry God’s message to Nineveh.' },
    { id: 'daniel', title: 'Daniel and the Lions', when: '540 BC', place: 'The city of Babylon', cover: 'era-daniel', color: '#e0a21c', blurb: 'Pray with Daniel, step into the lions’ den and see how God keeps him safe.' },
    { id: 'jesus', title: 'Jesus by the Sea of Galilee', when: '30 AD', place: 'The shore of Galilee', cover: 'era-jesus', color: '#1fa3e0', blurb: 'Follow Jesus, catch a big net of fish, share bread and see the storm stop.' },
    { id: 'samaritan', title: 'The Good Samaritan', when: '30 AD', place: 'The road to Jericho', cover: 'era-samaritan', color: '#e8498a', blurb: 'Find the hurt traveller, bandage him and be a good neighbour.' },
    { id: 'christmas', title: 'The First Christmas', when: 'Season special', place: 'Little town of Bethlehem', cover: 'era-christmas', color: '#d8324a', season: true, blurb: 'Follow the star to Bethlehem, hear the angels sing and find baby Jesus in the manger.' },
    { id: 'easter', title: 'The First Easter', when: 'Season special', place: 'The city of Jerusalem', cover: 'era-easter', color: '#f08a24', season: true, blurb: 'Wave palm branches for Jesus, share His supper and find the empty tomb. He is alive!' },
  ],

  ribbon: [['kq-eden', 'Creation'], ['kq-noahs-ark', 'Noah’s Ark'], ['kq-babel', 'Tower of Babel'], ['kq-abraham', 'Abraham'], ['kq-joseph', 'Joseph'], ['kq-moses-basket', 'Baby Moses'], ['kq-burning-bush', 'The Burning Bush'], ['kq-red-sea', 'The Red Sea'], ['kq-sinai', 'Mount Sinai'], ['kq-jericho', 'Jericho'], ['kq-ruth', 'Ruth'], ['kq-samuel', 'Samuel'], ['kq-david', 'David & Goliath'], ['kq-elijah', 'Elijah'], ['kq-jonah', 'Jonah'], ['kq-daniel', 'Daniel'], ['kq-bethlehem', 'Bethlehem'], ['kq-galilee', 'Galilee'], ['kq-zacchaeus', 'Zacchaeus'], ['kq-tomb', 'He is alive!']],

  lessons: ['God Made Everything', 'Adam and Eve in the Garden', 'Noah Builds the Ark', 'The Tower of Babel', 'Abraham Counts the Stars', 'Joseph’s Colorful Coat', 'Baby Moses in the Basket', 'Moses and the Burning Bush', 'Crossing the Red Sea', 'The Ten Commandments', 'The Walls of Jericho', 'Ruth’s Kindness', 'God Calls Samuel', 'David and the Giant', 'Elijah and the Ravens', 'Jonah and the Big Fish', 'Esther the Brave Queen', 'Daniel and the Lions', 'Three Brave Friends', 'Jesus is Born', 'The Wise Men Follow the Star', 'Jesus is Baptized', 'Jesus Calms the Storm', 'Jesus Feeds the Crowd', 'The Good Samaritan', 'The Son Who Came Home', 'Zacchaeus Climbs a Tree', 'The Lost Sheep', 'Jesus is Alive!', 'Paul Meets Jesus on the Road'],

  school: ['ABC Adventure', 'Counting Fun', 'Rainbow Colors', 'Animal Friends', 'Where Do Puddles Go?', 'Save, Share, Spend', 'Brave Ruby Bridges', 'My Family', 'My Feelings', 'My Body', 'Weather & Seasons', 'Community Helpers', 'Kind Hands', 'Move & Play', 'Healthy Me', 'My Clothes', 'Yummy Food', 'At School', 'At the Beach', 'Toys & Play'],

  tv: [['tv-marvelous-light', 'Marvelous Light'], ['tv-bible-series', 'The Bible Series'], ['tv-three-little-words', 'Three Little Words'], ['tv-gabby-galactic', 'Gabby Galactic'], ['tv-little-agent', 'Little Agent'], ['tv-h3-teacher', 'H3 Teacher'], ['tv-my-friend-t', 'My Friend T'], ['tv-shape-song', 'Shape Song']],

  games: [['hub-1-memory', 'Bible Memory', 'Match the Bible friends'], ['hub-2-catch', 'Catch the Manna', ''], ['hub-3-noah', 'Noah’s Pairs', ''], ['hub-4-verse', 'Verse Builder', ''], ['hub-5-trivia', 'Bible Trivia', ''], ['hub-6-david', 'David’s Aim', ''], ['hub-7-find', 'Find the Cross', ''], ['hub-8-tap', 'Faith Tap', ''], ['hub-9-words', 'Word Search', ''], ['hub-10-path', 'Path of Light', ''], ['hub-11-ark', 'Ark Builder', ''], ['hub-12-dive', 'Jonah’s Dive', ''], ['hub-13-fruit', 'Fruit of the Spirit', ''], ['hub-14-armor', 'Armor of God', ''], ['hub-15-coins', 'Kingdom Coins', ''], ['hub-16-jericho', 'Jericho March', ''], ['hub-17-star', 'Star of Bethlehem', ''], ['hub-18-abc', 'Alpha-Bots ABC', ''], ['hub-19-shapes', 'Shape Song Sort', ''], ['hub-20-run', 'Kingdom Run', '']],

  badges: [['bd-first-star', 'First Star'], ['bd-bible-explorer', 'Bible Explorer'], ['bd-prayer-friend', 'Prayer Friend'], ['bd-verse-keeper', 'Verse Keeper'], ['bd-good-friend', 'Good Friend'], ['bd-time-traveler', 'Time Traveler'], ['bd-bookworm', 'Bookworm'], ['bd-learner', 'Learner'], ['bd-bible-champ', 'Bible Champ'], ['bd-together', 'Together'], ['bd-movie-buddy', 'Movie Buddy'], ['bd-gamer', 'Gamer'], ['bd-racer', 'Racer'], ['bd-star-hunter', 'Star Hunter'], ['bd-explorer', 'Explorer'], ['bd-adventurer', 'Adventurer'], ['bd-quest-master', 'Quest Master'], ['bd-sticker-fan', 'Sticker Fan'], ['bd-christmas-star', 'Christmas Star'], ['bd-easter-joy', 'Easter Joy'], ['bd-farmer', 'Farmer']],

  gallery: [
    ['ui_town_square', 'The Town Square, with the real app menu'], ['aerial_town_square', 'Kingdomland from the sky'], ['in_church', 'Inside Kingdomland Church'],
    ['in_library', 'The Grand Library'], ['journey_noah', 'Time Portal: Noah’s Big Boat'], ['in_school', 'Teacher Joy’s classroom'],
    ['journey_david', 'Time Portal: David the Shepherd Boy'], ['in_theater', 'Music & Show Theater'], ['town_time_portal', 'Professor Tick’s Time Portal'],
    ['journey_jesus_galilee', 'Time Portal: Jesus by the Sea of Galilee'], ['in_kingdom_games', 'Kingdom Games'], ['ui_market_wardrobe', 'Kingdom Market fitting room'],
  ],
};
