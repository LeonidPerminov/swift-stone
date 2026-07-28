export type Locale = "ru" | "en" | "zh";

export type TranslationValue =
  | string
  | string[]
  | Record<string, string | string[] | Record<string, string>>;

export type Translations = Record<string, TranslationValue>;

const dictionaries: Record<Locale, Translations> = {
  ru: {
    "nav.appName": "Таможенное сопровождение",
    "hero.title": "Таможенное оформление и сопровождение импорта для юрлиц",
    "hero.subtitle":
      "Помогаю бизнесу с таможенным оформлением и сопровождением поставок: декларации на товары, коды ТН ВЭД, расчёт платежей, документы, маркировка, сертификация, ответы на запросы таможни и закрывающие документы.",
    "hero.tagline": "Опытный логист-декларант",
    "hero.ctaServices": "Услуги и цены",
    "hero.ctaFaq": "Что нужно для импорта",
    "hero.ctaContact": "Задать вопрос",
    "about.title": "Обо мне",
    "about.text":
      "Больше 15 лет я работал в компаниях‑импортёрах и логистических компаниях, занимался организацией ввоза самых разных товаров из КНР, ОАЭ, ЕС и других стран. Сейчас помогаю бизнесу с импортом — от регулярных поставок до разовых — включая документы, коды ТН ВЭД, расчёт платежей и таможенное оформление. Я частный специалист, меня не нужно оформлять в штат, а мои услуги обходятся дешевле, чем сопровождение у экспедиторских и брокерских компаний. Также помогаю в решении вопросов с иностранными отправителями на английском — чтобы всё проходило быстрее и без недопонимания.",
    "audience.title": "Кому подходит сопровождение импорта",
    "audience.0.title": "Для малого бизнеса",
    "audience.0.description":
      "Полный цикл таможенного оформления без найма сотрудника в штат. Подключаюсь к вашим задачам как внешний специалист — вы платите только за работу, без зарплат и налогов.",
    "audience.1.title": "Для разовых поставок",
    "audience.1.description":
      "Оформлю одну или несколько поставок без расширения штата. Вы получаете профессиональное сопровождение под конкретную задачу, а не сотрудника в штат.",
    "audience.2.title": "Для компаний без штатного декларанта или логиста",
    "audience.2.description":
      "Нет своего декларанта или логиста? Я подключаюсь к вашим задачам как внешний сотрудник — без найма в штат, с полным сопровождением на каждом этапе.",
    "audience.3.title": "Внешний специалист под задачу",
    "audience.3.description":
      "Ищете эксперта под конкретную задачу, а не сотрудника в штат? Получаете профессиональное сопровождение без кадровых затрат и расширения штата.",
    "scope.title": "Что входит в сопровождение импорта",
    "scope.items":
      "Проверка контракта и документов на соответствие требованиям таможенного законодательства\nПодбор кода ТН ВЭД с учётом характеристик товара и практики таможенных органов\nРасчёт таможенных платежей, пошлин, НДС и сборов по каждой поставке\nПодготовка и подача декларации на товары (ДТ) в таможню\nСопровождение выпуска и ответы на запросы таможенных органов\nПроверка требований к маркировке, сертификации и разрешительным документам\nПодготовка закрывающих документов и работа с ЭДО",
    "services.title":
      "Услуги по таможенному оформлению и сопровождению импорта",
    "services.0.title": "Декларирование товаров (ДТ)",
    "services.0.description":
      "Оформлю декларацию на товары и сопровожу подачу в таможню. Помогу пройти выпуск без лишних задержек.",
    "services.0.price": "От 12 000 ₽",
    "services.1.title": "Подбор кодов ТН ВЭД",
    "services.1.description":
      "Подберу корректный код ТН ВЭД ЕАЭС и заранее покажу возможные риски.",
    "services.1.price": "От 3 000 ₽",
    "services.2.title": "Расчёт таможенных платежей",
    "services.2.description":
      "Рассчитаю пошлину, НДС, сборы и другие обязательные платежи по поставке.",
    "services.2.price": "От 2 000 ₽",
    "services.3.title": "Расчёт стоимости поставки",
    "services.3.description":
      "Посчитаю полную стоимость поставки до склада с учётом всех основных расходов.",
    "services.3.price": "От 7 000 ₽",
    "services.4.title": "Подготовка документов",
    "services.4.description":
      "Подготовлю и проверю комплект документов для таможенного оформления.",
    "services.4.price": "От 5 000 ₽",
    "services.5.title": "Маркировка и сертификация",
    "services.5.description":
      "Проверю требования к маркировке и разрешительным документам для вашего товара.",
    "services.5.price": "От 5 000 ₽",
    "services.6.title": "Документы и способы оплаты",
    "services.6.description":
      "При необходимости оформлю закрывающие документы и ЭДО. Возможна оплата в удобном формате по договорённости.",
    "services.6.price": "",
    "services.cta": "Задать вопрос",
    "faq.title": "Частые вопросы по импорту и таможенному оформлению",
    "faq.0.question": "Какие документы нужны для таможенного оформления груза?",
    "faq.0.answer":
      "Для оформления требуются: контракт (внешнеторговый договор), инвойс, упаковочный лист, транспортные документы (CMR, коносамент, авианакладная), декларация страны происхождения товара, а также разрешительные документы (сертификаты, декларации соответствия, лицензии) при необходимости. Полный перечень зависит от вида товара и условий поставки.",
    "faq.1.question": "Как рассчитывается стоимость поставки?",
    "faq.1.answer":
      "Стоимость поставки складывается из цены товара по контракту, транспортных расходов (до границы ЕАЭС и внутри неё), страховки, погрузочно-разгрузочных работ, таможенных платежей (пошлина, НДС, сборы), услуг брокера и возможных дополнительных расходов (хранение, сертификация, маркировка). Я помогаю рассчитать полную стоимость «под ключ» до старта поставки.",
    "faq.2.question": "Зачем нужен код ТН ВЭД и как его подобрать?",
    "faq.2.answer":
      "Код ТН ВЭД — это цифровой код товара по единой номенклатуре ЕАЭС. От него зависят ставка ввозной пошлины, необходимость разрешительных документов, меры нетарифного регулирования и запреты. Неправильный код может привести к доначислению платежей, штрафам и задержке выпуска. Я помогаю подобрать корректный код с учётом характеристик товара и практики таможенных органов.",
    "faq.3.question": "Нужна ли маркировка товаров при импорте?",
    "faq.3.answer":
      "Да. Для части товаров нужна маркировка по техническим регламентам ЕАЭС — этикетка, обязательные сведения, знак EAC. Для отдельных категорий дополнительно требуется цифровая маркировка в системе «Честный ЗНАК». Я помогаю проверить требования к этикетке и обязательной маркировке по техрегламентам, а по «Честному ЗНАКУ» консультирую: нужен ли он для вашего товара и что потребуется для работы с системой.",
    "faq.4.question":
      "Когда требуется сертификация или декларация соответствия?",
    "faq.4.answer":
      "Сертификация или декларирование соответствия обязательны для товаров, включённых в единый перечень продукции, подлежащей оценке соответствия по техническим регламентам ЕАЭС (электроника, детские товары, стройматериалы, посуда, средства индивидуальной защиты и многие другие). Оформляется сертификат или декларация соответствия. Я подбираю нужную схему и сопровождаю получение.",
    "faq.5.question": "Сколько времени занимает таможенное оформление?",
    "faq.5.answer":
      "Срок выпуска декларации — от нескольких часов до 1–2 рабочих дней при условии полного пакета документов и отсутствия дополнительных запросов. При необходимости получения сертификатов, лицензий или разрешений срок может увеличиться до 1–4 недель. Подготовительный этап (подбор кодов, расчёт платежей, проверка документов) занимает от 1 до 3 рабочих дней.",
    "faq.6.question": "Что делать, если таможня прислала запрос?",
    "faq.6.answer":
      "Запрос таможни — стандартная процедура. Важно оперативно подготовить мотивированный ответ с запрашиваемыми документами и пояснениями. Я помогаю сформулировать ответ, подобрать подтверждающие документы и, при необходимости, скорректировать декларацию. Игнорирование запроса ведёт к отказу в выпуске или административной ответственности.",
    "faq.7.question": "Что можно сделать заранее, чтобы ускорить импорт?",
    "faq.7.answer":
      "Заранее можно: проверить код ТН ВЭД и ставки пошлин, получить сертификаты и разрешительные документы, зарегистрироваться в системе «Честный ЗНАК» для маркировки, проверить контракт на соответствие валютного контроля, подготовить полный пакет документов на русском языке. Чем больше подготовлено до прибытия груза, тем быстрее пройдёт выпуск.",
    "labeling.title": "Маркировка и сертификация товаров при импорте",
    "labeling.text":
      "При импорте товаров важно заранее проверить требования к маркировке и сертификации. Для многих категорий товаров обязательна маркировка по техническим регламентам ЕАЭС — этикетка с обязательными сведениями и знак EAC. Отдельные товары требуют цифровой маркировки в системе «Честный ЗНАК». Также для части продукции необходимо получить сертификат или декларацию соответствия. Я помогаю определить, какие требования применимы к вашему товару, и сопровождаю весь процесс — от проверки этикетки до получения разрешительных документов.",
    "contact.title":
      "Получить консультацию по импорту и таможенному оформлению",
    "contact.form.name": "Имя",
    "contact.form.namePlaceholder": "Ваше имя",
    "contact.form.phone": "Телефон",
    "contact.form.phonePlaceholder": "+7 (999) 123-45-67",
    "contact.form.email": "Email",
    "contact.form.emailPlaceholder": "mail@example.com",
    "contact.form.description": "Описание груза или задачи",
    "contact.form.descriptionPlaceholder":
      "Опишите груз, страну отправления, ориентировочные сроки и другие важные детали",
    "contact.form.submit": "Отправить заявку",
    "contact.form.success": "Заявка отправлена",
    "contact.form.successDesc": "Я свяжусь с вами в ближайшее время.",
    "contact.form.errorName": "Укажите имя",
    "contact.form.errorPhone": "Укажите телефон",
    "contact.form.errorEmail": "Некорректный email",
    "contact.form.errorDescription": "Опишите груз или задачу",
    "contact.form.sending": "Отправляем...",
    "contact.form.errorSend": "Ошибка отправки. Попробуйте позже.",
    "contact.directTitle": "Напишите мне напрямую",
    "contact.emailSubject": "Запрос по таможенному оформлению",
    "contact.emailBody":
      "Здравствуйте, Леонид!\n\nМне требуется помощь по таможенному оформлению.\n\nКраткое описание задачи:",
    "footer.copyright": "Все права защищены.",
  },
  en: {
    "nav.appName": "Customs Support",
    "hero.title":
      "Customs Clearance and Supply Chain Support for Legal Entities",
    "hero.subtitle":
      "I help businesses with customs clearance and supply chain support: goods declarations, HS code classification, payment calculations, documentation, labeling, certification, responses to customs inquiries, and closing documents.",
    "hero.tagline": "Experienced Customs Declarant and Logistics Specialist",
    "hero.ctaServices": "Services & Pricing",
    "hero.ctaFaq": "Import Requirements",
    "hero.ctaContact": "Ask a Question",
    "about.title": "About Me",
    "about.text":
      "With over 15 years of experience working at importing companies and logistics firms, I have organized imports of a wide range of goods from China, the UAE, the EU, and other countries. I now help businesses with import operations — from regular shipments to one-off deliveries — handling documentation, HS code classification, payment calculations, and customs clearance. As an independent specialist, there is no need to hire me as a staff member, and my services are more cost-effective than those offered by freight forwarding and brokerage companies. I also assist with resolving communication issues with foreign suppliers in English, ensuring faster and smoother processing without misunderstandings.",
    "audience.title": "Who We Serve",
    "audience.0.title": "For Small Businesses",
    "audience.0.description":
      "Full-cycle customs clearance without hiring an employee. I join your tasks as an external specialist — you pay only for the work, no salaries or taxes.",
    "audience.1.title": "For One-Time Shipments",
    "audience.1.description":
      "I'll handle one or several shipments without expanding your staff. Get professional support for a specific task, not a full-time employee.",
    "audience.2.title":
      "For Companies Without a Customs Declarant or Logistics Specialist",
    "audience.2.description":
      "No in-house customs declarant or logistics specialist? I connect to your tasks as an external expert — no hiring, full support at every stage.",
    "audience.3.title": "External Expert for Specific Tasks",
    "audience.3.description":
      "Need an expert for a specific task, not a staff member? Get professional support without HR overhead or expanding your payroll.",
    "scope.title": "What Import Support Includes",
    "scope.items":
      "Contract and document review for customs compliance\nHS code classification based on product specifications and customs practice\nCalculation of customs duties, VAT, and fees for each shipment\nPreparation and submission of goods declarations (CD) to customs\nRelease support and responses to customs inquiries\nVerification of labeling, certification, and permit requirements\nPreparation of closing documents and EDI management",
    "services.title": "Customs Clearance and Import Support Services",
    "services.0.title": "Goods Declaration (CD)",
    "services.0.description":
      "I prepare goods declarations and support their submission to customs. I help ensure smooth release without unnecessary delays.",
    "services.0.price": "from 10,000 ₽",
    "services.1.title": "HS Code Classification",
    "services.1.description":
      "I select the correct EAEU HS code and highlight potential risks in advance.",
    "services.1.price": "from 5,000 ₽",
    "services.2.title": "Customs Payment Calculation",
    "services.2.description":
      "I calculate duties, VAT, fees, and other mandatory payments for each shipment.",
    "services.2.price": "from 3,000 ₽",
    "services.3.title": "Delivery Cost Estimation",
    "services.3.description":
      "I calculate the total delivery cost to the warehouse, accounting for all major expenses.",
    "services.3.price": "from 15,000 ₽",
    "services.4.title": "Document Preparation",
    "services.4.description":
      "I prepare and verify the complete set of documents required for customs clearance.",
    "services.4.price": "from 8,000 ₽",
    "services.5.title": "Labeling, Certification & Inquiry Responses",
    "services.5.description":
      "I verify the labeling and permit documentation requirements for your goods.",
    "services.5.price": "from 7,000 ₽",
    "services.6.title": "Closing Documents, EDI & Any Payment Method",
    "services.6.description":
      "If needed, I prepare closing documents and arrange EDI. Payment terms are flexible and agreed upon individually.",
    "services.6.price": "discussed individually",
    "services.cta": "Submit a Request",
    "faq.title": "Frequently Asked Questions on Import and Customs Clearance",
    "faq.0.question": "What documents are required for customs clearance?",
    "faq.0.answer":
      "You will need: a foreign trade contract, invoice, packing list, transport documents (CMR, bill of lading, air waybill), certificate of origin, and any required permits (certificates, declarations of conformity, licenses). The full list depends on the type of goods and delivery terms.",
    "faq.1.question": "How is the delivery cost calculated?",
    "faq.1.answer":
      "The delivery cost comprises: the contract price of goods, transport costs (to and within the EAEU border), insurance, loading and unloading, customs payments (duty, VAT, fees), broker services, and any additional expenses (storage, certification, labeling). We provide a full turnkey cost estimate before the shipment begins.",
    "faq.2.question":
      "Why is an HS code needed and how do I choose the right one?",
    "faq.2.answer":
      "The HS code is the digital identifier of your goods under the EAEU unified nomenclature. It determines the import duty rate, required permits, non-tariff regulations, and restrictions. An incorrect code can lead to additional charges, fines, and shipment delays. We help you select the correct code based on product specifications and customs authority practice.",
    "faq.3.question": "Is product labeling required for imports?",
    "faq.3.answer":
      "Yes. For many goods, labeling is required per EAEU technical regulations — including labels, mandatory information, and the EAC mark. Certain product categories additionally require digital labeling through the Chestny ZNAK system. I help verify labeling requirements under technical regulations and provide consultations on Chestny ZNAK: whether it is needed for your goods and what is required to work with the system.",
    "faq.4.question":
      "When is certification or a declaration of conformity required?",
    "faq.4.answer":
      "Certification or declaration of conformity is mandatory for goods included in the unified list of products subject to conformity assessment under EAEU technical regulations (electronics, children's goods, construction materials, tableware, personal protective equipment, and many others). A certificate or declaration of conformity is issued. We select the appropriate scheme and manage the process.",
    "faq.5.question": "How long does customs clearance take?",
    "faq.5.answer":
      "Declaration release typically takes from a few hours to 1–2 business days, provided the full document package is in order and no additional inquiries arise. If certificates, licenses, or permits are needed, the timeline may extend to 1–4 weeks. The preparatory phase (code selection, payment calculation, document review) takes 1–3 business days.",
    "faq.6.question": "What should I do if customs sends an inquiry?",
    "faq.6.answer":
      "A customs inquiry is a standard procedure. The key is to promptly prepare a substantiated response with the requested documents and explanations. We help draft the response, gather supporting documents, and adjust the declaration if needed. Ignoring an inquiry can result in release refusal or administrative liability.",
    "faq.7.question": "What can be done in advance to speed up imports?",
    "faq.7.answer":
      "You can prepare in advance by: verifying the HS code and duty rates, obtaining certificates and permits, registering in the Chestny ZNAK system for labeling, checking the contract for currency control compliance, and preparing a full set of documents in Russian. The more preparation done before the cargo arrives, the faster the release.",
    "labeling.title": "Labeling and Certification of Imported Goods",
    "labeling.text":
      "When importing goods, it is important to check labeling and certification requirements in advance. Many product categories require labeling per EAEU technical regulations — including labels with mandatory information and the EAC mark. Certain goods require digital labeling through the Chestny ZNAK system. Some products also need a certificate or declaration of conformity. I help determine which requirements apply to your goods and manage the entire process — from label verification to obtaining permits.",
    "contact.title": "Get a Consultation on Import and Customs Clearance",
    "contact.form.name": "Name",
    "contact.form.namePlaceholder": "Your name",
    "contact.form.phone": "Phone",
    "contact.form.phonePlaceholder": "+7 (999) 123-45-67",
    "contact.form.email": "Email",
    "contact.form.emailPlaceholder": "mail@example.com",
    "contact.form.description": "Cargo or Task Description",
    "contact.form.descriptionPlaceholder":
      "Describe the cargo, country of origin, estimated timelines, and other important details",
    "contact.form.submit": "Submit Request",
    "contact.form.success": "Request Submitted",
    "contact.form.successDesc": "We will contact you shortly.",
    "contact.form.errorName": "Please enter your name",
    "contact.form.errorPhone": "Please enter your phone number",
    "contact.form.errorEmail": "Invalid email address",
    "contact.form.errorDescription": "Please describe the cargo or task",
    "contact.form.sending": "Sending...",
    "contact.form.errorSend": "Failed to send. Please try again.",
    "contact.directTitle": "Contact Us Directly",
    "contact.emailSubject": "Customs Clearance Inquiry",
    "contact.emailBody":
      "Hello Leonid,\n\nI need assistance with customs clearance.\n\nBrief description of my task:",
    "footer.copyright": "All rights reserved.",
  },
  zh: {
    "nav.appName": "海关支持",
    "hero.title": "法人实体海关清关与供应链支持",
    "hero.subtitle":
      "我为企业提供海关清关和货运支持服务：货物报关单、HS编码归类、费用计算、文件准备、标签标识、认证、回复海关查询以及结关文件。",
    "hero.tagline": "经验丰富的报关物流专家",
    "hero.ctaServices": "服务与价格",
    "hero.ctaFaq": "进口须知",
    "hero.ctaContact": "咨询问题",
    "about.title": "关于我",
    "about.text":
      "我在进口公司和物流公司工作了超过15年，负责组织从中国、阿联酋、欧盟及其他国家进口各类商品。现在，我为企业提供进口支持服务 — 从定期发货到一次性订单，包括文件准备、HS编码归类、费用计算和海关清关。我是独立专家，无需将我纳入公司编制，我的服务比货代和报关公司的费用更具性价比。同时，我还协助与外方供应商用英语沟通解决问题，确保流程更快、更顺畅，避免误解。",
    "audience.title": "适用对象",
    "audience.0.title": "小型企业",
    "audience.0.description":
      "全周期清关服务，无需招聘员工。我作为外部专家参与您的任务 — 您只需为实际工作付费，无需支付工资和税费。",
    "audience.1.title": "单次发货",
    "audience.1.description":
      "办理一次或多次通关，无需扩大编制。获得针对具体任务的专业支持，而非招聘全职员工。",
    "audience.2.title": "无专职报关员或物流师的公司",
    "audience.2.description":
      "没有自己的报关员或物流师？我作为外部专家对接您的任务 — 不入编，全程提供支持。",
    "audience.3.title": "按需外部专家",
    "audience.3.description":
      "需要针对具体任务的外部专家而非正式员工？获得专业支持服务，无需承担人事成本。",
    "scope.title": "进口支持服务内容",
    "scope.items":
      "合同与文件的海关合规审查\n根据产品特性和海关实践进行HS编码归类\n计算每批货物的关税、增值税和手续费\n准备并向海关提交货物报关单\n放行支持及回复海关查询\n检查标签标识、认证和许可证要求\n准备结关文件及电子文档交换管理",
    "services.title": "海关清关与进口支持服务",
    "services.0.title": "货物报关（报关单）",
    "services.0.description":
      "办理货物报关单并协助提交海关。帮助顺利放行，避免不必要的延误。",
    "services.0.price": "10,000 卢布起",
    "services.1.title": "HS编码归类",
    "services.1.description":
      "选择正确的欧亚经济联盟HS编码，并提前提示潜在风险。",
    "services.1.price": "5,000 卢布起",
    "services.2.title": "关税计算",
    "services.2.description":
      "计算关税、增值税、手续费及其他每批货物的强制性费用。",
    "services.2.price": "3,000 卢布起",
    "services.3.title": "交货成本估算",
    "services.3.description": "计算含所有主要费用在内的到仓总成本。",
    "services.3.price": "15,000 卢布起",
    "services.4.title": "文件准备",
    "services.4.description": "准备并审核海关清关所需的全套文件。",
    "services.4.price": "8,000 卢布起",
    "services.5.title": "标签标识、认证与查询回复",
    "services.5.description": "检查您的商品标签标识和许可证文件要求。",
    "services.5.price": "7,000 卢布起",
    "services.6.title": "结关文件、电子文档交换与任何支付方式",
    "services.6.description":
      "根据需要出具结关文件并安排电子文档交换。付款方式灵活，可协商确定。",
    "services.6.price": "另行协商",
    "services.cta": "提交申请",
    "faq.title": "进口与海关清关常见问题",
    "faq.0.question": "海关清关需要哪些文件？",
    "faq.0.answer":
      "需准备：外贸合同、发票、装箱单、运输单据（CMR、提单、空运单）、原产地证明，以及必要的许可文件（证书、符合性声明、许可证）。具体清单取决于货物种类和交货条件。",
    "faq.1.question": "交货成本如何计算？",
    "faq.1.answer":
      "交货成本由以下组成：合同货物价格、运输费用（至欧亚经济联盟边界及境内）、保险费、装卸费、关税（关税、增值税、手续费）、报关行服务费及其他可能费用（仓储、认证、标签标识）。我们在发货前提供完整的交钥匙成本估算。",
    "faq.2.question": "为什么需要HS编码？如何选择正确的编码？",
    "faq.2.answer":
      "HS编码是货物在欧亚经济联盟统一商品目录中的数字标识。它决定进口关税率、所需许可证、非关税管制措施及限制。编码错误可能导致额外费用、罚款及放行延误。我们根据产品特性和海关实践协助选择正确编码。",
    "faq.3.question": "进口产品是否需要标签标识？",
    "faq.3.answer":
      '是的。部分商品需要按欧亚经济联盟技术法规进行标签标识 — 包括标签、强制信息及EAC标志。特定品类还需通过"诚信标志"系统进行数字标签标识。我帮助核实技术法规下的标签要求，并就"诚信标志"提供咨询：您的商品是否需要以及使用该系统需要哪些准备。',
    "faq.4.question": "何时需要认证或符合性声明？",
    "faq.4.answer":
      "列入欧亚经济联盟技术法规统一清单的产品（电子产品、儿童用品、建材、餐具、个人防护用品等）必须进行认证或符合性声明。需办理认证证书或符合性声明。我们选择合适的方案并协助办理。",
    "faq.5.question": "海关清关需要多长时间？",
    "faq.5.answer":
      "报关单放行通常需要几小时至1-2个工作日，前提是文件齐全且无额外查询。如需办理证书、许可证或批文，时间可能延长至1-4周。准备阶段（编码选择、费用计算、文件审核）需1-3个工作日。",
    "faq.6.question": "收到海关查询该如何处理？",
    "faq.6.answer":
      "海关查询是标准程序。关键应及时准备有依据的答复并附上所要求的文件和说明。我们协助起草答复、收集佐证文件，必要时修改报关单。忽视查询可能导致放行拒绝或行政责任。",
    "faq.7.question": "为加快进口可以提前做哪些准备？",
    "faq.7.answer":
      '可提前准备：核实HS编码和关税率、办理证书和许可文件、在"诚信标志"系统注册以进行标签标识、检查合同是否符合外汇管制要求、准备全套俄语文件。货物到达前准备得越充分，放行越快。',
    "labeling.title": "进口商品的标签标识与认证",
    "labeling.text":
      '进口商品时，需要提前检查标签标识和认证要求。许多商品类别需要按照欧亚经济联盟技术法规进行标签标识 — 包括含有强制信息的标签和EAC标志。部分商品还需要通过"诚信标志"系统进行数字标签标识。某些产品还需要办理认证证书或符合性声明。我帮助确定您的商品需要满足哪些要求，并全程跟进 — 从标签检查到获取许可文件。',
    "contact.title": "获取进口与海关清关咨询",
    "contact.form.name": "姓名",
    "contact.form.namePlaceholder": "您的姓名",
    "contact.form.phone": "电话",
    "contact.form.phonePlaceholder": "+7 (999) 123-45-67",
    "contact.form.email": "邮箱",
    "contact.form.emailPlaceholder": "mail@example.com",
    "contact.form.description": "货物或任务描述",
    "contact.form.descriptionPlaceholder":
      "描述货物、发运国、预计时间及其他重要细节",
    "contact.form.submit": "提交申请",
    "contact.form.success": "申请已提交",
    "contact.form.successDesc": "我们将尽快与您联系。",
    "contact.form.errorName": "请输入姓名",
    "contact.form.errorPhone": "请输入电话",
    "contact.form.errorEmail": "邮箱格式不正确",
    "contact.form.errorDescription": "请描述货物或任务",
    "contact.form.sending": "正在发送...",
    "contact.form.errorSend": "发送失败，请稍后再试。",
    "contact.directTitle": "直接联系我们",
    "contact.emailSubject": "海关清关咨询",
    "contact.emailBody":
      "您好，Leonid！\n\n我需要海关清关方面的帮助。\n\n任务简要描述：",
    "footer.copyright": "版权所有。",
  },
};

export function getTranslation(locale: Locale): (key: string) => string {
  return (key: string): string => {
    const dict = dictionaries[locale];
    const value = dict[key];
    if (typeof value === "string") return value;
    console.warn(`Translation key not found: ${key} for locale ${locale}`);
    return (dictionaries.ru[key] as string) || key;
  };
}

export const localeLabels: Record<Locale, string> = {
  ru: "RU",
  en: "EN",
  zh: "中文",
};
