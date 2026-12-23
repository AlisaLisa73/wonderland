'use strict';

const projects = [
  [
    {
      "ru": "Орнамент со змеями",
      "en": "Snake pattern",
      "src": "assets/works/47.webp",
      "type": "image",
      "width": 1078,
      "height": 716,
      "description": "Две группы змей образуют зеркальный орнамент. По чёрному фону тянутся переплетённые ленты жёлтого, красного и белого.",
      "descriptionEn": "Two groups of snakes form a mirrored pattern of interlocking yellow, red and white ribbons."
    },
    {
      "ru": "Розы и шипы",
      "en": "Roses and thorns",
      "src": "assets/works/6.webp",
      "type": "image",
      "width": 842,
      "height": 842,
      "description": "Красные розы и чёрные шипы собраны в ритмический узор из вложенных ромбов.",
      "descriptionEn": "Red roses and black thorns trace a rhythm of nested diamonds."
    },
    {
      "ru": "Человеку нужен человек",
      "en": "Human connection",
      "src": "assets/works/29.webp",
      "type": "image",
      "width": 2048,
      "height": 1470,
      "description": "Плакат о связи между людьми. Две руки тянутся друг к другу сквозь светящиеся рамки.",
      "descriptionEn": "A poster about human connection. Two hands reach towards each other through glowing frames."
    },
    {
      "ru": "Геометрический пейзаж",
      "en": "Geometric landscape",
      "src": "assets/works/43.webp",
      "type": "image",
      "width": 1202,
      "height": 1202,
      "description": "Геометрический пейзаж. Ритм дуг и сходящихся линий создаёт ощущение глубины.",
      "descriptionEn": "A geometric landscape. Repeated arcs and converging lines create depth."
    },
    {
      "ru": "Абстрактная геометрия",
      "en": "Abstract geometry",
      "src": "assets/works/2.webp",
      "type": "image",
      "width": 1202,
      "height": 1202,
      "description": "Абстрактная композиция из простых форм. У каждой фигуры свой рисунок из линий и точек.",
      "descriptionEn": "An abstract composition of simple shapes, each with its own pattern of lines and dots."
    },
    {
      "ru": "Окружности и треугольники",
      "en": "Circles and triangles",
      "src": "assets/works/34.webp",
      "type": "image",
      "width": 814,
      "height": 814,
      "description": "В основе композиции круги и треугольники. Контрастные фактуры разделяют фигуры на белом, чёрном и красном фоне.",
      "descriptionEn": "Circles and triangles overlap across three fields of red, black and white."
    },
    {
      "ru": "Природа и технологии",
      "en": "Nature and technology",
      "src": "assets/works/30.webp",
      "type": "image",
      "width": 816,
      "height": 782,
      "description": "Ветви дерева переходят в дорожки печатной платы. Две половины графического листа соединяют природный и технический рисунок.",
      "descriptionEn": "Branches and printed circuit traces meet in a single black-and-white graphic."
    },
    {
      "ru": "Игра престолов",
      "en": "Game of Thrones",
      "src": "assets/works/51.webp",
      "type": "image",
      "width": 282,
      "height": 452,
      "description": "Минималистичный постер к сериалу. Силуэт Железного трона собран из клинков на чёрном фоне.",
      "descriptionEn": "A minimalist series poster with a silhouette of the Iron Throne formed by blades against black."
    },
    {
      "ru": "Мой сосед Тоторо",
      "en": "My Neighbor Totoro",
      "src": "assets/works/52.webp",
      "type": "image",
      "width": 564,
      "height": 902,
      "description": "Постер к мультфильму. Из силуэта с двумя ушками постепенно проступает знакомый герой.",
      "descriptionEn": "A film poster that captures the character through a simple silhouette and two pointed ears."
    },
    {
      "ru": "Рапунцель",
      "en": "Tangled",
      "src": "assets/works/0.webp",
      "type": "image",
      "width": 530,
      "height": 848,
      "description": "Постер к мультфильму. Линия золотых волос ведёт взгляд от нижнего края к названию.",
      "descriptionEn": "An animated film poster. A single strand of golden hair leads the eye up to the title."
    },
    {
      "ru": "Список Шиндлера",
      "en": "Schindler’s List",
      "src": "assets/works/40.webp",
      "type": "image",
      "width": 564,
      "height": 902,
      "description": "Постер к фильму. Единственное красное пятно выделяется среди тёмных линий колючей проволоки.",
      "descriptionEn": "A film poster with a single red accent among strands of barbed wire."
    },
    {
      "ru": "Алфавит Гарри Поттера",
      "en": "Harry Potter alphabet",
      "src": "assets/works/53.webp",
      "type": "image",
      "width": 504,
      "height": 776,
      "description": "Буквы алфавита собраны из предметов и образов волшебного мира Гарри Поттера.",
      "descriptionEn": "An alphabet inspired by objects and characters from the wizarding world."
    },
    {
      "ru": "Типографический натюрморт",
      "en": "Typographic still life",
      "src": "assets/works/27.webp",
      "type": "image",
      "width": 2048,
      "height": 1649,
      "description": "Типографическая композиция. Буквы передают контуры и объём предметов натюрморта.",
      "descriptionEn": "A still life in which letters define the shapes and volumes of objects."
    },
    {
      "ru": "Логотипы",
      "en": "Logotypes",
      "src": "assets/works/17.webp",
      "type": "image",
      "width": 746,
      "height": 1018,
      "frame": "logos",
      "description": "Серия из шести знаков. В каждом варианте я по-разному обыграла форму буквы «М».",
      "descriptionEn": "Six logo studies, each exploring a different interpretation of the letter M."
    },
    {
      "ru": "Симметрия",
      "en": "Symmetry",
      "src": "assets/works/24.webp",
      "type": "image",
      "width": 646,
      "height": 850,
      "description": "Чёрно-белая композиция, в которой зеркально повторяются дуги, точки и штриховка.",
      "descriptionEn": "A monochrome study in reflection, built from repeated curves, dots and hatching."
    }
  ],
  [
    {
      "ru": "Planetarium",
      "en": "Planetarium",
      "src": "assets/works/35.webp",
      "type": "image",
      "width": 966,
      "height": 1380,
      "description": "Афиша планетария. Белые следы на чёрном фоне закручиваются в спираль, похожую на звёздную галактику.",
      "descriptionEn": "A planetarium poster. White marks spiral across black like a galaxy of stars."
    },
    {
      "ru": "Вне гравитации",
      "en": "Beyond gravity",
      "src": "assets/works/5.webp",
      "type": "image",
      "width": 2048,
      "height": 1924,
      "description": "Иллюстрация о мгновении между отрывом от воды и приземлением. На переднем плане райдер переворачивается в воздухе.",
      "descriptionEn": "An illustration of the instant between takeoff and landing as a rider flips above the water."
    },
    {
      "ru": "Золотой час",
      "en": "Golden hour",
      "src": "assets/works/41.webp",
      "type": "image",
      "width": 2048,
      "height": 1895,
      "description": "Закат на воде. Тёмный силуэт причала и тонкие линии ограждения выделяются на фоне тёплого неба.",
      "descriptionEn": "A sunset on the water, with the dark silhouette of a pier against the warm sky."
    },
    {
      "ru": "Афина",
      "en": "Athena",
      "src": "assets/works/26.webp",
      "type": "image",
      "width": 798,
      "height": 798,
      "description": "Афина и сова в круглом медальоне. По краю проходит меандр, знакомый по древнегреческой керамике.",
      "descriptionEn": "Athena and her owl within a medallion bordered by a Greek meander."
    },
    {
      "ru": "Горностай",
      "en": "Ermine",
      "src": "assets/works/8.webp",
      "type": "image",
      "width": 1422,
      "height": 1826,
      "description": "Наброски горностая в разных позах. В центре внимания пластика тела и поворот головы.",
      "descriptionEn": "Studies of an ermine in different poses, focusing on movement and the tilt of the head."
    },
    {
      "ru": "Стилизация горностая",
      "en": "Ermine stylization",
      "src": "assets/works/28.webp",
      "type": "image",
      "width": 1406,
      "height": 1274,
      "description": "От набросков к лаконичному силуэту. Варианты стилизации фигуры горностая.",
      "descriptionEn": "Sketches and simplified silhouettes exploring different ways of drawing an ermine."
    },
    {
      "ru": "Лиса и заяц",
      "en": "Fox and hare",
      "src": "assets/works/39.webp",
      "type": "image",
      "width": 476,
      "height": 202,
      "small": true,
      "description": "Погоня в лесу. Вытянутый формат подчёркивает движение лисы и зайца между двумя полосами листвы.",
      "descriptionEn": "A woodland chase. The panoramic format follows the fox and hare between two bands of foliage."
    },
    {
      "ru": "Девушка в цветах",
      "en": "Flower portrait",
      "src": "assets/works/48.webp",
      "type": "image",
      "width": 632,
      "height": 926,
      "description": "Портрет в профиль, обрамлённый яркими цветами и листьями.",
      "descriptionEn": "A profile portrait framed by vivid flowers and foliage."
    },
    {
      "ru": "Волшебник и фея",
      "en": "Wizard and fairy",
      "src": "assets/works/45.webp",
      "type": "image",
      "width": 672,
      "height": 902,
      "description": "Зимняя иллюстрация. Свет звезды связывает фигуры волшебника и маленькой феи.",
      "descriptionEn": "A winter illustration in which starlight connects the wizard and a tiny fairy."
    },
    {
      "ru": "Гарри Поттер",
      "en": "Harry Potter",
      "src": "assets/works/33.webp",
      "type": "image",
      "width": 854,
      "height": 614,
      "description": "Портрет Гарри Поттера на фоне замка Хогвартс.",
      "descriptionEn": "A portrait of Harry Potter with Hogwarts in the background."
    },
    {
      "ru": "Повелитель времени",
      "en": "Timekeeper",
      "src": "assets/works/18.webp",
      "type": "image",
      "width": 514,
      "height": 914,
      "description": "Фэнтезийный персонаж с ореолом из циферблатов. Золотой свет выделяет его силуэт на фоне вечернего города.",
      "descriptionEn": "A fantasy character crowned with clock faces, outlined in gold against the evening city."
    }
  ],
  [
    {
      "ru": "Двухэтажное здание",
      "en": "Building",
      "src": "assets/works/20.webp",
      "type": "image",
      "width": 1260,
      "height": 1080,
      "frame": "building",
      "label": [
        "Перспектива",
        "Perspective"
      ],
      "more": [
        {
          "ru": "Вид спереди",
          "en": "Front view",
          "type": "image",
          "src": "assets/works/14.webp",
          "label": [
            "Фасад",
            "Facade"
          ],
          "width": 1920,
          "height": 1080
        }
      ],
      "description": "Два ракурса одной 3D-модели. Вид в перспективе показывает объём здания, а на фасаде можно рассмотреть окна, балконы и кладку.",
      "descriptionEn": "Two views of the same 3D model. The perspective shows the volume of the building, while the front view reveals details of the windows, balconies and masonry."
    },
    {
      "ru": "Сказочный домик",
      "en": "Fairytale house",
      "src": "assets/works/44.webp",
      "type": "image",
      "width": 1137,
      "height": 709,
      "description": "3D-модель сказочного дома с открытым фасадом. В разрезе видны комнаты и обстановка.",
      "descriptionEn": "A 3D cutaway of a fairytale house, revealing its rooms and furnishings."
    },
    {
      "ru": "Приключение в пустыне",
      "en": "Desert adventure",
      "type": "image",
      "src": "assets/works/unity.webp",
      "description": "Прототип игры от третьего лица на Unity. Игрок следит за запасом воды, ищет путника среди пирамид и вступает с ним в диалог. На скриншоте показана игровая сцена.",
      "descriptionEn": "A third-person game prototype in Unity. The player manages a water supply and looks for a traveller to talk to among the pyramids. This is a screenshot of the game scene.",
      "frame": "unity",
      "width": 1088,
      "height": 650
    },
    {
      "ru": "Код культуры · МФМ 2026",
      "en": "Cultural Code · IYF 2026",
      "type": "video",
      "src": "assets/video/mapping.mp4",
      "poster": "assets/video/mapping.webp",
      "description": "Командный мэппинг для Международного фестиваля молодёжи. На фасаде здания световые волны сменяют друг друга, а окна и выступы становятся частью композиции. Рядом с записью показа можно посмотреть, как мы работали над проектом.",
      "descriptionEn": "Our team created this projection for the International Youth Festival. Light ripples across the building, incorporating its windows and ledges. Switch to the second film to see how we made it.",
      "label": [
        "Показ",
        "Show"
      ],
      "more": [
        {
          "ru": "Как мы работали",
          "en": "Behind the scenes",
          "type": "video",
          "src": "assets/video/backstage.mp4",
          "poster": "assets/video/backstage.webp",
          "label": [
            "За кулисами",
            "Making of"
          ],
          "width": 900,
          "height": 506
        }
      ],
      "width": 900,
      "height": 506
    },
    {
      "ru": "Орнамент в движении",
      "en": "Pattern in motion",
      "type": "video",
      "src": "assets/video/motion.mp4",
      "poster": "assets/video/motion.webp",
      "description": "Моушн-этюд. Из отдельных цветных квадратов постепенно складывается единый узор.",
      "descriptionEn": "A motion study in which individual coloured tiles come together to form a pattern.",
      "width": 900,
      "height": 506
    },
    {
      "ru": "Путешествие по России",
      "en": "A journey across Russia",
      "type": "video",
      "src": "assets/video/travel.mp4",
      "poster": "assets/video/travel.webp",
      "description": "Мультфильм, созданный с помощью ИИ. Мальчик отправляется в путешествие по России. Встречи в пути помогают ему оторваться от телефона и по-другому взглянуть на людей рядом.",
      "descriptionEn": "An AI-assisted animated short. On a journey across Russia, a boy looks up from his phone and discovers the people around him.",
      "width": 900,
      "height": 506
    },
    {
      "ru": "Новогодний шар",
      "en": "New Year’s snow globe",
      "type": "video",
      "src": "assets/video/snow.mp4",
      "poster": "assets/video/snow.webp",
      "description": "Мэппинг для новогоднего вечера. Мы спроецировали анимацию на фигуру снежного шара.",
      "descriptionEn": "A team project for a New Year’s celebration. We projected the animation onto a snow globe cutout.",
      "credits": [
        [
          "Ксения Гусева",
          "Ksenia Guseva",
          "3D, 2D",
          "3D, 2D"
        ],
        [
          "Алиса Закирова",
          "Alice Zakirova",
          "2D",
          "2D"
        ],
        [
          "Андрей Лелло",
          "Andrey Lello",
          "Саунд-дизайн",
          "Sound design"
        ]
      ],
      "width": 784,
      "height": 690
    }
  ],
  [
    {
      "ru": "Мастерская времени",
      "en": "Time Workshop",
      "src": "assets/works/23.webp",
      "type": "image",
      "width": 2048,
      "height": 2048,
      "description": "На мастер-классах в Петербурге мы знакомили молодёжь с ремёслами народов России. В сообществе делились историями о традициях и показывали, как сделать украшения своими руками. Я руководила проектом, разрабатывала дизайн и писала сценарии.",
      "descriptionEn": "We ran craft workshops in St Petersburg and shared stories about the traditions of different peoples of Russia, with tutorials on making jewellery. I led the project, designed its visuals and wrote scripts.",
      "url": "https://vk.ru/mast_vrem"
    },
    {
      "ru": "ПоФакту!",
      "en": "PoFaktu!",
      "type": "image",
      "src": "assets/works/pofaktu.webp",
      "description": "Образовательный медиапроект для молодёжи. Каждую неделю мы разбирали одну тему в карточках и коротких видео. Например, рассказывали о космосе, истории и путешествиях. Я руководила командой, писала сценарии, оформляла, озвучивала и монтировала выпуски.",
      "descriptionEn": "An educational media project for young people. Each week we explored a topic such as space, history or travel through illustrated posts and short videos. I led the team, wrote scripts, designed, narrated and edited the episodes.",
      "url": "https://vk.ru/pofaktu_7",
      "width": 960,
      "height": 960
    },
    {
      "ru": "Твой Ход · Санкт-Петербург",
      "en": "Your Move · St Petersburg",
      "type": "image",
      "src": "assets/works/yourmove.webp",
      "description": "Региональная команда студенческого проекта «Твой Ход» рассказывает о конкурсах, встречах и возможностях для студентов Петербурга. Я оформляю карточки для сообщества, снимаю и монтирую ролики. Один из них посвящён кадровой школе.",
      "descriptionEn": "The St Petersburg team shares events, competitions and opportunities for students. I design social posts, film and edit videos, including this report from a team training event.",
      "url": "https://vk.ru/tvoyhod78",
      "label": [
        "Сообщество",
        "Community"
      ],
      "more": [
        {
          "ru": "Кадровая школа",
          "en": "Team training school",
          "type": "video",
          "src": "assets/video/school.mp4",
          "poster": "assets/video/school.webp",
          "label": [
            "Кадровая школа",
            "Training school"
          ],
          "width": 900,
          "height": 506
        }
      ],
      "width": 1080,
      "height": 1080
    }
  ]
];
