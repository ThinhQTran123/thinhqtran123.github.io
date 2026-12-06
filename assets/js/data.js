/*
 * ============================================================
 *  PORTFOLIO CONTENT
 *  Edit this file to change everything shown on the site.
 *
 *  Bilingual text uses the shape  { en: "...", vi: "..." }.
 *  Plain strings (no en/vi) are shown the same in both languages.
 *  Leave a link as "" to hide its button.
 * ============================================================
 */
const PORTFOLIO = {
  profile: {
    name: "Trần Quang Thịnh",
    initials: "QT",
    avatar: "assets/img/avatar.svg",
    title: {
      en: "Game Developer · Unity / C#",
      vi: "Lập trình viên Game · Unity / C#"
    },
    tagline: {
      en: "I build gameplay systems, tools and polished player experiences.",
      vi: "Tôi xây dựng hệ thống gameplay, công cụ và trải nghiệm người chơi chỉn chu."
    },
    location: { en: "Ho Chi Minh City, Vietnam", vi: "TP. Hồ Chí Minh, Việt Nam" },
    available: true,
    email: "thinhtq12300@gmail.com",
    phone: "+84961235610",
    // Put your PDF files in assets/cv/ and set the paths, e.g. "assets/cv/CV_EN.pdf"
    cv: { en: "", vi: "" },
    socials: [
      { icon: "github", label: "GitHub", url: "https://github.com/ThinhQTran123" },
      { icon: "gamepad", label: "itch.io", url: "" },
      { icon: "youtube", label: "YouTube", url: "" }
    ]
  },

  stats: [
    { value: "4", label: { en: "Years with Unity", vi: "Năm làm Unity" } },
    { value: "13+", label: { en: "Projects", vi: "Dự án" } },
    { value: "10", label: { en: "Shipped games", vi: "Game đã phát hành" } }
  ],

  about: {
    en: [
      "I'm a mobile game developer with 4 years of experience in Unity. I have taken part in every stage of game production, from prototyping and core gameplay to store release and post-launch updates, across 13+ projects and 10 shipped games.",
      "My main focus is programming: building gameplay systems that are clean and easy to extend, integrating and handling SDKs (ads, analytics, in-app purchases, tracking), and optimizing performance, memory and build size so games run smoothly on a wide range of devices.",
      "I care about the product as a whole, work closely with designers and artists, and enjoy turning ideas into games that players keep coming back to."
    ],
    vi: [
      "Tôi là lập trình viên game mobile với 4 năm kinh nghiệm Unity. Tôi đã tham gia đầy đủ các công đoạn sản xuất game, từ prototype, phát triển gameplay đến phát hành lên store và cập nhật sau ra mắt, qua hơn 13 dự án và 10 game đã phát hành.",
      "Thế mạnh chính của tôi là lập trình: xây dựng hệ thống gameplay rõ ràng, dễ mở rộng; tích hợp và xử lý SDK (quảng cáo, analytics, in-app purchase, tracking); và tối ưu hiệu năng, bộ nhớ, dung lượng build để game chạy mượt trên nhiều dòng máy.",
      "Tôi quan tâm đến sản phẩm một cách tổng thể, phối hợp chặt chẽ với designer và artist, và thích biến ý tưởng thành những game khiến người chơi muốn quay lại."
    ]
  },

  skills: [
    { group: { en: "Engine", vi: "Engine" }, items: ["Unity", "URP"] },
    { group: { en: "Languages", vi: "Ngôn ngữ" }, items: ["C#", "C++"] },
    { group: { en: "Systems", vi: "Hệ thống" }, items: ["Gameplay Programming", "UI / UX", "AI / FSM", "Physics", "Optimization"] },
    { group: { en: "Tools", vi: "Công cụ" }, items: ["Git", "Jira", "Visual Studio / Rider", "Blender"] },
    {
      group: { en: "AI Tools", vi: "Công cụ AI" },
      items: ["Claude", "Claude Code", { en: "AI-assisted development", vi: "Lập trình có hỗ trợ AI" }]
    },
    {
      group: { en: "Spoken Languages", vi: "Ngoại ngữ" },
      items: [{ en: "English: fluent", vi: "Tiếng Anh thành thạo" }, "IELTS 7.0", "TOEIC 800"]
    }
  ],

  projects: [
    {
      thumb: "assets/img/projects/fall-io.webp",
      year: "",
      tags: ["Unity", "C#", "Firebase", "IAP", "Android"],
      title: { en: "Fall.io - Race of Dino", vi: "Fall.io - Race of Dino" },
      role: { en: "Solo Developer", vi: "Lập trình viên duy nhất" },
      summary: {
        en: "Fall Guys-style party racing: battle 50 opponents to reach the finish line.",
        vi: "Game đua party phong cách Fall Guys: vượt qua 50 đối thủ để về đích."
      },
      description: {
        en: "A casual action IO game where players race through colorful obstacle maps against 50 opponents. Built in 4 months by a team of 3: 1 developer (me), 1 2D artist and 1 3D artist.",
        vi: "Game IO casual hành động, người chơi đua qua các map chướng ngại vật đầy màu sắc cùng 50 đối thủ. Hoàn thành trong 4 tháng với team 3 người: 1 lập trình viên (tôi), 1 2D artist và 1 3D artist."
      },
      contributions: {
        en: [
          "Designed and built the gameplay and bot AI.",
          "Built the UI system.",
          "Integrated SDKs, Firebase and in-app purchases."
        ],
        vi: [
          "Thiết kế và xây dựng gameplay, bot.",
          "Xây dựng hệ thống UI.",
          "Tích hợp SDK, Firebase và in-app purchase."
        ]
      },
      // YouTube video ID only, e.g. "dQw4w9WgXcQ" from https://youtu.be/dQw4w9WgXcQ
      video: "",
      links: { play: "", store: "https://play.google.com/store/apps/details?id=com.genify.fall.io", source: "" }
    },
    {
      thumb: "assets/img/projects/obby-prison-run.webp",
      year: "",
      tags: ["Unity", "C#", "Ads SDK", "Android"],
      title: { en: "Obby Challenge: Prison Run", vi: "Obby Challenge: Prison Run" },
      role: { en: "Gameplay & UI/UX Programmer", vi: "Lập trình Gameplay & UI/UX" },
      summary: {
        en: "Obby-style escape run: jump and dodge obstacles to break out of prison.",
        vi: "Game obby run: nhảy và vượt chướng ngại vật để trốn thoát khỏi nhà tù."
      },
      description: {
        en: "A casual obby game for mobile. Developed in 1 month by a team of 5 (2 developers, 1 game designer, 1 2D artist, 1 3D artist), followed by 6 months of live support after launch.",
        vi: "Game obby casual trên mobile. Phát triển trong 1 tháng với team 5 người (2 lập trình viên, 1 game designer, 1 2D artist, 1 3D artist), sau đó support sản phẩm 6 tháng sau khi phát hành."
      },
      contributions: {
        en: [
          "Built the character movement system and all player-controlled abilities.",
          "Built the shop, save/load and character selection systems.",
          "Built the UI/UX system.",
          "Integrated SDKs, ads and event tracking."
        ],
        vi: [
          "Xây dựng hệ thống di chuyển và các chức năng của nhân vật điều khiển.",
          "Xây dựng hệ thống shop, save/load và chọn nhân vật.",
          "Xây dựng hệ thống UI/UX.",
          "Tích hợp SDK, quảng cáo và tracking event."
        ]
      },
      video: "",
      links: { play: "", store: "https://play.google.com/store/apps/details?id=casual.prison.escape.obby.challenge", source: "" }
    },
    {
      thumb: "assets/img/projects/dig-to-escape.webp",
      year: "",
      tags: ["Unity", "C#", "Ads SDK", "Android"],
      title: { en: "Dig to Escape: Jail Simulator", vi: "Dig to Escape: Jail Simulator" },
      role: { en: "Solo Developer", vi: "Lập trình viên duy nhất" },
      summary: {
        en: "Prison life simulator: survive the daily jail routine and dig your way out.",
        vi: "Game mô phỏng cuộc sống trong tù: sống sót qua lịch sinh hoạt hằng ngày và đào đường trốn thoát."
      },
      description: {
        en: "A casual simulation game set in a prison. Developed in 1 month by a team of 4: 1 developer (me), 1 game designer, 1 2D artist and 1 3D artist.",
        vi: "Game simulation casual lấy bối cảnh nhà tù. Phát triển trong 1 tháng với team 4 người: 1 lập trình viên (tôi), 1 game designer, 1 2D artist và 1 3D artist."
      },
      contributions: {
        en: [
          "Built the character movement system and all player-controlled abilities.",
          "Built the in-game time and event system.",
          "Built the shop, save/load and character selection systems.",
          "Built the UI/UX system.",
          "Integrated SDKs, ads and event tracking."
        ],
        vi: [
          "Xây dựng hệ thống di chuyển và các chức năng của nhân vật điều khiển.",
          "Xây dựng hệ thống thời gian và event trong game.",
          "Xây dựng hệ thống shop, save/load và chọn nhân vật.",
          "Xây dựng hệ thống UI/UX.",
          "Tích hợp SDK, quảng cáo và tracking event."
        ]
      },
      video: "",
      links: { play: "", store: "https://appmagic.rocks/google-play/dig-to-escape-jail-simulator/casual.dig.escape.jail", source: "" }
    },
    {
      thumb: "assets/img/projects/merge-and-dig.webp",
      // Portrait image: crop focus so the card shows the miner, not the middle of the image
      thumbPos: "50% 30%",
      year: "",
      tags: ["Unity", "C#", "Ads SDK", "Android"],
      title: { en: "Merge and Dig: Miner Merge", vi: "Merge and Dig: Miner Merge" },
      role: { en: "Solo Developer", vi: "Lập trình viên duy nhất" },
      summary: {
        en: "Merge tools to upgrade them and dig deeper underground.",
        vi: "Merge công cụ để nâng cấp và đào sâu xuống lòng đất."
      },
      description: {
        en: "A casual puzzle game combining merge and digging mechanics. Developed in 1 month by a team of 4: 1 developer (me), 1 game designer, 1 2D artist and 1 3D artist.",
        vi: "Game puzzle casual kết hợp cơ chế merge và đào hầm. Phát triển trong 1 tháng với team 4 người: 1 lập trình viên (tôi), 1 game designer, 1 2D artist và 1 3D artist."
      },
      contributions: {
        en: [
          "Built the character movement system and all player-controlled abilities.",
          "Built the shop, save/load and character selection systems.",
          "Built the UI/UX system.",
          "Integrated SDKs, ads and event tracking."
        ],
        vi: [
          "Xây dựng hệ thống di chuyển và các chức năng của nhân vật điều khiển.",
          "Xây dựng hệ thống shop, save/load và chọn nhân vật.",
          "Xây dựng hệ thống UI/UX.",
          "Tích hợp SDK, quảng cáo và tracking event."
        ]
      },
      video: "",
      links: { play: "", store: "https://appmagic.rocks/google-play/merge-and-dig-miner-merge/genify.merge.dig.and.miner", source: "" }
    },
    {
      thumb: "assets/img/projects/roller-io.webp",
      year: "",
      tags: ["Unity", "C#", "Ads SDK", "Android"],
      title: { en: "Roller.io: The City Takeover", vi: "Roller.io: The City Takeover" },
      role: { en: "Solo Developer", vi: "Lập trình viên duy nhất" },
      summary: {
        en: "Drive a road roller and smash your way through the city.",
        vi: "Lái xe lu và phá tan thành phố."
      },
      description: {
        en: "A hyper-casual IO game for mobile. Developed in 1 month by a team of 3: 1 developer (me), 1 2D artist and 1 3D artist.",
        vi: "Game IO hyper-casual trên mobile. Phát triển trong 1 tháng với team 3 người: 1 lập trình viên (tôi), 1 2D artist và 1 3D artist."
      },
      contributions: {
        en: [
          "Built the character movement system and all player-controlled abilities.",
          "Built the shop, save/load and character selection systems.",
          "Built the UI/UX system.",
          "Integrated SDKs, ads and event tracking."
        ],
        vi: [
          "Xây dựng hệ thống di chuyển và các chức năng của nhân vật điều khiển.",
          "Xây dựng hệ thống shop, save/load và chọn nhân vật.",
          "Xây dựng hệ thống UI/UX.",
          "Tích hợp SDK, quảng cáo và tracking event."
        ]
      },
      video: "",
      links: { play: "", store: "https://appmagic.rocks/google-play/roller-io-the-city-takeover/com.genify.rollerio", source: "" }
    },
    {
      thumb: "assets/img/projects/bubblematics.webp",
      // Portrait image: crop focus on the bubbles and the equation
      thumbPos: "50% 58%",
      year: "",
      tags: ["Unity", "C#", "Ads SDK", "Android"],
      title: { en: "Bubblematics", vi: "Bubblematics" },
      role: { en: "Solo Developer", vi: "Lập trình viên duy nhất" },
      summary: {
        en: "Solve math problems with bubble-popping puzzle mechanics.",
        vi: "Giải toán với cơ chế puzzle bắn bong bóng."
      },
      description: {
        en: "A puzzle game that turns math practice into bubble puzzles. Developed in 1 month by a team of 3: 1 developer (me), 1 2D artist and 1 game designer.",
        vi: "Game puzzle biến việc luyện toán thành câu đố bong bóng. Phát triển trong 1 tháng với team 3 người: 1 lập trình viên (tôi), 1 2D artist và 1 game designer."
      },
      contributions: {
        en: [
          "Built the gameplay system.",
          "Built the UI/UX system.",
          "Integrated SDKs, ads and event tracking."
        ],
        vi: [
          "Xây dựng hệ thống gameplay.",
          "Xây dựng hệ thống UI/UX.",
          "Tích hợp SDK, quảng cáo và tracking event."
        ]
      },
      video: "",
      links: { play: "", store: "https://play.google.com/store/apps/details?id=com.zadops.bubblematics", source: "" }
    },
    {
      thumb: "assets/img/projects/juice-flow-line.webp",
      // Portrait image: crop focus on the juice cups and fruits
      thumbPos: "50% 30%",
      year: "",
      tags: ["Unity", "C#", "Ads SDK", "Android"],
      title: { en: "Juice Flow Line", vi: "Juice Flow Line" },
      role: { en: "Solo Developer", vi: "Lập trình viên duy nhất" },
      summary: {
        en: "Slice fruits into juice and fill the cups, combined with a dock mechanic.",
        vi: "Cắt hoa quả thành nước ép để rót đầy cốc, kết hợp cơ chế dock."
      },
      description: {
        en: "A puzzle game about slicing fruits and filling juice cups. Developed in 1 month by a team of 3: 1 developer (me), 1 2D artist and 1 game designer.",
        vi: "Game puzzle cắt hoa quả và rót nước ép vào cốc. Phát triển trong 1 tháng với team 3 người: 1 lập trình viên (tôi), 1 2D artist và 1 game designer."
      },
      contributions: {
        en: [
          "Built the gameplay system.",
          "Built the UI/UX system.",
          "Integrated SDKs, ads and event tracking."
        ],
        vi: [
          "Xây dựng hệ thống gameplay.",
          "Xây dựng hệ thống UI/UX.",
          "Tích hợp SDK, quảng cáo và tracking event."
        ]
      },
      video: "",
      links: { play: "", store: "https://play.google.com/store/apps/details?id=com.triceratops.juice.flow.line", source: "" }
    },
    {
      thumb: "assets/img/projects/floaty-jam.webp",
      // Portrait image: crop focus on the block puzzle in the pool
      thumbPos: "50% 55%",
      year: "",
      tags: ["Unity", "C#", "Ads SDK", "Android"],
      title: { en: "Floaty Jam: Pool Block Puzzle", vi: "Floaty Jam: Pool Block Puzzle" },
      role: { en: "Meta Game & UI/UX Developer", vi: "Lập trình Meta game & UI/UX" },
      summary: {
        en: "Block puzzle with a swimming pool theme.",
        vi: "Game block puzzle với chủ đề bể bơi."
      },
      description: {
        en: "A block puzzle game set in a swimming pool. Developed in 1 month by a team of 4: 2 developers, 1 2D artist and 1 game designer.",
        vi: "Game block puzzle lấy bối cảnh bể bơi. Phát triển trong 1 tháng với team 4 người: 2 lập trình viên, 1 2D artist và 1 game designer."
      },
      contributions: {
        en: [
          "Integrated the meta game system.",
          "Built the UI/UX system.",
          "Integrated SDKs, ads and event tracking."
        ],
        vi: [
          "Tích hợp hệ thống meta game.",
          "Xây dựng hệ thống UI/UX.",
          "Tích hợp SDK, quảng cáo và tracking event."
        ]
      },
      video: "",
      links: { play: "", store: "https://play.google.com/store/apps/details?id=com.spinolab.floaty.jam", source: "" }
    },
    {
      thumb: "assets/img/projects/cat-fill.webp",
      // Portrait image: crop focus on the cat board
      thumbPos: "50% 47%",
      year: "",
      tags: ["Unity", "C#", "Ads SDK", "Android"],
      title: { en: "Cat Fill", vi: "Cat Fill" },
      role: { en: "Solo Developer", vi: "Lập trình viên duy nhất" },
      summary: {
        en: "Move the cats around the board to solve each level.",
        vi: "Di chuyển những chú mèo trên bàn chơi để vượt qua từng màn."
      },
      description: {
        en: "A casual puzzle game with cats. Developed in 1 month by a team of 3: 1 developer (me), 1 2D artist and 1 game designer.",
        vi: "Game puzzle casual với chủ đề mèo. Phát triển trong 1 tháng với team 3 người: 1 lập trình viên (tôi), 1 2D artist và 1 game designer."
      },
      contributions: {
        en: [
          "Built the gameplay system.",
          "Built the UI/UX system.",
          "Integrated SDKs, ads and event tracking."
        ],
        vi: [
          "Xây dựng hệ thống gameplay.",
          "Xây dựng hệ thống UI/UX.",
          "Tích hợp SDK, quảng cáo và tracking event."
        ]
      },
      video: "",
      // Google Drive file (must be shared as "Anyone with the link")
      links: { play: "https://drive.google.com/file/d/1gGFVBEcjbYzPgW5qx4G6hrwk0AVEhp1B/view?usp=sharing", store: "", source: "" }
    },
    {
      thumb: "assets/img/projects/color-bloom.webp",
      // Portrait image: crop focus on the flower board
      thumbPos: "50% 35%",
      year: "",
      tags: ["Unity", "C#", "Ads SDK", "Android"],
      title: { en: "Color Bloom", vi: "Color Bloom" },
      role: { en: "Solo Developer", vi: "Lập trình viên duy nhất" },
      summary: {
        en: "Shoot color balls to change the flower blocks and complete each garden pattern.",
        vi: "Bắn bóng màu để đổi màu các khối hoa và hoàn thành họa tiết khu vườn."
      },
      description: {
        en: "A casual color puzzle game set in a garden. Developed in 1 month by a team of 3: 1 developer (me), 1 2D artist and 1 game designer.",
        vi: "Game puzzle màu sắc casual lấy bối cảnh khu vườn. Phát triển trong 1 tháng với team 3 người: 1 lập trình viên (tôi), 1 2D artist và 1 game designer."
      },
      contributions: {
        en: [
          "Built the gameplay system.",
          "Built the UI/UX system.",
          "Integrated SDKs, ads and event tracking."
        ],
        vi: [
          "Xây dựng hệ thống gameplay.",
          "Xây dựng hệ thống UI/UX.",
          "Tích hợp SDK, quảng cáo và tracking event."
        ]
      },
      video: "",
      // Google Drive file (must be shared as "Anyone with the link")
      links: { play: "https://drive.google.com/file/d/1LXa-5JlmSmtiD4Xlmi5peXG9OdsgIa2R/view?usp=sharing", store: "", source: "" }
    },
    {
      thumb: "assets/img/projects/sfn.webp",
      // Wide screenshot with a black bar on the left: shift the crop right
      thumbPos: "60% 50%",
      year: "",
      tags: ["Unity", "C#", "PlayFab", "Multiplayer", "Android"],
      title: { en: "SFN", vi: "SFN" },
      role: { en: "UI/UX & Backend Developer", vi: "Lập trình UI/UX & Backend" },
      summary: {
        en: "Multiplayer battle royale shooter with 1v1 PvP mode.",
        vi: "Game bắn súng battle royale multiplayer, có chế độ 1v1 PvP."
      },
      description: {
        en: "A multiplayer battle royale game for mobile. Developed in 3 months by a team of 5: 2 developers, 1 game designer, 1 2D artist and 1 3D artist.",
        vi: "Game battle royale multiplayer trên mobile. Phát triển trong 3 tháng với team 5 người: 2 lập trình viên, 1 game designer, 1 2D artist và 1 3D artist."
      },
      contributions: {
        en: [
          "Built the backend system with PlayFab.",
          "Built the UI/UX system.",
          "Integrated SDKs, ads and event tracking."
        ],
        vi: [
          "Xây dựng hệ thống backend kết hợp PlayFab.",
          "Xây dựng hệ thống UI/UX.",
          "Tích hợp SDK, quảng cáo và tracking event."
        ]
      },
      video: "",
      // Google Drive file (must be shared as "Anyone with the link")
      links: { play: "https://drive.google.com/file/d/1-YibAJk_hUsSlfe5YxmPeLG5adjVmNeh/view", store: "", source: "" }
    },
    {
      thumb: "assets/img/projects/chicken-attack.webp",
      year: "",
      tags: ["Unity", "C#", "PlayFab", "Multiplayer", "Android"],
      title: { en: "Chicken Attack", vi: "Chicken Attack" },
      role: { en: "Gameplay Developer", vi: "Lập trình Gameplay" },
      summary: {
        en: "Multiplayer battle royale with chicken heroes.",
        vi: "Game battle royale multiplayer với các chiến binh gà."
      },
      description: {
        en: "A multiplayer battle royale game for mobile with ranking, crates and character progression. Developed in 6 months by a team of 5: 2 developers, 1 game designer, 1 2D artist and 1 3D artist.",
        vi: "Game battle royale multiplayer trên mobile, có xếp hạng, rương thưởng và nâng cấp nhân vật. Phát triển trong 6 tháng với team 5 người: 2 lập trình viên, 1 game designer, 1 2D artist và 1 3D artist."
      },
      contributions: {
        en: [
          "Built the gameplay system with PlayFab.",
          "Built the character upgrade system in the meta game.",
          "Built the UI/UX system.",
          "Integrated SDKs, ads and event tracking."
        ],
        vi: [
          "Xây dựng hệ thống gameplay kết hợp PlayFab.",
          "Xây dựng hệ thống nâng cấp nhân vật ở phần meta game.",
          "Xây dựng hệ thống UI/UX.",
          "Tích hợp SDK, quảng cáo và tracking event."
        ]
      },
      video: "",
      // Google Drive file (must be shared as "Anyone with the link")
      links: { play: "https://drive.google.com/file/d/1DZzQpvUd6_A1c2HrkI2qErdF6kYEhLnP/view?usp=sharing", store: "", source: "" }
    }
  ],

  experience: [
    {
      period: { en: "2025 — 2026", vi: "2025 — 2026" },
      role: { en: "Game Developer", vi: "Lập trình viên Game" },
      company: "Outsource",
      // Optional line under the company: platform and genres
      summary: { en: "Mobile · Puzzle, Casual", vi: "Mobile · Puzzle, Casual" },
      details: {
        en: [
          "Designed gameplay systems, bot AI and UI/UX.",
          "Built tools to support the game design team.",
          "Integrated ad SDKs and set up event tracking for products."
        ],
        vi: [
          "Thiết kế hệ thống gameplay, bot và UI/UX.",
          "Xây dựng tool hỗ trợ cho game design.",
          "Tích hợp SDK quảng cáo và tracking event cho sản phẩm."
        ]
      }
    },
    {
      period: { en: "2022 — 2025", vi: "2022 — 2025" },
      role: { en: "Game Developer", vi: "Lập trình viên Game" },
      company: "Geni Global",
      summary: {
        en: "Mobile · Hyper-casual, Casual, Simulation, Obby, Platformer",
        vi: "Mobile · Hyper-casual, Casual, Simulation, Obby, Platformer"
      },
      details: {
        en: [
          "Designed and built gameplay systems, bot AI and UI/UX.",
          "Researched and built a multiplayer game system with Photon Quantum.",
          "Optimized mobile game performance using the Unity Profiler.",
          "Integrated ad SDKs and set up event tracking for products."
        ],
        vi: [
          "Thiết kế và xây dựng hệ thống gameplay, bot và UI/UX.",
          "Tìm hiểu và xây dựng hệ thống game multiplayer với Photon Quantum.",
          "Tối ưu hiệu năng game mobile với Unity Profiler.",
          "Tích hợp SDK quảng cáo và tracking event cho sản phẩm."
        ]
      }
    }
  ],

  /* Interface text. Usually no need to change. */
  ui: {
    en: {
      skip: "Skip to content",
      nav: { about: "About", skills: "Skills", projects: "Projects", experience: "Experience", contact: "Contact" },
      hi: "Hi, I'm",
      available: "Open to opportunities",
      viewProjects: "View projects",
      downloadCv: "Download CV",
      sections: {
        about: "About me",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        contact: "Contact"
      },
      details: "Details",
      role: "Role",
      contributions: "My contributions",
      links: { play: "Play", store: "Store page", source: "Source code", video: "Video" },
      contactTitle: "Let's build something fun together",
      contactText: "I'm open to full-time roles and freelance projects. The fastest way to reach me is email.",
      sendEmail: "Send email",
      footer: "Built with HTML, CSS & JS · Hosted on GitHub Pages",
      close: "Close",
      menu: "Menu"
    },
    vi: {
      skip: "Tới nội dung chính",
      nav: { about: "Giới thiệu", skills: "Kỹ năng", projects: "Dự án", experience: "Kinh nghiệm", contact: "Liên hệ" },
      hi: "Xin chào, tôi là",
      available: "Sẵn sàng cho cơ hội mới",
      viewProjects: "Xem dự án",
      downloadCv: "Tải CV",
      sections: {
        about: "Về tôi",
        skills: "Kỹ năng",
        projects: "Dự án",
        experience: "Kinh nghiệm",
        contact: "Liên hệ"
      },
      details: "Chi tiết",
      role: "Vai trò",
      contributions: "Đóng góp của tôi",
      links: { play: "Chơi thử", store: "Trang store", source: "Mã nguồn", video: "Video" },
      contactTitle: "Cùng nhau làm game nhé",
      contactText: "Tôi sẵn sàng cho vị trí full-time và dự án freelance. Liên hệ nhanh nhất qua email.",
      sendEmail: "Gửi email",
      footer: "Xây dựng bằng HTML, CSS & JS · Host trên GitHub Pages",
      close: "Đóng",
      menu: "Menu"
    }
  }
};
