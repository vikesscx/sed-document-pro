function createTimeElement(isoString) {
  const timeEl = document.createElement('time');
  timeEl.setAttribute('datetime', isoString);
  const dateObj = new Date(isoString);
  timeEl.textContent = dateObj.toLocaleDateString('ru-RU');
  return timeEl;
}

// НОВОЕ: Словарь-переводчик для статусов
const docStatusMap = {
  draft: { text: 'Черновик', className: 'badge--info' },
  on_approval: { text: 'На согласовании', className: 'badge--warning' },
  approved: { text: 'Согласован', className: 'badge--success' },
  rejected: { text: 'Отклонен', className: 'badge--error' }
};

export function renderDocumentRow(doc) {
  const tr = document.createElement('tr');

  const tdId = document.createElement('td');
  tdId.textContent = doc.id;

  const tdTitle = document.createElement('td');
  const strong = document.createElement('strong');
  strong.textContent = doc.title;
  const pDesc = document.createElement('p');
  pDesc.textContent = doc.description;
  tdTitle.append(strong, pDesc);

  const tdDir = document.createElement('td');
  tdDir.textContent = doc.direction === 'incoming' ? 'Входящий' : 'Исходящий';

  const tdDate = document.createElement('td');
  tdDate.append(createTimeElement(doc.createdAt));

  // НОВОЕ: Ячейка 5 — Цветной статус
  const tdStatus = document.createElement('td');
  const badge = document.createElement('span');
  const statusInfo = docStatusMap[doc.status];
  badge.className = `badge ${statusInfo.className}`;
  badge.textContent = statusInfo.text;
  tdStatus.append(badge);

  const tdDept = document.createElement('td');
  tdDept.textContent = doc.details.department;

  // Складываем все 6 ячеек строго в том порядке, как в шапке таблицы index.html!
  tr.append(tdId, tdTitle, tdDir, tdDate, tdStatus, tdDept);
  return tr;
}
// Функция для одной карточки согласования
export function renderApprovalCard(item) {
  const li = document.createElement('li');
  const article = document.createElement('article');
  article.className = 'card';

  const h3 = document.createElement('h3');
  h3.textContent = `${item.id}: ${item.title}`;

  const comment = document.createElement('p');
  comment.textContent = item.comment;

  const meta = document.createElement('p');
  meta.textContent = `Согласующий: ${item.approver} | Срок: `;
  meta.append(createTimeElement(item.deadline));

  article.append(h3, comment, meta);
  li.append(article);
  return li;
}

// Функция для одного сотрудника в правой панели
export function renderEmployeeItem(emp) {
  const li = document.createElement('li');
  li.className = 'employee-item';

  const name = document.createElement('strong');
  name.textContent = emp.fullName;

  const info = document.createElement('p');
  info.textContent = `${emp.position} (${emp.department})`;

  li.append(name, info);
  return li;
}
