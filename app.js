/* ==========================================================================
   校园智能便民共享服务平台 - Web版 SPA
   路由: hash 路由（无需后端支持）
   ========================================================================== */

/* ---------------------- Mock Data ---------------------- */
const MOCK_GOODS = [
  { id: 1, title: '雅思词汇真题（带答案解析）', category: 1, categoryName: '学习用品', price: 15, originalPrice: 50, desc: '最新版雅思真题词汇书，几乎全新，附笔记。毕业清理，低价转让。', owner: '小明', views: 120, wants: 8, createTime: '2024-03-10', location: '图书馆', condition: '九成新' },
  { id: 2, title: 'LED 护眼台灯（可调光）', category: 2, categoryName: '生活用品', price: 25, originalPrice: 80, desc: '三色温可调，USB 充电。用了一年，功能正常。', owner: '小红', views: 98, wants: 5, createTime: '2024-03-08', location: '学生公寓 3栋', condition: '八成新' },
  { id: 3, title: '捷安特山地自行车', category: 5, categoryName: '其他物品', price: 80, originalPrice: 300, desc: '车况良好，刹车灵敏，刚做完保养。毕业闲置。', owner: '小刚', views: 156, wants: 12, createTime: '2024-03-05', location: '南门自行车棚', condition: '七成新' },
  { id: 4, title: '罗技无线蓝牙耳机 M220', category: 3, categoryName: '电子产品', price: 50, originalPrice: 150, desc: '全新未拆封，朋友赠送自用不上。', owner: '小李', views: 200, wants: 15, createTime: '2024-03-12', location: '综合楼', condition: '全新' },
  { id: 5, title: '考研数学一全套资料（张宇/李永乐）', category: 1, categoryName: '学习用品', price: 30, originalPrice: 120, desc: '考研数学一全套资料，含视频课笔记和真题集。', owner: '小王', views: 180, wants: 10, createTime: '2024-03-11', location: '图书馆', condition: '九成新' },
  { id: 6, title: 'Wilson 网球拍 + 3个新球', category: 4, categoryName: '运动户外', price: 40, originalPrice: 200, desc: '初学者适用，铝合金材质，很轻便。', owner: '小张', views: 75, wants: 4, createTime: '2024-03-09', location: '体育馆', condition: '八成新' },
  { id: 7, title: 'Kindle Paperwhite 3（电子书阅读器）', category: 3, categoryName: '电子产品', price: 220, originalPrice: 680, desc: '自用 Kindle，功能正常，外观有轻微使用痕迹。附原装数据线。', owner: '小陈', views: 310, wants: 22, createTime: '2024-02-20', location: '图书馆', condition: '八成新' },
  { id: 8, title: '宿舍小冰箱（50L，单人用）', category: 2, categoryName: '生活用品', price: 120, originalPrice: 450, desc: '毕业出手，冷藏冷冻都正常。需自取。', owner: '同学A', views: 260, wants: 18, createTime: '2024-03-01', location: '学生公寓 8栋', condition: '七成新' }
];

const CATEGORIES = [
  { id: 0, name: '全部' },
  { id: 1, name: '学习用品', label: '学' },
  { id: 2, name: '生活用品', label: '生' },
  { id: 3, name: '电子产品', label: '电' },
  { id: 4, name: '运动户外', label: '动' },
  { id: 5, name: '其他物品', label: '其' }
];

const SERVICES = [
  { id: 1, name: '快递代取', desc: '代取校内菜鸟/京东等快递', icon: '取', color: '#4A90E2' },
  { id: 2, name: '打印复印', desc: '学习资料/论文打印', icon: '印', color: '#67C23A' },
  { id: 3, name: '干洗取送', desc: '衣物清洗/熨烫服务', icon: '洗', color: '#E6A23C' },
  { id: 4, name: '电脑维修', desc: '电脑故障排查/重装系统', icon: '修', color: '#F56C6C' },
  { id: 5, name: '宿舍搬家', desc: '搬宿舍/行李整理', icon: '搬', color: '#909399' },
  { id: 6, name: '更多服务', desc: '敬请期待更多便民服务', icon: '…', color: '#00BCD4' }
];

const NOTICES = [
  { id: 1, title: '关于平台上线试运营的通知', summary: '经过数月的精心筹备，校园智能便民共享服务平台正式上线试运营，欢迎同学们体验与反馈！', time: '2024-03-15', views: 1256, category: '平台公告', pinned: true, content: '亲爱的同学们：\n\n经过数月的精心筹备，校园智能便民共享服务平台正式上线试运营啦！\n\n【平台简介】\n校园智能便民共享服务平台是一款专注于大学生校园生活的数字服务产品，致力于为同学们提供便捷、高效的共享物品交易和便民服务预约功能。\n\n【核心功能】\n1. 物品共享：发布闲置物品，让闲置流动起来\n2. 便民服务：快递代取、打印复印、干洗等，一键预约\n3. 信息公告：获取平台最新动态与活动信息\n\n【试运营期间优惠】\n新用户注册即送 10 元优惠券；首次发布物品免收服务费。\n\n【意见反馈】\n欢迎通过"我的 → 意见反馈"联系我们，感谢支持！' },
  { id: 2, title: '共享物品交易须知（重要）', summary: '为保障交易双方权益，平台明确了物品发布与线下交易的基本规则。请所有用户在使用前认真阅读。', time: '2024-03-14', views: 889, category: '使用指南', content: '【发布规范】\n- 上传真实清晰的物品图片\n- 准确描述物品新旧程度\n- 合理定价，禁止哄抬\n\n【交易安全】\n- 建议在校内公共场所当面交易\n- 核验物品是否符合描述\n- 遇到问题及时通过反馈上报\n\n【违规处理】\n虚假宣传、恶意竞价将被下架并冻结账号，严重者将通报校园保卫处。' },
  { id: 3, title: '便民服务预约使用指南', summary: '如何快速预约校园便民服务？本文详细介绍预约流程、时间选择、服务商接单等操作。', time: '2024-03-13', views: 632, category: '使用指南', content: '【预约流程】\n1. 选择需要的服务类型\n2. 填写服务需求描述\n3. 选择预约时间\n4. 确认提交，等待服务商接单\n5. 服务完成后进行评价\n\n【取消规则】\n服务开始前 1 小时可免费取消；1 小时内取消将记录在案，频繁取消可能影响信用分。\n\n【投诉处理】\n对服务不满意，可通过"我的 → 我的预约"发起投诉，平台会在 24 小时内介入处理。' },
  { id: 4, title: '【活动】新用户注册送好礼！', summary: '活动期间新注册用户可获得平台赠送的优惠券大礼包，邀请好友双方再得奖励。', time: '2024-03-12', views: 1580, category: '活动通知', content: '🎉 新用户专属福利 🎉\n\n注册即送 10 元优惠券 × 1张\n发布首单免服务费\n服务预约 5 折券 × 3 张\n\n邀请好友注册，双方各得 5 元奖励！\n（奖励将在好友首次完成交易后发放）\n\n活动时间：2024-03-01 ~ 2024-06-30\n本活动最终解释权归平台所有。' },
  { id: 5, title: '平台服务费调整公告（下调）', summary: '为进一步普惠学生群体，平台决定从即日起下调物品共享交易服务费，由 5% 降至 2%。', time: '2024-03-10', views: 945, category: '平台公告', content: '为响应同学们反馈，进一步降低使用成本，平台决定：\n\n1. 物品共享服务费由 5% 下调至 2%\n2. 便民服务预约免收平台服务费\n3. 学生认证用户全部服务费 5 折\n\n调整自公告发布之日起生效。\n\n感谢同学们的一路支持，我们将持续优化平台体验。' }
];

/* ---------------------- State ---------------------- */
const state = {
  currentRoute: 'home',
  params: {},
  filterCategory: 0,
  sortType: 'default',
  user: { name: '校园用户', credit: 98 },
  stats: { publishCount: 5, bookCount: 3, wantCount: 8, creditScore: 98 },
  myOrders: [
    { id: 1, serviceId: 1, serviceName: '快递代取', desc: '取件码 12-3-4567，菜鸟驿站', expectTime: '今日 14:00-16:00', status: '待处理', createTime: '2024-03-15 10:30' },
    { id: 2, serviceId: 2, serviceName: '打印复印', desc: '毕业论文封面，A4 20张', expectTime: '明日 09:00-11:00', status: '已确认', createTime: '2024-03-14 15:20' },
    { id: 3, serviceId: 3, serviceName: '干洗取送', desc: '羽绒服 1 件，8栋楼下取', expectTime: '2024-03-12 14:00-16:00', status: '已完成', createTime: '2024-03-10 09:00' }
  ]
};

/* ---------------------- Utils ---------------------- */
function $(selector, root = document) {
  return root.querySelector(selector);
}
function $$(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

function showToast(msg, duration = 1800) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), duration);
}

function escapeHTML(s) {
  if (s === undefined || s === null) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function svgIcon(name) {
  const icons = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>',
    add: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
    plus_circle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line><circle cx="12" cy="12" r="10"></circle></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    credit: '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
    location: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>'
  };
  return icons[name] || '';
}

/* ---------------------- Router ---------------------- */
function parseHash() {
  const hash = location.hash.slice(1) || '/home';
  const [pathPart, queryPart] = hash.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const route = segments[0] || 'home';
  const param = segments[1] || null;
  const query = {};
  if (queryPart) {
    queryPart.split('&').forEach(pair => {
      const [k, v] = pair.split('=');
      query[decodeURIComponent(k)] = decodeURIComponent(v || '');
    });
  }
  return { route, param, query };
}

function navigate(path) {
  if (!path.startsWith('#')) path = '#' + path;
  location.hash = path;
}

function setActiveNav(route) {
  $$('.nav-links a, .bottom-item').forEach(a => {
    const r = a.getAttribute('data-route');
    a.classList.toggle('active', r === route);
  });
}

function handleRoute() {
  const { route, param, query } = parseHash();
  state.currentRoute = route;
  state.params = { param, ...query };
  setActiveNav(route);
  render();
  window.scrollTo(0, 0);
}

/* ---------------------- Page Renderers ---------------------- */
function render() {
  const app = $('#app');
  const route = state.currentRoute;
  let html = '';

  try {
    switch (route) {
      case 'home': html = renderHome(); break;
      case 'share': html = renderShare(); break;
      case 'goods': html = renderGoodsDetail(); break;
      case 'publish': html = renderPublish(); break;
      case 'service': html = renderService(); break;
      case 'book': html = renderBook(); break;
      case 'notice': html = renderNotice(); break;
      case 'notice-detail': html = renderNoticeDetail(); break;
      case 'mine': html = renderMine(); break;
      case 'my-book': html = renderMyBook(); break;
      case 'feedback': html = renderFeedback(); break;
      default: html = renderHome();
    }
  } catch (err) {
    console.error(err);
    html = `<div class="form-card"><h2>抱歉，页面加载出错。</h2><button class="btn btn-primary" onclick="location.hash='#/home'">返回首页</button></div>`;
  }

  app.innerHTML = html;
  attachPageHandlers(route);
}

/* ---------------------- HOME ---------------------- */
function renderHome() {
  const topGoods = MOCK_GOODS.slice(0, 4);
  const topNotices = NOTICES.slice(0, 3);

  return `
    <section class="banner">
      <h1>校园智能便民服务</h1>
      <p>让闲置物品流动起来，让生活便捷高效</p>
    </section>

    <section class="section">
      <div class="quick-entry">
        <a class="quick-item quick-1" href="#/publish">
          <div class="quick-icon">${svgIcon('add')}</div>
          <span class="quick-label">发布共享</span>
        </a>
        <a class="quick-item quick-2" href="#/share">
          <div class="quick-icon">${svgIcon('chat')}</div>
          <span class="quick-label">我要借物</span>
        </a>
        <a class="quick-item quick-3" href="#/service">
          <div class="quick-icon">${svgIcon('bell')}</div>
          <span class="quick-label">服务预约</span>
        </a>
        <a class="quick-item quick-4" href="#/notice-detail/1">
          <div class="quick-icon">${svgIcon('chat')}</div>
          <span class="quick-label">使用帮助</span>
        </a>
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">物品分类</h2>
        <a class="section-more" href="#/share">查看更多 ›</a>
      </div>
      <div class="category-grid">
        ${CATEGORIES.filter(c => c.id > 0).map(c => `
          <a class="category-item cat-${c.id}" href="#/share?cat=${c.id}">
            <div class="category-icon">${c.label}</div>
            <span class="category-name">${c.name}</span>
          </a>
        `).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">便民服务</h2>
        <a class="section-more" href="#/service">查看更多 ›</a>
      </div>
      <div class="service-list">
        ${SERVICES.slice(0, 4).map(s => `
          <a class="service-card svc-${s.id}" href="#/book?service=${s.id}">
            <div class="service-icon" style="background:${s.color}">${s.icon}</div>
            <div class="service-info">
              <div class="service-name">${s.name}</div>
              <div class="service-desc">${s.desc}</div>
            </div>
            <div class="service-arrow">${svgIcon('arrow')}</div>
          </a>
        `).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">热门物品</h2>
        <a class="section-more" href="#/share">查看更多 ›</a>
      </div>
      <div class="goods-grid">
        ${topGoods.map(g => goodsCardHTML(g)).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">最新公告</h2>
        <a class="section-more" href="#/notice">查看更多 ›</a>
      </div>
      <div class="notice-list">
        ${topNotices.map(n => noticeCardHTML(n)).join('')}
      </div>
    </section>
  `;
}

function goodsCardHTML(g) {
  const img = `https://picsum.photos/seed/${encodeURIComponent(g.title)}/400/300`;
  return `
    <a class="goods-card" href="#/goods/${g.id}">
      <img class="goods-img" src="${img}" alt="${escapeHTML(g.title)}" loading="lazy">
      <div class="goods-body">
        <div class="goods-title">${escapeHTML(g.title)}</div>
        <div class="goods-meta">
          <span class="goods-price">¥${g.price}</span>
          <span class="goods-views">${g.wants}人想要</span>
        </div>
      </div>
    </a>
  `;
}

function noticeCardHTML(n) {
  return `
    <div class="notice-card ${n.pinned ? 'pinned' : ''}" onclick="location.hash='#/notice-detail/${n.id}'">
      <div class="notice-title">${n.pinned ? '📌 ' : ''}${escapeHTML(n.title)}</div>
      <div class="notice-summary">${escapeHTML(n.summary)}</div>
      <div class="notice-footer">
        <span class="badge">${n.category}</span>
        <span>${n.time}</span>
        <span>${n.views} 阅读</span>
      </div>
    </div>
  `;
}

/* ---------------------- SHARE LIST ---------------------- */
function renderShare() {
  const categoryFromURL = parseInt(state.params.cat || '0', 10);
  state.filterCategory = Number.isInteger(categoryFromURL) ? categoryFromURL : 0;

  let list = MOCK_GOODS.slice();
  if (state.filterCategory > 0) {
    list = list.filter(g => g.category === state.filterCategory);
  }
  if (state.sortType === 'priceAsc') list.sort((a, b) => a.price - b.price);
  if (state.sortType === 'priceDesc') list.sort((a, b) => b.price - a.price);
  if (state.sortType === 'hot') list.sort((a, b) => b.views - a.views);

  return `
    <section class="section">
      <div class="section-header">
        <h2 class="section-title">物品共享</h2>
        <a class="section-more" href="#/publish">📤 发布物品</a>
      </div>
    </section>

    <div class="filter-bar">
      ${CATEGORIES.map(c => `
        <button class="filter-btn ${state.filterCategory === c.id ? 'active' : ''}" data-action="filter" data-value="${c.id}">${c.name}</button>
      `).join('')}
    </div>

    <div class="filter-bar" style="padding-top:0;margin-top:-8px">
      <button class="filter-btn ${state.sortType === 'default' ? 'active' : ''}" data-action="sort" data-value="default">综合</button>
      <button class="filter-btn ${state.sortType === 'priceAsc' ? 'active' : ''}" data-action="sort" data-value="priceAsc">价格↑</button>
      <button class="filter-btn ${state.sortType === 'priceDesc' ? 'active' : ''}" data-action="sort" data-value="priceDesc">价格↓</button>
      <button class="filter-btn ${state.sortType === 'hot' ? 'active' : ''}" data-action="sort" data-value="hot">热门</button>
    </div>

    <section class="section">
      ${list.length === 0
        ? `<div class="empty-state"><div class="empty-emoji">📭</div><p>暂无物品</p></div>`
        : `<div class="goods-grid">${list.map(g => goodsCardHTML(g)).join('')}</div>`
      }
    </section>
  `;
}

/* ---------------------- GOODS DETAIL ---------------------- */
function renderGoodsDetail() {
  const id = parseInt(state.params.param, 10);
  const g = MOCK_GOODS.find(x => x.id === id);
  if (!g) {
    return `<div class="form-card"><h2>物品不存在</h2><button class="btn btn-primary" onclick="location.hash='#/share'">返回列表</button></div>`;
  }

  const img = `https://picsum.photos/seed/${encodeURIComponent(g.title)}/800/600`;
  const related = MOCK_GOODS.filter(x => x.id !== g.id && x.category === g.category).slice(0, 3);

  return `
    <div style="margin-bottom:16px">
      <button class="btn btn-ghost" onclick="history.length>1?history.back():location.hash='#/share'">${svgIcon('back')} 返回列表</button>
    </div>

    <section class="detail-hero">
      <img class="detail-image" src="${img}" alt="${escapeHTML(g.title)}" loading="lazy">
      <div class="detail-info">
        <h2>${escapeHTML(g.title)}</h2>
        <div class="detail-price">¥${g.price} <span style="font-size:14px;color:var(--text-muted);text-decoration:line-through;font-weight:400">¥${g.originalPrice}</span></div>
        <div class="detail-desc">${escapeHTML(g.desc)}</div>
        <div class="detail-meta">
          <span>📍 ${escapeHTML(g.location)}</span>
          <span>🗓 发布时间 ${g.createTime}</span>
          <span>👁 ${g.views} 次浏览</span>
          <span>❤️ ${g.wants} 人想要</span>
          <span class="badge">${escapeHTML(g.condition)}</span>
        </div>
        <div style="margin:20px 0;padding:16px;background:#F8F9FB;border-radius:10px">
          <div style="display:flex;align-items:center;gap:12px">
            <div class="avatar" style="width:48px;height:48px">${g.owner.slice(0, 1)}</div>
            <div>
              <div style="font-weight:600">${escapeHTML(g.owner)}</div>
              <div style="font-size:13px;color:var(--text-muted);display:flex;align-items:center;gap:4px">⭐ 信用 ${state.user.credit}</div>
            </div>
          </div>
        </div>
        <div class="detail-actions">
          <button class="btn btn-ghost" data-action="want">我想要</button>
          <button class="btn btn-primary" data-action="contact">联系卖家</button>
        </div>
      </div>
    </section>

    ${related.length > 0 ? `
    <section class="section">
      <div class="section-header">
        <h2 class="section-title">相关推荐</h2>
      </div>
      <div class="goods-grid">
        ${related.map(r => goodsCardHTML(r)).join('')}
      </div>
    </section>
    ` : ''}
  `;
}

/* ---------------------- PUBLISH ---------------------- */
function renderPublish() {
  return `
    <section class="section">
      <div class="section-header" style="margin-bottom:0">
        <h2 class="section-title">发布共享物品</h2>
      </div>
    </section>

    <form class="form-card" id="publishForm" autocomplete="off">
      <div class="form-group">
        <label class="form-label required">物品图片</label>
        <div class="uploader-list">
          <div class="uploader-img" style="background:linear-gradient(135deg,#FFE0E0,#FFF3E0);display:flex;align-items:center;justify-content:center;color:#E6A23C;font-size:22px">📷</div>
          <div class="uploader-img" style="background:linear-gradient(135deg,#E0E9FF,#F0F4FF);display:flex;align-items:center;justify-content:center;color:#4A90E2;font-size:22px">📷</div>
          <button type="button" class="uploader-add">${svgIcon('plus_circle')}<span>添加</span></button>
        </div>
        <div class="form-hint">最多 9 张，建议上传真实物品照片</div>
      </div>

      <div class="form-group">
        <label class="form-label required" for="title">物品名称</label>
        <input id="title" class="form-input" placeholder="例如：雅思词汇真题（附答案解析）" required>
      </div>

      <div class="form-group">
        <label class="form-label required">分类</label>
        <div style="display:flex;flex-wrap:wrap;gap:10px">
          ${CATEGORIES.filter(c => c.id > 0).map(c => `
            <button type="button" class="filter-btn" data-action="cat-select" data-value="${c.id}">${c.name}</button>
          `).join('')}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div class="form-group">
          <label class="form-label required">转让价格（元）</label>
          <input type="number" class="form-input" placeholder="0.00" min="0" step="0.01" required>
        </div>
        <div class="form-group">
          <label class="form-label">原价</label>
          <input type="number" class="form-input" placeholder="0.00" min="0" step="0.01">
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">新旧程度</label>
        <div style="display:flex;flex-wrap:wrap;gap:10px">
          <button type="button" class="filter-btn active" data-action="cond-select">全新</button>
          <button type="button" class="filter-btn" data-action="cond-select">九成新</button>
          <button type="button" class="filter-btn" data-action="cond-select">七成新</button>
          <button type="button" class="filter-btn" data-action="cond-select">五成新</button>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label required">物品描述</label>
        <textarea class="form-textarea" placeholder="请详细描述物品使用情况、转手原因等" rows="4" required></textarea>
      </div>

      <div class="form-group">
        <label class="form-label required">交易地点</label>
        <input class="form-input" placeholder="例如：图书馆/学生公寓8栋" required>
      </div>

      <div class="form-group">
        <label class="form-label">标签（可留空）</label>
        <input class="form-input" placeholder="以空格分隔，例如：考研 英语 笔记">
      </div>

      <button type="submit" class="btn btn-primary btn-block">发布共享</button>
    </form>
  `;
}

/* ---------------------- SERVICE ---------------------- */
function renderService() {
  return `
    <section class="banner" style="background:linear-gradient(135deg,#67C23A 0%,#85CE61 100%)">
      <h1>校园便民服务</h1>
      <p>轻松预约，便捷到校</p>
    </section>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">服务分类</h2>
        <a class="section-more" href="#/my-book">我的预约 ›</a>
      </div>
      <div class="service-list">
        ${SERVICES.map(s => `
          <a class="service-card svc-${s.id}" href="#/book?service=${s.id}">
            <div class="service-icon" style="background:${s.color}">${s.icon}</div>
            <div class="service-info">
              <div class="service-name">${s.name}</div>
              <div class="service-desc">${s.desc}</div>
            </div>
            <div class="service-arrow">${svgIcon('arrow')}</div>
          </a>
        `).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <h2 class="section-title">服务优势</h2>
      </div>
      <div class="service-list">
        <div class="service-card" style="cursor:default">
          <div class="service-icon" style="background:#4A90E2">⏱</div>
          <div class="service-info">
            <div class="service-name">快速响应</div>
            <div class="service-desc">下单后 30 分钟内服务商联系</div>
          </div>
        </div>
        <div class="service-card" style="cursor:default">
          <div class="service-icon" style="background:#67C23A">🛡</div>
          <div class="service-info">
            <div class="service-name">安全可靠</div>
            <div class="service-desc">学生认证 & 信用评分体系</div>
          </div>
        </div>
        <div class="service-card" style="cursor:default">
          <div class="service-icon" style="background:#E6A23C">💰</div>
          <div class="service-info">
            <div class="service-name">价格透明</div>
            <div class="service-desc">明码标价，无隐形费用</div>
          </div>
        </div>
        <div class="service-card" style="cursor:default">
          <div class="service-icon" style="background:#F56C6C">👥</div>
          <div class="service-info">
            <div class="service-name">售后无忧</div>
            <div class="service-desc">24 小时内问题反馈快速处理</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

/* ---------------------- BOOK (预约) ---------------------- */
function renderBook() {
  const serviceId = parseInt(state.params.service || '1', 10);
  const s = SERVICES.find(x => x.id === serviceId) || SERVICES[0];

  const days = [];
  const today = new Date();
  for (let i = 0; i < 4; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push({
      date: `${d.getMonth() + 1}月${d.getDate()}日`,
      dayName: i === 0 ? '今天' : i === 1 ? '明天' : ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][d.getDay()],
      slots: [
        { time: '09:00-11:00', available: true },
        { time: '11:00-13:00', available: true },
        { time: '14:00-16:00', available: i !== 0 },
        { time: '16:00-18:00', available: true }
      ]
    });
  }

  return `
    <div style="margin-bottom:16px">
      <button class="btn btn-ghost" onclick="location.hash='#/service'">${svgIcon('back')} 返回服务</button>
    </div>

    <section style="background:var(--bg-white);padding:24px;border-radius:16px;box-shadow:var(--shadow);margin-bottom:20px;display:flex;align-items:center;gap:16px">
      <div class="service-icon" style="width:56px;height:56px;font-size:24px;background:${s.color};color:white;display:flex;align-items:center;justify-content:center;border-radius:12px">${s.icon}</div>
      <div>
        <div style="font-size:18px;font-weight:700">预约：${s.name}</div>
        <div style="color:var(--text-muted);font-size:14px">${s.desc}</div>
      </div>
    </section>

    <form class="form-card" id="bookForm">
      <div class="form-group">
        <label class="form-label required">需求描述</label>
        <textarea class="form-textarea" placeholder="请描述您的具体需求，例如：取件码 12-3-4567，菜鸟驿站南门" rows="3" required></textarea>
      </div>

      <div class="form-group">
        <label class="form-label required">服务地址</label>
        <input class="form-input" placeholder="例如：图书馆南门 / 学生公寓3栋" required>
      </div>

      <div class="form-group">
        <label class="form-label required">联系方式</label>
        <input class="form-input" placeholder="手机号或微信号" required>
      </div>

      <div class="form-group">
        <label class="form-label">备注</label>
        <input class="form-input" placeholder="其他特殊说明">
      </div>

      <div class="form-group">
        <label class="form-label required">预约时间</label>
        <div id="timeSlots">
          ${days.map((d, idx) => `
            <div class="timeslot-day">
              <div class="day-header">${d.dayName} · ${d.date}</div>
              <div class="day-slots">
                ${d.slots.map((slot, sIdx) => `
                  <button type="button" class="slot-btn" data-action="pick-slot" data-day="${idx}" data-slot="${sIdx}" ${slot.available ? '' : 'disabled'}>
                    ${slot.time}
                    <span style="display:block;font-size:11px;color:inherit;opacity:.7;margin-top:2px">${slot.available ? '可选' : '已满'}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <button type="submit" class="btn btn-primary btn-block">提交预约</button>
    </form>
  `;
}

/* ---------------------- NOTICE LIST / DETAIL ---------------------- */
function renderNotice() {
  const filter = state.params.cat || '';
  const list = filter ? NOTICES.filter(n => n.category === filter) : NOTICES;
  const categories = [...new Set(NOTICES.map(n => n.category))];

  return `
    <section class="section">
      <div class="section-header" style="margin-bottom:16px">
        <h2 class="section-title">公告中心</h2>
      </div>
      <div class="filter-bar" style="padding-top:0">
        <button class="filter-btn ${filter === '' ? 'active' : ''}" data-action="notice-filter" data-value="">全部</button>
        ${categories.map(c => `
          <button class="filter-btn ${filter === c ? 'active' : ''}" data-action="notice-filter" data-value="${encodeURIComponent(c)}">${c}</button>
        `).join('')}
      </div>
    </section>

    <section class="section" style="margin-top:-16px">
      <div class="notice-list">
        ${list.map(n => noticeCardHTML(n)).join('')}
      </div>
    </section>
  `;
}

function renderNoticeDetail() {
  const id = parseInt(state.params.param, 10);
  const n = NOTICES.find(x => x.id === id) || NOTICES[0];

  return `
    <div style="margin-bottom:16px">
      <button class="btn btn-ghost" onclick="location.hash='#/notice'">${svgIcon('back')} 返回公告</button>
    </div>

    <article class="form-card" style="max-width:800px">
      <div style="text-align:center;padding-bottom:24px;border-bottom:1px solid var(--border)">
        <span class="badge">${n.category}</span>
        <h2 style="font-size:24px;font-weight:700;margin:16px 0 8px">${escapeHTML(n.title)}</h2>
        <div style="color:var(--text-muted);font-size:14px">📅 ${n.time} · 👁 ${n.views} 阅读</div>
      </div>
      <div style="padding:24px 0;white-space:pre-wrap;font-size:15px;line-height:1.9;color:var(--text-light)">${escapeHTML(n.content)}</div>
      <div style="text-align:center;padding-top:24px;border-top:1px solid var(--border)">
        <button class="btn btn-primary" data-action="share-notice">分享公告</button>
      </div>
    </article>
  `;
}

/* ---------------------- MINE ---------------------- */
function renderMine() {
  return `
    <div class="profile-header">
      <div class="avatar">${state.user.name.slice(0, 1)}</div>
      <div class="profile-info">
        <h3>${escapeHTML(state.user.name)}</h3>
        <p>计算机学院 · 学生认证</p>
      </div>
    </div>

    <div class="stats-bar">
      <div>
        <div class="stat-num">${state.stats.publishCount}</div>
        <div class="stat-label">我的发布</div>
      </div>
      <div>
        <div class="stat-num">${state.stats.bookCount}</div>
        <div class="stat-label">我的预约</div>
      </div>
      <div>
        <div class="stat-num">${state.stats.wantCount}</div>
        <div class="stat-label">我想要</div>
      </div>
      <div>
        <div class="stat-num" style="color:var(--primary)">${state.stats.creditScore}</div>
        <div class="stat-label">信用分</div>
      </div>
    </div>

    <section class="section" style="margin-top:16px">
      <div class="section-header">
        <h2 class="section-title">我的中心</h2>
      </div>
      <div class="menu-list">
        <a class="menu-item" href="#/share">
          <div class="menu-icon">📤</div>
          <span class="menu-label">我发布的物品</span>
          <span class="menu-arrow">${svgIcon('arrow')}</span>
        </a>
        <a class="menu-item" href="#/my-book">
          <div class="menu-icon" style="background:rgba(103,194,58,.1);color:#67C23A">📅</div>
          <span class="menu-label">我的预约</span>
          <span class="menu-arrow">${svgIcon('arrow')}</span>
        </a>
        <a class="menu-item" href="#/share">
          <div class="menu-icon" style="background:rgba(245,108,108,.1);color:#F56C6C">❤️</div>
          <span class="menu-label">我的关注</span>
          <span class="menu-arrow">${svgIcon('arrow')}</span>
        </a>
        <a class="menu-item" href="#/feedback">
          <div class="menu-icon" style="background:rgba(230,162,60,.1);color:#E6A23C">💬</div>
          <span class="menu-label">意见反馈</span>
          <span class="menu-arrow">${svgIcon('arrow')}</span>
        </a>
        <a class="menu-item" href="#/notice-detail/1">
          <div class="menu-icon" style="background:rgba(0,188,212,.1);color:#00BCD4">ℹ️</div>
          <span class="menu-label">关于平台</span>
          <span class="menu-arrow">${svgIcon('arrow')}</span>
        </a>
      </div>
    </section>
  `;
}

/* ---------------------- MY BOOK ---------------------- */
function renderMyBook() {
  return `
    <div style="margin-bottom:16px">
      <button class="btn btn-ghost" onclick="location.hash='#/mine'">${svgIcon('back')} 返回</button>
    </div>

    <section class="section">
      <div class="section-header"><h2 class="section-title">我的预约</h2></div>
    </section>

    <section class="section" style="margin-top:-16px">
      ${state.myOrders.length === 0
        ? `<div class="empty-state"><div class="empty-emoji">📭</div><p>暂无预约记录</p><a href="#/service" class="btn btn-primary">立即预约</a></div>`
        : `<div class="menu-list" style="box-shadow:none">
            ${state.myOrders.map(o => {
              const s = SERVICES.find(x => x.name === o.serviceName) || SERVICES[0];
              return `
                <div class="menu-item" style="flex-direction:column;align-items:stretch;cursor:default">
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
                    <div style="display:flex;align-items:center;gap:12px">
                      <div class="menu-icon" style="background:${s.color};color:white;width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:700">${s.icon}</div>
                      <div>
                        <div style="font-weight:600">${o.serviceName}</div>
                        <div style="font-size:12px;color:var(--text-muted)">${o.createTime}</div>
                      </div>
                    </div>
                    <span class="badge">${o.status}</span>
                  </div>
                  <div style="color:var(--text-gray);font-size:14px;margin-bottom:8px">需求：${escapeHTML(o.desc)}</div>
                  <div style="color:var(--text-muted);font-size:13px">预约时段：${escapeHTML(o.expectTime)}</div>
                </div>
              `;
            }).join('')}
          </div>`
      }
    </section>
  `;
}

/* ---------------------- FEEDBACK ---------------------- */
function renderFeedback() {
  const types = ['功能建议', 'Bug反馈', '服务投诉', '其他问题'];
  return `
    <div style="margin-bottom:16px">
      <button class="btn btn-ghost" onclick="location.hash='#/mine'">${svgIcon('back')} 返回</button>
    </div>

    <form class="form-card" id="feedbackForm">
      <h2 style="font-size:22px;font-weight:700;margin-bottom:8px">意见反馈</h2>
      <p style="color:var(--text-muted);margin-bottom:24px;font-size:14px">您的每一条建议都能让平台变得更好。</p>

      <div class="form-group">
        <label class="form-label required">反馈类型</label>
        <div style="display:flex;flex-wrap:wrap;gap:10px">
          ${types.map(t => `
            <button type="button" class="filter-btn ${t === types[0] ? 'active' : ''}" data-action="fb-type">${t}</button>
          `).join('')}
        </div>
      </div>

      <div class="form-group">
        <label class="form-label required">问题描述</label>
        <textarea class="form-textarea" placeholder="请详细描述您遇到的问题或建议（至少 10 字）" rows="5" required></textarea>
      </div>

      <div class="form-group">
        <label class="form-label">上传图片（可选）</label>
        <div class="uploader-list">
          <button type="button" class="uploader-add" style="color:#4A90E2">${svgIcon('image')}<span>添加截图</span></button>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">联系方式</label>
        <input class="form-input" placeholder="请输入手机号或微信号，方便我们联系您">
      </div>

      <button type="submit" class="btn btn-primary btn-block">提交反馈</button>
    </form>
  `;
}

/* ---------------------- Event Handlers ---------------------- */
function attachPageHandlers(route) {
  // Share list: filter/sort
  $$('[data-action="filter"]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.filterCategory = parseInt(btn.getAttribute('data-value'), 10);
      navigate('/share' + (state.filterCategory > 0 ? `?cat=${state.filterCategory}` : ''));
    });
  });

  $$('[data-action="sort"]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.sortType = btn.getAttribute('data-value');
      render();
    });
  });

  // Publish form
  $$('[data-action="cat-select"]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('[data-action="cat-select"]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  $$('[data-action="cond-select"]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('[data-action="cond-select"]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  const pForm = $('#publishForm');
  if (pForm) {
    pForm.addEventListener('submit', e => {
      e.preventDefault();
      showToast('✅ 发布成功！');
      setTimeout(() => navigate('/share'), 1200);
    });
  }

  // Booking: time slot selection
  $$('[data-action="pick-slot"]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('[data-action="pick-slot"]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  const bForm = $('#bookForm');
  if (bForm) {
    bForm.addEventListener('submit', e => {
      e.preventDefault();
      const picked = $('.slot-btn.active', bForm);
      if (!picked) { showToast('⚠️ 请选择预约时段'); return; }
      const service = $('.service-name', bForm.closest('main'))?.textContent || '服务';
      showToast('✅ 预约已提交，服务商将尽快联系您！');
      const id = Date.now();
      state.myOrders.unshift({
        id, serviceId: 1, serviceName: service,
        desc: bForm.elements[0].value.slice(0, 30),
        expectTime: picked.innerText.replace(/\s+/g, ' ').slice(0, 20),
        status: '待处理', createTime: new Date().toLocaleString('zh-CN')
      });
      setTimeout(() => navigate('/my-book'), 1500);
    });
  }

  // Notice list filter
  $$('[data-action="notice-filter"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.getAttribute('data-value');
      navigate('/notice' + (v ? `?cat=${v}` : ''));
    });
  });

  // Goods detail actions
  $$('[data-action="want"]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.stats.wantCount += 1;
      showToast('❤️ 已加入"我想要"');
    });
  });
  $$('[data-action="contact"]').forEach(btn => {
    btn.addEventListener('click', () => showToast('📨 已发送联系请求'));
  });

  // Feedback
  $$('[data-action="fb-type"]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('[data-action="fb-type"]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
  const fbForm = $('#feedbackForm');
  if (fbForm) {
    fbForm.addEventListener('submit', e => {
      e.preventDefault();
      const ta = fbForm.querySelector('textarea');
      if (!ta.value || ta.value.length < 10) {
        showToast('⚠️ 描述请不少于 10 字'); return;
      }
      showToast('✅ 反馈已提交，感谢您的建议！');
      setTimeout(() => navigate('/mine'), 1500);
    });
  }

  // Share notice
  $$('[data-action="share-notice"]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (navigator.share) {
        navigator.share({ title: document.title, url: location.href }).catch(() => {});
      } else {
        showToast('🔗 链接已复制到剪贴板（模拟）');
      }
    });
  });
}

/* ---------------------- Boot ---------------------- */
window.addEventListener('hashchange', handleRoute);
window.addEventListener('DOMContentLoaded', handleRoute);

// Make available to inline attributes
window.navigate = navigate;
