(function () {
  "use strict";
  const routes = ["index", "about", "services", "team", "contact"];
  const portraits = ["miaomiao", "wu-min", "wang-rui"];
  const labels = {
    zh: {
      nav: ["首页", "关于桐润", "服务业务", "主播团队", "联系合作"],
      titles: ["桐润文化传媒 · 以内容赋能品牌增长", "关于桐润 · 桐润文化传媒", "服务业务 · 桐润文化传媒", "专业主播团队 · 桐润文化传媒", "联系合作 · 桐润文化传媒"],
      menu: "菜单", skip: "跳至正文", mainNav: "主导航", back: "返回顶部", home: "首页",
      heroTop: "扎根黑土地 · 连接新机遇", heroA: "让好内容被看见", heroB: "让好品牌走得更远",
      heroText: "立足龙江，连接全国。围绕内容与直播运营、新媒体人才培训、达人主播孵化、供应链整合与渠道分销，为政府部门、涉农企业、合作社及本土新媒体人才提供内容传播、人才培养和产销协同服务。",
      homeCoreTitle: "四大主营业务", homeCoreAction: "了解四大主营", homeDetails: "了解业务详情",
      homeSupportTitle: "两大支撑体系，支持主营业务落地",
      homeBriefs: {
        commerce: "从内容策划、拍摄剪辑到账号运营与直播执行，连接产品传播与线上销售。",
        training: "面向政府单位、企业与村播大学生，结合差异化课程与实战演练，培养本土新媒体人才。",
        incubation: "从人才发掘、人设定位到内容指导和直播训练，培养懂农业、懂产品的本土达人主播。",
        "supply-chain": "对接产地货源、仓储物流与销售渠道，提供产地直采、品控溯源、渠道分销及履约协同支持。"
      },
      contact: "联系合作", explore: "探索我们的服务", learn: "了解桐润", meet: "认识主播团队",
      pathways: "从认识桐润，到携手合作", pathwaysText: "了解我们如何把品牌、内容与市场连接起来。",
      aboutBrief: "扎根龙江，深耕东北农特产品领域，将文化创意与数字技术融入农业产业链。",
      serviceBrief: "四大主营连接内容、人才、货盘与渠道，两大支撑体系提供产业合作、品牌与数字技术支持。",
      teamBrief: "媒体内容经验与直播带货能力相结合，覆盖母婴、珠宝、酒水、食品等品类。",
      cta: "你的需求，我们一起实现", ctaText: "从一个想法开始，聊聊你的品牌与合作方向。", ctaButton: "寻找合作联系人",
      aboutTitle: "深耕龙江，服务品牌成长", introTitle: "让黑土地好物，连接更广阔的市场", video: "企业走访 · 课后实践视频",
      resources: "以空间、团队与经验，支持项目落地", mission: "我们的使命", vision: "我们的愿景", philosophy: "栽桐引凤 · 润物共生", values: "核心价值观", principles: "务实服务，长期共成长",
      servicesTitle: "四大主营业务 · 两大支撑体系", servicesLead: "以内容与直播运营、新媒体人才培训、达人主播孵化、供应链整合与渠道分销为四大主营业务，以异业合作与农文旅融合、品牌与数字技术赋能为两大支撑体系，贯通内容、人才、货盘与渠道。",
      serviceEnquiry: "咨询这项服务", scope: "服务内容", scenarios: "适合怎样的合作？", scenariosText: "结合项目实际需求，选择合适的业务方向。", capabilities: "创意、市场与技术，协同推进",
      teamTitle: "专业表达，实战经验", teamLead: "让懂内容的人讲好产品，让懂市场的人连接客户。", teamOverview: "三位核心主播 · 多品类实战", core: "核心团队", details: "查看完整经历与专业能力", background: "专业背景", responsibilities: "业务职责", education: "教育背景", career: "项目与职业经历", strengths: "专业优势", categories: "品类经验", platforms: "平台经验", planning: "商品与直播策划", hostEnquiry: "咨询主播合作", teamStrengths: "从内容到运营，团队协同服务",
      contactTitle: "让合作，从一次交流开始", contactLead: "品牌业务、直播电商或主播合作，选择方向，即可找到对应联系人。", select: "你的合作方向", general: "综合业务咨询", hostOption: "主播合作", selected: "咨询方向", call: "拨打电话", copy: "复制号码", copied: "号码已复制", copyFailed: "未能自动复制，请选择上方号码手动复制。", contactPerson: "合作联系人", liveNote: "直播电商及主播合作", generalNote: "品牌策划、内容及其他业务", visit: "欢迎来访桐润", address: "公司地址", map: "在地图中查看", tipsTitle: "让沟通更高效", tips: ["介绍你的品牌、产品或所在行业。", "说明希望开展的业务及目标。", "分享计划时间、合作规模或预算范围。"], phoneHint: "电脑端可复制号码，手机端可直接拨打。", choose: "选择合作方向",
      noScript: "当前为中文静态页面。启用 JavaScript 后可切换语言、筛选联系人和使用手机折叠菜单。", contactFallback: "品牌及综合业务：陆经理 15546005713；直播及主播合作：杜经理 18686821116。", copyright: "桐润文化传媒", resourceLabel: "公司资源"
    },
    en: {
      nav: ["Home", "About", "Services", "Our Team", "Contact"],
      titles: ["Tongrove Media · Growing Brands Through Content", "About · Tongrove Media", "Services · Tongrove Media", "Our Team · Tongrove Media", "Contact · Tongrove Media"],
      menu: "Menu", skip: "Skip to content", mainNav: "Main navigation", back: "Back to top", home: "Home",
      heroTop: "ROOTED LOCALLY · CONNECTED NATIONWIDE", heroA: "Make great content seen.", heroB: "Take great brands further.",
      heroText: "Based in Heilongjiang and connected nationwide, we combine content and live commerce, new media training, creator and host development, and supply chain integration with channel distribution to support agricultural businesses, public organizations, cooperatives and local talent.",
      homeCoreTitle: "Four core business areas", homeCoreAction: "Explore our core business", homeDetails: "Explore this service",
      homeSupportTitle: "Two supporting systems for practical delivery",
      homeBriefs: {
        commerce: "From content planning, filming and editing to account management and livestream delivery, connect product stories with online sales.",
        training: "Tailored courses and practical exercises develop media talent for government organizations, businesses and university students involved in rural livestreaming.",
        incubation: "Discover local talent and develop positioning, content and livestream skills to nurture creators and hosts who understand agriculture and products.",
        "supply-chain": "Connect producers, warehousing, logistics and sales channels through direct sourcing, quality traceability, distribution and fulfillment support."
      },
      contact: "Get in touch", explore: "Explore our services", learn: "Discover Tongrove", meet: "Meet our hosts",
      pathways: "Get to know your next creative partner", pathwaysText: "Discover how we connect brands, content and markets.",
      aboutBrief: "Rooted in Northeast China's agricultural sector, we bring creativity and digital services into the agricultural value chain.",
      serviceBrief: "Four core business areas connect content, talent, product supply and channels, backed by partnerships, branding and digital technology.",
      teamBrief: "Media expertise meets practical commerce experience across baby products, jewelry, beverages and food.",
      cta: "Let's bring your plans to life", ctaText: "Start with an idea. Talk to us about your brand and goals.", ctaButton: "Find your contact",
      aboutTitle: "Rooted locally. Growing brands.", introTitle: "Connecting regional products with wider markets", video: "Company visit · Field practice video (Chinese)",
      resources: "Space, people and practical experience", mission: "Our mission", vision: "Our vision", philosophy: "Attract talent. Grow together.", values: "Our values", principles: "Practical service. Long-term partnerships.",
      servicesTitle: "Four core business areas. Two supporting systems.", servicesLead: "Content and live commerce operations, new media talent training, creator and host development, and supply chain integration with channel distribution form our four core business areas. Cross-sector partnerships and agritourism, together with brand and digital technology support, connect content, talent, product supply and channels.",
      serviceEnquiry: "Enquire about this service", scope: "Service scope", scenarios: "How can we work together?", scenariosText: "Choose a direction that fits your project's needs.", capabilities: "Creativity, markets and technology together",
      teamTitle: "Professional voices. Practical experience.", teamLead: "People who understand content, products and the audiences they serve.", teamOverview: "Three featured hosts · Multiple categories", core: "CORE TEAM", details: "View experience and capabilities", background: "Professional background", responsibilities: "Responsibilities", education: "Education", career: "Projects and career", strengths: "Capabilities", categories: "Category experience", platforms: "Platform experience", planning: "Product and livestream planning", hostEnquiry: "Enquire about this host", teamStrengths: "Working together, from content to operations",
      contactTitle: "A conversation starts a partnership", contactLead: "Choose your area of interest to connect with the right person for branding, live commerce or host partnerships.", select: "Your area of interest", general: "General business enquiry", hostOption: "Host partnerships", selected: "Enquiry", call: "Call now", copy: "Copy number", copied: "Number copied", copyFailed: "Automatic copying is unavailable. Select the number above to copy it manually.", contactPerson: "Your contact", liveNote: "Live commerce and host partnerships", generalNote: "Branding, content and other services", visit: "Visit Tongrove", address: "Company address", map: "View on map", tipsTitle: "Make the conversation productive", tips: ["Introduce your brand, product or industry.", "Tell us which services and outcomes you have in mind.", "Share your timeline, project size or budget range."], phoneHint: "Copy the number on desktop or call directly from your phone.", choose: "Choose a partnership area",
      noScript: "This is the Chinese static page. Enable JavaScript for English, contact selection and the mobile menu.", contactFallback: "Brand and general enquiries: Manager Lu 15546005713. Live commerce and hosts: Manager Du 18686821116.", copyright: "Tongrove Media", resourceLabel: "Company resources"
    }
  };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const paths = {
    brand: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z"/>',
    content: '<rect x="3" y="5" width="13" height="14" rx="3"/><path d="m16 10 5-3v10l-5-3"/>',
    commerce: '<path d="M3 3h2l3 13h10l3-9H6M9 21h.01M18 21h.01"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
    culture: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8c-9 0-7-7-3-4l3 4Zm0 0c9 0 7-7 3-4l-3 4Z"/>',
    traceability: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z"/><path d="m8 12 3 3 5-6"/>',
    "agricultural-data": '<path d="M4 3v18h17M8 16v-5M13 16V6M18 16v-8"/>',
    "supply-chain": '<path d="M3 6h11v12H3zM14 10h4l3 4v4h-7"/><circle cx="7" cy="19" r="2"/><circle cx="17" cy="19" r="2"/>',
    about: '<path d="M4 21V7l8-4 8 4v14M9 21v-5h6v5M8 8h.01M16 8h.01M8 12h.01M16 12h.01"/>',
    team: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2M17 4a4 4 0 0 1 0 8M19 16a6 6 0 0 1 3 5"/>'
  };
  const icon = name => `<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24">${paths[name] || paths.brand}</svg></span>`;
  const pills = items => `<div class="pill-list">${items.map(x => `<span class="pill">${esc(x)}</span>`).join("")}</div>`;
  const list = items => `<ul>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;

  function renderSite(page = "index", language = "zh") {
    const en = language === "en", u = labels[en ? "en" : "zh"];
    const d = en ? window.SITE_CONTENT_EN : window.SITE_CONTENT;
    const href = (route, topic) => `./${route}.html${en || topic ? "?" + [en ? "lang=en" : "", topic ? "topic=" + encodeURIComponent(topic) : ""].filter(Boolean).join("&") : ""}`;
    const nav = () => routes.map((r,i) => `<a href="${href(r)}"${r===page?' aria-current="page"':""}>${u.nav[i]}</a>`).join("");
    const cta = () => `<aside class="cta-band"><div class="wrap cta-inner"><div><h2>${u.cta}</h2><p>${u.ctaText}</p></div><a class="btn light" href="${href("contact")}">${u.ctaButton}</a></div></aside>`;
    const stats = () => `<div class="wrap stats" aria-label="${u.resourceLabel}">${d.company.resources.map(x=>`<div class="stat"><strong>${esc(x.value)}</strong><span>${esc(x.label)}</span></div>`).join("")}</div>`;
    const heading = (eyebrow,title,text="") => `<div class="section-heading"><span class="eyebrow">${eyebrow}</span><h2>${esc(title)}</h2>${text?`<p>${esc(text)}</p>`:""}</div>`;
    const pageHero = (eyebrow,title,text,extra="") => `<section class="page-hero"><div class="wrap"><div class="breadcrumbs"><a href="${href("index")}">${u.home}</a><span aria-hidden="true">/</span><span>${u.nav[routes.indexOf(page)]}</span></div><span class="eyebrow">${eyebrow}</span><h1>${esc(title)}</h1><p class="lead">${esc(text)}</p>${extra}</div></section>`;
    let main = "";
    if (page === "index") {
      main = `<section class="hero"><div class="wrap hero-inner"><div><span class="eyebrow">${u.heroTop}</span><h1>${u.heroA}<br><span>${u.heroB}</span></h1><p class="lead">${u.heroText}</p><div class="actions"><a class="btn light" href="#home-core-services">${u.homeCoreAction}</a><a class="btn ghost" href="${href("contact")}">${u.contact}</a></div><div class="hero-kicker">${esc(d.company.positioning)}</div></div><figure class="logo-panel"><img src="../logo.jpg" alt="TONGROVE" width="320" height="300" fetchpriority="high"><figcaption>${esc(d.company.slogan)}</figcaption></figure></div></section>${stats()}
      <section class="section home-business" id="home-core-services"><div class="wrap">${heading("CORE BUSINESS",u.homeCoreTitle)}<div class="home-business-grid">${d.serviceGroups[0].serviceIds.map((id,index)=>{const s=d.services.find(s=>s.id===id);return `<a class="home-business-card" href="${href("services")}#${id}"><span class="home-business-number">${String(index+1).padStart(2,"0")}</span><h3>${esc(s.title)}</h3><p>${esc(u.homeBriefs[id])}</p><span class="home-business-link">${u.homeDetails}<span aria-hidden="true">→</span></span></a>`;}).join("")}</div><div class="home-support"><h3>${u.homeSupportTitle}</h3><div class="home-support-links">${d.serviceGroups[1].serviceIds.map(id=>`<a href="${href("services")}#${id}">${esc(d.services.find(s=>s.id===id).title)} <span aria-hidden="true">↗</span></a>`).join("")}</div></div></div></section>
      <section class="section tint"><div class="wrap">${heading("DISCOVER TONGROVE",u.pathways,u.pathwaysText)}<div class="home-pathways">
      <article class="gateway">${icon("about")}<h3>${u.nav[1]}</h3><p>${u.aboutBrief}</p><a class="text-link" href="${href("about")}">${u.learn}</a></article>
      <article class="gateway"><div class="mini-portraits">${portraits.map((p,i)=>`<img src="../assets/${p}.jpg" alt="${esc(d.team.members[i].name)}" width="48" height="48" loading="lazy">`).join("")}</div><h3>${u.nav[3]}</h3><p>${u.teamBrief}</p><a class="text-link" href="${href("team")}">${u.meet}</a></article>
      </div></div></section>${cta()}`;
    } else if (page === "about") {
      main = `${pageHero("ABOUT TONGROVE",u.aboutTitle,d.company.positioning)}
      <section class="section"><div class="wrap two-col"><div class="prose">${heading("OUR STORY",u.introTitle)}<p>${esc(d.company.introduction)}</p><p>${esc(d.aboutDetails.background)}</p><p>${esc(d.company.description)}</p><aside class="featured-brand"><span class="eyebrow">${esc(d.aboutDetails.featuredBrand.title)}</span><h3>${esc(d.aboutDetails.featuredBrand.name)}</h3><p>${esc(d.aboutDetails.featuredBrand.description)}</p></aside></div><div><video class="about-video" id="about-video" controls muted playsinline preload="metadata" aria-label="${u.video}"><source src="../video/课后实践-走访企业.mp4" type="video/mp4"></video><p class="video-caption">${u.video}</p><div class="values-banner"><strong>${esc(d.company.slogan)}</strong></div></div></div></section>
      <section class="section tint"><div class="wrap">${heading("OUR RESOURCES",u.resources)}<div class="resource-grid">${d.aboutDetails.resourceDetails.map(x=>`<article class="resource-card"><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p></article>`).join("")}</div><p class="muted" style="margin-top:28px">${esc(d.aboutDetails.teamBackground)}</p></div></section>
      <section class="section"><div class="wrap two-col"><div><article class="principle"><span class="eyebrow">MISSION</span><h2>${u.mission}</h2><p>${esc(d.company.mission)}</p></article><article class="principle"><span class="eyebrow">VISION</span><h2>${u.vision}</h2><p>${esc(d.company.vision)}</p></article></div><div class="philosophy"><span class="eyebrow">OUR PHILOSOPHY</span><h2>${u.philosophy}</h2>${d.aboutDetails.operatingPhilosophy.map(x=>`<h4>${esc(x.title)}</h4><p>${esc(x.description)}</p>`).join("")}<h4>${u.values}</h4>${pills(d.company.values)}</div></div></section>
      <section class="section tint"><div class="wrap">${heading("OUR COMMITMENT",u.principles)}${pills(d.aboutDetails.servicePrinciples)}<div class="actions"><a class="btn" href="${href("services")}">${u.explore}</a><a class="btn outline" href="${href("team")}">${u.meet}</a></div></div></section>${cta()}`;
    } else if (page === "services") {
      const serviceRow = (id, index, supporting = false) => {
        const s = d.services.find(service => service.id === id), x = d.serviceDetails[id];
        const legacyAnchor = id === "commerce" ? "content" : "";
        const enquiry = `<a class="${supporting ? "text-link" : "btn"}" href="${href("contact",id)}">${u.serviceEnquiry} <span aria-hidden="true">→</span></a>`;
        if (supporting) return `<article class="support-card" id="${id}"><div class="support-heading">${icon(id)}<h3>${esc(s.title)}</h3></div><p>${esc(s.description)}</p>${x.capabilityIds ? `<div class="support-capabilities">${x.capabilityIds.map(cid=>{const c=d.services.find(s=>s.id===cid);return `<section id="${cid}"><h4>${esc(c.title)}</h4><p>${esc(c.description)}</p><a class="text-link" href="${href("contact",cid)}">${u.serviceEnquiry} <span aria-hidden="true">→</span></a></section>`;}).join("")}</div>` : list(x.items)}<div class="support-footer">${enquiry}</div></article>`;
        return `${legacyAnchor ? `<span class="service-alias" id="${legacyAnchor}"></span>` : ""}<article class="core-service" id="${id}"><header class="core-service-header"><span class="service-number">${String(index+1).padStart(2,"0")} <span>${en ? "CORE BUSINESS" : "主营业务"}</span></span><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p></header><div class="service-card-grid">${x.groups.map(g=>`<section class="service-topic"><h4>${esc(g.title)}</h4>${list(g.items)}</section>`).join("")}</div><footer class="service-footer"><div class="service-tags"><span class="service-tags-label">${x.platforms ? (en ? "Platforms" : "覆盖平台") : (en ? "Partnerships" : "合作场景")}</span>${pills(x.platforms||x.relatedScenarios)}</div>${enquiry}</footer></article>`;
      };
      main = `${pageHero("OUR SERVICES",u.servicesTitle,u.servicesLead,`<nav class="service-jump" aria-label="${u.scope}">${d.serviceGroups.map(g=>`<a href="#${g.id}">${esc(g.title)}</a>`).join("")}</nav>`)}
      ${d.serviceGroups.map((g,i)=>`<section class="section${i ? " tint" : ""}" id="${g.id}" aria-labelledby="${g.id}-title"><div class="wrap"><div class="section-heading"><span class="eyebrow">${i ? "SUPPORTING SERVICES" : "CORE BUSINESS"}</span><h2 id="${g.id}-title">${esc(g.title)}</h2><p>${esc(g.description)}</p></div>${i ? `<div class="support-grid">${g.serviceIds.map((id,index)=>serviceRow(id,index,true)).join("")}</div>` : `<nav class="service-jump core-jump" aria-label="${esc(g.title)}">${g.serviceIds.map(id=>`<a href="#${id}">${esc(d.services.find(s=>s.id===id).title)}</a>`).join("")}</nav>${g.serviceIds.map((id,index)=>serviceRow(id,index)).join("")}`}</div></section>`).join("")}
      <section class="section business-flow"><div class="wrap">${heading("HOW WE WORK",d.businessFlow.title)}<ol class="business-flow-steps">${d.businessFlow.steps.map(step=>`<li>${esc(step)}</li>`).join("")}</ol></div></section>
      <section class="section tint"><div class="wrap">${heading("CONNECTED CAPABILITIES",u.capabilities)}<div class="grid">${d.company.capabilities.map(x=>`<article class="capability"><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p></article>`).join("")}</div><div style="margin-top:48px">${heading("PARTNERSHIP SCENARIOS",u.scenarios,u.scenariosText)}<div class="scenario-grid">${d.cooperationScenarios.map(x=>`<div class="scenario">${esc(x)}</div>`).join("")}</div></div></div></section>${cta()}`;
    } else if (page === "team") {
      const detail = (x) => `${x.education?`<h4>${u.education}</h4><p>${esc(x.education)}</p>`:""}${x.professionalBackground?`<h4>${u.background}</h4>${list(x.professionalBackground)}`:""}${x.responsibilities?`<h4>${u.responsibilities}</h4>${list(x.responsibilities)}`:""}${x.strengths?`<h4>${u.strengths}</h4>${list(x.strengths)}`:""}${x.interviewExperience?`<p>${esc(x.interviewExperience)}</p>`:""}${x.career?`<h4>${u.career}</h4><ul class="timeline">${x.career.map(c=>`<li><small>${esc(c.period)}</small><strong>${esc(c.organization)}</strong><div>${esc(c.work)}</div></li>`).join("")}</ul>`:""}${x.productPlanning?`<h4>${u.planning}</h4><p>${esc(x.productPlanning)}</p>`:""}${x.categoryExperience?`<h4>${u.categories}</h4>${x.categoryExperience.map(c=>`<p><strong>${esc(c.category)}</strong> · ${esc(c.description)}</p>`).join("")}`:""}${x.platformExperience?`<h4>${u.platforms}</h4>${x.platformExperience.map(c=>`<p><strong>${esc(c.platform)}</strong> · ${esc(c.description)}</p>`).join("")}`:""}`;
      main = `${pageHero("OUR PEOPLE",u.teamTitle,u.teamLead)}<section class="section"><div class="wrap"><div class="team-intro"><div><span class="eyebrow">${u.core}</span><h2>${u.teamOverview}</h2><p>${esc(d.team.introduction)}</p></div></div>${pills(d.team.platforms)}
      ${d.team.members.map((m,i)=>`<article class="anchor-card" id="${portraits[i]}"><div class="anchor-identity"><img src="../assets/${portraits[i]}.jpg" alt="${esc(m.name)}" width="158" height="158" loading="${i===0?"eager":"lazy"}"><h2>${esc(m.name)}</h2><p>${esc(m.role)}</p>${pills(m.tags)}</div><div class="anchor-body"><p>${esc(m.biography)}</p>${m.achievements.length?`<div class="achievements">${m.achievements.map(a=>`<div class="achievement"><strong>${esc(a.value)}</strong><span>${esc(a.label)}</span></div>`).join("")}</div>`:""}${m.experience?`<p>${esc(m.experience)}</p>`:""}<a class="btn" href="${href("contact","host-"+portraits[i])}">${u.hostEnquiry}</a><details><summary>${u.details}</summary><div class="detail-body">${detail(d.anchorDetails[i])}</div></details></div></article>`).join("")}
      <p class="performance-note">${esc(d.team.performanceNote)}</p></div></section><section class="section tint"><div class="wrap">${heading("TEAM STRENGTHS",u.teamStrengths)}<div class="grid">${d.team.strengths.map(x=>`<article class="strength-card"><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p></article>`).join("")}</div></div></section>${cta()}`;
    } else if (page === "contact") {
      const options = `<option value="general">${u.general}</option>${d.serviceGroups.map(g=>`<optgroup label="${esc(g.title)}">${g.serviceIds.flatMap(id=>[id,...(d.serviceDetails[id].capabilityIds||[])]).map(id=>`<option value="${id}">${esc(d.services.find(s=>s.id===id).title)}</option>`).join("")}</optgroup>`).join("")}<option value="hosts">${u.hostOption}</option>${d.team.members.map((m,i)=>`<option value="host-${portraits[i]}">${esc(m.name)} · ${u.hostOption}</option>`).join("")}`;
      main = `${pageHero("LET'S WORK TOGETHER",u.contactTitle,u.contactLead)}<section class="section tint"><div class="wrap contact-layout"><div class="contact-panel"><span class="eyebrow">START A CONVERSATION</span><h2>${u.choose}</h2><label for="contact-topic">${u.select}</label><div class="select-wrap"><select id="contact-topic">${options}</select></div><div class="contact-result" aria-live="polite" aria-atomic="true"><p id="contact-direction">${u.generalNote}</p><h3 id="contact-name">${esc(d.contact.person)}</h3><a class="phone" id="contact-number" href="tel:${d.contact.phone}">${d.contact.phone}</a><p>${u.phoneHint}</p><div class="actions"><a class="btn" id="call-contact" href="tel:${d.contact.phone}">${u.call}</a><button class="btn outline" id="copy-phone" type="button">${u.copy}</button></div><div class="copy-status" role="status" id="copy-status"></div></div><noscript><p>${u.contactFallback}</p></noscript></div><div><div class="address-card"><span class="eyebrow">VISIT US</span><h2>${u.visit}</h2><p>${esc(d.company.name)}</p><address>${esc(d.contact.address)}</address><a class="text-link" target="_blank" rel="noopener noreferrer" href="https://uri.amap.com/search?keyword=${encodeURIComponent(window.SITE_CONTENT.contact.address)}&city=${encodeURIComponent("哈尔滨")}&view=map">${u.map}</a></div><div class="contact-tips"><h3>${u.tipsTitle}</h3>${list(u.tips)}</div></div></div></section>`;
    }
    return `<a class="skip-link" href="#main">${u.skip}</a><div id="top" tabindex="-1"></div><header class="site-header"><div class="wrap nav-row"><a class="brand" href="${href("index")}" aria-label="${esc(d.company.shortName)} · ${u.home}"><img src="../logo.jpg" alt="" width="45" height="65"><span class="brand-name">${esc(d.company.shortName)}<small>TONGROVE CULTURE MEDIA</small></span></a><nav class="main-nav" id="main-nav" aria-label="${u.mainNav}">${nav()}</nav><div class="language" role="group" aria-label="语言 / Language"><button type="button" data-lang="zh" lang="zh-CN" aria-pressed="${!en}">中文</button><button type="button" data-lang="en" lang="en" aria-pressed="${en}">EN</button></div><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav">${u.menu}</button></div></header><main class="page-main" id="main" tabindex="-1">${main}</main><footer class="site-footer"><div class="wrap"><div class="footer-top"><div class="footer-brand"><strong>${esc(d.company.name)}</strong><p>${esc(d.contact.address)}</p></div><nav class="footer-links" aria-label="${u.mainNav}">${nav()}</nav></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} ${u.copyright} · ${esc(d.company.slogan)}</span><a class="back-top" href="#top">${u.back}</a></div></div></footer>`;
  }
  window.renderSite = renderSite;
  window.SITE_LABELS = labels;
  if (typeof document === "undefined") return;
  const root = document.getElementById("site-root");
  if (!root) return;
  const page = document.body.dataset.page || "index";
  const params = new URLSearchParams(location.search);
  let language = params.get("lang") === "en" ? "en" : "zh";
  if (!params.has("lang")) {
    try { language = localStorage.getItem("tongrove-language") === "en" ? "en" : "zh"; } catch {}
  }
  let topic = params.get("topic") || "general";
  topic = ({content: "commerce"})[topic] || topic;
  let observer;
  function saveLanguage() { try { localStorage.setItem("tongrove-language", language === "en" ? "en" : "zh-CN"); } catch {} }
  function updateContact() {
    const select = document.getElementById("contact-topic");
    if (!select) return;
    if (![...select.options].some(o => o.value === topic)) topic = "general";
    select.value = topic;
    const d = language === "en" ? window.SITE_CONTENT_EN : window.SITE_CONTENT;
    const u = labels[language];
    const live = topic === "commerce" || topic === "hosts" || topic.startsWith("host-");
    const phone = live ? d.contact.livePhone : d.contact.phone;
    document.getElementById("contact-direction").textContent = live ? u.liveNote : u.generalNote;
    document.getElementById("contact-name").textContent = live ? d.contact.livePerson : d.contact.person;
    const number = document.getElementById("contact-number");
    number.textContent = phone;
    number.href = "tel:" + phone;
    document.getElementById("call-contact").href = "tel:" + phone;
    document.getElementById("copy-status").textContent = "";
  }
  function paint(focusLanguage = false) {
    if (observer) observer.disconnect();
    root.innerHTML = renderSite(page, language);
    document.documentElement.lang = language === "en" ? "en" : "zh-CN";
    document.title = labels[language].titles[routes.indexOf(page)];
    const meta = document.querySelector('meta[name="description"]');
    const data = language === "en" ? window.SITE_CONTENT_EN : window.SITE_CONTENT;
    if (meta) meta.content = ({index:data.company.positioning,about:data.company.introduction,services:labels[language].servicesLead,team:data.team.introduction,contact:labels[language].contactLead})[page];
    updateContact();
    const video = document.getElementById("about-video");
    if (video && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      observer = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) video.pause();
      }, {threshold:0});
      observer.observe(video);
    }
    if (focusLanguage) root.querySelector(`[data-lang="${language}"]`).focus();
  }
  root.addEventListener("click", async event => {
    if (event.target.closest(".back-top")) {
      event.preventDefault();
      document.querySelector(".brand")?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, left: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      if (location.hash) {
        const url = new URL(location.href); url.hash = "";
        try { history.replaceState(null, "", url); } catch {}
      }
      return;
    }
    const langButton = event.target.closest("[data-lang]");
    if (langButton) {
      topic = document.getElementById("contact-topic")?.value || topic;
      language = langButton.dataset.lang;
      saveLanguage();
      const url = new URL(location.href);
      url.searchParams.set("lang", language === "en" ? "en" : "zh");
      try { history.replaceState(null,"",url); } catch {}
      paint(true);
      return;
    }
    const menu = event.target.closest(".menu-toggle");
    if (menu) {
      const open = menu.getAttribute("aria-expanded") !== "true";
      menu.setAttribute("aria-expanded",String(open));
      document.getElementById("main-nav").classList.toggle("open",open);
    }
    if (event.target.closest("#copy-phone")) {
      const text = document.getElementById("contact-number").textContent;
      try {
        await navigator.clipboard.writeText(text);
        document.getElementById("copy-status").textContent = labels[language].copied;
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(document.getElementById("contact-number"));
        selection.removeAllRanges(); selection.addRange(range);
        document.getElementById("copy-status").textContent = labels[language].copyFailed;
      }
    }
  });
  root.addEventListener("change", event => {
    if (event.target.id !== "contact-topic") return;
    topic = event.target.value;
    updateContact();
    const url = new URL(location.href); url.searchParams.set("topic",topic);
    try { history.replaceState(null,"",url); } catch {}
  });
  document.addEventListener("keydown",event=>{
    if(event.key!=="Escape") return;
    const toggle=document.querySelector(".menu-toggle");
    if(toggle?.getAttribute("aria-expanded")==="true") {
      toggle.setAttribute("aria-expanded","false");
      document.getElementById("main-nav").classList.remove("open");
      toggle.focus();
    }
  });
  document.addEventListener("visibilitychange",()=>{if(document.hidden)document.getElementById("about-video")?.pause();});
  paint(); saveLanguage();
  if (location.hash) requestAnimationFrame(()=>document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView());
})();
