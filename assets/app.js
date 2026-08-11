// 栖筑空间设计离线演示站：公共交互与案例数据。
const menu = document.querySelector(".menu");
const nav = document.querySelector(".nav nav");
menu?.addEventListener("click", () => nav?.classList.toggle("open"));

// 非详情页也加载统一的最终样式。
if (!document.querySelector('link[href="assets/fixes.css"]')) {
  const fixes = document.createElement("link");
  fixes.rel = "stylesheet";
  fixes.href = "assets/fixes.css";
  document.head.appendChild(fixes);
}

// 预约表单为演示反馈，不会传输任何真实信息。
const form = document.querySelector("#demo-form");
const modal = document.querySelector("#modal");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  modal?.classList.add("show");
});
document.querySelector(".close")?.addEventListener("click", () => modal?.classList.remove("show"));
modal?.addEventListener("click", (event) => {
  if (event.target === modal) modal.classList.remove("show");
});

const cases = {
  yunlu: {
    title: "云麓府 · 光的容器",
    type: "平层住宅 · 220㎡",
    place: "杭州 · 西湖区",
    area: "220㎡",
    tags: ["flat", "modern"],
    primary: "assets/images/hero-interior.png",
    secondary: "assets/images/case-yunlu-alt.png",
    summary: "将自然光、温润材质与留白关系，安放进一家人的日常。",
    story:
      "原始空间拥有良好的采光条件，却缺少能承接家人日常的核心场域。设计以开放的起居区作为生活中心，用深色木作、米色石材和柔和灯光建立从会客到用餐的流动秩序。",
    detail:
      "餐厅被放在客厅与厨房的交界处，既连接一家人的不同时间，也保留彼此独处的安静。窗边的光影随着一天变化，让材质拥有自然的明暗层次。",
    focusTitle: "光线秩序",
    focus: "保留整面落地窗，并用低矮家具释放视线，让光线从客厅延续到阅读与用餐区域。",
    materialTitle: "材料触感",
    material: "浅米色石材、胡桃木与羊毛织物互相平衡，既安静也耐久。",
    lifeTitle: "日常场景",
    life: "围绕长桌布置会客、阅读与用餐动线，让家人自然聚在一起。",
  },
  jingmi: {
    title: "静谧之境",
    type: "私宅设计 · 180㎡",
    place: "上海 · 徐汇区",
    area: "180㎡",
    tags: ["flat", "wood"],
    primary: "assets/images/scheme-a-grid-16x9.png",
    secondary: "assets/images/case-jingmi-alt.png",
    summary: "在安静的色彩和自然的触感中，恢复居住的松弛感。",
    story:
      "卧室、厨房、茶室与餐厅被组织成连续的安静片段。设计不追求装饰堆叠，而是通过深浅木色、柔和石材与低饱和边界，让每个空间都有停留感。",
    detail:
      "第二视角选取夜晚的阅读与品茶区域，强调居住状态从白天到夜晚的转换。自然纹理在局部灯光中被轻轻照亮，而不是被刻意放大。",
    focusTitle: "安静分区",
    focus: "用连续的木色与低饱和边界，串联四个功能空间，同时保留各自的安静。",
    materialTitle: "温润层次",
    material: "木、石与亚麻的触感由浅到深，让空间在夜晚也保持柔和。",
    lifeTitle: "停留仪式",
    life: "把起居、下厨、品茶和共餐，变成不被打扰的日常仪式。",
  },
  songjian: {
    title: "松间别院",
    type: "别墅设计 · 460㎡",
    place: "宁波 · 东钱湖",
    area: "460㎡",
    tags: ["villa", "modern"],
    primary: "assets/images/case-songjian.png",
    secondary: "assets/images/case-songjian-alt.png",
    summary: "以山林为邻，让建筑、自然与人的动线彼此交织。",
    story:
      "这是面向松林的家庭别墅。设计将公共区域打开给山景，以深色木作与天然石材建立稳定节奏；壁炉、阅读和餐叙围绕同一片风景展开。",
    detail:
      "餐厅和书架被安排在最接近松林的一侧，使家庭聚餐与阅读都能拥有清晰的山景。室内深色材质让窗外的雾气与树影更有层次。",
    focusTitle: "借景入室",
    focus: "将主要起居面朝松林展开，坐下时便能看见季节和天气的变化。",
    materialTitle: "山居质感",
    material: "深色木作、天然石材和棉麻软装，回应山林环境的沉静。",
    lifeTitle: "围炉相聚",
    life: "壁炉、长桌与阅读角被放在同一条动线上，适合家人相处与朋友来访。",
  },
  liubai: {
    title: "留白之间",
    type: "大平层 · 260㎡",
    place: "深圳 · 南山区",
    area: "260㎡",
    tags: ["flat", "modern"],
    primary: "assets/images/case-liubai.png",
    secondary: "assets/images/case-liubai-alt.png",
    summary: "以留白承接城市天际线，让材质、光线与生活自然展开。",
    story:
      "城市大平层的价值在于视野，也在于留给生活的余地。我们用克制的构图收纳复杂功能，让城市天际线成为客厅最安静的一幅画。",
    detail:
      "与起居区相对的餐叙空间采用更轻的构图，长桌、纸质灯具和墙面艺术共同回应窗外城市轮廓。两种场景在材质上连续，在氛围上各自安静。",
    focusTitle: "视野留白",
    focus: "将高柜与设备集中到内侧，最大限度释放窗边与城市之间的视线。",
    materialTitle: "轻奢平衡",
    material: "浅色石材与深色木质家具形成清晰对比，但控制在低饱和范围内。",
    lifeTitle: "城市会客",
    life: "大尺度沙发和可移动边几让独处、会客与亲子活动都能灵活切换。",
  },
  guangluo: {
    title: "光落庭院",
    type: "旧房改造 · 320㎡",
    place: "苏州 · 姑苏区",
    area: "320㎡",
    tags: ["villa", "wood"],
    primary: "assets/images/case-guangluo.png",
    secondary: "assets/images/case-guangluo-alt.png",
    summary: "一座与庭院重新相连的家，让清晨的光抵达每一次停留。",
    story:
      "旧宅原本与庭院割裂。我们打开公共空间的边界，以浅木、石材和竹影组织动线，让会客、品茶与观景围绕同一片自然展开。",
    detail:
      "茶室采用低桌与坐垫，视线直接落向庭院。竹影、石面和旧木家具成为时间的记录，让改造后的空间保留原宅的温度。",
    focusTitle: "庭院连接",
    focus: "扩大玻璃开口，使客厅、茶台与庭院形成连续的步行和观景关系。",
    materialTitle: "自然修复",
    material: "浅橡木、素石和手工感织物让旧房改造后的新空间更显温和。",
    lifeTitle: "晨光日常",
    life: "低桌、坐垫与临窗单椅，为喝茶、阅读和短暂停留留出舒适位置。",
  },
  shanju: {
    title: "山居日常",
    type: "自然原木 · 190㎡",
    place: "莫干山 · 湖州",
    area: "190㎡",
    tags: ["flat", "wood"],
    primary: "assets/images/case-shanju.png",
    secondary: "assets/images/case-shanju-alt.png",
    summary: "让山景、木作与日常阅读，成为空间最自然的背景。",
    story:
      "面对山林的住宅不需要过多装饰。我们保留木材的温度和窗景的呼吸感，用长桌、书架与低饱和软装，建立可停留也可分享的生活场所。",
    detail:
      "第二视角进入厨房和窗边阅读区，展示山居真正的日常状态。梁架、原木台面和远处树岭共同构成一个不依赖装饰的温暖空间。",
    focusTitle: "山景框取",
    focus: "以不同朝向的窗框取景，让晨雾、树影与落日成为空间的自然装饰。",
    materialTitle: "原木温度",
    material: "保留木材纹理与手作家具的质感，让空间拥有长期使用后的温润感。",
    lifeTitle: "共享长桌",
    life: "长桌连接用餐、阅读和手作，也为山中来访的亲友提供聚会场所。",
  },
};

// 精选案例筛选。分类状态使用统一 16:9 卡片，完整呈现当前案例图片。
const caseGrid = document.querySelector(".case-grid");
document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    document.querySelectorAll(".work-card").forEach((card) => {
      const tags = card.dataset.tags?.split(" ") || [];
      card.classList.toggle("hidden", selected !== "all" && !tags.includes(selected));
    });
    caseGrid?.classList.toggle("filtered-view", selected !== "all");
  });
});

const currentCase = new URLSearchParams(location.search).get("case");
const activeCase = cases[currentCase];

if (activeCase) {
  document.title = `${activeCase.title}｜栖筑空间设计`;
  const setText = (selector, value) =>
    document.querySelectorAll(selector).forEach((node) => {
      node.textContent = value;
    });
  setText("[data-case-title]", activeCase.title);
  setText("[data-case-type]", activeCase.type);
  setText("[data-case-place]", activeCase.place);
  setText("[data-case-area]", activeCase.area);
  setText("[data-case-summary]", activeCase.summary);
  setText("[data-case-story]", activeCase.story);
  setText("[data-case-detail]", activeCase.detail);
  setText("[data-case-focus-title]", activeCase.focusTitle);
  setText("[data-case-focus]", activeCase.focus);
  setText("[data-case-material-title]", activeCase.materialTitle);
  setText("[data-case-material]", activeCase.material);
  setText("[data-case-life-title]", activeCase.lifeTitle);
  setText("[data-case-life]", activeCase.life);

  document.querySelectorAll("[data-case-image]").forEach((image) => {
    image.src = activeCase.primary;
    image.alt = activeCase.title;
  });
  document.querySelectorAll("[data-case-gallery-primary]").forEach((image) => {
    image.src = activeCase.primary;
    image.alt = `${activeCase.title}主视角`;
  });
  document.querySelectorAll("[data-case-gallery-secondary]").forEach((image) => {
    image.src = activeCase.secondary;
    image.alt = `${activeCase.title}第二视角`;
  });

  const comparison = document.querySelector("#compare");
  const baseImage = comparison?.querySelector(".compare-base");
  const beforeImage = comparison?.querySelector(".compare-before img");
  if (baseImage) {
    baseImage.src = activeCase.secondary;
    baseImage.alt = `${activeCase.title}方案 B`;
  }
  if (beforeImage) {
    beforeImage.src = activeCase.primary;
    beforeImage.alt = `${activeCase.title}方案 A`;
  }

  const related = Object.entries(cases)
    .filter(([id]) => id !== currentCase)
    .sort(
      ([, a], [, b]) =>
        Number(b.tags.some((tag) => activeCase.tags.includes(tag))) -
        Number(a.tags.some((tag) => activeCase.tags.includes(tag))),
    )
    .slice(0, 3);
  const relatedGrid = document.querySelector("#related-grid");
  if (relatedGrid) {
    relatedGrid.innerHTML = related
      .map(
        ([id, item]) =>
          `<a class="related-card" href="case-detail.html?case=${id}"><img src="${item.primary}" alt="${item.title}"><div><span>${item.type}</span><h3>${item.title}</h3></div></a>`,
      )
      .join("");
  }
}

// 图片灯箱：读取更新后的当前案例图片。
const lightbox = document.querySelector("#lightbox");
document.querySelectorAll(".zoom-image img").forEach((image) => {
  image.addEventListener("click", () => {
    const target = lightbox?.querySelector("img");
    if (target) {
      target.src = image.src;
      target.alt = image.alt;
    }
    lightbox?.classList.add("show");
  });
});
document
  .querySelector(".lightbox-close")
  ?.addEventListener("click", () => lightbox?.classList.remove("show"));
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.classList.remove("show");
});

// 标准 A/B 拖动对比：只改变可见范围，不放大图片。
const comparison = document.querySelector("#compare");
const slider = comparison?.querySelector(".compare-range");
const updateComparison = () => {
  if (!comparison || !slider) return;
  comparison.style.setProperty("--split", `${slider.value}%`);
  const beforeImage = comparison.querySelector(".compare-before img");
  if (beforeImage) beforeImage.style.width = `${comparison.clientWidth}px`;
};
slider?.addEventListener("input", updateComparison);
window.addEventListener("resize", updateComparison);
updateComparison();
