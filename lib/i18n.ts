// 国际化翻译文件 - 包含网站所有文本的中英文翻译
export type Language = 'zh' | 'en';

// 翻译对象 - 包含中文和英文两种语言的完整翻译
export const translations = {
  // 中文翻译
  zh: {
    nav: {
      home: '首页',
      services: '服务',
      about: '关于我们',
      esg: 'ESG',
      contact: '联系我们',
      law: '法律合规',
      companyName: '安普集团',
    },
    hero: {
      title: '全球跨境电商物流解决方案',
      subtitle: '安普集团 致力于为全球跨境电商企业提供专业、高效、可靠的国际物流服务。我们拥有完善的全球物流网络和丰富的行业经验，为您的业务拓展国际市场提供一站式物流解决方案，助力您的产品快速、安全地送达全球客户手中。',
      cta: '立即咨询',
      ctaSecondary: '了解更多',
      scrollHint: '向下滚动',
      badge: '专业的全球物流解决方案',
    },
    services: {
      title: '核心服务',
      subtitle: '安普集团 提供全方位的跨境电商物流解决方案，涵盖海运、快递、清关、仓储等全链条服务，满足不同规模企业的多样化物流需求',
      fclFreight: {
        title: '海运整柜服务',
        description: '提供20尺、40尺、40尺高柜等多种规格的整柜海运服务。我们与全球主要船公司建立长期合作关系，确保舱位稳定、价格优惠。覆盖亚洲、欧洲、美洲、非洲等全球主要航线，提供门到门、港到港等多种服务模式，满足大批量货物的运输需求。',
      },
      lclFreight: {
        title: '海运拼箱服务',
        description: '为中小型跨境电商企业提供经济实惠的海运拼箱服务。我们拥有完善的拼箱网络，每周固定班期，确保货物及时出运。提供专业的货物拼装方案，最大化利用集装箱空间，降低单位运输成本。适合小批量、多批次货物的灵活运输需求。',
      },
      express: {
        title: '快递服务',
        description: '与DHL、FedEx、UPS、TNT等国际快递巨头深度合作，提供全球门到门快递服务。支持文件、样品、小包裹等多种类型货物，提供标准、加急、特快等多种时效选择。全程在线追踪，实时掌握货物动态，确保您的包裹安全、快速送达目的地。',
      },
      customs: {
        title: '清关服务',
        description: '拥有经验丰富的清关团队，熟悉各国海关法规和清关流程。提供专业的报关、报检、缴税、查验等一站式清关服务。我们与各国海关建立良好合作关系，确保货物快速、顺利通关，避免因清关问题导致的延误和损失。',
      },
      warehousing: {
        title: '仓储服务',
        description: '在全球主要贸易枢纽城市设有现代化仓储中心，配备先进的仓储管理系统和自动化设备。提供货物存储、分拣、包装、贴标、换标等增值服务。支持一件代发、批量发货等多种配送模式，帮助您实现库存优化和快速响应市场需求。',
      },
      tracking: {
        title: '物流追踪',
        description: '自主研发的智能物流追踪系统，提供7x24小时实时货物追踪服务。通过网站、APP、微信等多种渠道，随时随地查询货物位置和状态。系统自动推送关键节点信息，包括发货、中转、清关、派送等，让您全程掌握货物动态，提升客户体验。',
      },
    },
    advantages: {
      title: '为什么选择我们',
      subtitle: '安普集团 凭借专业的团队、完善的网络和先进的技术，为全球跨境电商企业提供值得信赖的物流服务',
      global: {
        title: '全球物流网络',
        description: '业务覆盖全球200多个国家和地区，在主要贸易枢纽城市设有分支机构和合作伙伴。我们建立了完善的全球物流网络，包括海运、空运、陆运等多种运输方式，确保您的货物能够快速、安全地送达全球任何角落。',
      },
      experience: {
        title: '丰富的行业经验',
        description: '深耕跨境电商物流领域10余年，累计服务超过10万家客户，处理各类货物超过5000万件。我们熟悉不同行业的物流特点和需求，能够为电子产品、服装、家居用品、食品等各类商品提供专业的物流解决方案。',
      },
      technology: {
        title: '先进的智能系统',
        description: '自主研发的智能物流管理系统，集成订单管理、仓储管理、运输管理、财务管理等全流程功能。系统支持API对接，可与主流电商平台无缝集成。提供实时数据分析和报表，帮助您优化物流成本、提升运营效率。',
      },
      service: {
        title: '专业的客户服务',
        description: '拥有专业的客户服务团队，提供7x24小时在线咨询服务。我们为每个客户配备专属客服，提供一对一的个性化服务。快速响应客户需求，及时解决物流问题，确保您的业务顺畅运行。',
      },
    },
    stats: {
      title: '我们的成就',
      subtitle: '用数据见证我们的专业与实力',
      countries: '覆盖国家',
      clients: '服务客户',
      shipments: '年处理包裹',
      satisfaction: '客户满意度',
    },
    gallery: {
      title: '图片与视频',
      subtitle: '探索我们的物流运营和全球网络',
      items: [
        {
          title: '荣获国家肯定',
          description: '安普荣获宁波市服务业企业百强，凭借优质的服务和优异的经营业绩，安普蝉联宁波市服务业百强企业，位列第42名。安普未来将始终保持初心，坚定发展信心，把握新机遇，在致力于企业自身发展的同时，也为社会经济发展贡献更大的力量。',
        },
        {
          title: '斩获最佳新锐公司',
          description: '在评选委员会和市内各商会共同举办的品牌双评选活动中斩获了“最佳新锐公司”',
        },
        {
          title: '公司办公室环境视频',
          description: '了解我们的公司办公室环境，感受安普的办公氛围和文化。期待您的加入，与我们一起创造美好的未来！',
        },
        {
          title: '团队专业服务',
          description: '拥有经验丰富且的专业团队，为客户提供7x24小时在线咨询服务和一对一个性化服务。专业之余，我们充满了有趣的灵魂！',
        },
        {
          title: '智能物流系统',
          description: '自主研发的智能物流管理系统，集成订单管理、仓储管理、运输管理等全流程功能',
        },
        {
          title: '客户成功案例',
          description: '见证我们如何帮助全球跨境电商企业实现业务拓展和物流优化',
        },
        {
          title: '集货仓展示',
          description: '我们的现代化集货仓配备先进的仓储管理系统和自动化设备，提供高效的货物存储、分拣、包装等一站式服务。集货仓采用科学的仓储布局和智能化的库存管理，确保货物安全、有序存放，为客户提供快速、准确的仓储服务，助力客户优化库存管理，提升物流效率。',
        },
      ],
      warehouse: {
        title: '荷兰/德国自营海外仓',
        description: '安普集团在荷兰和德国设有自营海外仓，为客户提供欧洲市场的仓储和配送服务。我们的海外仓配备现代化的仓储设施和专业的物流团队，支持快速入库、智能分拣、精准配送等全流程服务，帮助客户实现欧洲市场的本地化运营，缩短配送时效，降低物流成本，提升客户体验。',
      },
    },
    esg: {
      title: 'ESG 可持续发展',
      subtitle: '安普集团 致力于在环境、社会和治理方面承担企业责任，推动可持续物流发展，为全球客户创造长期价值',
      environmental: {
        title: '环境责任 (Environmental)',
        description: '我们积极推动绿色物流发展，通过优化运输路线、使用新能源车辆、推广可持续包装材料等方式，减少碳排放。我们承诺到2030年实现碳中和目标，并持续投资于环保技术和创新解决方案。',
        items: [
          '绿色运输：优化路线，减少碳排放',
          '可持续包装：使用可回收和可降解材料',
          '碳中和承诺：2030年实现碳中和目标',
          '环保技术：投资清洁能源和智能物流系统',
        ],
      },
      social: {
        title: '社会责任 (Social)',
        description: '我们重视员工发展、客户满意度和社区贡献。我们为员工提供良好的工作环境、培训机会和职业发展路径。同时，我们积极参与社区公益活动，支持教育、环保等社会事业，回馈社会。',
        items: [
          '员工关怀：提供良好的工作环境和职业发展机会',
          '客户服务：7x24小时专业支持，确保客户满意度',
          '社区贡献：积极参与公益事业，支持教育和环保',
          '供应链责任：确保合作伙伴符合社会责任标准',
        ],
      },
      governance: {
        title: '治理责任 (Governance)',
        description: '我们坚持透明、合规、诚信的经营理念，建立了完善的公司治理体系。我们严格遵守国际法律法规，保护客户数据安全，维护商业道德标准，确保业务运营的可持续性和可靠性。',
        items: [
          '透明管理：公开透明的运营和财务报告',
          '合规运营：严格遵守国际法律法规',
          '数据安全：保护客户数据隐私和信息安全',
          '道德标准：坚持诚信经营，维护商业道德',
        ],
      },
      commitment: {
        title: '我们的ESG承诺',
        description: '安普集团 将持续在ESG领域投入，通过创新技术和负责任的管理，为全球客户、员工和社区创造可持续的价值，共同建设更美好的未来。',
      },
    },
    cta: {
      title: '准备开始您的全球业务之旅？',
      subtitle: '联系我们，获取专业的物流解决方案',
      button: '免费咨询',
      badge: '开始您的全球业务之旅',
      modal: {
        title: '联系我们',
        address: '地址',
        addressValue: '深圳市罗湖区深南东路5002号信兴广场地王大厦4006',
        phone: '电话',
        phoneValue: '+86 0755-83170013',
        email: '邮箱',
        emailValue: 'szadmin@china-emprise.com',
      },
    },
    law: {
      title: '法规遵循政策',
      intro: '安普国际物流集团在全球航运市场已达数十年，一向秉持公平与正直原则提供相关服务，货运承揽最重要的特性是在国际贸易上扮演串联者的角色，所以无论是各国国内或是域外管辖的法规遵循都是提供运送服务时需要注意的关键，身为安普国际物流集团的董事长，我在此承诺公司将致力遵守竞争法、经济制裁、反贿络/反贪腐和个人资料保护法规。',
      competition: {
        title: 'A. 竞争法',
        description: '全球竞争法体系主要是为了维持开放市场的公平竞争，违反竞争法不只会让公司承受巨额罚款，更可能让员工招致牢狱之灾，身为国际供应链的重要成员，安普国际物流集团承诺尊重市场竞争且禁止以下不法行为:',
        items: [
          '直接或间接和竞争对手议定价格',
          '和竞争对手共同限制船舶/舱位提供',
          '分配市场或客户',
          '联合抵制',
          '联合围标',
        ],
        note: '竞争法下的不法行为可能包含各种态样，所有员工在处理每日业务时若有任何疑问，应该立即寻求法务长的建议。',
      },
      sanctions: {
        title: 'B. 经济制裁',
        description: '经济制裁是以除了使用武力以外的另一种手段，以全面或部分断绝经济行为、铁路、海运、空运、邮政、电讯、无线电或其他联系方式，和外交关系之断绝，以终止任何对于和平之威胁、侵略行为、使用核子/化学/生物武器、恐怖主义或是任何违反基本人权之行为。',
        warningLabel: '重要警告',
        warning: '经济制裁可能以各种方式进行，包括但不限于对于个人或国家跨国性的禁运、金融管制或科技禁令等，蓄意违反经济制裁可能会招致最高30年的牢狱之灾和美金1,000万的罚款。',
        commitment: '安普国际物流集团承诺绝不从事任何可能违反联合国、英国、欧盟或美国经济制裁规范之相关行为和货物运送。',
      },
      antiCorruption: {
        title: 'C. 反贪腐/反贿络',
        description: '安普国际物流集团系以正直经营建立关键企业文化及口碑，我们承诺遵守包括但不限于美国海外反腐败法和英国反贿络法等相关适用法规。',
        prohibition: '所有员工禁止提供或接受给政府官员、个人或企业或对于公司、第三方或包含第三人在内的个人贿络、回扣、疏通费和不恰当的礼物。',
      },
      dataProtection: {
        title: 'D. 个人资料保护',
        description: '个人资料在处理每日业务时无处不在，安普国际物流集团承诺收集个人资料时必须有特定、明确和合法的目的，且必须在必要、适当和最少收集原则下进行，公司采用和欧盟个人资料保护法相同标准且只有合法、公平和透明情况下可以处理个人资料。',
      },
      contact: {
        title: '联系我们',
        description: '如果任何员工、外部厂商或任何有相关利益人员在法规遵循上有任何疑虑，应立即联系安普国际物流集团法务长。',
        position: '法务长',
        name: '陈岳宏',
        phone: '+86-18868600988',
        phoneLabel: '电话',
        email: 'embertchen@china-emprise.com',
        emailLabel: '邮箱',
      },
    },
    footer: {
      description: '专业的跨境电商物流服务提供商',
      quickLinks: '快速链接',
      services: '服务',
      contact: '联系我们',
      address: '地址',
      phone: '电话',
      email: '邮箱',
      copyright: '版权所有',
      companyName: '安普集团',
      addressValue: '深圳市罗湖区深南东路5002号信兴广场地王大厦4006',
      phoneValue: '+86 0755-83170013',
      emailValue: 'szadmin@china-emprise.com',
    },
  },
  // 英文翻译
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About',
      esg: 'ESG',
      contact: 'Contact',
      law: 'Legal Compliance',
      companyName: 'Empirse Group',
    },
    hero: {
      title: 'Global Cross-Border E-commerce Logistics Solutions',
      subtitle: 'Empirse Group is committed to providing professional, efficient, and reliable international logistics services for global cross-border e-commerce businesses. With a comprehensive global logistics network and rich industry experience, we offer one-stop logistics solutions to help your business expand into international markets, ensuring your products reach global customers quickly and safely.',
      cta: 'Get Started',
      ctaSecondary: 'Learn More',
      scrollHint: 'Scroll Down',
      badge: 'Professional Global Logistics Solutions',
    },
    services: {
      title: 'Core Services',
      subtitle: 'Empirse Group provides comprehensive cross-border e-commerce logistics solutions covering sea freight, express delivery, customs clearance, warehousing and other full-chain services to meet the diverse logistics needs of enterprises of different scales',
      fclFreight: {
        title: 'FCL Sea Freight',
        description: 'We provide FCL sea freight services in various specifications including 20ft, 40ft, and 40ft high cube containers. We have established long-term partnerships with major global shipping companies to ensure stable space and competitive prices. Covering major global routes in Asia, Europe, Americas, and Africa, we offer door-to-door and port-to-port service modes to meet the transportation needs of large-volume cargo.',
      },
      lclFreight: {
        title: 'LCL Sea Freight',
        description: 'We provide cost-effective LCL sea freight services for small and medium-sized cross-border e-commerce enterprises. With a comprehensive LCL network and fixed weekly schedules, we ensure timely shipment. We offer professional cargo consolidation solutions to maximize container space utilization and reduce unit transportation costs, suitable for flexible transportation needs of small-batch and multi-batch cargo.',
      },
      express: {
        title: 'Express Delivery',
        description: 'We have deep partnerships with international express giants such as DHL, FedEx, UPS, and TNT, providing global door-to-door express delivery services. Supporting various types of cargo including documents, samples, and small packages, we offer multiple delivery options including standard, expedited, and express. Full online tracking allows you to monitor cargo status in real-time, ensuring your packages reach their destinations safely and quickly.',
      },
      customs: {
        title: 'Customs Clearance',
        description: 'We have an experienced customs clearance team familiar with customs regulations and clearance procedures in various countries. We provide professional one-stop customs clearance services including declaration, inspection, tax payment, and customs examination. We have established good relationships with customs authorities worldwide to ensure fast and smooth clearance, avoiding delays and losses caused by customs issues.',
      },
      warehousing: {
        title: 'Warehousing',
        description: 'We have modern warehousing centers in major global trade hub cities, equipped with advanced warehouse management systems and automated equipment. We provide value-added services including cargo storage, sorting, packaging, labeling, and relabeling. Supporting various distribution modes such as drop shipping and batch shipping, we help you achieve inventory optimization and rapid response to market demands.',
      },
      tracking: {
        title: 'Cargo Tracking',
        description: 'Our self-developed intelligent cargo tracking system provides 7x24 real-time cargo tracking services. Through multiple channels including websites, apps, and WeChat, you can query cargo location and status anytime, anywhere. The system automatically pushes key node information including shipment, transit, customs clearance, and delivery, allowing you to track cargo dynamics throughout the process and enhance customer experience.',
      },
    },
    advantages: {
      title: 'Why Choose Us',
      subtitle: 'Empirse Group provides trusted logistics services for global cross-border e-commerce enterprises with professional teams, comprehensive networks, and advanced technology',
      global: {
        title: 'Global Logistics Network',
        description: 'Our business covers over 200 countries and regions worldwide, with branches and partners in major trade hub cities. We have established a comprehensive global logistics network including sea freight, air freight, and land transportation, ensuring your cargo can be delivered quickly and safely to any corner of the world.',
      },
      experience: {
        title: 'Rich Industry Experience',
        description: 'With over 10 years of experience in cross-border e-commerce logistics, we have served over 100,000 clients and processed over 50 million pieces of various cargo. We are familiar with logistics characteristics and needs of different industries and can provide professional logistics solutions for various products including electronics, clothing, home goods, and food.',
      },
      technology: {
        title: 'Advanced Intelligent System',
        description: 'Our self-developed intelligent logistics management system integrates full-process functions including order management, warehouse management, transportation management, and financial management. The system supports API integration and can seamlessly integrate with mainstream e-commerce platforms. We provide real-time data analysis and reports to help you optimize logistics costs and improve operational efficiency.',
      },
      service: {
        title: 'Professional Customer Service',
        description: 'We have a professional customer service team providing 7x24 online consulting services. We assign dedicated customer service representatives to each client, providing one-on-one personalized service. We quickly respond to customer needs, promptly resolve logistics issues, and ensure your business runs smoothly.',
      },
    },
    stats: {
      title: 'Our Achievements',
      subtitle: 'Data that demonstrates our professionalism and strength',
      countries: 'Countries Covered',
      clients: 'Clients Served',
      shipments: 'Annual Shipments',
      satisfaction: 'Customer Satisfaction',
    },
    gallery: {
      title: 'Gallery',
      subtitle: 'Explore our logistics operations and global network',
      items: [
        {
          title: 'Awarded by the State',
          description: 'Empirse Group has been recognized as a "Best Newcomer Company" in the brand double selection and evaluation activity jointly organized by the selection committee and various chambers of commerce in the city',
        },
        {
          title: 'Best Newcomer Company',
          description: 'In the brand double selection and evaluation activity jointly organized by the selection committee and various chambers of commerce in the city, Empirse Group won the "Best Newcomer Company" award',
        },
        {
          title: 'Office Environment Video',
          description: 'Learn about our office environment, experience the office atmosphere and culture of Empirse Group. We look forward to your joining us and creating a better future!',
        },
        {
          title: 'Professional Team Service',
          description: 'We have an experienced and professional team providing 7x24 online consulting services and one-on-one personalized services to clients. Professional and full of interesting souls!',
        },
        {
          title: 'Intelligent Logistics System',
          description: 'Self-developed intelligent logistics management system integrating order management, warehouse management, transportation management and other full-process functions',
        },
        {
          title: 'Customer Success Stories',
          description: 'See how we help global cross-border e-commerce businesses achieve business expansion and logistics optimization',
        },
        {
          title: 'Consolidation Warehouse Showcase',
          description: 'Our modern consolidation warehouse is equipped with advanced warehouse management systems and automated equipment, providing efficient one-stop services including cargo storage, sorting, and packaging. The consolidation warehouse adopts scientific storage layout and intelligent inventory management to ensure safe and orderly storage of goods, providing customers with fast and accurate warehousing services, helping customers optimize inventory management and improve logistics efficiency.',
        },
      ],
      warehouse: {
        title: 'Netherlands/Germany Self-Owned Overseas Warehouses',
        description: 'Empirse Group operates self-owned overseas warehouses in the Netherlands and Germany, providing warehousing and distribution services for the European market. Our overseas warehouses are equipped with modern storage facilities and professional logistics teams, supporting full-process services including rapid inbound, intelligent sorting, and precise distribution. We help customers achieve localized operations in the European market, shorten delivery times, reduce logistics costs, and enhance customer experience.',
      },
    },
    esg: {
      title: 'ESG Sustainability',
      subtitle: 'Empirse Group is committed to corporate responsibility in environmental, social, and governance aspects, promoting sustainable logistics development and creating long-term value for global clients',
      environmental: {
        title: 'Environmental Responsibility',
        description: 'We actively promote green logistics development by optimizing transportation routes, using new energy vehicles, and promoting sustainable packaging materials to reduce carbon emissions. We are committed to achieving carbon neutrality by 2030 and continuously investing in environmental technologies and innovative solutions.',
        items: [
          'Green Transportation: Optimize routes to reduce carbon emissions',
          'Sustainable Packaging: Use recyclable and biodegradable materials',
          'Carbon Neutrality Commitment: Achieve carbon neutrality by 2030',
          'Environmental Technology: Invest in clean energy and smart logistics systems',
        ],
      },
      social: {
        title: 'Social Responsibility',
        description: 'We value employee development, customer satisfaction, and community contribution. We provide employees with a good working environment, training opportunities, and career development paths. At the same time, we actively participate in community public welfare activities, supporting education, environmental protection, and other social causes.',
        items: [
          'Employee Care: Provide a good working environment and career development opportunities',
          'Customer Service: 7x24 professional support to ensure customer satisfaction',
          'Community Contribution: Actively participate in public welfare, support education and environmental protection',
          'Supply Chain Responsibility: Ensure partners meet social responsibility standards',
        ],
      },
      governance: {
        title: 'Governance Responsibility',
        description: 'We adhere to transparent, compliant, and honest business principles and have established a comprehensive corporate governance system. We strictly comply with international laws and regulations, protect customer data security, maintain business ethics standards, and ensure sustainable and reliable business operations.',
        items: [
          'Transparent Management: Open and transparent operations and financial reporting',
          'Compliant Operations: Strictly comply with international laws and regulations',
          'Data Security: Protect customer data privacy and information security',
          'Ethical Standards: Adhere to honest business practices and maintain business ethics',
        ],
      },
      commitment: {
        title: 'Our ESG Commitment',
        description: 'Empirse Group will continue to invest in ESG areas, creating sustainable value for global clients, employees, and communities through innovative technology and responsible management, working together to build a better future.',
      },
    },
    cta: {
      title: 'Ready to Start Your Global Business Journey?',
      subtitle: 'Contact us for professional logistics solutions',
      button: 'Free Consultation',
      badge: 'Start Your Global Business Journey',
      modal: {
        title: 'Contact Us',
        address: 'Address',
        addressValue: 'Room 4006, Shun Hing Square (DiWang Tower), 5002 Shennan East Road, Luohu District, Shenzhen',
        phone: 'Phone',
        phoneValue: '+86 0755-83170013',
        email: 'Email',
        emailValue: 'szadmin@china-emprise.com',
      },
    },
    law: {
      title: 'Regulatory Compliance Policy',
      intro: 'Emprise International Transportation Co., Ltd. has offered global freight forwarding service for decades and always conducted business in justified and integrity manner. The fundamental characteristics of freight forwarding is to connect the world as a role of international trade, hence both domestic and extraterritorial regulatory compliance will be a key to manage our business. I, chairman of Emprise International Transportation Co., Ltd., herewith commit to comply with Competition, Economic Sanction, Anti-Bribery/Anti-Corruption and Personal Data Protection legislation.',
      competition: {
        title: 'A. Competition law',
        description: 'Global Competition law regime is made to maintain open market competition. Infringe Competition law will not only trigger huge fine against the company but also criminal liability to employee. Acting as an important role of international supply chain, Emprise International Transportation Co., Ltd. commits to respect market competition and prohibit below illegal conduct:',
        items: [
          'Directly or indirectly fix price with competitors',
          'Concerted tonnage/capacity restrictions with competitors',
          'Market/Customer allocation',
          'Concerted boycott',
          'Bid Rigging',
        ],
        note: 'Illegal conduct under Competition law might be subject to various conditions and formations, and all employees are encouraged to consult with Chief Legal Officer in your daily business shall you have any doubt.',
      },
      sanctions: {
        title: 'B. Economic Sanction',
        description: 'Economic Sanction is a mechanism, other than involving the use of armed force, to complete or partial interruption of economic relations and of rail, sea, air, postal, telegraphic, radio, and other means of communication, and the severance of diplomatic relations in order to cease any threat to the peace, act of aggression, use of nuclear, chemical or biological weapons, terrorism, contradiction to the basic principles of justice and human rights.',
        warningLabel: 'Important Warning',
        warning: 'Economic Sanction may be implemented in many forms including but not limited to general embargo, financing restriction or technology ban against individuals or a nation with extraterritorial effectiveness. Intentional violation of Economic Sanction will be sentenced up to 30 years imprisonment and US$10,000,000 fine.',
        commitment: 'Emprise International Transportation Co., Ltd. commits not to engage or contribute in any activity and cargo transaction that could breach the UN, UK, EU and US OFAC sanction regulations and requirements.',
      },
      antiCorruption: {
        title: 'C. Anti-Bribery/Anti-Corruption',
        description: 'Emprise International Transportation Co., Ltd. builds up business reputation in Integrity and is known in the market of its core business culture. We commit to comply with all applicable anti-bribery laws and regulations, including but not limited to The Foreign Corrupt Practices Act (FCPA) and The UK Bribery Act.',
        prohibition: 'All employees shall prohibit to provide, offer or accept bribes, kickbacks, facilitation payment or improper gifts against government officials, individuals or entities in any business field for or on benefit of Company, business partners or any individual including third party.',
      },
      dataProtection: {
        title: 'D. Personal Data Protection',
        description: 'Personal data exists everywhere while handling daily business. Emprise International Transportation Co., Ltd. commits to collect personal data for a specified, explicit and legitimate purpose and on necessary, adequate and minimum basis. EU General Data Protection Regulation equivalent standards apply and only lawful, fair and transparent process will be allowed.',
      },
      contact: {
        title: 'Contact Us',
        description: 'Shall any employee, external vendor or any other interest party have any doubt in regulatory compliance, please feel free to contact Chief Legal Officer.',
        position: 'Chief Legal Officer',
        name: 'Embert Chen',
        phone: '+86-18868600988',
        phoneLabel: 'Phone',
        email: 'embertchen@china-emprise.com',
        emailLabel: 'Email',
      },
    },
    footer: {
      description: 'Professional cross-border e-commerce logistics service provider',
      quickLinks: 'Quick Links',
      services: 'Services',
      contact: 'Contact Us',
      address: 'Address',
      phone: 'Phone',
      email: 'Email',
      copyright: 'All Rights Reserved',
      companyName: 'Empirse Group',
      addressValue: 'Room 4006, Shun Hing square (DiWang Tower), 5002 Shennan East RoadLuohu District, Shenzhen, Guangdong, China',
      phoneValue: '+86 0755-83170013',
      emailValue: 'szadmin@china-emprise.com',
    },
  },
} as const;

