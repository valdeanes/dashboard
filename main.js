import { renderHeader } from './components/Header.js';
import { renderTable } from './components/Table.js';
import { renderTotalizer } from './components/Totalizer.js';

const app = document.getElementById('app');

app.appendChild(renderHeader());
app.appendChild(renderTotalizer());
app.appendChild(renderTable());
