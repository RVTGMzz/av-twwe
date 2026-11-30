'use strict';
const {spawnSync}=require('node:child_process');
const suites=['test.cjs','test-living.cjs','test-management.cjs','test-chronicle.cjs','test-social.cjs','test-polish.cjs','test-ui.cjs','test-qa.cjs','test-field.cjs','test-kin.cjs','test-river.cjs','test-padpire.cjs','test-wild-combat.cjs','test-expedition.cjs','test-gear.cjs','test-family.cjs','test-chroma.cjs'];
for(const file of suites){console.log('\n--- '+file+' ---');const r=spawnSync(process.execPath,[file],{cwd:__dirname,stdio:'inherit'});if(r.error||r.status!==0){console.error('FAIL',file,r.error?.message??r.status);process.exit(1);}}
console.log('\nALL 17 SUITES PASS (automated, not device playtest)');