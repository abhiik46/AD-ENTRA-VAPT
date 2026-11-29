const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('docs/ad-graph.html', 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(script);
const read = name => JSON.parse(script.match(new RegExp('const '+name+'=(\\[[^\\n]*\\]);'))[1]);
const nodes = read('nodes'), edges = read('edges'), groups = read('groups');
const ids = new Set(nodes.map(n=>n.id));
assert.equal(ids.size,nodes.length,'unique node IDs');
const relationships = new Set();
for (const e of edges) {
  assert(ids.has(e.a)&&ids.has(e.b),'valid endpoints');
  assert(e.a!==e.b,'no self loops');
  const key=[e.a,e.b].sort().join('|');
  assert(!relationships.has(key),'no duplicate relationships');
  relationships.add(key);
}
for (const n of nodes) {
  for (const k of ['definition','risk','evidence','detect','control','exercise','ref','guide']) assert(n[k],n.id+' missing '+k);
  assert(fs.existsSync(n.guide),n.guide+' missing');
  assert(groups.includes(n.group),'known category');
  assert((n.contextRefs||[]).length>=1,'additional reading required');
  for(const k of ['title','body','example','question','answer']) assert(n.deep?.[k],n.id+' missing technical article '+k);
  assert.equal(n.deep.flow.length,3,n.id+' concept diagram');
  assert(n.deep.refs.length>=2,n.id+' topic references');
}
const layout = new Function('nodes','edges','groups',script.slice(script.indexOf('function forceLayout'),script.indexOf('function draw()'))+';return forceLayout(nodes)');
for(const [label,items] of [['All',nodes],...groups.map(g=>[g,nodes.filter(n=>n.group===g)])]) {
  const {out,W,H}=layout(items,edges,groups);
  for(let i=0;i<items.length;i++){
    const a=out.get(items[i].id);
    assert(a&&a.every(Number.isFinite),label+' finite coordinates');
    assert(a[0]>=90&&a[0]<=W-90&&a[1]>=31&&a[1]<=H-31,label+' node within bounds');
    for(let j=i+1;j<items.length;j++){
      const b=out.get(items[j].id);
      assert(Math.abs(a[0]-b[0])>=184||Math.abs(a[1]-b[1])>=66,label+' overlap: '+items[i].id+' / '+items[j].id);
    }
  }
  console.log(label+': '+items.length+' nodes, no overlapping boxes');
}
console.log('Graph data, internal guide links, JavaScript syntax and default layouts passed. Browser interaction and external links are not tested by this script.');
