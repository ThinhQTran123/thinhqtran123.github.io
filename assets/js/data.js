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
    email: "your.email@example.com",
    // Put your PDF files in assets/cv/ and set the paths, e.g. "assets/cv/CV_EN.pdf"
    cv: { en: "", vi: "" },
    socials: [
      { icon: "github", label: "GitHub", url: "https://github.com/ThinhQTran123" },
      { icon: "linkedin", label: "LinkedIn", url: "" },
      { icon: "gamepad", label: "itch.io", url: "" },
      { icon: "youtube", label: "YouTube", url: "" }
    ]
  },

  stats: [
    { value: "4", label: { en: "Years with Unity", vi: "Năm làm Unity" } },
    { value: "13+", label: { en: "Projects", vi: "Dự án" } },
    { value: "12", label: { en: "Shipped games", vi: "Game đã phát hành" } }
  ],

  about: {
    en: [
      "I'm a mobile game developer with 4 years of experience in Unity. I have taken part in every stage of game production, from prototyping and core gameplay to store release and post-launch updates, across 13+ projects and 12 shipped games.",
      "My main focus is programming: building gameplay systems that are clean and easy to extend, integrating and handling SDKs (ads, analytics, in-app purchases, tracking), and optimizing performance, memory and build size so games run smoothly on a wide range of devices.",
      "I care about the product as a whole, work closely with designers and artists, and enjoy turning ideas into games that players keep coming back to."
    ],
    vi: [
      "Tôi là lập trình viên game mobile với 4 năm kinh nghiệm Unity. Tôi đã tham gia đầy đủ các công đoạn sản xuất game, từ prototype, phát triển gameplay đến phát hành lên store và cập nhật sau ra mắt, qua hơn 13 dự án và 12 game đã phát hành.",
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
    }
  ],

  projects: [
    {
      thumb: "assets/img/project-1.svg",
      year: "2026",
      tags: ["Unity", "C#", "Mobile"],
      title: { en: "Project One", vi: "Dự án Một" },
      role: { en: "Gameplay Programmer", vi: "Lập trình Gameplay" },
      summary: {
        en: "One-sentence pitch of the game: genre, platform and the hook.",
        vi: "Một câu giới thiệu game: thể loại, nền tảng và điểm hấp dẫn."
      },
      description: {
        en: "Longer description of the project: team size, duration, your goals and the result.",
        vi: "Mô tả chi tiết dự án: quy mô team, thời gian, mục tiêu và kết quả."
      },
      contributions: {
        en: ["Built the core character controller.", "Implemented the save/load system.", "Optimized draw calls by X%."],
        vi: ["Xây dựng character controller chính.", "Làm hệ thống save/load.", "Tối ưu draw call giảm X%."]
      },
      // YouTube video ID only, e.g. "dQw4w9WgXcQ" from https://youtu.be/dQw4w9WgXcQ
      video: "",
      links: { play: "", store: "", source: "" }
    },
    {
      thumb: "assets/img/project-2.svg",
      year: "2025",
      tags: ["Unity", "C#", "PC"],
      title: { en: "Project Two", vi: "Dự án Hai" },
      role: { en: "Solo Developer", vi: "Phát triển một mình" },
      summary: {
        en: "One-sentence pitch of the game: genre, platform and the hook.",
        vi: "Một câu giới thiệu game: thể loại, nền tảng và điểm hấp dẫn."
      },
      description: {
        en: "Longer description of the project: team size, duration, your goals and the result.",
        vi: "Mô tả chi tiết dự án: quy mô team, thời gian, mục tiêu và kết quả."
      },
      contributions: {
        en: ["Designed and programmed all mechanics.", "Created enemy AI with state machines."],
        vi: ["Thiết kế và lập trình toàn bộ cơ chế.", "Làm AI kẻ địch bằng state machine."]
      },
      video: "",
      links: { play: "", store: "", source: "" }
    },
    {
      thumb: "assets/img/project-3.svg",
      year: "2024",
      tags: ["Unity", "C#", "Game Jam"],
      title: { en: "Project Three", vi: "Dự án Ba" },
      role: { en: "Programmer", vi: "Lập trình viên" },
      summary: {
        en: "One-sentence pitch of the game: genre, platform and the hook.",
        vi: "Một câu giới thiệu game: thể loại, nền tảng và điểm hấp dẫn."
      },
      description: {
        en: "Longer description of the project: team size, duration, your goals and the result.",
        vi: "Mô tả chi tiết dự án: quy mô team, thời gian, mục tiêu và kết quả."
      },
      contributions: {
        en: ["Made in 48 hours for a game jam.", "Handled UI and audio integration."],
        vi: ["Làm trong 48 giờ tại game jam.", "Phụ trách UI và tích hợp âm thanh."]
      },
      video: "",
      links: { play: "", store: "", source: "" }
    }
  ],

  experience: [
    {
      period: { en: "2025 — Present", vi: "2025 — Nay" },
      role: { en: "Unity Developer", vi: "Lập trình viên Unity" },
      company: "Company Name",
      details: {
        en: ["What you did and the impact it had.", "Another achievement with a number if possible."],
        vi: ["Bạn đã làm gì và tác động ra sao.", "Một thành tích khác, có số liệu càng tốt."]
      }
    },
    {
      period: { en: "2023 — 2025", vi: "2023 — 2025" },
      role: { en: "Junior Game Developer", vi: "Lập trình viên Game Junior" },
      company: "Company Name",
      details: {
        en: ["What you did and the impact it had."],
        vi: ["Bạn đã làm gì và tác động ra sao."]
      }
    },
    {
      period: { en: "2019 — 2023", vi: "2019 — 2023" },
      role: { en: "B.Sc. Computer Science", vi: "Cử nhân Khoa học Máy tính" },
      company: "University Name",
      details: {
        en: ["Relevant coursework, thesis or awards."],
        vi: ["Môn học liên quan, đồ án hoặc giải thưởng."]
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
