import fs from 'fs';
const data = JSON.parse(fs.readFileSync('./src/data/audit_dpmptsp.json', 'utf8'));
console.log('\n=== LAPORAN AUDIT DPMPTSP SULUT ===');
console.table(data.filter(p => p.Label_Audit.includes('RISIKO')));
