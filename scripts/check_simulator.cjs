const fs=require('node:fs');
const html=fs.readFileSync('docs/simulator.html','utf8');
const js=html.split('<script>')[1].split('</script>')[0];
new Function(js);
const cases=JSON.parse(js.split('const cases=')[1].split(';\n')[0]);
const core=js.split('/* CORE START */')[1].split('/* CORE END */')[0];
const result=new Function('cases',core+';return [runChecks(cases,makeEngine(cases)),modelChecks()]')(cases);
console.log('Simulator checks passed:',JSON.stringify(result));
