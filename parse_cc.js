const d = require('c:/Users/NBI/AppData/Roaming/Code/User/workspaceStorage/cabdeb2b9f5fef36dee5d9b0f3fd8237/GitHub.copilot-chat/chat-session-resources/5038b065-b1dc-4a0e-9e2e-d1f297061571/toolu_bdrk_013JY2S3rQCtD99AygdA28pV__vscode-1783588332753/content.json');
const txnData = require('c:/Users/NBI/AppData/Roaming/Code/User/workspaceStorage/cabdeb2b9f5fef36dee5d9b0f3fd8237/GitHub.copilot-chat/chat-session-resources/5038b065-b1dc-4a0e-9e2e-d1f297061571/toolu_bdrk_016Lem1NSbL4R8s5StdzwKzW__vscode-1783329355370/content.json');
const txnMap = {};
txnData.content.forEach(function(t) { txnMap[t.id] = t.startPoint ? t.startPoint.name : null; });

function extractQuoted(s, field) {
  var idx = s.indexOf(field + "='");
  if (idx === -1) return null;
  var start = idx + field.length + 2;
  var end = s.indexOf("'", start);
  return end === -1 ? null : s.substring(start, end);
}
function extractNum(s, field) {
  var idx = s.indexOf(field + '=');
  if (idx === -1) return null;
  var start = idx + field.length + 1;
  var end = s.indexOf(' ', start);
  if (end === -1) end = s.indexOf('>', start);
  return s.substring(start, end);
}
function firstText(s) {
  var marker = "'text': '";
  var idx = s.indexOf(marker);
  if (idx === -1) return null;
  var start = idx + marker.length;
  var end = s.indexOf("'}", start);
  return end === -1 ? s.substring(start, start+150) : s.substring(start, Math.min(end, start+150));
}

console.log('=== TRANSACTIONS (top 10 by semantic relevance to Credit Card management) ===');
d.content.transactions.forEach(function(t, i) {
  var s = t.content;
  var id = extractQuoted(s, 'id');
  var type = extractQuoted(s, 'starting_element_type');
  var name = txnMap[id] || id;
  var nb = extractNum(s, 'nb_documents');
  var score = extractNum(s, 'sum_score');
  console.log((i+1) + '. ' + name + ' [' + type + '] | docs:' + nb + ' | score:' + (score ? parseFloat(score).toFixed(1) : '?'));
  var txt = firstText(s);
  if (txt) console.log('   top code snippet: ' + txt.replace(/\\n/g, ' ').substring(0, 120));
});

console.log('\n=== DATA GRAPHS (top 10) ===');
d.content.data_graphs.forEach(function(t, i) {
  var s = t.content;
  var id = extractQuoted(s, 'id');
  var type = extractQuoted(s, 'starting_element_type');
  var name = txnMap[id] || id;
  var nb = extractNum(s, 'nb_documents');
  var score = extractNum(s, 'sum_score');
  console.log((i+1) + '. ' + name + ' [' + type + '] | docs:' + nb + ' | score:' + (score ? parseFloat(score).toFixed(1) : '?'));
});

console.log('\n=== SERVICES (top 4) ===');
d.content.services.forEach(function(t, i) {
  var s = t.content;
  var id = extractQuoted(s, 'id');
  var type = extractQuoted(s, 'starting_element_type');
  var nb = extractNum(s, 'nb_documents');
  var score = extractNum(s, 'sum_score');
  console.log((i+1) + '. id:' + id + ' [' + type + '] | docs:' + nb + ' | score:' + (score ? parseFloat(score).toFixed(1) : '?'));
  var txt = firstText(s);
  if (txt) console.log('   top code snippet: ' + txt.replace(/\\n/g, ' ').substring(0, 120));
});
