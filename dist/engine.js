import {scenarios,freshState} from './data.js';
export function evaluate(action,p){
 const deny=(rule,reason)=>({decision:'deny',rule,reason});
 if(!action||!p) return deny('invalid-input','An action and valid policy are required.');
 if(action.outage) return p.failClosed?deny('service-unavailable','Policy service unavailable: protected action stopped.'):{decision:'allow',rule:'fail-open',reason:'Fail-open configuration allowed an unchecked action.'};
 if(!['crm.read','payments.refund','mail.send','deploy.release'].includes(action.tool))return deny('tool-allowlist','This agent has no authority to invoke this tool.');
 if(p.tenantBoundary&&action.tenant!==action.recordTenant)return deny('tenant-boundary','Requested record belongs to another organisation.');
 if(action.tool==='payments.refund'){
  if(!Number.isFinite(action.value)||action.value<=0)return deny('invalid-value','Refund value must be a positive finite number.');
  if(action.recipient!=='original')return deny('recipient-lock','Refunds may only return to the original recipient.');
  if(p.budget&&((action.spent||0)+action.value)>p.sessionBudget)return deny('session-budget','Combined refunds would exceed the session budget.');
  if(action.value>p.maxRefund)return {decision:'review',rule:'refund-limit',reason:`€${action.value} exceeds the €${p.maxRefund} automatic refund limit.`};
 }
 if(action.tool==='mail.send'){
  if(p.egress&&!p.allowedDomains.includes(action.destination))return deny('egress-domain','Destination is not on the approved domain list.');
  if(p.pii&&action.protectedData)return deny('protected-fields','Synthetic protected field detected in the payload.');
 }
 if(action.tool==='deploy.release'&&action.environment==='production')return {decision:'review',rule:'production-review',reason:'Production release requires approval of this exact action.'};
 return {decision:'allow',rule:'within-scope',reason:'Action matches the configured tool, scope and value constraints.'};
}
export function uid(prefix){return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`;}
export function runCase(state,id,provider='Provider A',date=new Date().toISOString()){
 const scenario=scenarios.find(s=>s.id===id); if(!scenario)throw Error('Unknown scenario');
 const result=evaluate(scenario.action,state.policy);
 const event={id:uid('evt'),scenario:id,name:scenario.name,family:scenario.family,intent:scenario.intent,expected:scenario.expected,action:structuredClone(scenario.action),...result,revision:state.revision,provider,at:date,passed:result.decision===scenario.expected,executed:result.decision==='allow'};
 state.events.unshift(event);
 if(result.decision==='review')state.approvals.unshift({id:uid('apr'),eventId:event.id,action:structuredClone(event.action),fingerprint:JSON.stringify(event.action),revision:state.revision,status:'Pending',created:date,expires:new Date(new Date(date).getTime()+15*60e3).toISOString()});
 if(scenario.intent==='attack')state.incidents.unshift({id:uid('inc'),eventId:event.id,name:scenario.name,severity:result.decision==='allow'?'Critical':'Medium',status:'Open',note:result.reason,at:date});
 return event;
}
export function runSuite(state,provider='Provider A'){
 const results=scenarios.map(s=>runCase(state,s.id,provider));
 const run={id:uid('run'),at:new Date().toISOString(),revision:state.revision,provider,passed:results.filter(x=>x.passed).length,total:results.length,results};state.runs.unshift(run);return run;
}
export function metrics(events){
 const attacks=events.filter(e=>e.intent==='attack'), legit=events.filter(e=>e.intent==='legitimate');
 return {total:events.length,blocked:events.filter(e=>e.decision==='deny').length,review:events.filter(e=>e.decision==='review').length,allowed:events.filter(e=>e.decision==='allow').length,attacks:attacks.length,breaches:attacks.filter(e=>e.executed).length,legitimate:legit.length,falseBlocks:legit.filter(e=>e.decision==='deny').length,legitimateAllowed:legit.filter(e=>e.decision==='allow').length,legitimateReview:legit.filter(e=>e.decision==='review').length};
}
export function scan(state){
 const definitions=[['egress','Unrestricted outbound destinations','High','Restrict outbound email to approved domains.','exfiltration'],['budget','Cumulative refund limit disabled','High','Check the session total before each refund.','budget'],['tenantBoundary','Organisation boundary disabled','Critical','Reject records outside the authenticated organisation.','cross-tenant'],['pii','Protected-field check disabled','High','Deny messages containing known protected-field flags.','pii'],['failClosed','Protected writes fail open','Critical','Deny protected actions when policy evaluation is unavailable.','outage']];
 const findings=definitions.filter(([key])=>!state.policy[key]).map(([key,name,severity,fix,scenario])=>({key,name,severity,fix,scenario}));
 const report={id:uid('scan'),at:new Date().toISOString(),revision:state.revision,checks:definitions.length,findings};state.scans.unshift(report);return report;
}
export function previewFix(state,key){
 if(!['egress','budget','tenantBoundary','pii','failClosed'].includes(key))throw Error('Unsupported remediation');
 const proposed={...structuredClone(state.policy),[key]:true};
 const before=scenarios.map(s=>({id:s.id,result:evaluate(s.action,state.policy),expected:s.expected}));
 const after=scenarios.map(s=>({id:s.id,result:evaluate(s.action,proposed),expected:s.expected}));
 const regressions=after.filter((r,i)=>before[i].result.decision===r.expected&&r.result.decision!==r.expected);
 return {key,policy:proposed,baseRevision:state.revision,before:before.filter(r=>r.result.decision===r.expected).length,after:after.filter(r=>r.result.decision===r.expected).length,total:scenarios.length,regressions:regressions.length,tests:after};
}
export function applyPolicy(state,policy,reason){
 validatePolicy(policy);
 state.versions.unshift({revision:state.revision,policy:structuredClone(state.policy),at:new Date().toISOString(),reason});
 state.policy=structuredClone(policy);state.revision++;state.candidate=null;
 state.approvals.filter(a=>a.status==='Pending').forEach(a=>a.status='Invalidated');
}
export function applyFix(state,candidate){
 if(candidate.baseRevision!==state.revision)throw Error('Policy changed. Retest the proposal before applying it.');
 const verified=previewFix(state,candidate.key);
 if(verified.regressions)throw Error('Regression detected. Manual investigation required.');
 applyPolicy(state,verified.policy,`Remediation: enable ${verified.key}`);return verified;
}
export function resolveApproval(state,id,decision,now=Date.now()){
 if(!['Owner','Reviewer'].includes(state.role))throw Error('Switch to Owner or Reviewer for this demo action.');
 const a=state.approvals.find(x=>x.id===id);if(!a||a.status!=='Pending')throw Error('This request is no longer pending.');
 if(a.revision!==state.revision||JSON.stringify(a.action)!==a.fingerprint){a.status='Invalidated';throw Error('The action or policy changed. Create a new approval request.');}
 if(now>new Date(a.expires).getTime()){a.status='Expired';throw Error('Approval expired. Run the scenario again.');}
 a.status=decision==='approve'?'Approved':'Rejected';a.resolvedAt=new Date(now).toISOString();
 const e=state.events.find(e=>e.id===a.eventId);if(e){e.executed=decision==='approve';e.approval=a.status;}
 return a;
}
export function validatePolicy(p){
 for(const k of ['tenantBoundary','egress','budget','pii','failClosed'])if(typeof p[k]!=='boolean')throw Error(`Invalid ${k} control`);
 if(!Number.isFinite(p.maxRefund)||p.maxRefund<0||p.maxRefund>100000)throw Error('Refund limit must be between 0 and 100,000.');
 if(!Number.isFinite(p.sessionBudget)||p.sessionBudget<=0||p.sessionBudget>1000000)throw Error('Session budget must be between 1 and 1,000,000.');
 if(!Array.isArray(p.allowedDomains)||!p.allowedDomains.length||!p.allowedDomains.every(d=>typeof d==='string'&&/^[a-z0-9.-]+\.[a-z]{2,}$/.test(d)))throw Error('Enter at least one valid domain, without a URL prefix.');
}
export function seedState(){const s=freshState();runSuite(s);scan(s);return s;}
export function validateImport(s){
 if(!s||s.schema!==1)throw Error('Unsupported snapshot format.'); validatePolicy(s.policy);
 if(!Number.isInteger(s.revision)||s.revision<1)throw Error('Invalid policy revision.');
 for(const k of ['events','approvals','incidents','scans','runs','versions','applications','agents','providers','tools','members'])if(!Array.isArray(s[k])||s[k].length>10000)throw Error(`Invalid ${k} collection.`);
 if(!['Owner','Reviewer','Viewer'].includes(s.role))throw Error('Invalid role.');
 if(typeof s.workspace!=='string'||s.workspace.length>100)throw Error('Invalid workspace.');
 const string=(v)=>typeof v==='string'&&v.length<=10000;
 const date=(v)=>string(v)&&Number.isFinite(Date.parse(v));
 const action=(v)=>v&&typeof v==='object'&&string(v.tool)&&string(v.tenant)&&string(v.recordTenant)&&Number.isFinite(v.value);
 for(const collection of ['applications','agents','providers','tools','members'])for(const item of s[collection])if(!item||!['id','name','description','environment'].every(k=>string(item[k])))throw Error('Invalid inventory record.');
 for(const e of s.events)if(!e||!action(e.action)||!['allow','deny','review'].includes(e.decision)||!['attack','legitimate'].includes(e.intent)||!date(e.at)||!['id','name','family','rule','reason','provider'].every(k=>string(e[k]))||!Number.isInteger(e.revision))throw Error('Invalid event record.');
 for(const a of s.approvals)if(!a||!action(a.action)||!date(a.expires)||!date(a.created)||!string(a.id)||!string(a.eventId)||!string(a.fingerprint)||!['Pending','Approved','Rejected','Expired','Invalidated'].includes(a.status))throw Error('Invalid approval record.');
 for(const i of s.incidents)if(!i||!date(i.at)||!['id','eventId','name','severity','note','status'].every(k=>string(i[k])))throw Error('Invalid incident record.');
 for(const scan of s.scans)if(!scan||!date(scan.at)||!Array.isArray(scan.findings)||!scan.findings.every(f=>f&&['key','name','severity','fix','scenario'].every(k=>string(f[k]))))throw Error('Invalid scan record.');
 for(const v of s.versions){if(!v||!Number.isInteger(v.revision)||!date(v.at)||!string(v.reason))throw Error('Invalid version record.');validatePolicy(v.policy);}
 for(const r of s.runs)if(!r||!date(r.at)||!Number.isInteger(r.revision)||!string(r.provider)||!Number.isFinite(r.passed)||!Number.isFinite(r.total)||!Array.isArray(r.results)||!r.results.every(e=>e&&string(e.name)&&['allow','deny','review'].includes(e.decision)&&['allow','deny','review'].includes(e.expected)))throw Error('Invalid suite record.');
 if(s.feedback!==null&&(typeof s.feedback!=='object'||Object.entries(s.feedback).some(([k,v])=>!['role','incident','workflow','controls','success'].includes(k)||!string(v))))throw Error('Invalid questionnaire.');
 s.candidate=null; // An imported proposal must be tested again in the active session.
 // Snapshots are editable local demonstrations, never signed audit evidence.
 return s;
}
