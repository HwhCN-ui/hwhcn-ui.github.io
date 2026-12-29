const translations = {
  zh: {
    'header.subtitle': 'Academic Homepage',
    'nav.about': '关于',
    'nav.research': '研究',
    'nav.education': '教育',
    'nav.experience': '经历',
    'nav.publications': '论文',
    'nav.contact': '联系',
    'hero.eyebrow': '学术主页',
    'hero.name': '胡文晗',
    'hero.title': '博士研究生 · 计算机应用技术',
    'hero.summary': '目前就读于吉林大学计算机科学与技术学院，研究兴趣涵盖大语言模型、分布式系统、联邦学习与大模型安全。',
    'hero.tag1': '大语言模型',
    'hero.tag2': '分布式系统',
    'hero.tag3': '联邦学习',
    'hero.tag4': '大模型安全',
    'hero.btnScholar': 'Google Scholar',
    'hero.btnGithub': 'GitHub',
    'hero.btnPublications': '论文成果',
    'stats.city': '出生地',
    'stats.cityValue': '江西省南昌市',
    'stats.degree': '培养方式',
    'stats.degreeValue': '硕博连读',
    'stats.focus': '研究兴趣',
    'stats.focusValue': 'LLMs / Systems / FL / Safety',
    'about.kicker': 'About',
    'about.title': '个人简介',
    'about.star': '为主页点星',
    'about.starred': '已点亮',
    'about.thanks': '谢谢你的鼓励！',
    'about.starHint': '每次点亮累计一次，取消不扣减。',
    'about.starTotal': '累计点星',
    'about.starSending': '点亮中…',
    'about.starFailure': '未能确认点星，请刷新查看。',
    'about.p1': '胡文晗（Wenhan Hu），江西南昌人。2025 年进入吉林大学计算机科学与技术学院攻读硕士学位，师从王喆老师。已通过硕博连读选拔，将于 2027 年在燕刚老师指导下攻读博士学位。',
    'about.p2': '本科阶段就读于江西理工大学信息工程学院计算机科学与技术专业。现阶段主要关注大语言模型与系统协同方向，尤其对分布式智能、联邦学习以及大模型安全问题感兴趣。',
    'about.nameLabel': '姓名',
    'about.genderLabel': '性别',
    'about.genderValue': '男',
    'about.birthLabel': '出生地',
    'about.birthValue': '江西省南昌市',
    'about.currentLabel': '当前单位',
    'about.currentValue': '吉林大学计算机科学与技术学院',
    'research.kicker': 'Research',
    'research.title': '研究方向',
    'research.llmTitle': '大语言模型',
    'research.llmDesc': '关注模型能力、推理效率、场景落地与多模型协同。',
    'research.dsTitle': '分布式系统',
    'research.dsDesc': '关注资源调度、端边云协同、系统扩展性与鲁棒性。',
    'research.flTitle': '联邦学习',
    'research.flDesc': '关注隐私保护、协同训练、异构设备与跨域泛化问题。',
    'research.safeTitle': '大模型安全',
    'research.safeDesc': '关注模型安全、可信性、攻击防御与风险治理。',
    'education.kicker': 'Education',
    'education.title': '教育经历',
    'education.jxustTitle': '江西理工大学 · 信息工程学院',
    'education.jxustMajor': '计算机科学与技术（本科）',
    'education.jxustAdvisors': '竞赛指导老师：李江华、兰红、管希东、于祥春',
    'education.jxustLoc': '江西省南昌市',
    'education.jluPeriod': '2025.09 — 至今',
    'education.jluTitle': '吉林大学 · 计算机科学与技术学院',
    'education.jluMajor': '计算机科学与技术（硕士）',
    'education.jluAdvisors': '硕士生导师：王喆老师',
    'education.jluLoc': '吉林省长春市',
    'education.phdPeriod': '2027 级 · 已录取',
    'education.phdMajor': '计算机应用技术（博士）',
    'education.phdAdvisor': '博士生导师：燕刚老师',
    'exp.kicker': 'Experience',
    'exp.title': '实习经历与动态',
    'exp.teleaiTitle': '中国电信人工智能研究院（TeleAI）',
    'exp.teleaiTeam': '所属团队：AIFlow',
    'exp.teleaiDesc': '参与 AI Flow 相关研究与技术工作，关注大模型、系统协同与场景落地。',
    'exp.newsTitle': '媒体报道',
    'exp.newsDesc': '智传网（AI Flow）被国内知名科技媒体「机器之心」报道。',
    'exp.newsBtn': '查看报道',
    'pub.kicker': 'Publications',
    'pub.title': '论文成果',
    'pub.badgeReview': '综述论文',
    'pub.accepted': '已录用',
    'pub.soleFirst': '唯一第一作者',
    'pub.equal': '* 共同第一作者',
    'pub.code': '代码',
    'pub.cited': '引用',
    'pub.sefir': 'SEFIR 从视觉编码器、跨模态投影层和语言模型中筛选并融合安全信号，无需微调原模型，就能识别图文组合中的风险。',
    'pub.fedscan': 'FedSCAN 先降低异常客户端更新的权重，再逐块裁剪聚合结果的奇异值，限制恶意更新沿主奇异方向累积。',
    'pub.strap': 'StrAP 先用干净的验证数据评估各客户端在多轮训练中的可靠性，再检查聚合后的 LoRA 秩通道，抑制后门，同时尽量保留模型在正常样本上的准确率。',
    'pub.fedsdg': 'FedSDG 将共享和私有 LoRA 分支分开训练。它以主干网络为参照校准私有残差的尺度，让每层的门控权重更准确地反映个性化程度，且不增加通信量。',
    'pub.desc': '论文围绕 AI Flow 框架展开，讨论端边云协同、家族模型以及基于连接与交互的智能涌现，为大模型与通信系统融合提供系统化视角。',
    'pub.readPaper': '查看论文',
    'pub.projectLink': '相关项目',
    'contact.kicker': 'Contact',
    'contact.title': '学术链接',
    'contact.scholar': '查看学术主页',
    'contact.github': '查看代码仓库',
    'contact.project': 'AI Flow 相关项目',
    'footer.note': 'Built for GitHub Pages · Bilingual · Academic style'
  },
  en: {
    'header.subtitle': 'Academic Homepage',
    'nav.about': 'About',
    'nav.research': 'Research',
    'nav.education': 'Education',
    'nav.experience': 'Experience',
    'nav.publications': 'Publications',
    'nav.contact': 'Contact',
    'hero.eyebrow': 'Academic Homepage',
    'hero.name': 'Wenhan Hu',
    'hero.title': 'PhD Student · Computer Application Technology',
    'hero.summary': 'I study at the College of Computer Science and Technology at Jilin University. My research interests include large language models, distributed systems, federated learning, and LLM safety.',
    'hero.tag1': 'Large Language Models',
    'hero.tag2': 'Distributed Systems',
    'hero.tag3': 'Federated Learning',
    'hero.tag4': 'LLM Safety',
    'hero.btnScholar': 'Google Scholar',
    'hero.btnGithub': 'GitHub',
    'hero.btnPublications': 'Publications',
    'stats.city': 'Birthplace',
    'stats.cityValue': 'Nanchang, Jiangxi, China',
    'stats.degree': 'Program',
    'stats.degreeValue': 'MS–PhD Track',
    'stats.focus': 'Research',
    'stats.focusValue': 'LLMs / Systems / FL / Safety',
    'about.kicker': 'About',
    'about.title': 'Biography',
    'about.star': 'Star this page',
    'about.starred': 'Starred',
    'about.thanks': 'Thank you!',
    'about.starHint': 'Each star adds one to the total. Removing it does not subtract a star.',
    'about.starTotal': 'Total stars',
    'about.starSending': 'Starring…',
    'about.starFailure': 'Star not confirmed. Refresh to check.',
    'about.p1': 'Wenhan Hu is from Nanchang, Jiangxi, China. He began his master’s studies in computer science at Jilin University in 2025 under the supervision of Zhe Wang. In 2027, he will begin his PhD at the same university with Gang Yan as his advisor.',
    'about.p2': 'He received his B.Eng. in Computer Science and Technology from the School of Information Engineering, Jiangxi University of Science and Technology. His current interests focus on large language models and system-oriented intelligence, with particular attention to distributed intelligence, federated learning, and LLM safety.',
    'about.nameLabel': 'Name',
    'about.genderLabel': 'Gender',
    'about.genderValue': 'Male',
    'about.birthLabel': 'Birthplace',
    'about.birthValue': 'Nanchang, Jiangxi, China',
    'about.currentLabel': 'Affiliation',
    'about.currentValue': 'College of Computer Science and Technology, Jilin University',
    'research.kicker': 'Research',
    'research.title': 'Research Interests',
    'research.llmTitle': 'Large Language Models',
    'research.llmDesc': 'Focusing on model capability, inference efficiency, deployment, and multi-model collaboration.',
    'research.dsTitle': 'Distributed Systems',
    'research.dsDesc': 'Interested in resource scheduling, device-edge-cloud collaboration, scalability, and robustness.',
    'research.flTitle': 'Federated Learning',
    'research.flDesc': 'Interested in privacy-preserving training, collaboration across heterogeneous devices, and generalization.',
    'research.safeTitle': 'LLM Safety',
    'research.safeDesc': 'Interested in model security, trustworthiness, defense mechanisms, and risk governance.',
    'education.kicker': 'Education',
    'education.title': 'Education',
    'education.jxustTitle': 'Jiangxi University of Science and Technology · School of Information Engineering',
    'education.jxustMajor': 'B.Eng. in Computer Science and Technology',
    'education.jxustAdvisors': 'Competition mentors: Jianghua Li, Hong Lan, Xidong Guan, and Xiangchun Yu',
    'education.jxustLoc': 'Nanchang, Jiangxi, China',
    'education.jluPeriod': '2025.09 — Present',
    'education.jluTitle': 'Jilin University · College of Computer Science and Technology',
    'education.jluMajor': 'M.S. in Computer Science and Technology',
    'education.jluAdvisors': 'Master’s advisor: Zhe Wang',
    'education.jluLoc': 'Changchun, Jilin, China',
    'education.phdPeriod': '2027 intake · Admitted',
    'education.phdMajor': 'PhD in Computer Application Technology',
    'education.phdAdvisor': 'PhD advisor: Gang Yan',
    'exp.kicker': 'Experience',
    'exp.title': 'Internship & News',
    'exp.teleaiTitle': 'China Telecom Artificial Intelligence Institute (TeleAI)',
    'exp.teleaiTeam': 'Team: AIFlow',
    'exp.teleaiDesc': 'Contributed to AI Flow related research and engineering work, with a focus on large models, system collaboration, and real-world deployment.',
    'exp.newsTitle': 'Media Coverage',
    'exp.newsDesc': 'Zhichuanwang (AI Flow) was reported by the well-known Chinese tech media outlet Synced / Jiqizhixin.',
    'exp.newsBtn': 'Read News',
    'pub.kicker': 'Publications',
    'pub.title': 'Selected Publications',
    'pub.badgeReview': 'Review Article',
    'pub.accepted': 'Accepted',
    'pub.soleFirst': 'Sole first author',
    'pub.equal': '* Equal contribution',
    'pub.code': 'Code',
    'pub.cited': 'Citations',
    'pub.sefir': 'SEFIR selects and combines signals from the visual encoder, multimodal projector, and language model to detect harmful image–text combinations without fine-tuning the backbone.',
    'pub.fedscan': 'FedSCAN downweights outlying client updates, then clips singular values in each LoRA block to keep malicious updates from accumulating along dominant directions.',
    'pub.strap': 'StrAP uses clean validation data to track client reliability across rounds. After aggregation, it targets suspicious LoRA rank channels to mitigate backdoors while preserving accuracy on clean data.',
    'pub.fedsdg': 'FedSDG separates shared and private LoRA branches. It calibrates private residuals against the backbone so that layer-wise gates reflect the degree of personalization without extra communication.',
    'pub.desc': 'This paper introduces the AI Flow framework, highlighting device-edge-cloud collaboration, familial models, and connectivity- and interaction-based intelligence emergence as a systematic perspective for integrating large models with communication systems.',
    'pub.readPaper': 'Read Paper',
    'pub.projectLink': 'Project',
    'contact.kicker': 'Contact',
    'contact.title': 'Academic Links',
    'contact.scholar': 'Open Scholar Profile',
    'contact.github': 'Open GitHub Profile',
    'contact.project': 'AI Flow Related Project',
    'footer.note': 'Built for GitHub Pages · Bilingual · Academic style'
  }
};

const docLang = document.documentElement;
const langButtons = document.querySelectorAll('[data-lang-btn]');
const translatable = document.querySelectorAll('[data-i18n]');

// The public counter stores only a total. Each browser retains its own button state.
const starButton = document.getElementById('home-star');
const starKey = 'homepage-star';
const starCount = document.getElementById('home-star-count');
const counterKey = 'stars_aff2ab35638bc200dc99ba74fd8b';
let lastTotal = null;

async function updateStarCount(action) {
  const url = 'https://countapi.mileshilliard.com/api/v1/' + action + '/' + counterKey;
  const response = await fetch(url, {
    cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
    redirect: 'error', signal: AbortSignal.timeout(9000)
  });
  const data = await response.json();
  const empty = action === 'get' && response.status === 404 && data?.error === 'Key not found';
  const value = empty ? 0 : Number(data?.value);
  if (!empty && (!response.ok || data?.key !== counterKey ||
      !/^\d+$/.test(String(data.value)) || !Number.isSafeInteger(value) ||
      (action === 'hit' && value < 1))) throw new Error('Invalid star count');
  // A read started before a click may finish after it.
  lastTotal = Math.max(lastTotal ?? 0, value);
  starCount.textContent = lastTotal.toLocaleString(docLang.lang);
}

function refreshStarCount() {
  updateStarCount('get').catch(() => {
    if (lastTotal === null) starCount.textContent = '—';
  });
}

function readPreference(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Keep the in-page state. */ }
}

let starred = readPreference(starKey) === '1';
function renderStar(animate = false) {
  if (!starButton) return;
  const dict = docLang.lang === 'en' ? translations.en : translations.zh;
  starButton.setAttribute('aria-pressed', String(starred));
  starButton.setAttribute('aria-label', dict['about.star']);
  starButton.title = dict['about.starHint'];
  starButton.querySelector('.star-label').textContent = dict[starButton.disabled ? 'about.starSending' :
    (starred ? 'about.starred' : 'about.star')];
  starButton.classList.toggle('star-pop', starred && animate);
}

if (starButton && starCount) {
  const failure = starButton.closest('.star-row').querySelector('.star-failure');
  starButton.addEventListener('click', async () => {
    if (starButton.disabled) return;
    failure.hidden = true;
    const next = !starred;
    if (next) {
      starButton.disabled = true;
      renderStar();
      try {
        await updateStarCount('hit');
      } catch {
        // A lost response may already have counted. Never retry a write automatically.
        failure.hidden = false;
        return;
      } finally {
        starButton.disabled = false;
        renderStar();
      }
    }
    starred = next;
    savePreference(starKey, starred ? '1' : '0');
    renderStar(true);
  });
  window.addEventListener('storage', (event) => {
    if (event.key !== starKey && event.key !== null) return;
    starred = readPreference(starKey) === '1';
    failure.hidden = true;
    renderStar();
    refreshStarCount();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshStarCount();
  });
  starButton.closest('.star-row').hidden = false;
  refreshStarCount();
}

function setLanguage(lang) {
  const dict = translations[lang] || translations.zh;
  translatable.forEach((node) => {
    const key = node.dataset.i18n;
    if (dict[key]) node.textContent = dict[key];
  });
  langButtons.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.langBtn === lang);
  });
  docLang.lang = lang === 'en' ? 'en' : 'zh-CN';
  renderStar();
  savePreference('site-lang', lang);
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.langBtn));
});

const preferredLang = readPreference('site-lang') || 'zh';
setLanguage(preferredLang);

document.getElementById('current-year').textContent = new Date().getFullYear();

async function loadScholarData() {
  try {
    const response = await fetch('./data/scholar.json', { cache: 'no-store' });
    if (!response.ok) return;
    const data = await response.json();
    const records = { ...data.papers, 'ai-flow': data.paper };
    document.querySelectorAll('[data-citation]').forEach((link) => {
      const paper = records[link.dataset.citation];
      if (paper?.source !== 'google_scholar' || !Number.isSafeInteger(paper.citations) ||
          paper.citations < 0 || !/^\d{4}-\d{2}-\d{2}$/.test(paper.checked)) return;
      link.querySelector('strong').textContent = paper.citations;
      if (/^\d+$/.test(paper.cites_id || '')) {
        link.href = 'https://scholar.google.com/scholar?cites=' + paper.cites_id;
      }
      link.title = 'Google Scholar · ' + paper.checked;
      link.hidden = false;
      const time = link.closest('article').querySelector('.publication-source time');
      if (time) time.dateTime = time.textContent = paper.checked;
    });
  } catch (error) {
    console.warn('Unable to load scholar data:', error);
  }
}

loadScholarData();
