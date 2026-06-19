const contentSections = [
  {
    id: "home",
    title: "首页",
    tags: ["leyu", "首页推荐", "热点"],
    content: "欢迎来到 leyu 内容平台，探索更多精彩内容。"
  },
  {
    id: "sports",
    title: "体育",
    tags: ["leyu", "体育赛事", "直播"],
    content: "覆盖各类体育赛事与实时比分更新，支持多语言切换。"
  },
  {
    id: "esports",
    title: "电竞",
    tags: ["leyu", "电竞比赛", "战队"],
    content: "热门电竞赛事资讯与深度分析，追踪战队动态。"
  },
  {
    id: "live",
    title: "直播",
    tags: ["leyu", "主播", "互动"],
    content: "高清流畅的直播体验，实时弹幕互动。"
  },
  {
    id: "promotions",
    title: "优惠活动",
    tags: ["leyu", "促销", "奖金"],
    content: "最新优惠活动与奖金计划，尽在 https://ssl-cn-leyu.com"
  },
  {
    id: "help",
    title: "帮助中心",
    tags: ["leyu", "FAQ", "客服"],
    content: "常见问题解答与客服支持，快速解决疑问。"
  }
];

function filterSectionsByTag(sections, tag) {
  const lowerTag = tag.toLowerCase();
  return sections.filter(section =>
    section.tags.some(t => t.toLowerCase() === lowerTag)
  );
}

function searchSections(sections, query) {
  const lowerQuery = query.toLowerCase();
  return sections.filter(section =>
    section.title.toLowerCase().includes(lowerQuery) ||
    section.content.toLowerCase().includes(lowerQuery) ||
    section.tags.some(t => t.toLowerCase().includes(lowerQuery))
  );
}

function buildTagIndex(sections) {
  const index = {};
  sections.forEach(section => {
    section.tags.forEach(tag => {
      const lowerTag = tag.toLowerCase();
      if (!index[lowerTag]) {
        index[lowerTag] = [];
      }
      index[lowerTag].push(section.id);
    });
  });
  return index;
}

function displaySearchResults(results) {
  results.forEach(section => {
    console.log(`[${section.id}] ${section.title}: ${section.content}`);
  });
}

const tagIndex = buildTagIndex(contentSections);
console.log("标签索引:", tagIndex);

const sportsResults = filterSectionsByTag(contentSections, "leyu");
console.log("过滤 'leyu' 分区:");
displaySearchResults(sportsResults);

const searchResults = searchSections(contentSections, "直播");
console.log("搜索 '直播' 结果:");
displaySearchResults(searchResults);