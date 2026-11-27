// Oyun verileri. GTA VI resmî çıkış kontrolü: 27 Kasım 2026.
const GAMES = [
  {
    id: "elden-ring",
    name: "Elden Ring",
    steam: 1245620,
    genre: {
      en: "RPG",
      tr: "RPG",
    },
    year: 2022,
    score: 9.7,
    studio: "FromSoftware",
    platform: "PC · PS5 · Xbox",
    tagline: {
      en: "Chasing the lost grace",
      tr: "Kayıp lütfun peşinde",
    },
    summary: {
      en: "A vast world where every discovery opens a new path and every victory becomes a story worth telling.",
      tr: "Devasa bir dünyanın her köşesinde yeni bir keşif, her zaferinde unutulmaz bir hikâye.",
    },
    pro: {
      en: "An open world that rewards curiosity and freedom.",
      tr: "Keşfetmenin ödüllendirildiği özgür bir açık dünya.",
    },
    con: {
      en: "Demanding encounters require patience from newcomers.",
      tr: "Zorlu karşılaşmalar yeni oyuncular için sabır istiyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/library_hero.jpg",
    userScore: 9.4,
    localWide: "assets/offline/810d7d732c73ff9732f1.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_943bf6fe62352757d9070c1d33e50b92fe8539f1.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_943bf6fe62352757d9070c1d33e50b92fe8539f1.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/483e2b9d433e706c4ddc.jpg",
        localThumb: "assets/offline/ac8c99e9350d416afddd.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_dcdac9e4b26ac0ee5248bfd2967d764fd00cdb42.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_dcdac9e4b26ac0ee5248bfd2967d764fd00cdb42.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/b1aa0c2778110dfbeb85.jpg",
        localThumb: "assets/offline/904e76940a0694362341.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_3c41384a24d86dddd58a8f61db77f9dc0bfda8b5.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_3c41384a24d86dddd58a8f61db77f9dc0bfda8b5.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/88f9ace914c059024442.jpg",
        localThumb: "assets/offline/661a54fe009524f9768b.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_e0316c76f8197405c1312d072b84331dd735d60b.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_e0316c76f8197405c1312d072b84331dd735d60b.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/d75cff570f4a9bffd9d0.jpg",
        localThumb: "assets/offline/bd4ac49a0e3466a62b49.jpg",
      },
    ],
  },
  {
    id: "baldurs-gate-3",
    name: "Baldur’s Gate 3",
    steam: 1086940,
    genre: {
      en: "RPG",
      tr: "RPG",
    },
    year: 2023,
    score: 9.8,
    studio: "Larian Studios",
    platform: "PC · PS5 · Xbox",
    tagline: {
      en: "Every choice tells a story",
      tr: "Her seçim yeni bir hikâye",
    },
    summary: {
      en: "The bonds you build and the choices you make are the true heroes of this magical journey.",
      tr: "Arkadaşlarınla kurduğun bağlar ve verdiğin kararlar, bu büyülü yolculuğun gerçek kahramanı.",
    },
    pro: {
      en: "Your decisions meaningfully reshape the story.",
      tr: "Kararların hikâyeyi anlamlı biçimde değiştiriyor.",
    },
    con: {
      en: "Its rich systems take time to learn.",
      tr: "Yoğun sistemler başlangıçta öğrenme gerektiriyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1086940/library_hero.jpg",
    userScore: 9.5,
    localWide: "assets/offline/5f53706b68d079c18cde.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/ss_c73bc54415178c07fef85f54ee26621728c77504.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/ss_c73bc54415178c07fef85f54ee26621728c77504.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/987c3fed161f3d5e7196.jpg",
        localThumb: "assets/offline/81ecd0942cabdb710a76.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/ss_73d93bea842b93914d966622104dcb8c0f42972b.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/ss_73d93bea842b93914d966622104dcb8c0f42972b.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/30d562cc02221751ab83.jpg",
        localThumb: "assets/offline/efc55c3150e6a7b3b4ee.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/ss_cf936d31061b58e98e0c646aee00e6030c410cda.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/ss_cf936d31061b58e98e0c646aee00e6030c410cda.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/485a6962c704210d0cf4.jpg",
        localThumb: "assets/offline/8573016a3b256723dcfc.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/ss_b6a6ee6e046426d08ceea7a4506a1b5f44181543.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/ss_b6a6ee6e046426d08ceea7a4506a1b5f44181543.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/2e02c31d398edfdf1e13.jpg",
        localThumb: "assets/offline/cd8114e0330f3790ef57.jpg",
      },
    ],
  },
  {
    id: "red-dead-redemption-2",
    name: "Red Dead Redemption 2",
    steam: 1174180,
    genre: {
      en: "Action",
      tr: "Aksiyon",
    },
    year: 2018,
    score: 9.6,
    studio: "Rockstar Games",
    platform: "PC · PS4 · Xbox",
    tagline: {
      en: "The last tale of the Wild West",
      tr: "Vahşi Batı’nın son hikâyesi",
    },
    summary: {
      en: "Join Arthur Morgan in a changing world for a thoughtful journey about loyalty and freedom.",
      tr: "Arthur Morgan ile değişen bir dünyanın içinde, sadakat ve özgürlük üzerine ağır ama etkileyici bir yolculuk.",
    },
    pro: {
      en: "Its living world and characters form a compelling whole.",
      tr: "Canlı dünya ve karakterler güçlü bir bütün oluşturuyor.",
    },
    con: {
      en: "The slow pace may not suit every play style.",
      tr: "Yavaş tempo herkesin oyun tarzına uymayabilir.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/library_hero.jpg",
    userScore: 9.3,
    localWide: "assets/offline/31a96d7c13023ffdeb40.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_66b553f4c209476d3e4ce25fa4714002cc914c4f.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_66b553f4c209476d3e4ce25fa4714002cc914c4f.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/db0ea8a1a396f62ac706.jpg",
        localThumb: "assets/offline/82b6e0464ec4b260aa43.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_bac60bacbf5da8945103648c08d27d5e202444ca.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_bac60bacbf5da8945103648c08d27d5e202444ca.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/55c8676b3746dedcd4b6.jpg",
        localThumb: "assets/offline/2f81b9ef59762386960c.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_668dafe477743f8b50b818d5bbfcec669e9ba93e.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_668dafe477743f8b50b818d5bbfcec669e9ba93e.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/c9e491874d51a895fc5b.jpg",
        localThumb: "assets/offline/113e77df723c59960248.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_4ce07ae360b166f0f650e9a895a3b4b7bf15e34f.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_4ce07ae360b166f0f650e9a895a3b4b7bf15e34f.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/6d8f1c8a240e55a96c2d.jpg",
        localThumb: "assets/offline/4f65e39c3851a2355cfa.jpg",
      },
    ],
  },
  {
    id: "cyberpunk-2077",
    name: "Cyberpunk 2077",
    steam: 1091500,
    genre: {
      en: "RPG",
      tr: "RPG",
    },
    year: 2020,
    score: 8.9,
    studio: "CD Projekt RED",
    platform: "PC · PS5 · Xbox",
    tagline: {
      en: "Night City is waiting",
      tr: "Night City seni bekliyor",
    },
    summary: {
      en: "Neon lights, dangerous deals and a future that pushes the limits of identity.",
      tr: "Neon ışıkları, tehlikeli anlaşmalar ve kimliğin sınırlarını zorlayan bir gelecek.",
    },
    pro: {
      en: "The city atmosphere and character stories are captivating.",
      tr: "Şehir atmosferi ve karakter hikâyeleri çok etkileyici.",
    },
    con: {
      en: "Some open-world activities become repetitive.",
      tr: "Bazı açık dünya etkinlikleri tekrara düşüyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/library_hero.jpg",
    userScore: 8.6,
    localWide: "assets/offline/842c7710219d02134521.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/842c7710219d02134521.jpg",
        localThumb: "assets/offline/842c7710219d02134521.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
        kind: "cover",
        local: "assets/offline/371791fa275d09220743.jpg",
        localThumb: "assets/offline/371791fa275d09220743.jpg",
      },
    ],
  },
  {
    id: "god-of-war",
    name: "God of War",
    steam: 1593500,
    genre: {
      en: "Action",
      tr: "Aksiyon",
    },
    year: 2018,
    score: 9.5,
    studio: "Santa Monica Studio",
    platform: "PC · PS4 · PS5",
    tagline: {
      en: "Even gods can change",
      tr: "Tanrılar da değişir",
    },
    summary: {
      en: "Travel with Kratos and Atreus through the myths and discover what it means to be a father and a son.",
      tr: "Kratos ve Atreus ile mitlerin arasında, baba ve oğul olmanın anlamını arayan bir macera.",
    },
    pro: {
      en: "Combat and storytelling strike an excellent balance.",
      tr: "Dövüş sistemi ve anlatım dengesi çok başarılı.",
    },
    con: {
      en: "Enemy variety is limited in some areas.",
      tr: "Düşman çeşitliliği bazı bölümlerde sınırlı.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1593500/library_hero.jpg",
    userScore: 9.2,
    localWide: "assets/offline/359e551828b83fd3ff09.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1593500/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1593500/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/359e551828b83fd3ff09.jpg",
        localThumb: "assets/offline/359e551828b83fd3ff09.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg",
        kind: "cover",
        local: "assets/offline/80671b1183c65a37234c.jpg",
        localThumb: "assets/offline/80671b1183c65a37234c.jpg",
      },
    ],
  },
  {
    id: "hollow-knight",
    name: "Hollow Knight",
    steam: 367520,
    genre: {
      en: "Bağımsız",
      tr: "Bağımsız",
    },
    year: 2017,
    score: 9.3,
    studio: "Team Cherry",
    platform: "PC · PS4 · Xbox · Switch",
    tagline: {
      en: "Secrets of a silent kingdom",
      tr: "Sessiz bir krallığın sırları",
    },
    summary: {
      en: "Descend into Hallownest for elegant combat, lost paths and a haunting atmosphere.",
      tr: "Hallownest’in derinliklerinde zarif dövüşler, kayıp yollar ve büyüleyici bir atmosfer.",
    },
    pro: {
      en: "The map design and hand-drawn art make exploration special.",
      tr: "Harita tasarımı ve çizimler keşfi özel kılıyor.",
    },
    con: {
      en: "Finding your way can be challenging at first.",
      tr: "Yön bulmak başlangıçta zorlayıcı olabilir.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/367520/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/367520/library_hero.jpg",
    userScore: 9,
    localWide: "assets/offline/6094fb7137acec143e81.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_5384f9f8b96a0b9934b2bc35a4058376211636d2.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_5384f9f8b96a0b9934b2bc35a4058376211636d2.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/c13327f895e35f6ad04d.jpg",
        localThumb: "assets/offline/6886c8838375504f5187.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_d5b6edd94e77ba6db31c44d8a3c09d807ab27751.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_d5b6edd94e77ba6db31c44d8a3c09d807ab27751.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/8af2c92c2fa8a7b9647a.jpg",
        localThumb: "assets/offline/7b2f9153123b78a9c4ca.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_a81e4231cc8d55f58b51a4a938898af46503cae5.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_a81e4231cc8d55f58b51a4a938898af46503cae5.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/82aa72c7b1ded8d9b9fb.jpg",
        localThumb: "assets/offline/b181e4dab0b6023b094b.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_62e10cf506d461e11e050457b08aa0e2a1c078d0.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_62e10cf506d461e11e050457b08aa0e2a1c078d0.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/251025ba5fcaae7fe158.jpg",
        localThumb: "assets/offline/6250a70a45346173c98a.jpg",
      },
    ],
  },
  {
    id: "hades",
    name: "Hades",
    steam: 1145360,
    genre: {
      en: "Bağımsız",
      tr: "Bağımsız",
    },
    year: 2020,
    score: 9.4,
    studio: "Supergiant Games",
    platform: "PC · PS4 · Xbox · Switch",
    tagline: {
      en: "An escape from the underworld",
      tr: "Yeraltından bir kaçış",
    },
    summary: {
      en: "A different battle with every attempt, and a new conversation waiting every time you return.",
      tr: "Her denemede değişen bir mücadele; her dönüşte seni bekleyen yeni bir sohbet.",
    },
    pro: {
      en: "Fluid combat and the narrative loop reinforce each other.",
      tr: "Akıcı dövüşler ve anlatım döngüsü birbirini besliyor.",
    },
    con: {
      en: "Repeated rooms can feel tiring during long sessions.",
      tr: "Tekrarlanan odalar uzun oturumlarda yorabilir.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145360/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145360/library_hero.jpg",
    userScore: 9.1,
    localWide: "assets/offline/9c88d14ab213afa6a6ba.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/ss_c0fed447426b69981cf1721756acf75369801b31.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/ss_c0fed447426b69981cf1721756acf75369801b31.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/bd0a21b78bdf5fcc6e70.jpg",
        localThumb: "assets/offline/909bd334858914b54c35.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/ss_8a9f0953e8a014bd3df2789c2835cb787cd3764d.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/ss_8a9f0953e8a014bd3df2789c2835cb787cd3764d.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/96b5f60023b3482dbc81.jpg",
        localThumb: "assets/offline/f0f74b4e0a4e5975b4bd.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/ss_68300459a8c3daacb2ec687adcdbf4442fcc4f47.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/ss_68300459a8c3daacb2ec687adcdbf4442fcc4f47.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/cc6404b4ba33bbb34fc9.jpg",
        localThumb: "assets/offline/3e490b19b4b8253b8f6e.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/ss_bcb499a0dd001f4101823f99ec5094d2872ba6ee.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/ss_bcb499a0dd001f4101823f99ec5094d2872ba6ee.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/827d8ee31d7938dadc86.jpg",
        localThumb: "assets/offline/ed7c75c5d41e575f20a4.jpg",
      },
    ],
  },
  {
    id: "the-witcher-3",
    name: "The Witcher 3",
    steam: 292030,
    genre: {
      en: "RPG",
      tr: "RPG",
    },
    year: 2015,
    score: 9.5,
    studio: "CD Projekt RED",
    platform: "PC · PS5 · Xbox · Switch",
    tagline: {
      en: "Beyond the monsters",
      tr: "Canavarların ötesinde",
    },
    summary: {
      en: "For Geralt, the hardest part is not hunting monsters but deciding what is right.",
      tr: "Geralt’ın yolculuğunda asıl zor olan canavarları avlamak değil, doğru kararı vermek.",
    },
    pro: {
      en: "Side quests are as compelling as the main story.",
      tr: "Yan görevler ana hikâye kadar güçlü.",
    },
    con: {
      en: "Movement and combat can sometimes feel heavy.",
      tr: "Hareket ve dövüş hissi bazen ağır kalıyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/292030/library_hero.jpg",
    userScore: 9.2,
    localWide: "assets/offline/723f2f8db7912a6dd199.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/f7f564ecedd09b3e503b071a637aeefdedbeedd8/ss_f7f564ecedd09b3e503b071a637aeefdedbeedd8.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/f7f564ecedd09b3e503b071a637aeefdedbeedd8/ss_f7f564ecedd09b3e503b071a637aeefdedbeedd8.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/80fb2e6f3391757336e1.jpg",
        localThumb: "assets/offline/c70926b26b5562694664.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/0a38e4d0d57f15934772dbe09b322d08132d5518/ss_0a38e4d0d57f15934772dbe09b322d08132d5518.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/0a38e4d0d57f15934772dbe09b322d08132d5518/ss_0a38e4d0d57f15934772dbe09b322d08132d5518.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/949069db80b10ecef533.jpg",
        localThumb: "assets/offline/b29c81b9768b353d4127.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/19c03c2b997d3a393fc629fd42f55ddb4a3d8dd0/ss_19c03c2b997d3a393fc629fd42f55ddb4a3d8dd0.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/19c03c2b997d3a393fc629fd42f55ddb4a3d8dd0/ss_19c03c2b997d3a393fc629fd42f55ddb4a3d8dd0.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/1ce5811d1dce6c015f65.jpg",
        localThumb: "assets/offline/b80facf86f94da9dfa60.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/3a3f430982cc3bccac1633d3ea60a30bf3d1ae9e/ss_3a3f430982cc3bccac1633d3ea60a30bf3d1ae9e.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/3a3f430982cc3bccac1633d3ea60a30bf3d1ae9e/ss_3a3f430982cc3bccac1633d3ea60a30bf3d1ae9e.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/f71765bcb8bfa21613d3.jpg",
        localThumb: "assets/offline/594128d5cec95a77e620.jpg",
      },
    ],
  },
  {
    id: "sekiro",
    name: "Sekiro: Shadows Die Twice",
    steam: 814380,
    genre: {
      en: "Action",
      tr: "Aksiyon",
    },
    year: 2019,
    score: 9.2,
    studio: "FromSoftware",
    platform: "PC · PS4 · Xbox",
    tagline: {
      en: "One blade. A thousand battles.",
      tr: "Bir kılıç. Bin mücadele.",
    },
    summary: {
      en: "Find the rhythm, read your opponent and get back up after every defeat.",
      tr: "Ritmi yakala, rakibini oku ve her yenilgiden sonra yeniden ayağa kalk.",
    },
    pro: {
      en: "The rhythm of attack and defense is deeply satisfying.",
      tr: "Savunma ve saldırı ritmi son derece tatmin edici.",
    },
    con: {
      en: "Its difficulty leaves little room for flexible options.",
      tr: "Zorluk seviyesi esnek seçenekler sunmuyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/814380/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/814380/library_hero.jpg",
    userScore: 8.9,
    localWide: "assets/offline/54403372057f0a094310.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_0f7b0f8ed9ffc49aba26f9328caa9a1d59ad60f0.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_0f7b0f8ed9ffc49aba26f9328caa9a1d59ad60f0.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/cf82cc8746954fb1f520.jpg",
        localThumb: "assets/offline/18f19025b507b7f12ee4.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_2685dd844a2a523b6c7ec207d46a538db6a908cd.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_2685dd844a2a523b6c7ec207d46a538db6a908cd.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/494b8642d4b64a28bc45.jpg",
        localThumb: "assets/offline/90720a65795d5d4ece72.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_15f0e9982621aed44900215ad283811af0779b1d.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_15f0e9982621aed44900215ad283811af0779b1d.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/29d1b58e1e6bcafbcdbb.jpg",
        localThumb: "assets/offline/aa556451f8d7f9718d7c.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_1e6f5540866a5564d65df915c22fe1e57e336a6f.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_1e6f5540866a5564d65df915c22fe1e57e336a6f.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/95a814d861d1b0160626.jpg",
        localThumb: "assets/offline/1c39e1d75c6a38ea910c.jpg",
      },
    ],
  },
  {
    id: "stardew-valley",
    name: "Stardew Valley",
    steam: 413150,
    genre: {
      en: "Simulation",
      tr: "Simülasyon",
    },
    year: 2016,
    score: 9.1,
    studio: "ConcernedApe",
    platform: "PC · PS4 · Xbox · Switch",
    tagline: {
      en: "A small life, big dreams",
      tr: "Küçük bir hayat, büyük hayaller",
    },
    summary: {
      en: "Build your farm, get to know the town and set your own daily rhythm.",
      tr: "Kendi çiftliğini kur, kasabayı tanı ve günün ritmini kendin belirle.",
    },
    pro: {
      en: "Freeform progress and a warm atmosphere make it relaxing.",
      tr: "Özgür ilerleyiş ve sıcak atmosfer rahatlatıcı.",
    },
    con: {
      en: "Daily chores may become repetitive over time.",
      tr: "Günlük işler zamanla tekrara dönüşebilir.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/413150/library_hero.jpg",
    userScore: 8.8,
    localWide: "assets/offline/5e753605a97385066adb.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_b887651a93b0525739049eb4194f633de2df75be.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_b887651a93b0525739049eb4194f633de2df75be.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/6d8a7d950c3fd23f1aa3.jpg",
        localThumb: "assets/offline/b24c07a239647588e054.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_9ac899fe2cda15d48b0549bba77ef8c4a090a71c.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_9ac899fe2cda15d48b0549bba77ef8c4a090a71c.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/89e2d43a888329e17a80.jpg",
        localThumb: "assets/offline/f4993f15d49af7e35d45.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_4fa0866709ede3753fdf2745349b528d5e8c4054.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_4fa0866709ede3753fdf2745349b528d5e8c4054.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/42f65036f887f19cb3df.jpg",
        localThumb: "assets/offline/4c636a245b1e57b5e7ec.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_d836f0a5b0447fb6a2bdb0a6ac5f954949d3c41e.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_d836f0a5b0447fb6a2bdb0a6ac5f954949d3c41e.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/574ca3da8beb1a227d23.jpg",
        localThumb: "assets/offline/dec74b2e00f97892ad5d.jpg",
      },
    ],
  },
  {
    id: "forza-horizon-5",
    name: "Forza Horizon 5",
    steam: 1551360,
    genre: {
      en: "Racing",
      tr: "Yarış",
    },
    year: 2021,
    score: 9,
    studio: "Playground Games",
    platform: "PC · Xbox",
    tagline: {
      en: "The road never ends",
      tr: "Yolun sonu yok",
    },
    summary: {
      en: "A celebration of cars where speed meets exploration amid the colors of Mexico.",
      tr: "Meksika’nın renkleri arasında, hız ve keşfin buluştuğu bir otomobil festivali.",
    },
    pro: {
      en: "Driving feels great, and the environments are varied.",
      tr: "Sürüş hissi ve çevre çeşitliliği çok başarılı.",
    },
    con: {
      en: "The sheer number of events can be distracting.",
      tr: "Etkinlik bolluğu bazen odağı dağıtıyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/library_hero.jpg",
    userScore: 8.7,
    localWide: "assets/offline/9b99802b3839c7cf7b59.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/ss_cf56e25a0290556ba83229eb0ab370d10be0407c.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/ss_cf56e25a0290556ba83229eb0ab370d10be0407c.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/906a09cc8d31b039ec28.jpg",
        localThumb: "assets/offline/1231f9256eabbe610d8e.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/ss_00f0090174380eeaf8753bd3d1028b6772c3aebf.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/ss_00f0090174380eeaf8753bd3d1028b6772c3aebf.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/bb76b1924f2789eb0e9a.jpg",
        localThumb: "assets/offline/6e9cb60d95c45b73b375.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/ss_b65236b365315ebb6da6114ce42cd74b59cab3c8.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/ss_b65236b365315ebb6da6114ce42cd74b59cab3c8.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/19037aae833e88cd2a23.jpg",
        localThumb: "assets/offline/20116ae36d234dc5df8b.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/ss_0a13a7ccd38e7c3e6a5f1720050732833b53b6a8.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/ss_0a13a7ccd38e7c3e6a5f1720050732833b53b6a8.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/b6992e13941224830760.jpg",
        localThumb: "assets/offline/3be9ab953bc05cd4a361.jpg",
      },
    ],
  },
  {
    id: "doom-eternal",
    name: "DOOM Eternal",
    steam: 782330,
    genre: {
      en: "FPS",
      tr: "FPS",
    },
    year: 2020,
    score: 9.1,
    studio: "id Software",
    platform: "PC · PS4 · Xbox · Switch",
    tagline: {
      en: "Stopping is not an option",
      tr: "Durmak bir seçenek değil",
    },
    summary: {
      en: "An intense action experience built around speed, reflexes and resource management.",
      tr: "Hız, refleks ve kaynak yönetimi üzerine kurulu yoğun bir aksiyon deneyimi.",
    },
    pro: {
      en: "Arena combat and music work brilliantly together.",
      tr: "Dövüş arenası akışı ve müzik birbirini tamamlıyor.",
    },
    con: {
      en: "Platforming sections can interrupt the action.",
      tr: "Platform bölümleri aksiyon ritmini kesebiliyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/782330/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/782330/library_hero.jpg",
    userScore: 8.8,
    localWide: "assets/offline/8a71e73ff9cf596c9ff7.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/782330/ss_4f93a7c5003d49cb32f6c0c6e547452b284580a0.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/782330/ss_4f93a7c5003d49cb32f6c0c6e547452b284580a0.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/d22bc0a951c10a9a0c96.jpg",
        localThumb: "assets/offline/e482df67bf381a39aece.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/782330/ss_7e6a2148321c8024285e3924903d8897cac95358.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/782330/ss_7e6a2148321c8024285e3924903d8897cac95358.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/736566e7dbf1cd7f2e49.jpg",
        localThumb: "assets/offline/12d52a6756e74decb3ca.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/782330/ss_af3b43c4be0029b52ceefaf55ebe1918e2cb3471.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/782330/ss_af3b43c4be0029b52ceefaf55ebe1918e2cb3471.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/89238b1488105cab899c.jpg",
        localThumb: "assets/offline/83b03ddde3f37f3b8918.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/782330/ss_ebd31ded4723e991446ededa9e65c980f988567d.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/782330/ss_ebd31ded4723e991446ededa9e65c980f988567d.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/489e363d4e012976c417.jpg",
        localThumb: "assets/offline/41081a35514e010b37ed.jpg",
      },
    ],
  },
  {
    id: "resident-evil-4",
    name: "Resident Evil 4",
    steam: 2050650,
    genre: {
      en: "Horror",
      tr: "Korku",
    },
    year: 2023,
    score: 9.2,
    studio: "Capcom",
    platform: "PC · PS5 · Xbox",
    tagline: {
      en: "Return to the nightmare",
      tr: "Korkuya yeniden dön",
    },
    summary: {
      en: "Leon’s journey returns, walking a fine line between tension and action.",
      tr: "Leon’un yolculuğu, gerilim ve aksiyon arasındaki ince çizgide yeniden hayat buluyor.",
    },
    pro: {
      en: "Tension and combat are well balanced.",
      tr: "Gerilim ve mücadele temposu iyi dengelenmiş.",
    },
    con: {
      en: "Some transitions between chapters feel rushed.",
      tr: "Bazı bölüm geçişleri hızlı hissettirebiliyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/library_hero.jpg",
    userScore: 8.9,
    localWide: "assets/offline/f99ea6c61e39aafc1277.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/ss_59d1b19964cc532213df92c8287b75a0bffeb33c.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/ss_59d1b19964cc532213df92c8287b75a0bffeb33c.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/dce08689df733bff4ca3.jpg",
        localThumb: "assets/offline/9a43f6a287dcf07a694a.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/ss_ab807f8ad9e968a620777caf483cb6020367b9ee.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/ss_ab807f8ad9e968a620777caf483cb6020367b9ee.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/e10e03e3d1cd00c4fdbf.jpg",
        localThumb: "assets/offline/0dd9087dd426d946d9ef.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/ss_0442f7fb4327d79802c2db8ea8d23d228a28d896.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/ss_0442f7fb4327d79802c2db8ea8d23d228a28d896.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/84245baa67c47a92c12f.jpg",
        localThumb: "assets/offline/99d59623703234da70a2.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/ss_69810f4cd155912fdfdd21da70181df7d454c874.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/ss_69810f4cd155912fdfdd21da70181df7d454c874.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/974de9d4121dbddeab53.jpg",
        localThumb: "assets/offline/8597ed92cd35a9b7245c.jpg",
      },
    ],
  },
  {
    id: "portal-2",
    name: "Portal 2",
    steam: 620,
    genre: {
      en: "Bulmaca",
      tr: "Bulmaca",
    },
    year: 2011,
    score: 9.4,
    studio: "Valve",
    platform: "PC · PS3 · Xbox",
    tagline: {
      en: "A different way to think",
      tr: "Düşünmenin başka bir yolu",
    },
    summary: {
      en: "A portal gun, inventive puzzles and a surprisingly funny laboratory.",
      tr: "Bir portal silahı, yaratıcı bulmacalar ve beklenmedik derecede komik bir laboratuvar.",
    },
    pro: {
      en: "Puzzles offer a natural learning curve.",
      tr: "Bulmacalar doğal bir öğrenme eğrisi sunuyor.",
    },
    con: {
      en: "The main adventure leaves you wanting more.",
      tr: "Ana macera bittiğinde daha fazlasını istiyorsun.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/620/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/620/library_hero.jpg",
    userScore: 9.1,
    localWide: "assets/offline/72b35c24d5a2a81cf249.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/620/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/620/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/72b35c24d5a2a81cf249.jpg",
        localThumb: "assets/offline/72b35c24d5a2a81cf249.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/620/header.jpg",
        thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/620/header.jpg",
        kind: "cover",
        local: "assets/offline/40567279961f5e730cf5.jpg",
        localThumb: "assets/offline/40567279961f5e730cf5.jpg",
      },
    ],
  },
  {
    id: "disco-elysium",
    name: "Disco Elysium",
    steam: 632470,
    genre: {
      en: "RPG",
      tr: "RPG",
    },
    year: 2019,
    score: 9.3,
    studio: "ZA/UM",
    platform: "PC · PS5 · Xbox · Switch",
    tagline: {
      en: "Your hardest case: yourself",
      tr: "En zor vaka: kendin",
    },
    summary: {
      en: "Inside the mind of a detective with no memory, every thought starts a new argument.",
      tr: "Hafızasını kaybetmiş bir dedektifin zihninde, her düşünce yeni bir tartışma başlatıyor.",
    },
    pro: {
      en: "The writing and dialogue have remarkable depth.",
      tr: "Yazım ve diyaloglar çok katmanlı.",
    },
    con: {
      en: "Its reading-heavy pace requires patience.",
      tr: "Yoğun okuma temposu sabır gerektiriyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/632470/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/632470/library_hero.jpg",
    userScore: 9,
    localWide: "assets/offline/9a147163a29014bb4a72.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/632470/ss_b3694e99ffdb686d1bbbbe16a540d3d2ccd509c4.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/632470/ss_b3694e99ffdb686d1bbbbe16a540d3d2ccd509c4.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/47cb826c352e92d7eccd.jpg",
        localThumb: "assets/offline/bf33c92c06879a88d033.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/632470/ss_9125a718ee9ba85386ae5d4eb820f3266073fc97.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/632470/ss_9125a718ee9ba85386ae5d4eb820f3266073fc97.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/210b8ea5e167210e4c65.jpg",
        localThumb: "assets/offline/a4e459c024d86f65c14e.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/632470/ss_4f5fdc3cf42feca8dafb1f7d2910ef96e62708a2.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/632470/ss_4f5fdc3cf42feca8dafb1f7d2910ef96e62708a2.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/18e4cc79fa36d2aae041.jpg",
        localThumb: "assets/offline/2e6c7f92d6adf93fa912.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/632470/ss_fc6969799ebf19fd2a2c8a986c9419e053606a17.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/632470/ss_fc6969799ebf19fd2a2c8a986c9419e053606a17.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/39063a3f72d09dfd2dd9.jpg",
        localThumb: "assets/offline/22daa2e52058ff5094c6.jpg",
      },
    ],
  },
  {
    id: "outer-wilds",
    name: "Outer Wilds",
    steam: 753640,
    genre: {
      en: "Adventure",
      tr: "Macera",
    },
    year: 2019,
    score: 9.4,
    studio: "Mobius Digital",
    platform: "PC · PS4 · Xbox · Switch",
    tagline: {
      en: "Let curiosity lead you",
      tr: "Merakın seni götürsün",
    },
    summary: {
      en: "Explore the great mysteries of a small solar system, guided only by curiosity.",
      tr: "Küçük bir güneş sisteminde büyük sırları, yalnızca merakınla keşfet.",
    },
    pro: {
      en: "Knowledge-based progress makes discovery meaningful.",
      tr: "Bilgiye dayalı ilerleme keşfi anlamlı kılıyor.",
    },
    con: {
      en: "The controls take some getting used to.",
      tr: "Kontroller ilk saatlerde alışma istiyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/753640/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/753640/library_hero.jpg",
    userScore: 9.1,
    localWide: "assets/offline/92528af65bad60a26bb1.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/753640/ss_ec95a283483f0438be40d033f08b9d956e748d54.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/753640/ss_ec95a283483f0438be40d033f08b9d956e748d54.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/c4c331fc174433736356.jpg",
        localThumb: "assets/offline/82d207a7006e39c17c71.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/753640/ss_09f0fa8d9b8d7da1408cf4e03303d896cbd9be18.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/753640/ss_09f0fa8d9b8d7da1408cf4e03303d896cbd9be18.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/0911ca29d029b8dfadc1.jpg",
        localThumb: "assets/offline/fabdc96943176d17b357.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/753640/ss_c624a6b8edca0d451605592edd927dbcc14917a8.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/753640/ss_c624a6b8edca0d451605592edd927dbcc14917a8.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/e4469b8c4ee0563f8e05.jpg",
        localThumb: "assets/offline/8682f7d7dca9d5abc319.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/753640/ss_8683942f8d09eec32daeebe94867287424968f97.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/753640/ss_8683942f8d09eec32daeebe94867287424968f97.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/9a5560c23e7f42444770.jpg",
        localThumb: "assets/offline/cf043026a3255e87a9b5.jpg",
      },
    ],
  },
  {
    id: "death-stranding",
    name: "Death Stranding",
    steam: 1850570,
    genre: {
      en: "Adventure",
      tr: "Macera",
    },
    year: 2019,
    score: 8.7,
    studio: "Kojima Productions",
    platform: "PC · PS5",
    tagline: {
      en: "Connection is a journey",
      tr: "Bağ kurmak bir yolculuk",
    },
    summary: {
      en: "Across lonely landscapes, every delivery brings people a little closer together.",
      tr: "Issız manzaralarda yapılan her teslimat, insanlar arasındaki mesafeyi biraz azaltıyor.",
    },
    pro: {
      en: "Its landscapes and sense of travel are distinctive.",
      tr: "Manzaralar ve yolculuk hissi benzersiz.",
    },
    con: {
      en: "The slow gameplay will not appeal to everyone.",
      tr: "Yavaş oynanış her oyuncuya hitap etmiyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1850570/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1850570/library_hero.jpg",
    userScore: 8.4,
    localWide: "assets/offline/7d9ef2319c296659aaf7.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850570/ss_f64a1140651ff5af30eb63bb6e5b41753d00a98e.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850570/ss_f64a1140651ff5af30eb63bb6e5b41753d00a98e.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/20612ee1ea8eb960fc27.jpg",
        localThumb: "assets/offline/d0363412da519d8b42e6.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850570/ss_4b6d7d010d1701b2b57bf8ef1b4975a04b3d632f.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850570/ss_4b6d7d010d1701b2b57bf8ef1b4975a04b3d632f.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/d10d857fef4b26102e71.jpg",
        localThumb: "assets/offline/c874fa9e9ae3a90346ed.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850570/ss_bc8812817c074772822c1d1e8a6b016983cf05e8.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850570/ss_bc8812817c074772822c1d1e8a6b016983cf05e8.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/6d05f565757599b23f2c.jpg",
        localThumb: "assets/offline/f65fdb47b388ae2b8e0f.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850570/ss_d47bde2e349606b3ef1f641e2d8fb7ccf1adba77.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850570/ss_d47bde2e349606b3ef1f641e2d8fb7ccf1adba77.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/5351c090a189147e84f0.jpg",
        localThumb: "assets/offline/6a2b2e11126802922b43.jpg",
      },
    ],
  },
  {
    id: "control",
    name: "Control",
    steam: 870780,
    genre: {
      en: "Action",
      tr: "Aksiyon",
    },
    year: 2019,
    score: 8.8,
    studio: "Remedy Entertainment",
    platform: "PC · PS5 · Xbox",
    tagline: {
      en: "Reality has new rules",
      tr: "Gerçeklik kuralları değişti",
    },
    summary: {
      en: "Supernatural powers and unexplained events await inside a mysterious bureau.",
      tr: "Gizemli bir büroda doğaüstü güçler ve açıklanmayan olaylar seni bekliyor.",
    },
    pro: {
      en: "The setting and physics-driven action are impressive.",
      tr: "Mekân tasarımı ve fizik tabanlı aksiyon başarılı.",
    },
    con: {
      en: "The map can make some floors difficult to navigate.",
      tr: "Harita bazı katlarda yön bulmayı zorlaştırıyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/870780/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/870780/library_hero.jpg",
    userScore: 8.5,
    localWide: "assets/offline/dd20840f1b8d0d00286f.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/870780/ss_8376498631b089e52fb5c75ffe119e0de5e6aed1.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/870780/ss_8376498631b089e52fb5c75ffe119e0de5e6aed1.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/122fb9586711f30cdb81.jpg",
        localThumb: "assets/offline/1931991e29b2faf3b3b4.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/870780/ss_5a16ce565951479e142c56a23f19d88333d84945.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/870780/ss_5a16ce565951479e142c56a23f19d88333d84945.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/d0a5efd0780c44578b69.jpg",
        localThumb: "assets/offline/8441604d5775e7392452.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/870780/ss_c038bb7b20d72ba5d33cc95f7235aefa0b84a706.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/870780/ss_c038bb7b20d72ba5d33cc95f7235aefa0b84a706.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/45dc06d319e3afbbdb1b.jpg",
        localThumb: "assets/offline/b8547604cb0d1a159922.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/870780/ss_949cf39deee737fec3aadff903ec5311dd22bdab.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/870780/ss_949cf39deee737fec3aadff903ec5311dd22bdab.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/c9e63832c81fdcda3f64.jpg",
        localThumb: "assets/offline/ed93bcd8ea652cb18d10.jpg",
      },
    ],
  },
  {
    id: "celeste",
    name: "Celeste",
    steam: 504230,
    genre: {
      en: "Bağımsız",
      tr: "Bağımsız",
    },
    year: 2018,
    score: 9.2,
    studio: "Maddy Makes Games",
    platform: "PC · PS4 · Xbox · Switch",
    tagline: {
      en: "One more step",
      tr: "Bir adım daha",
    },
    summary: {
      en: "A precise platforming adventure about climbing a mountain and facing your own limits.",
      tr: "Bir dağa tırmanırken, kendi sınırlarınla yüzleştiğin hassas bir platform macerası.",
    },
    pro: {
      en: "Responsive controls and inventive levels shine.",
      tr: "Kontroller net ve bölüm tasarımları yaratıcı.",
    },
    con: {
      en: "The extra chapters demand considerable skill.",
      tr: "Ek bölümler oldukça yüksek beceri istiyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/504230/library_hero.jpg",
    userScore: 8.9,
    localWide: "assets/offline/acdf8d6a19aee6a2cacc.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/ss_1ad297c2044cdcf450ee83e56350cafb590da755.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/ss_1ad297c2044cdcf450ee83e56350cafb590da755.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/911335cb19873b237919.jpg",
        localThumb: "assets/offline/7cb23db3df3bc59b5d44.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/ss_03bfe6bd5ddac7f747c8d2aa1a4f82cfd53c6dcb.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/ss_03bfe6bd5ddac7f747c8d2aa1a4f82cfd53c6dcb.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/cef44b36ba57d37cf575.jpg",
        localThumb: "assets/offline/6e92eee220aaecbd082e.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/ss_4b0f0222341b64a37114033aca9994551f27c161.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/ss_4b0f0222341b64a37114033aca9994551f27c161.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/0339558fea2f5e3054bb.jpg",
        localThumb: "assets/offline/e14dd8f2c4bcaf17474b.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/ss_1012b11ad364ad6c138a25a654108de28de56c5f.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/ss_1012b11ad364ad6c138a25a654108de28de56c5f.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/1cb5e4801664dde0091e.jpg",
        localThumb: "assets/offline/a7fc8452b8c2d0e78ac4.jpg",
      },
    ],
  },
  {
    id: "it-takes-two",
    name: "It Takes Two",
    steam: 1426210,
    genre: {
      en: "Adventure",
      tr: "Macera",
    },
    year: 2021,
    score: 9,
    studio: "Hazelight Studios",
    platform: "PC · PS5 · Xbox · Switch",
    tagline: {
      en: "Better together",
      tr: "Birlikte daha iyi",
    },
    summary: {
      en: "A colorful adventure for two, introducing a fresh idea in every chapter.",
      tr: "Her bölümde yeni bir fikir sunan, iki kişilik renkli bir iş birliği yolculuğu.",
    },
    pro: {
      en: "Constantly changing mechanics keep the adventure fresh.",
      tr: "Sürekli değişen mekanikler macerayı taze tutuyor.",
    },
    con: {
      en: "A second player is required.",
      tr: "Oynamak için ikinci bir oyuncu gerekiyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1426210/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1426210/library_hero.jpg",
    userScore: 8.7,
    localWide: "assets/offline/6b6d3dfffecd51953fab.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1426210/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1426210/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/6b6d3dfffecd51953fab.jpg",
        localThumb: "assets/offline/6b6d3dfffecd51953fab.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1426210/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1426210/header.jpg",
        kind: "cover",
        local: "assets/offline/1c0c986bc3bd9da46127.jpg",
        localThumb: "assets/offline/1c0c986bc3bd9da46127.jpg",
      },
    ],
  },
  {
    id: "age-of-empires-iv",
    name: "Age of Empires IV",
    steam: 1466860,
    genre: {
      en: "Strategy",
      tr: "Strateji",
    },
    year: 2021,
    score: 8.6,
    studio: "Relic Entertainment",
    platform: "PC · Xbox",
    tagline: {
      en: "Build your empire",
      tr: "İmparatorluğunu kur",
    },
    summary: {
      en: "Reshape the course of history with resources, armies and the right decisions.",
      tr: "Kaynaklar, ordular ve doğru kararlarla tarihin akışını yeniden şekillendir.",
    },
    pro: {
      en: "Distinct civilizations offer strategic variety.",
      tr: "Medeniyet farkları stratejik çeşitlilik sunuyor.",
    },
    con: {
      en: "The learning process takes time.",
      tr: "Öğrenme süreci biraz zaman alıyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1466860/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1466860/library_hero.jpg",
    userScore: 8.3,
    localWide: "assets/offline/82ad934816f21b3de44a.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1466860/ss_2ae5b5a2a779c31e3acae486ec359b0d9087bc8c.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1466860/ss_2ae5b5a2a779c31e3acae486ec359b0d9087bc8c.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/7d1e8544c79b3444b538.jpg",
        localThumb: "assets/offline/59af774ff084c7fd0ebc.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1466860/ss_5384805fa5d365b069f197498269fabd7143cb4c.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1466860/ss_5384805fa5d365b069f197498269fabd7143cb4c.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/a89eedb9b6f2a0d108d3.jpg",
        localThumb: "assets/offline/b51edca8524f1860ded1.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1466860/ss_4da9632574ab355b1a581190c262d21a1d3248ba.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1466860/ss_4da9632574ab355b1a581190c262d21a1d3248ba.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/af54dff069fbcc363940.jpg",
        localThumb: "assets/offline/5eb37972ed0cd5e27617.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1466860/ss_48195285a60c6208f8bd722f74c556b9a224f4b0.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1466860/ss_48195285a60c6208f8bd722f74c556b9a224f4b0.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/93f46d57a17e843e9d95.jpg",
        localThumb: "assets/offline/3f8bf31b0d64bf4a38ec.jpg",
      },
    ],
  },
  {
    id: "no-mans-sky",
    name: "No Man’s Sky",
    steam: 275850,
    genre: {
      en: "Adventure",
      tr: "Macera",
    },
    year: 2016,
    score: 8.5,
    studio: "Hello Games",
    platform: "PC · PS5 · Xbox · Switch",
    tagline: {
      en: "Beyond the horizon",
      tr: "Ufkun ötesinde",
    },
    summary: {
      en: "Discover planets, build bases and chart your own path through the universe.",
      tr: "Gezegenleri keşfet, üsler kur ve evrende kendine ait bir yol çiz.",
    },
    pro: {
      en: "Exploration and crafting offer a wide range of possibilities.",
      tr: "Keşif ve üretim seçenekleri geniş.",
    },
    con: {
      en: "Gathering resources can feel repetitive.",
      tr: "Kaynak toplama tekrarlı hissedebiliyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/275850/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/275850/library_hero.jpg",
    userScore: 8.2,
    localWide: "assets/offline/e9d8b6d3b532c9823499.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/275850/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/275850/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/e9d8b6d3b532c9823499.jpg",
        localThumb: "assets/offline/e9d8b6d3b532c9823499.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/275850/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/275850/header.jpg",
        kind: "cover",
        local: "assets/offline/a8b279a7b835dd2d1de8.jpg",
        localThumb: "assets/offline/a8b279a7b835dd2d1de8.jpg",
      },
    ],
  },
  {
    id: "terraria",
    name: "Terraria",
    steam: 105600,
    genre: {
      en: "Bağımsız",
      tr: "Bağımsız",
    },
    year: 2011,
    score: 9,
    studio: "Re-Logic",
    platform: "PC · PS4 · Xbox · Switch",
    tagline: {
      en: "Dig. Build. Discover.",
      tr: "Kaz. İnşa et. Keşfet.",
    },
    summary: {
      en: "Beneath a pixel world lies an adventure much bigger than you might expect.",
      tr: "Piksel bir dünyanın altında, beklediğinden çok daha büyük bir macera saklı.",
    },
    pro: {
      en: "Crafting and exploration offer a wealth of content.",
      tr: "Üretim ve keşif içeriği çok zengin.",
    },
    con: {
      en: "The next step can be unclear at first.",
      tr: "İlerleme yönü ilk başta belirsiz olabilir.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/105600/library_hero.jpg",
    userScore: 8.7,
    localWide: "assets/offline/fa216a5203d7c79c6942.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/ss_8c03886f214d2108cafca13845533eaa3d87d83f.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/ss_8c03886f214d2108cafca13845533eaa3d87d83f.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/b170d196014cafb7037c.jpg",
        localThumb: "assets/offline/13cb4d1bcce101e41711.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/ss_ae168a00ab08104ba266dc30232654d4b3c919e5.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/ss_ae168a00ab08104ba266dc30232654d4b3c919e5.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/09edaad41747a3639cc3.jpg",
        localThumb: "assets/offline/54252c90769240dfc0c1.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/ss_9edd98caaf9357c2f40758f354475a56e356e8b0.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/ss_9edd98caaf9357c2f40758f354475a56e356e8b0.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/9dbb193940d8078efe7b.jpg",
        localThumb: "assets/offline/ae0c3a18e4efb766ec27.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/ss_75ea9a7e39eb34b40efa1e6dfd2536098dc4734b.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/ss_75ea9a7e39eb34b40efa1e6dfd2536098dc4734b.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/ebca225ad1cc8eb94e9c.jpg",
        localThumb: "assets/offline/73efb6cd975a6220946a.jpg",
      },
    ],
  },
  {
    id: "stray",
    name: "Stray",
    steam: 1332010,
    genre: {
      en: "Adventure",
      tr: "Macera",
    },
    year: 2022,
    score: 8.6,
    studio: "BlueTwelve Studio",
    platform: "PC · PS5 · Xbox · Switch",
    tagline: {
      en: "The city’s little hero",
      tr: "Şehrin küçük kahramanı",
    },
    summary: {
      en: "Explore a forgotten, neon-lit city through the eyes of a cat.",
      tr: "Bir kedinin gözünden, neonlarla aydınlanan unutulmuş bir şehri keşfet.",
    },
    pro: {
      en: "Environmental storytelling and atmosphere are memorable.",
      tr: "Çevre anlatımı ve atmosfer akılda kalıcı.",
    },
    con: {
      en: "The adventure is short, with limited replay value.",
      tr: "Macera kısa ve tekrar değeri sınırlı.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1332010/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1332010/library_hero.jpg",
    userScore: 8.3,
    localWide: "assets/offline/1bfb842a7b1ec9dfb5c4.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1332010/ss_88e209a90c2039fa76bca6fa08c641365be38d50.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1332010/ss_88e209a90c2039fa76bca6fa08c641365be38d50.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/d8c8282f6a5504bd62ed.jpg",
        localThumb: "assets/offline/e14fc9ac267cda6cdb30.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1332010/ss_e8f0cbd5efdba352e89c4cfcee3fe991a1e1be8a.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1332010/ss_e8f0cbd5efdba352e89c4cfcee3fe991a1e1be8a.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/01135eddcfc4e1503139.jpg",
        localThumb: "assets/offline/995b9f9b857b5e361d22.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1332010/ss_2221af260c64362fdc835a9dca65f6f1d1192b25.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1332010/ss_2221af260c64362fdc835a9dca65f6f1d1192b25.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/7bef5918a981351b0164.jpg",
        localThumb: "assets/offline/16a8870f229670678453.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1332010/ss_3fdd04a5418293864bf82d33c75f833121e63804.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1332010/ss_3fdd04a5418293864bf82d33c75f833121e63804.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/c2976d08d1aac3f4faa7.jpg",
        localThumb: "assets/offline/2a232027d04457afe360.jpg",
      },
    ],
  },
  {
    id: "doom-1993",
    name: "DOOM (1993)",
    steam: 2280,
    genre: {
      en: "FPS",
      tr: "FPS",
    },
    year: 1993,
    score: 9,
    studio: "id Software",
    platform: "PC",
    tagline: {
      en: "The birth of a genre",
      tr: "Bir türün doğuşu",
    },
    summary: {
      en: "Return to FPS history through maze-like corridors and fast combat.",
      tr: "Labirent koridorlar ve hızlı mücadelelerle FPS tarihine dön.",
    },
    pro: {
      en: "Simple rules and a powerful action rhythm.",
      tr: "Basit kurallar, güçlü aksiyon ritmi.",
    },
    con: {
      en: "Older controls take some getting used to.",
      tr: "Eski kontroller alışma gerektiriyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2280/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2280/library_hero.jpg",
    userScore: 8.7,
    localWide: "assets/offline/c82cbdca560236c8e72a.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2280/ss_222ff99626921de41dc12f5cd1539cc0cc1d4522.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2280/ss_222ff99626921de41dc12f5cd1539cc0cc1d4522.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/0d18f82b5cafbead1676.jpg",
        localThumb: "assets/offline/cb19f1fc90a440c233fc.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2280/ss_e46818d3d16bdb6d8f07d0ca23c1dc05d0073b93.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2280/ss_e46818d3d16bdb6d8f07d0ca23c1dc05d0073b93.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/157dbe72cd7a9758c521.jpg",
        localThumb: "assets/offline/16b24f520f895b5d05f0.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2280/ss_806877de2ec13666c33ec2eed02055585543f23f.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2280/ss_806877de2ec13666c33ec2eed02055585543f23f.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/d46023b2c563bf587d96.jpg",
        localThumb: "assets/offline/c62f1d8f19d431b5d073.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2280/ss_75eb1d7b9d343c47fa352bc66a065b006b1b2002.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2280/ss_75eb1d7b9d343c47fa352bc66a065b006b1b2002.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/2b915b66ea14ae931a3c.jpg",
        localThumb: "assets/offline/9c93b6ed71469b47776b.jpg",
      },
    ],
  },
  {
    id: "half-life",
    name: "Half-Life",
    steam: 70,
    genre: {
      en: "FPS",
      tr: "FPS",
    },
    year: 1998,
    score: 9.3,
    studio: "Valve",
    platform: "PC",
    tagline: {
      en: "Welcome to Black Mesa",
      tr: "Black Mesa’ya hoş geldin",
    },
    summary: {
      en: "Science fiction meets environmental storytelling in Gordon Freeman’s first adventure.",
      tr: "Gordon Freeman’ın ilk macerasında bilim kurgu ile çevre anlatımı buluşuyor.",
    },
    pro: {
      en: "Seamless storytelling and memorable locations.",
      tr: "Kesintisiz anlatım ve akılda kalan mekânlar.",
    },
    con: {
      en: "Some platforming sections demand precision.",
      tr: "Bazı platform bölümleri hassasiyet istiyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/70/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/70/library_hero.jpg",
    userScore: 9,
    localWide: "assets/offline/bbc5a6873bf58cd462ca.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/70/0000002354.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/70/0000002354.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/b439d98e86d99078f635.jpg",
        localThumb: "assets/offline/ff13c8e26e353cb860d8.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/70/0000002343.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/70/0000002343.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/653d7a858f9b63bcba2f.jpg",
        localThumb: "assets/offline/c87cc3a706d7fcc7814b.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/70/0000002342.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/70/0000002342.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/623439c21173e18cd7f0.jpg",
        localThumb: "assets/offline/d7622094a1fbcf58eedb.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/70/0000002344.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/70/0000002344.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/5fa88327cd50208a81dd.jpg",
        localThumb: "assets/offline/a96cfff2e8af649a2aaa.jpg",
      },
    ],
  },
  {
    id: "half-life-2",
    name: "Half-Life 2",
    steam: 220,
    genre: {
      en: "FPS",
      tr: "FPS",
    },
    year: 2004,
    score: 9.6,
    studio: "Valve",
    platform: "PC",
    tagline: {
      en: "City 17 is waiting",
      tr: "City 17 seni bekliyor",
    },
    summary: {
      en: "Physics-driven puzzles and a resistance story share the same journey.",
      tr: "Fizik tabanlı bulmacalar ve bir direniş hikâyesi, aynı yolculukta.",
    },
    pro: {
      en: "Physics tools bring creativity to combat.",
      tr: "Fizik araçları mücadeleye yaratıcılık katıyor.",
    },
    con: {
      en: "Some vehicle sections can feel lengthy.",
      tr: "Bazı araç bölümleri uzun gelebilir.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/220/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/220/library_hero.jpg",
    userScore: 9.3,
    localWide: "assets/offline/c837754effdacf0239bf.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/ss_47b4105b396de408cb8b6b4f358c69e5e2a62dae.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/ss_47b4105b396de408cb8b6b4f358c69e5e2a62dae.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/09685ced89f286ffff34.jpg",
        localThumb: "assets/offline/8e24c69484e2baa583de.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/ss_0e499071a60a20b24149ad65a8edb769250f2921.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/ss_0e499071a60a20b24149ad65a8edb769250f2921.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/ae17eeb1b90714402add.jpg",
        localThumb: "assets/offline/9b622742de0831d2a9c6.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/ss_ffb00abd45012680e4f209355ec81f961b6dd1fb.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/ss_ffb00abd45012680e4f209355ec81f961b6dd1fb.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/f95992cf947ece72f432.jpg",
        localThumb: "assets/offline/51af28dfcf7886feb1fe.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/ss_b822a29b3804e05ab9517cac99a5d978d109a32b.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220/ss_b822a29b3804e05ab9517cac99a5d978d109a32b.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/2c07a34ab3dfbacab799.jpg",
        localThumb: "assets/offline/29b7bffd5e3697541ce2.jpg",
      },
    ],
  },
  {
    id: "counter-strike",
    name: "Counter-Strike 1.6",
    steam: 10,
    genre: {
      en: "FPS",
      tr: "FPS",
    },
    year: 2000,
    score: 8.9,
    studio: "Valve",
    platform: "PC",
    tagline: {
      en: "One more round",
      tr: "Bir tur daha",
    },
    summary: {
      en: "A small team, limited resources and a new plan every round.",
      tr: "Küçük bir takım, sınırlı kaynaklar ve her turda yeni bir plan.",
    },
    pro: {
      en: "Strong teamwork and clear competitive rules.",
      tr: "Takım oyunu ve net rekabet kuralları.",
    },
    con: {
      en: "Facing experienced players can be intimidating.",
      tr: "Deneyimli oyunculara alışmak zor olabilir.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/10/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/10/library_hero.jpg",
    userScore: 8.6,
    localWide: "assets/offline/3105356beb2646bfdc6f.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/10/0000000132.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/10/0000000132.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/787238ff67b715cb85c8.jpg",
        localThumb: "assets/offline/6b11d02706015fb66ac4.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/10/0000000133.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/10/0000000133.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/57a56b340c493503bee3.jpg",
        localThumb: "assets/offline/910fa2504643de04cabe.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/10/0000000134.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/10/0000000134.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/e71fa92e4043b6607750.jpg",
        localThumb: "assets/offline/e95ff8dce3d15e88ceac.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/10/0000000135.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/10/0000000135.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/f5aa105be7f0b6195b8b.jpg",
        localThumb: "assets/offline/f8d2560a5c0309295da7.jpg",
      },
    ],
  },
  {
    id: "gta-vice-city",
    name: "Grand Theft Auto: Vice City",
    steam: 12110,
    genre: {
      en: "Action",
      tr: "Aksiyon",
    },
    year: 2002,
    score: 9.1,
    studio: "Rockstar Games",
    platform: "PC · PS2 · Xbox",
    tagline: {
      en: "Back to the neon",
      tr: "Neonlara geri dön",
    },
    summary: {
      en: "Join Tommy Vercetti in a colorful crime story inspired by the 1980s.",
      tr: "Tommy Vercetti ile 80’lerden ilham alan renkli bir suç hikâyesine gir.",
    },
    pro: {
      en: "Music and city atmosphere stand out.",
      tr: "Müzik ve şehir atmosferi çok güçlü.",
    },
    con: {
      en: "The older aiming system feels clunky.",
      tr: "Eski nişan alma sistemi hantal kalıyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12110/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12110/library_hero.jpg",
    userScore: 8.8,
    localWide: "assets/offline/c2f9877225042ff17072.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12110/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12110/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/c2f9877225042ff17072.jpg",
        localThumb: "assets/offline/c2f9877225042ff17072.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12110/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12110/header.jpg",
        kind: "cover",
        local: "assets/offline/3cfdc5a01f3ee119bdbe.jpg",
        localThumb: "assets/offline/3cfdc5a01f3ee119bdbe.jpg",
      },
    ],
  },
  {
    id: "gta-san-andreas",
    name: "Grand Theft Auto: San Andreas",
    steam: 12120,
    genre: {
      en: "Action",
      tr: "Aksiyon",
    },
    year: 2004,
    score: 9.4,
    studio: "Rockstar Games",
    platform: "PC · PS2 · Xbox",
    tagline: {
      en: "Back to Grove Street",
      tr: "Grove Street’e dönüş",
    },
    summary: {
      en: "Follow CJ on a sprawling adventure from neighborhood streets to country roads.",
      tr: "CJ ile mahallelerden kırsal yollara uzanan büyük bir macera yaşa.",
    },
    pro: {
      en: "The world offers a rich variety of activities.",
      tr: "Dünya ve etkinlik çeşitliliği zengin.",
    },
    con: {
      en: "Some missions have sharp difficulty spikes.",
      tr: "Bazı görevler keskin zorluk sıçramaları yapıyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12120/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12120/library_hero.jpg",
    userScore: 9.1,
    localWide: "assets/offline/fe7d11149898e62ffffc.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12120/0000003303.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12120/0000003303.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/5e04c711defefadb245a.jpg",
        localThumb: "assets/offline/d3c8e9ada3b7318ed2e3.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12120/0000003304.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12120/0000003304.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/5ab0d45815fbce9d84bf.jpg",
        localThumb: "assets/offline/67c9e0dd906ed52c13e2.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12120/0000003305.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12120/0000003305.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/8ce15a3daab8acfc4583.jpg",
        localThumb: "assets/offline/e1728965c16b7d150081.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12120/0000003306.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12120/0000003306.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/8815f6833b931b1a6ff8.jpg",
        localThumb: "assets/offline/7db0ee7289685b9b0067.jpg",
      },
    ],
  },
  {
    id: "gta-iv",
    name: "Grand Theft Auto IV",
    steam: 12210,
    genre: {
      en: "Action",
      tr: "Aksiyon",
    },
    year: 2008,
    score: 9.2,
    studio: "Rockstar Games",
    platform: "PC · PS3 · Xbox 360",
    tagline: {
      en: "Shadows of Liberty City",
      tr: "Liberty City’nin gölgeleri",
    },
    summary: {
      en: "Discover the cost of a new life through Niko Bellic’s story.",
      tr: "Niko Bellic’in hikâyesinde yeni bir hayatın bedelini keşfet.",
    },
    pro: {
      en: "Character writing and city atmosphere are compelling.",
      tr: "Karakter anlatımı ve şehir hissi etkileyici.",
    },
    con: {
      en: "Heavy vehicle handling takes practice.",
      tr: "Sürüşün ağır hissi alışma istiyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12210/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12210/library_hero.jpg",
    userScore: 8.9,
    localWide: "assets/offline/e35c451e4c2fde552bf2.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12210/0000006360.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12210/0000006360.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/e9cc1e99c031024ebffd.jpg",
        localThumb: "assets/offline/40463d6cba1a17a5837b.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12210/0000006361.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12210/0000006361.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/14e3464c6868eac7c5e6.jpg",
        localThumb: "assets/offline/fbd6d3a86ac3f40d1f5e.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12210/0000006362.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12210/0000006362.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/1ffdfc9f91c0fe5fd4a8.jpg",
        localThumb: "assets/offline/36268ac71cacefc0f1cd.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12210/0000006363.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12210/0000006363.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/05b3b6ff2814cdfb1775.jpg",
        localThumb: "assets/offline/1ea80826edba36ecd535.jpg",
      },
    ],
  },
  {
    id: "gta-v",
    name: "Grand Theft Auto V",
    steam: 271590,
    genre: {
      en: "Action",
      tr: "Aksiyon",
    },
    year: 2013,
    score: 9.3,
    studio: "Rockstar Games",
    platform: "PC · PS4 · PS5 · Xbox",
    tagline: {
      en: "Three lives, one city",
      tr: "Üç hayat, tek şehir",
    },
    summary: {
      en: "Prepare for ambitious heists with three intersecting lives in Los Santos.",
      tr: "Los Santos’ta yolları kesişen üç karakterle büyük soygunlara hazırlan.",
    },
    pro: {
      en: "Character switching adds variety to missions.",
      tr: "Karakter geçişleri görevleri çeşitlendiriyor.",
    },
    con: {
      en: "Some supporting characters receive limited development.",
      tr: "Ana hikâyedeki bazı karakterler az işleniyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/library_hero.jpg",
    userScore: 9,
    localWide: "assets/offline/100da65af357f529d039.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/100da65af357f529d039.jpg",
        localThumb: "assets/offline/100da65af357f529d039.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg",
        kind: "cover",
        local: "assets/offline/07ea8b060a9b0b9b0c3e.jpg",
        localThumb: "assets/offline/07ea8b060a9b0b9b0c3e.jpg",
      },
    ],
  },
  {
    id: "morrowind",
    name: "The Elder Scrolls III: Morrowind",
    steam: 22320,
    genre: {
      en: "RPG",
      tr: "RPG",
    },
    year: 2002,
    score: 9,
    studio: "Bethesda Game Studios",
    platform: "PC · Xbox",
    tagline: {
      en: "In an unfamiliar world",
      tr: "Yabancı bir dünyada",
    },
    summary: {
      en: "Follow clues across Vvardenfell and chart a journey of your own.",
      tr: "Vvardenfell’de ipuçlarını takip et ve kendi yolculuğunu kendin çiz.",
    },
    pro: {
      en: "Flexible character progression and a distinctive world.",
      tr: "Özgür karakter gelişimi ve güçlü dünya tasarımı.",
    },
    con: {
      en: "The older combat system requires patience.",
      tr: "Eski dövüş sistemi sabır gerektiriyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/22320/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/22320/library_hero.jpg",
    userScore: 8.7,
    localWide: "assets/offline/76d5bc5ce556d0c984bc.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/22320/0000009069.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/22320/0000009069.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/4b7397f3e3d2d5bff342.jpg",
        localThumb: "assets/offline/65fab2395878ec484365.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/22320/0000009070.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/22320/0000009070.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/c124b3f78b45faeb8b4f.jpg",
        localThumb: "assets/offline/6883762e73db9a1d05bb.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/22320/0000009071.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/22320/0000009071.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/2393e98a4e3ac819ca59.jpg",
        localThumb: "assets/offline/ab5a948ed78014a982bc.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/22320/0000009072.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/22320/0000009072.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/21140bf932a4bd250840.jpg",
        localThumb: "assets/offline/9c16baea88115b0c8756.jpg",
      },
    ],
  },
  {
    id: "skyrim",
    name: "The Elder Scrolls V: Skyrim",
    steam: 72850,
    genre: {
      en: "RPG",
      tr: "RPG",
    },
    year: 2011,
    score: 9.1,
    studio: "Bethesda Game Studios",
    platform: "PC · PS3 · Xbox 360",
    tagline: {
      en: "The call of the north",
      tr: "Kuzeyin çağrısı",
    },
    summary: {
      en: "Write your own legend among mountains, dungeons and dragons.",
      tr: "Dağlar, zindanlar ve ejderhalar arasında kendi efsaneni yaz.",
    },
    pro: {
      en: "Exploration and character building offer broad freedom.",
      tr: "Keşif ve karakter oluşturma seçenekleri geniş.",
    },
    con: {
      en: "Repeated dungeon layouts can blend together.",
      tr: "Tekrarlayan zindanlar zamanla benzeşiyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/72850/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/72850/library_hero.jpg",
    userScore: 8.8,
    localWide: "assets/offline/e6e9867a6ea4f5d5d995.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/72850/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/72850/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/e6e9867a6ea4f5d5d995.jpg",
        localThumb: "assets/offline/e6e9867a6ea4f5d5d995.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/72850/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/72850/header.jpg",
        kind: "cover",
        local: "assets/offline/ee4c43cbb914ffaa3a12.jpg",
        localThumb: "assets/offline/ee4c43cbb914ffaa3a12.jpg",
      },
    ],
  },
  {
    id: "fallout-new-vegas",
    name: "Fallout: New Vegas",
    steam: 22380,
    genre: {
      en: "RPG",
      tr: "RPG",
    },
    year: 2010,
    score: 9.2,
    studio: "Obsidian Entertainment",
    platform: "PC · PS3 · Xbox 360",
    tagline: {
      en: "No easy choices in the Mojave",
      tr: "Mojave’de hiçbir karar kolay değil",
    },
    summary: {
      en: "Let your choices shape the future of a desert divided by competing factions.",
      tr: "Fraksiyonlar arasındaki dengede, çölün geleceğini kendi kararların belirlesin.",
    },
    pro: {
      en: "Dialogue and faction choices have real weight.",
      tr: "Diyaloglar ve fraksiyon kararları anlamlı.",
    },
    con: {
      en: "Technical rough edges can interrupt the flow.",
      tr: "Teknik pürüzler akışı kesebiliyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/22380/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/22380/library_hero.jpg",
    userScore: 8.9,
    localWide: "assets/offline/50c82ccb660ad7c945f1.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/22380/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/22380/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/50c82ccb660ad7c945f1.jpg",
        localThumb: "assets/offline/50c82ccb660ad7c945f1.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/22380/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/22380/header.jpg",
        kind: "cover",
        local: "assets/offline/b0f8a606702440d0893c.jpg",
        localThumb: "assets/offline/b0f8a606702440d0893c.jpg",
      },
    ],
  },
  {
    id: "bioshock",
    name: "BioShock",
    steam: 7670,
    genre: {
      en: "FPS",
      tr: "FPS",
    },
    year: 2007,
    score: 9.3,
    studio: "2K Boston · 2K Australia",
    platform: "PC · PS3 · Xbox 360",
    tagline: {
      en: "A secret beneath the sea",
      tr: "Denizin altında bir sır",
    },
    summary: {
      en: "Discover how a utopia collapsed in the grand corridors of Rapture.",
      tr: "Rapture’ın görkemli koridorlarında bir ütopyanın nasıl çöktüğünü keşfet.",
    },
    pro: {
      en: "Environmental storytelling and atmosphere are memorable.",
      tr: "Mekân anlatımı ve atmosfer akılda kalıcı.",
    },
    con: {
      en: "Some encounters become repetitive.",
      tr: "Bazı çatışmalar tekrara düşebiliyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/7670/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/7670/library_hero.jpg",
    userScore: 9,
    localWide: "assets/offline/e0b8a8dad881b0d42fcf.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/7670/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/7670/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/e0b8a8dad881b0d42fcf.jpg",
        localThumb: "assets/offline/e0b8a8dad881b0d42fcf.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/7670/header.jpg",
        thumb: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/7670/header.jpg",
        kind: "cover",
        local: "assets/offline/6473f12eec38660c1559.jpg",
        localThumb: "assets/offline/6473f12eec38660c1559.jpg",
      },
    ],
  },
  {
    id: "age-of-empires-ii-de",
    name: "Age of Empires II: Definitive Edition",
    steam: 813780,
    genre: {
      en: "Strategy",
      tr: "Strateji",
    },
    year: 2019,
    score: 9,
    studio: "Forgotten Empires",
    platform: "PC · Xbox",
    tagline: {
      en: "Rebuild a classic",
      tr: "Bir klasiği yeniden kur",
    },
    summary: {
      en: "Manage resources, develop your army and take part in historical campaigns.",
      tr: "Kaynakları yönet, ordunu geliştir ve tarihî seferlere katıl.",
    },
    pro: {
      en: "Deep strategy systems and a wealth of campaigns.",
      tr: "Köklü strateji sistemleri ve zengin seferler.",
    },
    con: {
      en: "Online competition has a steep learning curve.",
      tr: "Çevrimiçi rekabetin öğrenme eşiği yüksek.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/813780/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/813780/library_hero.jpg",
    userScore: 8.7,
    localWide: "assets/offline/6d3c68f0080fb2fb88a6.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/813780/ss_ab2692aa33171bc61378dd59efa89e2ff86e02a6.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/813780/ss_ab2692aa33171bc61378dd59efa89e2ff86e02a6.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/787f3e3b4675cf24bb6e.jpg",
        localThumb: "assets/offline/bc216e87664b56de2563.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/813780/ss_1033024a26f0a7ed277865201aed9bb471b54320.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/813780/ss_1033024a26f0a7ed277865201aed9bb471b54320.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/715ccd21ffb287020657.jpg",
        localThumb: "assets/offline/f9cff8043f2437b03d0a.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/813780/ss_83253675c7af3ad5f3f2c1dc2c43c667000e0c4a.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/813780/ss_83253675c7af3ad5f3f2c1dc2c43c667000e0c4a.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/4b8f64bece34a37d4914.jpg",
        localThumb: "assets/offline/4d111257645229cac421.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/813780/ss_ea0429a12f9d65f3e6b5384e0117fceef2109e45.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/813780/ss_ea0429a12f9d65f3e6b5384e0117fceef2109e45.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/26b51f91da48fd15038c.jpg",
        localThumb: "assets/offline/e4a32e143b77b8dfb7d9.jpg",
      },
    ],
  },
  {
    id: "civilization-vi",
    name: "Sid Meier’s Civilization VI",
    steam: 289070,
    genre: {
      en: "Strategy",
      tr: "Strateji",
    },
    year: 2016,
    score: 8.9,
    studio: "Firaxis Games",
    platform: "PC · PS4 · Xbox · Switch",
    tagline: {
      en: "Just one more turn",
      tr: "Sadece bir tur daha",
    },
    summary: {
      en: "Guide a civilization from its first settlement to the space age.",
      tr: "İlk yerleşimden uzay çağına, bir medeniyetin yönünü sen belirle.",
    },
    pro: {
      en: "Different victory paths encourage replaying.",
      tr: "Farklı zafer yolları tekrar değerini artırıyor.",
    },
    con: {
      en: "The end of a long match can slow down.",
      tr: "Uzun oyunların sonları yavaşlayabiliyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/289070/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/289070/library_hero.jpg",
    userScore: 8.6,
    localWide: "assets/offline/1fc55844655c750baa4d.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/289070/ss_12cc6e1f4084de5bc0f66bfdbe3aaf3e59388b53.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/289070/ss_12cc6e1f4084de5bc0f66bfdbe3aaf3e59388b53.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/7b711c2ce3d89f217e64.jpg",
        localThumb: "assets/offline/548ed3cbdffcbcdfec5f.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/289070/ss_6c4a3cfb61f1a9677cf2ac549c2816a4e651f741.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/289070/ss_6c4a3cfb61f1a9677cf2ac549c2816a4e651f741.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/6c20df2de0b2f5622732.jpg",
        localThumb: "assets/offline/2c4414319e942457d865.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/289070/ss_b2bf12299c38214fe520af0f724a6349d17ed330.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/289070/ss_b2bf12299c38214fe520af0f724a6349d17ed330.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/e5ed15967d43b4a9c8dc.jpg",
        localThumb: "assets/offline/5c635dda3d901c0c43e9.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/289070/ss_7f598198526afc260d939a98af4d76d95f5349e4.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/289070/ss_7f598198526afc260d939a98af4d76d95f5349e4.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/ee5893a36f2f480bfd5d.jpg",
        localThumb: "assets/offline/58a37a5091682a6f4ecc.jpg",
      },
    ],
  },
  {
    id: "euro-truck-simulator-2",
    name: "Euro Truck Simulator 2",
    steam: 227300,
    genre: {
      en: "Simulation",
      tr: "Simülasyon",
    },
    year: 2012,
    score: 8.7,
    studio: "SCS Software",
    platform: "PC",
    tagline: {
      en: "The road is your story",
      tr: "Yollar senin hikâyen",
    },
    summary: {
      en: "Make deliveries, grow your company and find a calm rhythm on European roads.",
      tr: "Teslimatlar yap, şirketini büyüt ve Avrupa yollarında sakin bir ritim bul.",
    },
    pro: {
      en: "Its driving pace and progression are relaxing.",
      tr: "Sürüş temposu ve gelişim hissi rahatlatıcı.",
    },
    con: {
      en: "Long deliveries can feel repetitive.",
      tr: "Uzun teslimatlar tekrarlı gelebiliyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/227300/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/227300/library_hero.jpg",
    userScore: 8.4,
    localWide: "assets/offline/25375627a72e4e1ee3d5.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/227300/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/227300/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/25375627a72e4e1ee3d5.jpg",
        localThumb: "assets/offline/25375627a72e4e1ee3d5.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/227300/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/227300/header.jpg",
        kind: "cover",
        local: "assets/offline/ca76ba6e4b5059c68be4.jpg",
        localThumb: "assets/offline/ca76ba6e4b5059c68be4.jpg",
      },
    ],
  },
  {
    id: "the-sims-4",
    name: "The Sims 4",
    steam: 1222670,
    genre: {
      en: "Simulation",
      tr: "Simülasyon",
    },
    year: 2014,
    score: 8.2,
    studio: "Maxis",
    platform: "PC · PS4 · Xbox",
    tagline: {
      en: "Build lives of your own",
      tr: "Kendi hayatlarını kur",
    },
    summary: {
      en: "Design homes, create characters and turn everyday life into different stories.",
      tr: "Evler tasarla, karakterler oluştur ve gündelik hayatı farklı hikâyelere dönüştür.",
    },
    pro: {
      en: "Building and character tools encourage creativity.",
      tr: "İnşa ve karakter araçları yaratıcı.",
    },
    con: {
      en: "Some content depends on expansion packs.",
      tr: "Bazı içerikler ek paketlere bağlı.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1222670/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1222670/library_hero.jpg",
    userScore: 7.9,
    localWide: "assets/offline/a5d9641dd0f53d34d428.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1222670/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1222670/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/a5d9641dd0f53d34d428.jpg",
        localThumb: "assets/offline/a5d9641dd0f53d34d428.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1222670/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1222670/header.jpg",
        kind: "cover",
        local: "assets/offline/253cfac85ffc8b87ed7e.jpg",
        localThumb: "assets/offline/253cfac85ffc8b87ed7e.jpg",
      },
    ],
  },
  {
    id: "rocket-league",
    name: "Rocket League",
    steam: 252950,
    genre: {
      en: "Sports",
      tr: "Spor",
    },
    year: 2015,
    score: 8.9,
    studio: "Psyonix",
    platform: "PC · PS4 · Xbox · Switch",
    tagline: {
      en: "A different kind of football",
      tr: "Futbolun başka bir hâli",
    },
    summary: {
      en: "Play football with cars, blending reflexes and teamwork in short matches.",
      tr: "Arabalarla futbol oyna; kısa maçlarda refleks ve takım oyununu birleştir.",
    },
    pro: {
      en: "A simple idea with deep room for mastery.",
      tr: "Basit fikir, ustalaşması derin bir oynanış.",
    },
    con: {
      en: "Aerial control takes time to learn.",
      tr: "Hava kontrolünü öğrenmek zaman alıyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/252950/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/252950/library_hero.jpg",
    userScore: 8.6,
    localWide: "assets/offline/24f67a2b4ca5af82485c.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252950/4fa01c320d22f31d78fd9fcb27dbd3bd8871b903/ss_4fa01c320d22f31d78fd9fcb27dbd3bd8871b903.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252950/4fa01c320d22f31d78fd9fcb27dbd3bd8871b903/ss_4fa01c320d22f31d78fd9fcb27dbd3bd8871b903.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/69484ae437e7c1c09689.jpg",
        localThumb: "assets/offline/bc4397893596ec330bb6.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252950/23e7d4fcf10475923be9078e55b449b7fc9792d9/ss_23e7d4fcf10475923be9078e55b449b7fc9792d9.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252950/23e7d4fcf10475923be9078e55b449b7fc9792d9/ss_23e7d4fcf10475923be9078e55b449b7fc9792d9.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/e75b8bb38f99228092eb.jpg",
        localThumb: "assets/offline/f5d2833d938206174760.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252950/41bd974bde088dc623fae68db333f5b8bb42700e/ss_41bd974bde088dc623fae68db333f5b8bb42700e.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252950/41bd974bde088dc623fae68db333f5b8bb42700e/ss_41bd974bde088dc623fae68db333f5b8bb42700e.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/e916cbc3c6b36a92108a.jpg",
        localThumb: "assets/offline/c4c8e0b7e44ea4fbdf7b.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252950/c63c0fca3829cc9977efcc7d3402809592c27e16/ss_c63c0fca3829cc9977efcc7d3402809592c27e16.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252950/c63c0fca3829cc9977efcc7d3402809592c27e16/ss_c63c0fca3829cc9977efcc7d3402809592c27e16.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/59d68177979860dc1ff3.jpg",
        localThumb: "assets/offline/6f5585494c639da1ac5c.jpg",
      },
    ],
  },
  {
    id: "tekken-8",
    name: "TEKKEN 8",
    steam: 1778820,
    genre: {
      en: "Fighting",
      tr: "Dövüş",
    },
    year: 2024,
    score: 9,
    studio: "Bandai Namco Studios",
    platform: "PC · PS5 · Xbox Series X|S",
    tagline: {
      en: "Take control of the ring",
      tr: "Ringi ele geçir",
    },
    summary: {
      en: "Choose a fighter, build your offensive rhythm and read your rival in a 3D arena.",
      tr: "Karakterini seç, saldırı ritmini kur ve üç boyutlu arenada rakibini oku.",
    },
    pro: {
      en: "Distinct fighters and strong training tools.",
      tr: "Farklı karakterler ve güçlü eğitim araçları.",
    },
    con: {
      en: "Extensive move lists require study.",
      tr: "Geniş hareket listeleri öğrenme istiyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1778820/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1778820/library_hero.jpg",
    userScore: 8.7,
    localWide: "assets/offline/226c2922eb8e5dd313c2.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_62e6ec252bc1a641e8e42dba07f23631d5da85e6.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_62e6ec252bc1a641e8e42dba07f23631d5da85e6.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/ce9e648fde28d9ae11a0.jpg",
        localThumb: "assets/offline/c95a3944c01b69e0a1a8.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_99dabe34abc0f92adc39d7099908c9540be7eb3f.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_99dabe34abc0f92adc39d7099908c9540be7eb3f.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/e738354ea6cb7e03a43e.jpg",
        localThumb: "assets/offline/10358ccb431bc1c6cc92.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_bbd38a5fe748ec966cbc85ffcd4931f0f2da8ffd.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_bbd38a5fe748ec966cbc85ffcd4931f0f2da8ffd.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/cbb8c4e3b1aa8557933e.jpg",
        localThumb: "assets/offline/bd3c228f099cf6d1c424.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_7c55021d3ba8e4f14c6d9dbea9f19d9b7665d5f0.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/ss_7c55021d3ba8e4f14c6d9dbea9f19d9b7665d5f0.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/820ed02c65a697d17b10.jpg",
        localThumb: "assets/offline/84512ed42a913ec6868f.jpg",
      },
    ],
  },
  {
    id: "street-fighter-6",
    name: "Street Fighter 6",
    steam: 1364780,
    genre: {
      en: "Fighting",
      tr: "Dövüş",
    },
    year: 2023,
    score: 9.1,
    studio: "Capcom",
    platform: "PC · PS4 · PS5 · Xbox Series X|S",
    tagline: {
      en: "Find the rhythm of the streets",
      tr: "Sokağın ritmini yakala",
    },
    summary: {
      en: "Discover classic fighting fundamentals through new control options.",
      tr: "Klasik dövüş temellerini yeni kontrol seçenekleriyle keşfet.",
    },
    pro: {
      en: "Approachable for newcomers and deep for veterans.",
      tr: "Yeni oyunculara açık, ustalar için derin.",
    },
    con: {
      en: "Online progress takes time and practice.",
      tr: "Çevrimiçi ilerleme zaman ve pratik istiyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1364780/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1364780/library_hero.jpg",
    userScore: 8.8,
    localWide: "assets/offline/32b4fc60ea1be3a14de6.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1364780/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1364780/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/32b4fc60ea1be3a14de6.jpg",
        localThumb: "assets/offline/32b4fc60ea1be3a14de6.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1364780/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1364780/header.jpg",
        kind: "cover",
        local: "assets/offline/7601c5fed5d945ec7324.jpg",
        localThumb: "assets/offline/7601c5fed5d945ec7324.jpg",
      },
    ],
  },
  {
    id: "ea-sports-fc-25",
    name: "EA SPORTS FC 25",
    steam: 2669320,
    genre: {
      en: "Sports",
      tr: "Spor",
    },
    year: 2024,
    score: 8,
    studio: "EA Canada · EA Romania",
    platform: "PC · PS5 · Xbox · Switch",
    tagline: {
      en: "Make your mark on the pitch",
      tr: "Sahada söz sende",
    },
    summary: {
      en: "Build your team, set a game plan and explore different ways to play football.",
      tr: "Takımını kur, oyun planını belirle ve futbolun farklı modlarını keşfet.",
    },
    pro: {
      en: "Varied modes and team-building options.",
      tr: "Çeşitli modlar ve takım kurma seçenekleri.",
    },
    con: {
      en: "Some patterns of the annual series feel familiar.",
      tr: "Yıllık serinin bazı kalıpları tekrarlanıyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2669320/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2669320/library_hero.jpg",
    userScore: 7.7,
    localWide: "assets/offline/525047e5e8d1d051f3c5.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/ss_857b4aaf3c10b2a886d60f029f32b2f86d968311.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/ss_857b4aaf3c10b2a886d60f029f32b2f86d968311.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/1983d138872b1169dd5b.jpg",
        localThumb: "assets/offline/0ee7a5b3a00c7fabcd78.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/ss_aeeea35bf96fad387b97befd9a5c4b9d8ee2ac1a.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/ss_aeeea35bf96fad387b97befd9a5c4b9d8ee2ac1a.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/ab07518d37c34b267b1b.jpg",
        localThumb: "assets/offline/367f5588988e016be030.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/ss_c8460408705b54e37228cc320a2da1c19e4dc12f.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/ss_c8460408705b54e37228cc320a2da1c19e4dc12f.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/f7e7ca45925eef42c336.jpg",
        localThumb: "assets/offline/cd027158558222152936.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/ss_ee0be94a0a8e1325050481bcf351d736e6d2982d.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/ss_ee0be94a0a8e1325050481bcf351d736e6d2982d.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/95a592aa22012ad3612c.jpg",
        localThumb: "assets/offline/34a324b65f8a59ba6481.jpg",
      },
    ],
  },
  {
    id: "black-myth-wukong",
    name: "Black Myth: Wukong",
    steam: 2358720,
    genre: {
      en: "Action",
      tr: "Aksiyon",
    },
    year: 2024,
    score: 9,
    studio: "Game Science",
    platform: "PC · PS5",
    tagline: {
      en: "Into the legend",
      tr: "Efsaneye doğru",
    },
    summary: {
      en: "Face formidable opponents on a journey inspired by Chinese mythology.",
      tr: "Çin mitolojisinden ilham alan bir yolculukta güçlü rakiplerle yüzleş.",
    },
    pro: {
      en: "Boss variety and visual presentation are impressive.",
      tr: "Boss çeşitliliği ve görsel sunum etkileyici.",
    },
    con: {
      en: "Some routes can be hard to read.",
      tr: "Bazı yolları okumak zor olabiliyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/library_hero.jpg",
    userScore: 8.7,
    localWide: "assets/offline/f870feb165e99a1f8b1d.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/ss_86c4b7462bba219a0d0b89931a35812b9f188976.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/ss_86c4b7462bba219a0d0b89931a35812b9f188976.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/08d7daa128156ba6be91.jpg",
        localThumb: "assets/offline/6e1f3e123e71ff1a5e2e.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/ss_d9391ab31a4d15dddf7ba4949bfa44f5d9170580.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/ss_d9391ab31a4d15dddf7ba4949bfa44f5d9170580.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/4a1debb8e6221d5f308e.jpg",
        localThumb: "assets/offline/3acd79d1dfc19030208a.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/ss_524a39da392ee83dde091033562bc719d46b5838.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/ss_524a39da392ee83dde091033562bc719d46b5838.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/d3a837e2ad69982c39ae.jpg",
        localThumb: "assets/offline/451cc54e353c829e9d08.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/ss_968bbc9caceb7d798bd0c393e1e9b4c44ed6d835.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/ss_968bbc9caceb7d798bd0c393e1e9b4c44ed6d835.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/3b53f5ddc910b2467855.jpg",
        localThumb: "assets/offline/76bfb68da6e986727ee8.jpg",
      },
    ],
  },
  {
    id: "helldivers-2",
    name: "HELLDIVERS 2",
    steam: 553850,
    genre: {
      en: "Action",
      tr: "Aksiyon",
    },
    year: 2024,
    score: 8.8,
    studio: "Arrowhead Game Studios",
    platform: "PC · PS5",
    tagline: {
      en: "Survive with your squad",
      tr: "Takımınla hayatta kal",
    },
    summary: {
      en: "Combine loadout choices and squad coordination in chaotic missions.",
      tr: "Kaotik görevlerde ekipman seçimini ve takım koordinasyonunu birleştir.",
    },
    pro: {
      en: "Cooperation and unexpected moments are entertaining.",
      tr: "İş birliği ve beklenmedik anlar eğlenceli.",
    },
    con: {
      en: "Missions become harder without team communication.",
      tr: "İletişimsiz ekiplerde görevler zorlaşabiliyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/553850/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/553850/library_hero.jpg",
    userScore: 8.5,
    localWide: "assets/offline/d974b2290106a8dd028b.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/aed08979e15f54798f287dd8820fb5838476b5fa/ss_aed08979e15f54798f287dd8820fb5838476b5fa.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/aed08979e15f54798f287dd8820fb5838476b5fa/ss_aed08979e15f54798f287dd8820fb5838476b5fa.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/6f3b443a97211320468f.jpg",
        localThumb: "assets/offline/d86fe50098da57a22f5d.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/71ef7c65fcf63ff974ce42150190c0420c66c72b/ss_71ef7c65fcf63ff974ce42150190c0420c66c72b.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/71ef7c65fcf63ff974ce42150190c0420c66c72b/ss_71ef7c65fcf63ff974ce42150190c0420c66c72b.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/7b3d7fcc68f8767587ed.jpg",
        localThumb: "assets/offline/c2bf5ed72522b14edfa4.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/6c8b61a7c63479b6f526d285af6687a362d5d7ae/ss_6c8b61a7c63479b6f526d285af6687a362d5d7ae.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/6c8b61a7c63479b6f526d285af6687a362d5d7ae/ss_6c8b61a7c63479b6f526d285af6687a362d5d7ae.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/f5965b88d1119c1c8b2f.jpg",
        localThumb: "assets/offline/8c902557aaee7905802a.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/ss_0c79f56fc7be1bd0102f2ca1c92c8f0900daf4fb.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/ss_0c79f56fc7be1bd0102f2ca1c92c8f0900daf4fb.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/f1ecb9c6b3275c1e60bc.jpg",
        localThumb: "assets/offline/c5cea18e32a4a368fdd5.jpg",
      },
    ],
  },
  {
    id: "silent-hill-2",
    name: "SILENT HILL 2",
    steam: 2124490,
    genre: {
      en: "Horror",
      tr: "Korku",
    },
    year: 2024,
    score: 9,
    studio: "Bloober Team",
    platform: "PC · PS5",
    tagline: {
      en: "Lost in the fog",
      tr: "Sisin içinde kaybol",
    },
    summary: {
      en: "Face fog-covered streets and personal secrets in James’s story.",
      tr: "James’in hikâyesinde sisli sokaklar ve kişisel sırlarla yüzleş.",
    },
    pro: {
      en: "Sound design and psychological tension are strong.",
      tr: "Ses tasarımı ve psikolojik gerilim güçlü.",
    },
    con: {
      en: "Some encounters interrupt the rhythm of tension.",
      tr: "Bazı çatışmalar gerilim ritmini kesiyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2124490/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2124490/library_hero.jpg",
    userScore: 8.7,
    localWide: "assets/offline/b5d583bb4cf874f85061.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2124490/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2124490/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/b5d583bb4cf874f85061.jpg",
        localThumb: "assets/offline/b5d583bb4cf874f85061.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2124490/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2124490/header.jpg",
        kind: "cover",
        local: "assets/offline/4b4a35fa947c5d99b2ae.jpg",
        localThumb: "assets/offline/4b4a35fa947c5d99b2ae.jpg",
      },
    ],
  },
  {
    id: "balatro",
    name: "Balatro",
    steam: 2379780,
    genre: {
      en: "Bağımsız",
      tr: "Bağımsız",
    },
    year: 2024,
    score: 9.1,
    studio: "LocalThunk",
    platform: "PC · PS5 · Xbox · Switch",
    tagline: {
      en: "Change the rules of the cards",
      tr: "Kartların kurallarını değiştir",
    },
    summary: {
      en: "Transform poker hands with jokers and build new combinations on each run.",
      tr: "Poker ellerini jokerlerle dönüştür ve her denemede yeni bir kombinasyon kur.",
    },
    pro: {
      en: "Combinations keep presenting fresh ideas.",
      tr: "Kombinasyonlar sürekli yeni fikirler sunuyor.",
    },
    con: {
      en: "Randomness can sometimes derail good plans.",
      tr: "Rastlantı bazen iyi planları bozabiliyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2379780/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2379780/library_hero.jpg",
    userScore: 8.8,
    localWide: "assets/offline/a0d7cb4832d63d4d02e9.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/96208723dbedef49d71bf1b0a74aee1689018c50/ss_96208723dbedef49d71bf1b0a74aee1689018c50.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/96208723dbedef49d71bf1b0a74aee1689018c50/ss_96208723dbedef49d71bf1b0a74aee1689018c50.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/34d2cc9fab76f9bef16d.jpg",
        localThumb: "assets/offline/b111525fdbe3440ee625.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/ss_4862112e5030f74a5818cd4c31347d699ac5adf3.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/ss_4862112e5030f74a5818cd4c31347d699ac5adf3.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/7d875a355361fe07c0be.jpg",
        localThumb: "assets/offline/1a83f37ee6563d4669d8.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/ss_3be65a7dd3be072d567e11883d208861a7e959fa.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/ss_3be65a7dd3be072d567e11883d208861a7e959fa.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/7082137a6cd5eba219df.jpg",
        localThumb: "assets/offline/a860c39ef46482c7b033.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/ss_e32ac94d7d1d6be7dd015d78f2b52aeb4cc282ed.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2379780/ss_e32ac94d7d1d6be7dd015d78f2b52aeb4cc282ed.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/16432ab0cf07db0543c7.jpg",
        localThumb: "assets/offline/35430f0027f4e9595e6e.jpg",
      },
    ],
  },
  {
    id: "metaphor-refantazio",
    name: "Metaphor: ReFantazio",
    steam: 2679460,
    genre: {
      en: "RPG",
      tr: "RPG",
    },
    year: 2024,
    score: 9.2,
    studio: "Studio Zero",
    platform: "PC · PS4 · PS5 · Xbox Series X|S",
    tagline: {
      en: "The future of a kingdom",
      tr: "Bir krallığın geleceği",
    },
    summary: {
      en: "Build bonds, develop your party and join a political journey through a fantasy world.",
      tr: "Bağlar kur, ekibini geliştir ve fantastik bir dünyanın siyasi yolculuğuna katıl.",
    },
    pro: {
      en: "Party building and story themes stand out.",
      tr: "Takım kurma ve hikâye temaları güçlü.",
    },
    con: {
      en: "Long conversations involve substantial reading.",
      tr: "Uzun diyaloglar yoğun okuma gerektiriyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2679460/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2679460/library_hero.jpg",
    userScore: 8.9,
    localWide: "assets/offline/7b59aa8efdd6e8b53a7b.jpg",
    gallery: [
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2679460/ss_9809b4bfb257dc3e4f39f3f54fad1768234c03ad.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2679460/ss_9809b4bfb257dc3e4f39f3f54fad1768234c03ad.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/8b490cfc22d8f35529e4.jpg",
        localThumb: "assets/offline/b2a071e1f573b1155d65.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2679460/ss_ec0825cd3ecfa6c74e3041c5842bcb3453e7cb45.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2679460/ss_ec0825cd3ecfa6c74e3041c5842bcb3453e7cb45.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/7a527809a220149302cd.jpg",
        localThumb: "assets/offline/d169b2175e7e652aae49.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2679460/ss_292f6c637e0c0e81b225aa055c4a348f821cbd48.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2679460/ss_292f6c637e0c0e81b225aa055c4a348f821cbd48.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/724def6320bb45b777ce.jpg",
        localThumb: "assets/offline/64ded2ec7a6501204014.jpg",
      },
      {
        src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2679460/ss_de16693b88cfb65a20157ddd41925b3ce80e96f1.1920x1080.jpg",
        thumb:
          "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2679460/ss_de16693b88cfb65a20157ddd41925b3ce80e96f1.600x338.jpg",
        kind: "screenshot",
        local: "assets/offline/6626351187e49922d26d.jpg",
        localThumb: "assets/offline/c09050f63daf92c48a14.jpg",
      },
    ],
  },
  {
    id: "space-marine-2",
    name: "Warhammer 40,000: Space Marine 2",
    steam: 2183900,
    genre: {
      en: "Action",
      tr: "Aksiyon",
    },
    year: 2024,
    score: 8.7,
    studio: "Saber Interactive",
    platform: "PC · PS5 · Xbox Series X|S",
    tagline: {
      en: "In the heart of battle",
      tr: "Savaşın tam ortasında",
    },
    summary: {
      en: "Combine melee combat and firepower in intense battles.",
      tr: "Yoğun çatışmalarda yakın dövüş ve ateş gücünü birlikte kullan.",
    },
    pro: {
      en: "Large-scale battles and cooperative play are strong.",
      tr: "Ölçekli savaşlar ve iş birliği güçlü.",
    },
    con: {
      en: "Mission structure can grow familiar.",
      tr: "Görev yapısı zamanla benzeşebiliyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2183900/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2183900/library_hero.jpg",
    userScore: 8.4,
    localWide: "assets/offline/45a345c055be3241cbe9.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2183900/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2183900/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/45a345c055be3241cbe9.jpg",
        localThumb: "assets/offline/45a345c055be3241cbe9.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2183900/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2183900/header.jpg",
        kind: "cover",
        local: "assets/offline/67ba4aebfb3cb0dd10a6.jpg",
        localThumb: "assets/offline/67ba4aebfb3cb0dd10a6.jpg",
      },
    ],
  },
  {
    id: "clair-obscur-expedition-33",
    name: "Clair Obscur: Expedition 33",
    steam: 1903340,
    genre: {
      en: "RPG",
      tr: "RPG",
    },
    year: 2025,
    score: 9.4,
    studio: "Sandfall Interactive",
    platform: "PC · PS5 · Xbox Series X|S",
    tagline: {
      en: "One last expedition",
      tr: "Son bir keşif seferi",
    },
    summary: {
      en: "Join an adventure that blends turn-based decisions with real-time reflexes.",
      tr: "Sıra tabanlı kararları gerçek zamanlı reflekslerle birleştiren bir maceraya katıl.",
    },
    pro: {
      en: "Combat rhythm and art direction are compelling.",
      tr: "Dövüş ritmi ve sanat yönetimi etkileyici.",
    },
    con: {
      en: "Reflex-based moments take practice.",
      tr: "Refleks gerektiren anlar alışma istiyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1903340/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1903340/library_hero.jpg",
    userScore: 9.1,
    localWide: "assets/offline/5e28263d4dd6d2a4e211.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1903340/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1903340/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/5e28263d4dd6d2a4e211.jpg",
        localThumb: "assets/offline/5e28263d4dd6d2a4e211.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1903340/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1903340/header.jpg",
        kind: "cover",
        local: "assets/offline/9bf1c523654dd7ac9e5e.jpg",
        localThumb: "assets/offline/9bf1c523654dd7ac9e5e.jpg",
      },
    ],
  },
  {
    id: "kingdom-come-deliverance-ii",
    name: "Kingdom Come: Deliverance II",
    steam: 1771300,
    genre: {
      en: "RPG",
      tr: "RPG",
    },
    year: 2025,
    score: 9.1,
    studio: "Warhorse Studios",
    platform: "PC · PS5 · Xbox Series X|S",
    tagline: {
      en: "The path of a knight",
      tr: "Bir şövalyenin yolu",
    },
    summary: {
      en: "Return with Henry to a medieval world where choices and skills matter.",
      tr: "Henry ile Orta Çağ’da seçimlerin ve becerilerin önem kazandığı bir dünyaya dön.",
    },
    pro: {
      en: "Daily life and role-playing systems have depth.",
      tr: "Gündelik yaşam ve rol yapma sistemleri ayrıntılı.",
    },
    con: {
      en: "Realistic systems make the opening hours demanding.",
      tr: "Gerçekçi sistemler ilk saatleri zorlaştırıyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1771300/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1771300/library_hero.jpg",
    userScore: 8.8,
    localWide: "assets/offline/27e720fe2bc11ccf8261.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1771300/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1771300/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/27e720fe2bc11ccf8261.jpg",
        localThumb: "assets/offline/27e720fe2bc11ccf8261.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1771300/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1771300/header.jpg",
        kind: "cover",
        local: "assets/offline/01b989a849bffeda2a63.jpg",
        localThumb: "assets/offline/01b989a849bffeda2a63.jpg",
      },
    ],
  },
  {
    id: "split-fiction",
    name: "Split Fiction",
    steam: 2001120,
    genre: {
      en: "Adventure",
      tr: "Macera",
    },
    year: 2025,
    score: 9.3,
    studio: "Hazelight Studios",
    platform: "PC · PS5 · Xbox Series X|S",
    tagline: {
      en: "Two writers, endless worlds",
      tr: "İki yazar, sonsuz dünya",
    },
    summary: {
      en: "Jump between science-fiction and fantasy stories with a friend.",
      tr: "Bir arkadaşınla bilim kurgu ve fantastik hikâyeler arasında geçiş yap.",
    },
    pro: {
      en: "Cooperative ideas keep changing throughout the journey.",
      tr: "Sürekli değişen ortak oynanış fikirleri.",
    },
    con: {
      en: "A second player is required.",
      tr: "İkinci bir oyuncu gerektiriyor.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2001120/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2001120/library_hero.jpg",
    userScore: 9,
    localWide: "assets/offline/7c9b2c24d4e0418bbc66.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2001120/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2001120/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/7c9b2c24d4e0418bbc66.jpg",
        localThumb: "assets/offline/7c9b2c24d4e0418bbc66.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2001120/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2001120/header.jpg",
        kind: "cover",
        local: "assets/offline/63bf27132ebf3d3fbb97.jpg",
        localThumb: "assets/offline/63bf27132ebf3d3fbb97.jpg",
      },
    ],
  },
  {
    id: "hades-ii",
    name: "Hades II",
    steam: 1145350,
    genre: {
      en: "Bağımsız",
      tr: "Bağımsız",
    },
    year: 2025,
    score: 9.3,
    studio: "Supergiant Games",
    platform: "PC · Switch",
    tagline: {
      en: "Challenge time itself",
      tr: "Zamana meydan oku",
    },
    summary: {
      en: "Join Melinoë in mythological battles with spells and new weapons.",
      tr: "Melinoë ile büyüleri ve yeni silahları kullanarak mitolojik mücadelelere gir.",
    },
    pro: {
      en: "Weapon and spell combinations offer variety.",
      tr: "Silah ve büyü kombinasyonları zengin.",
    },
    con: {
      en: "Repeated attempts may not suit everyone.",
      tr: "Tekrarlanan denemeler herkese uygun olmayabilir.",
    },
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/header.jpg",
    wide: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/library_hero.jpg",
    userScore: 9,
    localWide: "assets/offline/abacaa862749f40f9e88.jpg",
    gallery: [
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/library_hero.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/library_hero.jpg",
        kind: "artwork",
        local: "assets/offline/abacaa862749f40f9e88.jpg",
        localThumb: "assets/offline/abacaa862749f40f9e88.jpg",
      },
      {
        src: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/header.jpg",
        thumb:
          "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/header.jpg",
        kind: "cover",
        local: "assets/offline/bde8ec1207af90d9f6a2.jpg",
        localThumb: "assets/offline/bde8ec1207af90d9f6a2.jpg",
      },
    ],
  },
  {
    id: "gta-vi",
    name: "Grand Theft Auto VI",
    genre: {
      en: "Action",
      tr: "Aksiyon",
    },
    year: 2026,
    status: "released",
    score: 9.8,
    userScore: 9.6,
    studio: "Rockstar Games",
    platform: "PS5 · Xbox Series X|S",
    releaseDate: "2026-11-19",
    officialUrl: "https://www.rockstargames.com/VI",
    image:
      "https://www.rockstargames.com/VI/_next/static/media/poster_full.0az_iud2g3y4j.jpg?akim=1&imdensity=1&imwidth=3840",
    wide: "https://www.rockstargames.com/VI/_next/static/media/poster_full.0az_iud2g3y4j.jpg?akim=1&imdensity=1&imwidth=3840",
    fallback: "assets/gta-vi-backdrop.svg",
    tagline: {
      en: "Jason and Lucia in Leonida",
      tr: "Jason ve Lucia ile Leonida",
    },
    summary: {
      en: "Released on November 19, 2026 for PS5 and Xbox Series X|S. Follow Jason and Lucia through a crime story set in Vice City and Leonida. This school-project review uses an illustrative score.",
      tr: "19 Kasım 2026’da PS5 ve Xbox Series X|S için yayımlandı. Jason ve Lucia’nın Vice City ve Leonida’da geçen suç hikâyesini konu alıyor. Bu okul projesindeki inceleme puanı örnek bir değerdir.",
    },
    localWide: "assets/offline/gta-vi-official-1.jpg",
    pro: {
      en: "A contemporary Vice City setting and a story built around two protagonists.",
      tr: "Günümüz Vice City atmosferi ve iki ana karakter etrafında kurulan hikâye.",
    },
    con: {
      en: "Only PS5 and Xbox Series X|S are listed here; check the official site for platform updates.",
      tr: "Burada yalnızca PS5 ve Xbox Series X|S listeleniyor; platform güncellemeleri için resmî siteyi kontrol et.",
    },
    gallery: [
      {
        src: "https://www.rockstargames.com/VI/_next/static/media/shard0.0_vm6ya9-h67x.png?akim=1&imdensity=1&imwidth=3840",
        thumb:
          "https://www.rockstargames.com/VI/_next/static/media/shard0.0_vm6ya9-h67x.png?akim=1&imdensity=1&imwidth=3840",
        kind: "artwork",
        local: "assets/offline/gta-vi-official-2.png",
        localThumb: "assets/offline/gta-vi-official-2.png",
      },
      {
        src: "https://www.rockstargames.com/VI/_next/static/media/poster_full.0az_iud2g3y4j.jpg?akim=1&imdensity=1&imwidth=3840",
        thumb:
          "https://www.rockstargames.com/VI/_next/static/media/poster_full.0az_iud2g3y4j.jpg?akim=1&imdensity=1&imwidth=3840",
        kind: "artwork",
        local: "assets/offline/gta-vi-official-1.jpg",
        localThumb: "assets/offline/gta-vi-official-1.jpg",
      },
      {
        src: "https://www.rockstargames.com/VI/_next/static/media/shard1.14.-n-5n.4nws.png?akim=1&imdensity=1&imwidth=3840",
        thumb:
          "https://www.rockstargames.com/VI/_next/static/media/shard1.14.-n-5n.4nws.png?akim=1&imdensity=1&imwidth=3840",
        kind: "artwork",
        local: "assets/offline/gta-vi-official-3.png",
        localThumb: "assets/offline/gta-vi-official-3.png",
      },
      {
        src: "https://www.rockstargames.com/VI/_next/static/media/trailer-2.0l.7aqib91fz6.jpg?akim=1&imdensity=1&imwidth=3840",
        thumb:
          "https://www.rockstargames.com/VI/_next/static/media/trailer-2.0l.7aqib91fz6.jpg?akim=1&imdensity=1&imwidth=3840",
        kind: "artwork",
        local: "assets/offline/93a824f7da967aba6d80.jpg",
        localThumb: "assets/offline/93a824f7da967aba6d80.jpg",
      },
    ],
    reviewNote: {
      en: "9.8/10 is a sample project score, not an independently tested review or a third-party rating.",
      tr: "9,8/10 örnek proje puanıdır; bağımsız oynanış testi veya başka bir yayının puanı değildir.",
    },
  },
];
