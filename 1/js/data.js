export const documents = [
  {
    id: "DOC-001",
    title: "Договор поставки оборудования №45",
    description: "Поставка серверного оборудования для главного офиса",
    direction: "incoming",
    status: "on_approval",
    createdAt: "2026-12-10T09:30:00Z",
    author: "Иванов И.И.",
    details: 
    {
         department: "IT-отдел", 
         pages: 12, 
         tags: ["договор", "закупки", "срочно"] 
    }
  },
  {
    id: "DOC-002",
    title: "Приказ об утверждении графика отпусков",
    description: "Ежегодный график отпусков сотрудников на 2027 год",
    direction: "outgoing",
    status: "approved",
    createdAt: "2026-12-12T14:15:00Z",
    author: "Петрова М.С.",
    details: 
    { 
        department: "Отдел кадров", 
        pages: 4, 
        tags: ["приказ", "кадры"] 
    }
  },
  {
    id: "DOC-003",
    title: "Акт выполненных работ №118",
    description: "Услуги по техническому обслуживанию кондиционеров",
    direction: "incoming",
    status: "rejected",
    createdAt: "2026-12-14T11:00:00Z",
    author: "Сидоров К.П.",
    details: 
    { department: "АХО", 
        pages: 2, 
        tags: ["акт", "обслуживание"] 
    }
  },
  {
    id: "DOC-004",
    title: "Служебная записка о закупке канцтоваров",
    description: "Заявка на обеспечение офиса бумагой и расходниками на 1 квартал",
    direction: "outgoing",
    status: "approved",
    createdAt: "2026-12-15T10:15:00Z",
    author: "Попов С.М.",
    details: 
    { department: "АХО", 
        pages: 1, 
        tags: ["записка", "закупки"] 
    }
  },
  {
    id: "DOC-005",
    title: "Дополнительное соглашение №3 к договору аренды",
    description: "Продление срока аренды складского помещения на 2027 год",
    direction: "incoming",
    status: "on_approval",
    createdAt: "2026-12-16T16:40:00Z",
    author: "Морозов В.И.",
    details: 
    { department: "Юридический отдел", 
        pages: 5, 
        tags: ["договор", "аренда"] 
    }
  },
  {
    id: "DOC-006",
    title: "Счет-фактура №892 от ООО ТехноСнаб",
    description: "Оплата за поставку комплектующих для рабочих станций",
    direction: "incoming",
    status: "approved",
    createdAt: "2026-12-17T09:10:00Z",
    author: "Новикова Е.О.",
    details: 
    { department: "Бухгалтерия", 
        pages: 2, 
        tags: ["счет", "оплата"] 
    }
  },
  {
    id: "DOC-007",
    title: "Приказ о проведении инвентаризации",
    description: "Ежегодная проверка основных средств и материальных ценностей",
    direction: "outgoing",
    status: "approved",
    createdAt: "2026-12-18T11:30:00Z",
    author: "Смирнова А.В.",
    details: 
    { department: "Финансовый отдел", 
        pages: 3, 
        tags: ["приказ", "проверка"] 
    }
  },
  {
    id: "DOC-008",
    title: "Коммерческое предложение на разработку сайта",
    description: "Расчет стоимости создания корпоративного портала",
    direction: "incoming",
    status: "draft",
    createdAt: "2026-12-19T13:20:00Z",
    author: "Соколова О.Д.",
    details: 
    { 
        department: "Отдел маркетинга", 
        pages: 8, 
        tags: ["кп", "маркетинг"] 
    }
  },
  {
    id: "DOC-009",
    title: "Договор оказания юридических услуг №12",
    description: "Абонентское правовое сопровождение деятельности компании",
    direction: "outgoing",
    status: "on_approval",
    createdAt: "2026-12-20T15:00:00Z",
    author: "Морозов В.И.",
    details: 
    { 
        department: "Юридический отдел", 
        pages: 10, 
        tags: ["договор", "услуги"] 
    }
  },
  {
    id: "DOC-010",
    title: "Заявление на предоставление отгула",
    description: "Заявление сотрудника Волкова А.С. на 28 декабря",
    direction: "incoming",
    status: "approved",
    createdAt: "2026-12-21T08:50:00Z",
    author: "Волков А.С.",
    details:
     
    { 
        department: "Отдел кадров", 
        pages: 1, 
        tags: ["заявление", "кадры"] 
    }
  },
  {
    id: "DOC-011",
    title: "Товарная накладная №441",
    description: "Отгрузка готовой продукции региональному дилеру",
    direction: "outgoing",
    status: "approved",
    createdAt: "2026-12-22T12:05:00Z",
    author: "Зайцев М.Е.",
    details: 
    { department: "Отдел логистики", 
        pages: 3, 
        tags: ["накладная", "отгрузка"] 
    }
  },
  {
    id: "DOC-012",
    title: "Протокол совещания руководителей отделов",
    description: "Итоги работы за декабрь и постановка планов на январь",
    direction: "outgoing",
    status: "approved",
    createdAt: "2026-12-23T17:30:00Z",
    author: "Козлов Д.Н.",
    details: 
    { 
        department: "Администрация", 
        pages: 6, 
        tags: ["протокол", "планы"] 
    }
  },
  {
    id: "DOC-013",
    title: "Регламент информационной безопасности",
    description: "Новые правила работы с паролями и корпоративной почтой",
    direction: "outgoing",
    status: "on_approval",
    createdAt: "2026-12-24T10:00:00Z",
    author: "Лебедев А.В.",
    details: 
    { department: "IT-отдел", 
        pages: 15, 
        tags: ["регламент", "безопасность"] 
    }
  },
  {
    id: "DOC-014",
    title: "Акт сверки взаиморасчетов за 4 квартал",
    description: "Сверка платежей с поставщиком услуг связи",
    direction: "incoming",
    status: "draft",
    createdAt: "2026-12-25T14:45:00Z",
    author: "Кузнецова Н.А.",
    details: 
    { department: "Бухгалтерия", 
        pages: 2, 
        tags: ["акт", "сверка"] 
    }
  },
  {
    id: "DOC-015",
    title: "Доверенность на получение ТМЦ №77",
    description: "Доверенность на имя водителя-экспедитора Морозова В.И.",
    direction: "outgoing",
    status: "approved",
    createdAt: "2026-12-26T09:25:00Z",
    author: "Волков А.С.",
    details: 
    { department: "Отдел логистики", 
        pages: 1, 
        tags: ["доверенность", "логистика"] 
    }
  }
];
// ==========================================
// 2. СУЩНОСТЬ: ЛИСТЫ СОГЛАСОВАНИЯ (15 записей)
// ==========================================
export const approvals = [
  {
    id: "APP-001",
    documentId: "DOC-001",
    title: "Согласование бюджета по договору №45",
    comment: "Проверить соответствие сметы годовому лимиту",
    status: "pending",
    deadline: "2026-12-30T18:00:00Z",
    approver: "Смирнова А.В.",
    history: [{ step: 1, action: "Создан лист согласования", date: "2026-12-10T10:00:00Z" }]
  },
  {
    id: "APP-002",
    documentId: "DOC-002",
    title: "Визирование графика отпусков",
    comment: "Замечаний нет, согласовано с руководителями",
    status: "signed",
    deadline: "2026-12-15T17:00:00Z",
    approver: "Козлов Д.Н.",
    history: [{ step: 1, action: "Подписано ЭЦП", date: "2026-12-13T09:20:00Z" }]
  },
  {
    id: "APP-003",
    documentId: "DOC-003",
    title: "Проверка акта выполненных работ №118",
    comment: "Не приложен скан с печатью подрядчика, вернуть",
    status: "returned",
    deadline: "2026-12-16T18:00:00Z",
    approver: "Новикова Е.О.",
    history: [{ step: 1, action: "Возвращено на доработку", date: "2026-12-15T11:10:00Z" }]
  },
  {
    id: "APP-004",
    documentId: "DOC-004",
    title: "Утверждение сметы на канцтовары",
    comment: "Согласовать в рамках текущего бюджета АХО",
    status: "signed",
    deadline: "2026-12-18T18:00:00Z",
    approver: "Смирнова А.В.",
    history: [{ step: 1, action: "Подписано ЭЦП", date: "2026-12-16T14:00:00Z" }]
  },
  {
    id: "APP-005",
    documentId: "DOC-005",
    title: "Правовая экспертиза доп. соглашения",
    comment: "Проверить пункт об индексации арендной платы",
    status: "pending",
    deadline: "2026-12-29T18:00:00Z",
    approver: "Морозов В.И.",
    history: [{ step: 1, action: "Передано юристу", date: "2026-12-17T09:30:00Z" }]
  },
  {
    id: "APP-006",
    documentId: "DOC-006",
    title: "Оплата счета №892",
    comment: "Передать в оплату после подтверждения от IT",
    status: "signed",
    deadline: "2026-12-19T15:00:00Z",
    approver: "Новикова Е.О.",
    history: [{ step: 1, action: "Одобрено к оплате", date: "2026-12-18T16:20:00Z" }]
  },
  {
    id: "APP-007",
    documentId: "DOC-007",
    title: "Подписание приказа об инвентаризации",
    comment: "Утвердить состав инвентаризационной комиссии",
    status: "signed",
    deadline: "2026-12-21T12:00:00Z",
    approver: "Козлов Д.Н.",
    history: [{ step: 1, action: "Подписано ЭЦП", date: "2026-12-19T10:05:00Z" }]
  },
  {
    id: "APP-008",
    documentId: "DOC-008",
    title: "Оценка КП по разработке портала",
    comment: "Сравнить цены с другими подрядчиками",
    status: "pending",
    deadline: "2026-12-30T18:00:00Z",
    approver: "Смирнова А.В.",
    history: [{ step: 1, action: "На рассмотрении", date: "2026-12-20T11:00:00Z" }]
  },
  {
    id: "APP-009",
    documentId: "DOC-009",
    title: "Согласование договора с юристами",
    comment: "Сумма соответствует утвержденному бюджету",
    status: "pending",
    deadline: "2026-12-29T17:00:00Z",
    approver: "Козлов Д.Н.",
    history: [{ step: 1, action: "Ожидает подписи директора", date: "2026-12-21T15:40:00Z" }]
  },
  {
    id: "APP-010",
    documentId: "DOC-010",
    title: "Визирование заявления на отгул",
    comment: "Руководитель отдела не возражает",
    status: "signed",
    deadline: "2026-12-22T18:00:00Z",
    approver: "Петрова М.С.",
    history: [{ step: 1, action: "Согласовано кадрами", date: "2026-12-21T12:30:00Z" }]
  },
  {
    id: "APP-011",
    documentId: "DOC-011",
    title: "Подтверждение отгрузки по накладной №441",
    comment: "Товар передан перевозчику в полном объеме",
    status: "signed",
    deadline: "2026-12-23T14:00:00Z",
    approver: "Волков А.С.",
    history: [{ step: 1, action: "Подтверждено складом", date: "2026-12-22T17:15:00Z" }]
  },
  {
    id: "APP-012",
    documentId: "DOC-012",
    title: "Ознакомление с протоколом совещания",
    comment: "Всем руководителям принять задачи в работу",
    status: "signed",
    deadline: "2026-12-25T18:00:00Z",
    approver: "Козлов Д.Н.",
    history: [{ step: 1, action: "Разослано отделам", date: "2026-12-24T09:00:00Z" }]
  },
  {
    id: "APP-013",
    documentId: "DOC-013",
    title: "Утверждение регламента ИБ",
    comment: "Требуется доработка раздела про удаленный доступ",
    status: "returned",
    deadline: "2026-12-30T18:00:00Z",
    approver: "Иванов И.И.",
    history: [{ step: 1, action: "Возвращено автору", date: "2026-12-25T13:50:00Z" }]
  },
  {
    id: "APP-014",
    documentId: "DOC-014",
    title: "Подписание акта сверки",
    comment: "Расхождений по расчетам не выявлено",
    status: "pending",
    deadline: "2026-12-29T16:00:00Z",
    approver: "Новикова Е.О.",
    history: [{ step: 1, action: "Проверка бухгалтерией", date: "2026-12-26T10:20:00Z" }]
  },
  {
    id: "APP-015",
    documentId: "DOC-015",
    title: "Выдача доверенности №77",
    comment: "Оформить на срок до 31 декабря",
    status: "signed",
    deadline: "2026-12-26T13:00:00Z",
    approver: "Новикова Е.О.",
    history: [{ step: 1, action: "Выписана и подписана", date: "2026-12-26T11:45:00Z" }]
  }
];

// ==========================================
// 3. СУЩНОСТЬ: СОТРУДНИКИ СЭД (15 записей)
// ==========================================
export const employees = [
  {
    id: "EMP-001",
    fullName: "Смирнова Анна Викторовна",
    position: "Финансовый директор",
    department: "Финансовый отдел",
    status: "active",
    hiredAt: "2021-03-15T09:00:00Z",
    email: "a.smirnova@docpro.ru",
    permissions: ["read", "create", "approve", "sign"]
  },
  {
    id: "EMP-002",
    fullName: "Иванов Игорь Иванович",
    position: "Ведущий системный администратор",
    department: "IT-отдел",
    status: "active",
    hiredAt: "2023-07-01T09:00:00Z",
    email: "i.ivanov@docpro.ru",
    permissions: ["read", "create", "approve"]
  },
  {
    id: "EMP-003",
    fullName: "Петрова Мария Сергеевна",
    position: "Руководитель отдела кадров",
    department: "Отдел кадров",
    status: "active",
    hiredAt: "2020-05-12T09:00:00Z",
    email: "m.petrova@docpro.ru",
    permissions: ["read", "create", "approve"]
  },
  {
    id: "EMP-004",
    fullName: "Сидоров Константин Павлович",
    position: "Начальник АХО",
    department: "АХО",
    status: "vacation",
    hiredAt: "2022-01-10T09:00:00Z",
    email: "k.sidorov@docpro.ru",
    permissions: ["read", "create"]
  },
  {
    id: "EMP-005",
    fullName: "Козлов Дмитрий Николаевич",
    position: "Генеральный директор",
    department: "Администрация",
    status: "active",
    hiredAt: "2019-02-01T09:00:00Z",
    email: "d.kozlov@docpro.ru",
    permissions: ["read", "create", "approve", "sign"]
  },
  {
    id: "EMP-006",
    fullName: "Новикова Елена Олеговна",
    position: "Главный бухгалтер",
    department: "Бухгалтерия",
    status: "active",
    hiredAt: "2020-09-14T09:00:00Z",
    email: "e.novikova@docpro.ru",
    permissions: ["read", "create", "approve", "sign"]
  },
  {
    id: "EMP-007",
    fullName: "Морозов Виктор Иванович",
    position: "Ведущий юрисконсульт",
    department: "Юридический отдел",
    status: "active",
    hiredAt: "2021-11-22T09:00:00Z",
    email: "v.morozov@docpro.ru",
    permissions: ["read", "approve"]
  },
  {
    id: "EMP-008",
    fullName: "Волков Алексей Сергеевич",
    position: "Менеджер по логистике",
    department: "Отдел логистики",
    status: "active",
    hiredAt: "2023-04-03T09:00:00Z",
    email: "a.volkov@docpro.ru",
    permissions: ["read", "create"]
  },
  {
    id: "EMP-009",
    fullName: "Соколова Ольга Дмитриевна",
    position: "Специалист по маркетингу",
    department: "Отдел маркетинга",
    status: "active",
    hiredAt: "2024-02-19T09:00:00Z",
    email: "o.sokolova@docpro.ru",
    permissions: ["read", "create"]
  },
  {
    id: "EMP-010",
    fullName: "Лебедев Артем Викторович",
    position: "Инженер информационной безопасности",
    department: "IT-отдел",
    status: "active",
    hiredAt: "2022-08-08T09:00:00Z",
    email: "a.lebedev@docpro.ru",
    permissions: ["read", "create", "approve"]
  },
  {
    id: "EMP-011",
    fullName: "Кузнецова Наталья Андреевна",
    position: "Бухгалтер по первичке",
    department: "Бухгалтерия",
    status: "vacation",
    hiredAt: "2023-10-16T09:00:00Z",
    email: "n.kuznetsova@docpro.ru",
    permissions: ["read", "create"]
  },
  {
    id: "EMP-012",
    fullName: "Попов Сергей Михайлович",
    position: "Специалист по закупкам",
    department: "АХО",
    status: "active",
    hiredAt: "2021-06-30T09:00:00Z",
    email: "s.popov@docpro.ru",
    permissions: ["read", "create"]
  },
  {
    id: "EMP-013",
    fullName: "Васильева Татьяна Игоревна",
    position: "Инспектор по кадрам",
    department: "Отдел кадров",
    status: "blocked",
    hiredAt: "2024-05-13T09:00:00Z",
    email: "t.vasilieva@docpro.ru",
    permissions: ["read"]
  },
  {
    id: "EMP-014",
    fullName: "Зайцев Максим Евгеньевич",
    position: "Координатор доставки",
    department: "Отдел логистики",
    status: "active",
    hiredAt: "2022-12-05T09:00:00Z",
    email: "m.zaytsev@docpro.ru",
    permissions: ["read", "create"]
  },
  {
    id: "EMP-015",
    fullName: "Федорова Юлия Александровна",
    position: "Делопроизводитель",
    department: "Администрация",
    status: "active",
    hiredAt: "2025-01-15T09:00:00Z",
    email: "y.fedorova@docpro.ru",
    permissions: ["read", "create"]
  }
];
