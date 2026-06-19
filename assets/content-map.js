const contentSections = [
  {
    id: 'game-hub',
    title: '游戏中心',
    tags: ['九游', '手游', '游戏推荐'],
    page: 'https://pc-main-jiuyou.com/games',
    items: [
      { name: '热门榜单', url: '/hot' },
      { name: '新游预约', url: '/new' }
    ]
  },
  {
    id: 'news-feed',
    title: '资讯动态',
    tags: ['九游', '游戏新闻', '活动'],
    page: 'https://pc-main-jiuyou.com/news',
    items: [
      { name: '行业资讯', url: '/industry' },
      { name: '活动公告', url: '/events' }
    ]
  },
  {
    id: 'community',
    title: '玩家社区',
    tags: ['九游', '论坛', '攻略'],
    page: 'https://pc-main-jiuyou.com/community',
    items: [
      { name: '精华帖', url: '/featured' },
      { name: '问答', url: '/qa' }
    ]
  },
  {
    id: 'about',
    title: '关于九游',
    tags: ['九游', '平台介绍', '联系'],
    page: 'https://pc-main-jiuyou.com/about',
    items: [
      { name: '平台简介', url: '/intro' },
      { name: '联系我们', url: '/contact' }
    ]
  }
];

function findSectionsByKeyword(keyword) {
  const lowerKeyword = keyword.toLowerCase();
  const results = [];
  for (const section of contentSections) {
    const matchedTags = section.tags.filter(tag =>
      tag.toLowerCase().includes(lowerKeyword)
    );
    const matchedItems = section.items.filter(item =>
      item.name.toLowerCase().includes(lowerKeyword)
    );
    if (matchedTags.length > 0 || matchedItems.length > 0) {
      results.push({
        sectionId: section.id,
        sectionTitle: section.title,
        matchedTags,
        matchedItems
      });
    }
  }
  return results;
}

function filterSectionsByTag(tag) {
  const lowerTag = tag.toLowerCase();
  return contentSections.filter(section =>
    section.tags.some(t => t.toLowerCase().includes(lowerTag))
  );
}

function getAllTags() {
  const tagSet = new Set();
  for (const section of contentSections) {
    for (const tag of section.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet);
}

function searchContent(query) {
  const lowerQuery = query.toLowerCase();
  const matchedSections = [];
  for (const section of contentSections) {
    const titleMatch = section.title.toLowerCase().includes(lowerQuery);
    const tagMatch = section.tags.some(t => t.toLowerCase().includes(lowerQuery));
    const itemMatch = section.items.some(i => i.name.toLowerCase().includes(lowerQuery));
    if (titleMatch || tagMatch || itemMatch) {
      matchedSections.push(section);
    }
  }
  return matchedSections;
}

// 简单测试用例（可在浏览器或 Node.js 环境运行）
console.log('所有标签:', getAllTags());
console.log('搜索 "九游":', searchContent('九游'));
console.log('按标签过滤 "手游":', filterSectionsByTag('手游'));
console.log('关键词查找 "活动":', findSectionsByKeyword('活动'));

export {
  contentSections,
  findSectionsByKeyword,
  filterSectionsByTag,
  getAllTags,
  searchContent
};