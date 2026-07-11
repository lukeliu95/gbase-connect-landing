/*
 * gbase-connect-landing · i18n.js
 * REQ-B01~B04: JSON-dictionary-based client-side language switch (ja default / zh / en).
 * YAGNI: no i18n framework -- a plain object + a small apply() pass over data-i18n* attributes.
 *
 * Content rules followed here:
 * - REQ-D01 (content red line): pricing, the 3 "effective meeting" conditions, the 6-step
 *   flow, phone/email, and the operating company name ("Sparticle株式会社") are numerically/
 *   legally identical across all three languages -- only the surrounding prose is translated.
 * - REQ-B03: zh/en tone stays as reserved/business-formal as the ja original (no exclamation
 *   marks, no emoji, no hard-sell language).
 * - Headings that use inline emphasis (H1 accent span, banner underline, etc.) are provided as
 *   full per-language markup via data-i18n-html rather than forcing the ja <br> layout onto
 *   zh/en, which run longer or shorter (see alan-signoff / handoff §6 line-break guidance).
 */
(function (global) {
  'use strict';

  var DICT = {
    ja: {
      meta: {
        // SEO-optimized title/description (marketing SEO pass): keyword-bearing
        // (成果報酬 / 営業代行 / 新規開拓代行 / アポ獲得 / リード獲得 / BtoB) but kept
        // in the same reserved 丁寧語 tone as the rest of the JA copy. Must stay in sync
        // with the static <title>/<meta name="description"> in index.html so the JS
        // language pass does not revert the crawler-visible values.
        title: '成果報酬型の営業代行・新規開拓代行｜GBase Connect',
        description: '成果報酬型の新規開拓代行。ターゲット像を教えるだけで、AIが企業調査からメール配信、有効商談の直送まで代行します。初期費用・月額固定費¥0、有効商談1件¥29,800（税別）。BtoBのアポ獲得・リード獲得・営業代行なら GBase Connect。'
      },
      a11y: { skipLink: '本文へスキップ' },
      header: { cta: 'お問い合わせ', phoneHours: '受付：平日 10:00〜18:00' },
      hero: {
        eyebrow: 'FROM OUTREACH TO INBOUND',
        h1: '売り込みを、<br><span class="accent">舞い込み</span>へ。',
        lead: 'ターゲット像を教えていただくだけ。企業の調査からリスト作成、メールでの丁寧なアプローチまで当社がすべて実行し、<strong>「会いたい」という返信</strong>だけを御社にお届けします。',
        priceUnit: '／ 有効商談1件（税別）',
        zero: '初期費用 <strong>¥0</strong> ・ 月額固定費 <strong>¥0</strong>',
        ctaPrimary: '無料で相談する',
        ctaSecondary: 'サービスの流れを見る',
        floatPill: '商談を見てから、お支払い。',
        illustrationAlt: '笑顔で商談内容を確認する二人のビジネスパーソン'
      },
      stats: {
        eyebrow: '実績',
        meetingsNum: '月 20〜30件',
        meetingsLabel: '先方発の商談',
        volumeNum: '1日 4,000通',
        volumeLabel: '自動配信処理量',
        note: '※直近の運用実績です。業種・配信規模により変動します。'
      },
      why: {
        eyebrow: 'WHY WE CAN DO IT',
        h2: 'なぜ、「会いたい」を引き出せるのか',
        card1: {
          alt: '全国500万社の企業データベースを表す線画アイコン',
          num: '500<span>万社</span>',
          sub: '全国の企業データを網羅',
          desc: '自社データベースから、御社の理想の顧客像に合う企業を漏れなく探し出します。'
        },
        card2: {
          alt: '購買シグナルを検知するレーダーと上昇矢印の線画アイコン',
          title: '購買シグナル',
          sub: '「今、動いている」企業を検知',
          desc: '採用・調達・事業拡大などの動きを捉え、ニーズが顕在化した企業へ届けます。'
        },
        card3: {
          alt: '歯車とチェックマークで全工程AIを表す線画アイコン',
          title: '全工程 AI',
          sub: '調査から選別まで全自動',
          desc: 'AIが一社ずつ調査し、御社の条件に合う理由を添えてリスト化。人手では不可能な精度と量を両立します。'
        },
        card4: {
          alt: '虫眼鏡とターゲットマークで独自探索を表す線画アイコン',
          title: '独自探索',
          sub: '有効なアドレスを特定',
          desc: '届かないメールは送りません。独自の探索技術で、確実に届く窓口を見つけます。'
        }
      },
      def: {
        eyebrow: 'WHAT COUNTS',
        h2: '「有効商談」の定義は、明確です',
        lead: 'あいまいな成果でご請求することはありません。次の3条件を満たす返信のみをカウントします。',
        card1: { title: '明確な関心', desc: '「詳しく聞きたい」という、先方からの明確な意思表示があること。' },
        card2: { title: '自発的な行動', desc: '面談・通話のご希望、または連絡先のご提示など、次の一歩があること。' },
        card3: { title: '具体的なニーズ', desc: '御社のサービスに対する実需にもとづくお問い合わせであること。' },
        banner: 'メールで<span class="u">面談のお約束が確定</span>した時点で、有効商談1件。証跡として返信原文をそのままお渡しします。'
      },
      price: {
        eyebrow: 'PRICING',
        h2: '成果が出るまで、¥0。',
        label: '完全成果報酬',
        launchBadge: 'リリース記念価格',
        unit: '／ 有効商談1件（税別）',
        taxIncl: '（税込 ¥32,780）',
        pill: '月5件プラン ─ 有効商談は月間5件まで、確実にご対応',
        note: '成果が5件でも、お支払いは最大 ¥149,000／月（税込 ¥163,900）。成果ゼロの月は ¥0 です。',
        zero1: '初期費用',
        zero2: '月額固定費',
        zero3: '調査・リスト・配信',
        terms: '最低契約期間の縛りなし・解約金 ¥0。成果報酬以外の費用は一切発生しません。',
        foot: '受注1件の価値は、この数十倍。リスクゼロで、商談を見てからお支払いください。',
        enterprise: '月10件以上・カスタム要件をご希望の場合は、個別にお見積りいたします。',
        launchNote: '※リリース記念価格のため、料金は改定される場合があります。改定の際は事前にご案内します。'
      },
      flow: {
        eyebrow: 'HOW IT WORKS',
        h2: 'ご利用の流れ',
        legendCustomer: 'お客様が動く',
        legendCompany: '当社が実行',
        step1: { title: 'ターゲット像のご提供', desc: '理想の顧客条件を教えてください（約15分）。', role: 'お客様' },
        step2: { title: '企業リストの生成', desc: '500万社のデータベースから調査し、合致理由つきでリスト化。', role: '当社' },
        step3: { title: 'リストのご確認', desc: '外したい企業を除くだけ。文面も当社がご用意。', role: 'お客様' },
        step4: { title: 'メール配信', desc: '御社名義で、法令に準拠し丁寧に配信します。', role: '当社' },
        step5: { title: '有効商談を直送', desc: '面談確定の返信を、原文つきで48時間以内に。', role: '当社' },
        step6: { title: '月次精算', desc: '成果の分だけ。商談ゼロの月は ¥0 です。', role: 'お客様' },
        foot: 'リストも文面も当社がご用意。御社は<strong>ご確認いただくだけ</strong>です。送信は御社確認済みリストのみ・特定電子メール法に準拠して運用します。'
      },
      contact: {
        eyebrow: 'CONTACT',
        h2: 'まずは、お気軽に<br>ご相談ください',
        lead: 'ご準備いただくのはターゲット像のみ（約15分）。<br>あとは、すべて当社にお任せください。',
        phoneSub: 'お電話でのご相談',
        emailSub: 'メールでのご相談'
      },
      form: {
        labelCompany: '会社名',
        labelName: 'お名前',
        labelEmail: 'メールアドレス',
        labelMessage: 'ご相談内容',
        placeholderCompany: '株式会社◯◯',
        placeholderName: '山田 太郎',
        placeholderEmail: 'taro@example.co.jp',
        placeholderMessage: '例：東京のIT企業、従業員100名以上にアプローチしたい',
        errorCompany: '会社名をご入力ください。',
        errorName: 'お名前をご入力ください。',
        errorEmail: 'メールアドレスをご入力ください。',
        submit: '無料相談を申し込む',
        note: '1営業日以内に担当者よりご連絡いたします。',
        successTitle: '送信が完了しました',
        successBody: 'お問い合わせありがとうございます。<br>1営業日以内に担当者よりご連絡いたします。'
      },
      footer: {
        meta: '運営会社：Sparticle株式会社 ｜ サービスサイト：<a href="https://s.gbase.ai">s.gbase.ai</a>',
        compliance: '特定電子メール法に準拠 ｜ 配信停止は即時反映<br>お問い合わせ：<a href="mailto:sales@gbase.ai">sales@gbase.ai</a> ／ <a href="tel:0335272828">03-3527-2828</a>',
        langLabel: 'Language',
        langGroupLabel: '言語切り替え'
      },
      logo: { alt: 'GBase Connect ロゴマーク' }
    },

    zh: {
      meta: {
        title: 'GBaseConnect — 从主动推销，到客户主动上门。',
        description: '成果报酬型新客开拓服务。只需告知目标客户画像，企业调研、名单生成、邮件配信到有效商谈直送全部由我们完成。初期费用与月度固定费均为 ¥0。'
      },
      a11y: { skipLink: '跳转到正文' },
      header: { cta: '咨询', phoneHours: '受理时间：工作日 10:00〜18:00' },
      hero: {
        eyebrow: 'FROM OUTREACH TO INBOUND',
        h1: '从主动推销，到<span class="accent">客户主动上门</span>。',
        lead: '您只需告知目标客户画像。从企业调研、名单生成到得体的邮件触达，全部由我们完成，只将<strong>「希望详谈」的回信</strong>交付给贵司。',
        priceUnit: '／ 每个有效商谈1件（不含税）',
        zero: '初期费用 <strong>¥0</strong> ・ 月度固定费 <strong>¥0</strong>',
        ctaPrimary: '免费咨询',
        ctaSecondary: '查看服务流程',
        floatPill: '确认商谈后再付款。',
        illustrationAlt: '两位面带微笑的商务人士正在确认洽谈内容'
      },
      stats: {
        eyebrow: '实绩',
        meetingsNum: '月 20〜30件',
        meetingsLabel: '客户方主动发起的商谈',
        volumeNum: '每日 4,000封',
        volumeLabel: '自动配信处理量',
        note: '※为近期运营实绩，因行业与配信规模而有所不同。'
      },
      why: {
        eyebrow: '为何我们能做到',
        h2: '为什么，我们能引出「希望详谈」的回应',
        card1: {
          alt: '表示覆盖全国500万家企业数据库的线条图标',
          num: '500<span>万家</span>',
          sub: '覆盖全国企业数据',
          desc: '从自有数据库中，为贵司精准且不遗漏地筛选出符合理想客户画像的企业。'
        },
        card2: {
          alt: '表示检测购买信号的雷达与上升趋势箭头图标',
          title: '购买信号',
          sub: '捕捉「正在行动」的企业',
          desc: '捕捉招聘、采购、业务扩张等动向，将信息送达需求已经显现的企业。'
        },
        card3: {
          alt: '表示全流程AI自动化的齿轮与对勾组合图标',
          title: '全流程 AI',
          sub: '从调研到筛选，全部自动完成',
          desc: 'AI逐一调研每家企业，并附上符合贵司条件的理由，整理成名单——兼顾人力难以企及的精度与规模。'
        },
        card4: {
          alt: '表示精准定位有效邮箱地址的放大镜与定位标记图标',
          title: '独家探索',
          sub: '精准定位有效邮箱',
          desc: '绝不发送无法送达的邮件。我们运用独家探索技术，找到确实能够送达的联系窗口。'
        }
      },
      def: {
        eyebrow: '认定标准',
        h2: '「有效商谈」的定义，清晰明确',
        lead: '我们绝不会以模糊的成果向贵司收费。只有满足以下三项条件的回信，才计入有效商谈。',
        card1: { title: '明确的兴趣', desc: '对方明确表达「希望进一步了解」的意愿。' },
        card2: { title: '自发的行动', desc: '包含面谈、通话意愿，或主动提供联系方式等下一步行动。' },
        card3: { title: '具体的需求', desc: '基于对贵司服务的真实需求所提出的咨询。' },
        banner: '当通过邮件<span class="u">确定面谈</span>的那一刻，即计为一件有效商谈。我们会原样提供回信原文作为证明。'
      },
      price: {
        eyebrow: '价格方案',
        h2: '在产出成果之前，¥0。',
        label: '完全成果报酬制',
        launchBadge: '上线纪念价',
        unit: '／ 每个有效商谈1件（不含税）',
        taxIncl: '（含税 ¥32,780）',
        pill: '月5件方案 ─ 每月最多5件有效商谈，确保稳妥对应',
        note: '即使产生5件成果，每月最高支付 ¥149,000（含税 ¥163,900）。零成果的月份为 ¥0。',
        zero1: '初期费用',
        zero2: '月度固定费',
        zero3: '调研·名单·配信',
        terms: '无最低合约期限制・解约金 ¥0。除成果报酬外，不产生任何其他费用。',
        foot: '一笔订单的价值，是这个费用的数十倍。零风险，请在看到商谈成果后再付款。',
        enterprise: '如需每月10件以上或定制方案，欢迎单独垂询报价。',
        launchNote: '※现为上线纪念价，价格今后可能调整。如有调整，将提前通知签约客户。'
      },
      flow: {
        eyebrow: '服务流程',
        h2: '服务流程',
        legendCustomer: '客户方行动',
        legendCompany: '我方执行',
        step1: { title: '提供目标客户画像', desc: '请告知理想客户条件（约15分钟）。', role: '客户' },
        step2: { title: '生成企业名单', desc: '从500万家企业数据库中调研，附上匹配理由整理成名单。', role: '我方' },
        step3: { title: '确认名单', desc: '只需剔除不希望联系的企业，文案也由我方准备。', role: '客户' },
        step4: { title: '邮件配信', desc: '以贵司名义，遵循法规、礼貌地进行配信。', role: '我方' },
        step5: { title: '直送有效商谈', desc: '面谈确定的回信，连同原文在48小时内直送贵司。', role: '我方' },
        step6: { title: '月度结算', desc: '按成果计费。零商谈的月份为¥0。', role: '客户' },
        foot: '名单与文案均由我方准备，贵司只需<strong>进行确认</strong>即可。仅向贵司确认过的名单发送，并遵循《特定电子邮件法》运营。'
      },
      contact: {
        eyebrow: '联系我们',
        h2: '欢迎随时<br>与我们联系咨询',
        lead: '您只需准备目标客户画像（约15分钟）。<br>其余的全部交给我们即可。',
        phoneSub: '电话咨询',
        emailSub: '邮件咨询'
      },
      form: {
        labelCompany: '公司名称',
        labelName: '姓名',
        labelEmail: '邮箱地址',
        labelMessage: '咨询内容（选填）',
        placeholderCompany: '示例：某某有限公司',
        placeholderName: '示例：张三',
        placeholderEmail: '示例：taro@example.co.jp',
        placeholderMessage: '示例：希望联系东京的IT企业，员工规模100人以上',
        errorCompany: '请填写公司名称。',
        errorName: '请填写姓名。',
        errorEmail: '请填写邮箱地址。',
        submit: '申请免费咨询',
        note: '我们将在1个工作日内与您联系。',
        successTitle: '提交已完成',
        successBody: '感谢您的咨询。<br>我们将在1个工作日内与您联系。'
      },
      footer: {
        meta: '运营公司：Sparticle株式会社 ｜ 服务网站：<a href="https://s.gbase.ai">s.gbase.ai</a>',
        compliance: '遵循《特定电子邮件法》｜ 退订请求即时生效<br>咨询：<a href="mailto:sales@gbase.ai">sales@gbase.ai</a> ／ <a href="tel:0335272828">03-3527-2828</a>',
        langLabel: '语言',
        langGroupLabel: '语言切换'
      },
      logo: { alt: 'GBase Connect 标志' }
    },

    en: {
      meta: {
        title: 'GBaseConnect — Turn outreach into inbound.',
        description: 'A performance-based outbound service. Tell us your target customer profile and we handle research, list building, email delivery, and the direct hand-off of confirmed meetings. ¥0 setup, ¥0 monthly fee.'
      },
      a11y: { skipLink: 'Skip to main content' },
      header: { cta: 'Contact Us', phoneHours: 'Hours: Weekdays 10:00–18:00 JST' },
      hero: {
        eyebrow: 'FROM OUTREACH TO INBOUND',
        h1: 'Turn outreach into <span class="accent">inbound</span>.',
        lead: 'Just tell us your ideal customer profile. We handle everything from company research and list building to considerate email outreach, and deliver only the <strong>replies that say “I’d like to talk.”</strong>',
        priceUnit: '/ per effective meeting (excl. tax)',
        zero: 'Setup fee <strong>¥0</strong> · Monthly fee <strong>¥0</strong>',
        ctaPrimary: 'Request a Free Consultation',
        ctaSecondary: 'See How It Works',
        floatPill: 'Pay only after the meeting is confirmed.',
        illustrationAlt: 'Two smiling business professionals reviewing meeting details together'
      },
      stats: {
        eyebrow: 'Track Record',
        meetingsNum: '20–30 / month',
        meetingsLabel: 'Prospect-initiated meetings',
        volumeNum: '4,000 / day',
        volumeLabel: 'Automated email volume',
        note: '※Recent operating results. Varies by industry and delivery volume.'
      },
      why: {
        eyebrow: 'WHY WE CAN DO IT',
        h2: 'Why We Can Earn the Reply “I’d Like to Talk”',
        card1: {
          alt: 'Line icon representing a nationwide database of 5 million companies',
          num: '5M<span> companies</span>',
          sub: 'Comprehensive nationwide company data',
          desc: 'We search our proprietary database to find every company that matches your ideal customer profile, without exception.'
        },
        card2: {
          alt: 'Line icon of a radar sweep and upward trend arrow representing buying-signal detection',
          title: 'Buying Signals',
          sub: 'Detecting companies that are active right now',
          desc: 'We catch signals such as hiring, procurement, and expansion, and reach companies whose needs have just surfaced.'
        },
        card3: {
          alt: 'Line icon combining a gear and checkmark representing full-process AI automation',
          title: 'Full-Process AI',
          sub: 'Fully automated from research to selection',
          desc: 'Our AI researches each company individually and compiles a list with the reasons it matches your criteria — precision and scale no manual process can match.'
        },
        card4: {
          alt: 'Line icon of a magnifying glass with a target mark representing precise contact discovery',
          title: 'Proprietary Discovery',
          sub: 'Identifying valid contact addresses',
          desc: 'We never send emails that won’t be delivered. Our proprietary discovery technology finds contacts guaranteed to receive them.'
        }
      },
      def: {
        eyebrow: 'WHAT COUNTS',
        h2: 'The Definition of an “Effective Meeting” Is Clear',
        lead: 'We never bill for ambiguous outcomes. Only replies that meet all three conditions below are counted.',
        card1: { title: 'Clear Interest', desc: 'The prospect clearly states, in their own words, that they want to hear more.' },
        card2: { title: 'Voluntary Action', desc: 'There is a next step, such as a request for a meeting or call, or sharing contact details.' },
        card3: { title: 'Concrete Need', desc: 'The inquiry is based on a genuine need for your service.' },
        banner: 'The moment a <span class="u">meeting is confirmed by email</span>, it counts as one effective meeting. We hand over the original reply as proof.'
      },
      price: {
        eyebrow: 'PRICING',
        h2: '¥0 Until Results Are Delivered.',
        label: '100% Performance-Based',
        launchBadge: 'Launch Pricing',
        unit: '/ per effective meeting (excl. tax)',
        taxIncl: '(¥32,780 incl. tax)',
        pill: 'Up to 5 per Month — we reliably handle up to 5 effective meetings monthly',
        note: 'Even with 5 results, your maximum monthly payment is ¥149,000 (¥163,900 incl. tax). Zero results means ¥0.',
        zero1: 'Setup Fee',
        zero2: 'Monthly Fee',
        zero3: 'Research, Lists & Delivery',
        terms: 'No minimum contract term, no cancellation fee. No costs beyond the performance fee — ever.',
        foot: 'The value of a single closed deal is many times this cost. With zero risk, pay only after you’ve seen the meeting.',
        enterprise: 'Need more than 5 meetings a month, or custom requirements? Ask us for a tailored quote.',
        launchNote: '※Launch pricing — rates may be revised in the future. Existing clients will always be notified in advance.'
      },
      flow: {
        eyebrow: 'HOW IT WORKS',
        h2: 'How It Works',
        legendCustomer: 'Actions by You',
        legendCompany: 'Actions by Us',
        step1: { title: 'Share Your Target Profile', desc: 'Tell us your ideal customer criteria (about 15 minutes).', role: 'You' },
        step2: { title: 'Company List Generation', desc: 'We research our 5-million-company database and compile a list with match reasons.', role: 'Us' },
        step3: { title: 'Review the List', desc: 'Just remove any companies you’d rather skip — we prepare the email copy too.', role: 'You' },
        step4: { title: 'Email Delivery', desc: 'We send emails under your company’s name, in careful compliance with the law.', role: 'Us' },
        step5: { title: 'Direct Delivery of Effective Meetings', desc: 'Meeting-confirmed replies are delivered to you, with the original text, within 48 hours.', role: 'Us' },
        step6: { title: 'Monthly Settlement', desc: 'Pay only for results. Months with zero meetings are ¥0.', role: 'You' },
        foot: 'We prepare both the list and the copy — all you need to do is <strong>review it</strong>. We only send to lists you’ve confirmed, in compliance with Japan’s Act on Specified Electronic Mail.'
      },
      contact: {
        eyebrow: 'CONTACT',
        h2: 'Feel Free to Reach Out<br>First',
        lead: 'All you need to prepare is your target customer profile (about 15 minutes).<br>Leave everything else to us.',
        phoneSub: 'Consult by Phone',
        emailSub: 'Consult by Email'
      },
      form: {
        labelCompany: 'Company Name',
        labelName: 'Your Name',
        labelEmail: 'Email Address',
        labelMessage: 'Message (optional)',
        placeholderCompany: 'e.g. Acme Corporation',
        placeholderName: 'e.g. Taro Yamada',
        placeholderEmail: 'e.g. taro@example.co.jp',
        placeholderMessage: 'e.g. I would like to reach IT companies in Tokyo with 100+ employees',
        errorCompany: 'Please enter your company name.',
        errorName: 'Please enter your name.',
        errorEmail: 'Please enter your email address.',
        submit: 'Request Free Consultation',
        note: 'Our team will contact you within 1 business day.',
        successTitle: 'Your Message Has Been Sent',
        successBody: 'Thank you for reaching out.<br>Our team will contact you within 1 business day.'
      },
      footer: {
        meta: 'Operator: Sparticle株式会社 | Service site: <a href="https://s.gbase.ai">s.gbase.ai</a>',
        compliance: 'Compliant with Japan’s Act on Specified Electronic Mail | Unsubscribe requests processed immediately<br>Contact: <a href="mailto:sales@gbase.ai">sales@gbase.ai</a> / <a href="tel:0335272828">03-3527-2828</a>',
        langLabel: 'Language',
        langGroupLabel: 'Language switch'
      },
      logo: { alt: 'GBase Connect logo' }
    }
  };

  function getByPath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  var SUPPORTED = ['ja', 'zh', 'en'];
  var STORAGE_KEY = 'gbc-lang';

  function detectInitialLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) { /* localStorage may be unavailable (privacy mode) -- fall through */ }
    return 'ja';
  }

  function applyLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = 'ja';
    var dict = DICT[lang];
    document.documentElement.setAttribute('lang', lang);
    if (dict.meta && dict.meta.title) document.title = dict.meta.title;
    if (dict.meta && dict.meta.description) {
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', dict.meta.description);
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = getByPath(dict, el.getAttribute('data-i18n'));
      if (value !== undefined) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var value = getByPath(dict, el.getAttribute('data-i18n-html'));
      if (value !== undefined) el.innerHTML = value;
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length !== 2) return;
        var attr = parts[0].trim();
        var value = getByPath(dict, parts[1].trim());
        if (value !== undefined) el.setAttribute(attr, value);
      });
    });

    document.querySelectorAll('.lang-switch button').forEach(function (btn) {
      var isCurrent = btn.getAttribute('data-lang') === lang;
      btn.setAttribute('aria-current', isCurrent ? 'true' : 'false');
    });

    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }

    document.dispatchEvent(new CustomEvent('gbc:langchange', { detail: { lang: lang, dict: dict } }));
  }

  function initLangSwitcher() {
    document.querySelectorAll('.lang-switch button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang'));
      });
    });
  }

  global.GBC = global.GBC || {};
  global.GBC.i18n = {
    DICT: DICT,
    SUPPORTED: SUPPORTED,
    applyLang: applyLang,
    detectInitialLang: detectInitialLang,
    initLangSwitcher: initLangSwitcher,
    getByPath: getByPath
  };
})(window);
