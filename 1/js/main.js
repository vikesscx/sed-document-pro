import { documents, approvals, employees } from './data.js';
import { renderDocumentRow, renderApprovalCard, renderEmployeeItem } from './render.js';

const documentsTbody = document.getElementById('documents-tbody');
const approvalsList = document.getElementById('approvals-list');
const employeesList = document.getElementById('employees-list');

documents.forEach((doc) => {
  const row = renderDocumentRow(doc);
  documentsTbody.append(row);
});

approvals.forEach((item) => {
  const card = renderApprovalCard(item);
  approvalsList.append(card);
});

employees.forEach((emp) => {
  const person = renderEmployeeItem(emp);
  employeesList.append(person);
});
