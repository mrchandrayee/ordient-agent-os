import React,{useMemo,useState} from 'react';
import{createRoot}from'react-dom/client';
import{Activity,ArrowLeft,ArrowRight,ArrowUpRight,Bell,Blocks,BrainCircuit,Check,CheckCircle2,ChevronDown,ChevronRight,Command,Database,FileText,ChartNoAxesCombined,GitBranch,Globe2,Headset,Layers3,LayoutDashboard,Moon,Network,Pause,Play,Search,Settings,ShieldCheck,ShoppingBag,Sparkles,Sun,Target,Users,Wallet,Workflow}from'lucide-react';
import'./style.css';

const departments=[
  {name:'Orchestrator',color:'#d7ff57',icon:BrainCircuit,roles:['Route tasks','Track time limits','Resolve conflicts','Raise exceptions','Monitor all agents','KPI Monitor','Decision Analyst','Weekly Goals Setter']},
  {name:'Sales',color:'#62d6b0',icon:Target,roles:['Reply to enquiries','Qualify leads','Assign leads','Follow up prospects','Draft sales notes','ICP Definition','Lead Finder','Lead Scorer','List Builder','Lead Research','Contact Enrichment','First Email Drafter','Call Booker','Deal Tracker','CRM Keeper','Objection Handler']},
  {name:'Marketing',color:'#c49bff',icon:Sparkles,roles:['Build prospect lists','Draft campaigns','Report by source','Segment audiences','Track lead sources','Trend Scout','Campaign Planner','Social Post Writer','Video Editor','Content Scheduler','Newsletter Writer','SEO Writer','Keyword Researcher','Ad Creative Tester','Brand Voice Guardian','Influencer Scout']},
  {name:'Quotation',color:'#f5c76e',icon:FileText,roles:['Estimate from package rates','Re-price on change','Version control quotes','Draft revised estimates','Send for approval','Package Rate Lookup','Scope Change Analyst','Quote Version Manager','BOQ Drafter','Rate Card Agent','Margin Checker','Client Quote Sender']},
  {name:'Design',color:'#77baff',icon:Layers3,roles:['Track drawings','Manage versions','Coordinate sign-offs','Send reminders','Update design tasks','Drawing Register','Revision Tracker','Sign-off Coordinator','CAD File Manager','Design Brief Agent','Consultant Coordinator','Approval Chaser']},
  {name:'Purchase',color:'#f49b7d',icon:ShoppingBag,roles:['Check stock levels','Compare vendor rates','Track delivery','Raise purchase orders','Monitor supplier status','Vendor Finder','Rate Comparator','PO Drafter','Delivery Tracker','Supplier Relationship','Stock Alert','Invoice Matcher','Returns Handler','Purchase Reporter']},
  {name:'Site',color:'#75d5d1',icon:Globe2,roles:['Daily reports from voice notes','Milestone tracking','Delay alerts','Material requests','Coordinate site teams','Voice Note Transcriber','Progress Photo Logger','Labour Attendance','Equipment Tracker','Safety Incident Log','Weather Delay Monitor','Subcontractor Tracker','Site Diary Agent','Site Reporter']},
  {name:'Quality & Safety',color:'#9eafff',icon:ShieldCheck,roles:['Stage checklists','Manage rework lists','Safety audits','Compliance checks','Quality sign-offs','Snag List Manager','Rework Tracker','Safety Incident Reporter','Handover Checklist','Quality Reporter']},
  {name:'Accounts',color:'#f5c76e',icon:Wallet,roles:['Prepare invoices','Match payments','Send reminders','Draft vendor payments','Reconcile accounts','AI CFO','Invoice Sender','Payment Chaser','Bookkeeper','Expense Sorter','Tax Prep Assistant','Cash Forecast Agent','Budget Tracker','Financial Risk Monitor']},
  {name:'Customer Care',color:'#77baff',icon:Headset,roles:['Progress updates','Collect approvals','Handle change requests','Draft customer replies','Escalate complaints','Inbox Triage','Support Reply Writer','AI Chat Agent','FAQ Builder','Review Responder','Escalation Manager','Sentiment Monitor','Customer Onboarding','Retention Agent','Customer Success Reporter','Change Request Tracker']},
  {name:'HR',color:'#c49bff',icon:Users,roles:['Attendance tracking','Joining checklists','Answer staff questions','Compile HR reports','Leave management','Onboarding Agent','Policy Answer Agent','Payroll Prep','Staff Allocation','Training Tracker','Exit Checklist','HR Reporter']},
  {name:'Knowledge',color:'#75d5d1',icon:Database,roles:['Answer from SOPs','Rate card lookups','Contract reference','Document search','Unanswered question review','SOP Curator','Rate Card Keeper','Knowledge Reporter']},
  {name:'Management',color:'#d7ff57',icon:ChartNoAxesCombined,roles:['Morning report','On-demand answers','Performance summaries','Risk escalation','Director briefings','AI COO','AI CTO','AI Chief of Staff','Strategy Planner','KPI Monitor','Decision Analyst','Weekly Goals Setter']}
];

const agentDetail={
  'Orchestrator':{skills:['Route tasks','Track time limits','Resolve conflicts','Raise exceptions'],zohoTools:['Projects: read tasks','Projects: update tasks','CRM: read deals'],doesAlone:['Routing','Reminders','Escalation'],needsApproval:'Conflicts between departments (Operations head)',handsOverTo:'All agents, Management'},
  'Sales':{skills:['Reply to enquiries','Qualify leads','Assign leads','Follow up prospects'],zohoTools:['CRM: create leads','CRM: update leads','CRM: create tasks'],doesAlone:['Replies','Qualification','Reminders'],needsApproval:'Quotation or discount (Head of Sales)',handsOverTo:'Quotation, Orchestrator'},
  'Marketing':{skills:['Build prospect lists','Draft campaigns','Report by source','Segment audiences'],zohoTools:['CRM: read leads','Campaigns: create draft'],doesAlone:['List building','Reporting'],needsApproval:'Sending a campaign, budget (Head of Marketing)',handsOverTo:'Sales'},
  'Quotation':{skills:['Estimate from package rates','Re-price on change','Version control quotes','Draft revised estimates'],zohoTools:['CRM: read deal','CRM: create quote'],doesAlone:['Draft estimate'],needsApproval:'Final price (Head of Sales)',handsOverTo:'Sales, Customer Care'},
  'Design':{skills:['Track drawings','Manage versions','Coordinate sign-offs','Send reminders'],zohoTools:['Projects: update tasks','WorkDrive: read files'],doesAlone:['Tracking','Reminders'],needsApproval:'Drawing release (Design head)',handsOverTo:'Customer Care, Quotation, Purchase, Site'},
  'Purchase':{skills:['Check stock levels','Compare vendor rates','Track delivery','Raise purchase orders'],zohoTools:['Inventory: read stock','Books: create purchase order'],doesAlone:['Rate comparison','Delivery tracking'],needsApproval:'Vendor and order (Purchase head)',handsOverTo:'Site, Accounts'},
  'Site':{skills:['Daily reports from voice notes','Milestone tracking','Delay alerts','Material requests'],zohoTools:['Projects: update tasks','Projects: update milestones'],doesAlone:['Reports','Alerts'],needsApproval:'Material request, milestone sign-off (Project manager)',handsOverTo:'Purchase, Quality & Safety, Accounts, Customer Care'},
  'Quality & Safety':{skills:['Stage checklists','Manage rework lists','Safety audits','Compliance checks'],zohoTools:['Projects: update checklist'],doesAlone:['Sending checklists'],needsApproval:'Pass or rework (Quality engineer)',handsOverTo:'Site, Accounts'},
  'Accounts':{skills:['Prepare invoices','Match payments','Send reminders','Draft vendor payments'],zohoTools:['Books: create invoice','Books: read payments'],doesAlone:['Drafts','Matching','Reminders'],needsApproval:'Invoice, vendor payment (Accounts head)',handsOverTo:'Customer Care, Orchestrator'},
  'Customer Care':{skills:['Progress updates','Collect approvals','Handle change requests','Draft customer replies'],zohoTools:['CRM: read contact','CRM: read deal','Desk: create ticket'],doesAlone:['Routine answers','Update drafts'],needsApproval:'Price, dates, complaints (CR executive)',handsOverTo:'Design, Orchestrator, Sales'},
  'HR':{skills:['Attendance tracking','Joining checklists','Answer staff questions','Compile HR reports'],zohoTools:['People: read attendance','People: read leave'],doesAlone:['Compiling','Answering policy questions'],needsApproval:'Leave, hiring, allocation (HR head)',handsOverTo:'Site'},
  'Knowledge':{skills:['Answer from SOPs','Rate card lookups','Contract reference','Document search'],zohoTools:['WorkDrive: search files','WorkDrive: read files'],doesAlone:['All answers'],needsApproval:'None; Admin reviews unanswered questions',handsOverTo:'Any agent'},
  'Management':{skills:['Morning report','On-demand answers','Performance summaries','Risk escalation'],zohoTools:['Analytics: read reports','CRM: read','Books: read'],doesAlone:['Report','Answers'],needsApproval:'Decisions on raised items (Director)',handsOverTo:'Orchestrator'}
};

const scenarioSteps=[
  {from:'Customer Care',to:'Design',fromColor:'#77baff',toColor:'#77baff',event:'Design change request received',detail:'Customer: Reddy · Extra room on 2nd floor',action:'Customer Care agent forwards request to Design agent',pause:false},
  {from:'Design',to:'Quotation',fromColor:'#77baff',toColor:'#f5c76e',event:'Revised drawing prepared',detail:'220 sq ft added · Drawing v3 attached',action:'Design agent sends revised scope to Quotation agent',pause:false},
  {from:'Quotation',to:'Customer Care',fromColor:'#f5c76e',toColor:'#77baff',event:'Revised estimate ready: +₹2,10,000',detail:'⏸ Waiting for Head of Sales approval',action:'Quotation agent sends to Customer Care; pauses for Head of Sales',pause:true},
  {from:'Orchestrator',to:'Purchase, Site, Accounts',fromColor:'#d7ff57',toColor:'#f49b7d',event:'Change approved. Updating all departments.',detail:'Purchase: order updated · Site: schedule updated · Accounts: payment plan updated',action:'Orchestrator broadcasts to 3 agents simultaneously',pause:false},
  {from:'Orchestrator',to:'Management',fromColor:'#d7ff57',toColor:'#d7ff57',event:'Change summary sent to Director',detail:'Design change +220 sq ft · Cost delta ₹2,10,000 · All departments updated',action:'Management agent prepares morning report entry',pause:false}
];

const auditLog=[
  {time:'09:14',agent:'Accounts',color:'#f5c76e',action:'Drafted invoice #INV-2024-087',zohoRecord:'Books: create invoice',approvedBy:'Auto'},
  {time:'09:11',agent:'Site',color:'#75d5d1',action:'Filed daily report for Hebbal site',zohoRecord:'Projects: update task',approvedBy:'Auto'},
  {time:'09:08',agent:'Customer Care',color:'#77baff',action:'Sent progress update to Reddy',zohoRecord:'CRM: read contact',approvedBy:'Auto'},
  {time:'09:05',agent:'Quotation',color:'#f5c76e',action:'Created quote v3: +₹2,10,000',zohoRecord:'CRM: create quote',approvedBy:'Auto'},
  {time:'09:02',agent:'Sales',color:'#62d6b0',action:'Qualified lead: Hebbal G+2',zohoRecord:'CRM: create lead',approvedBy:'Auto'},
  {time:'08:58',agent:'Orchestrator',color:'#d7ff57',action:'Routed design change to 4 agents',zohoRecord:'Internal',approvedBy:'Auto'},
  {time:'08:54',agent:'Accounts',color:'#f5c76e',action:'Invoice reminder sent',zohoRecord:'Books: read payments',approvedBy:'Auto'},
  {time:'08:51',agent:'Purchase',color:'#f49b7d',action:'Raised PO: 100 bags cement',zohoRecord:'Books: create PO',approvedBy:'Approved by Purchase head'},
  {time:'08:47',agent:'Design',color:'#77baff',action:'Drawing v3 released',zohoRecord:'WorkDrive: read file',approvedBy:'Approved by Design head'},
  {time:'08:43',agent:'Management',color:'#d7ff57',action:'Morning report prepared',zohoRecord:'Analytics: read',approvedBy:'Auto'}
];

const allAgents=departments.flatMap((d)=>d.roles.map((name,i)=>({
  id:`${d.name.toLowerCase().replace(/[^a-z]+/g,'-')}-${i+1}`,
  name,
  department:d.name,
  color:d.color,
  icon:d.icon,
  description:`${name} is part of the ${d.name} department. This agent handles a focused workflow, produces structured outputs, and escalates decisions that need human approval.`,
  status:i%9===0?'Needs review':i%7===0?'Running':'Ready',
  runs:128+((i*47)%870),
  success:92+(i%8)
})));

const totalAgents=allAgents.length;

const seedTasks=[
  {agent:'Sales',dept:'Sales',title:'Qualify lead: 30×40 plot, Hebbal, G+2',detail:'Source: WhatsApp enquiry · Assigned to SR team',state:'Running',time:'Now'},
  {agent:'Quotation',dept:'Quotation',title:'Revised estimate: extra room, 2nd floor',detail:'Design change · 220 sq ft added · v3',state:'Needs review',time:'3m'},
  {agent:'Site',dept:'Site',title:'Material request: 100 bags cement, Hebbal site',detail:'Stage 3 · Approval pending from Project manager',state:'Needs review',time:'7m'},
  {agent:'Accounts',dept:'Accounts',title:'Stage 3 invoice reminder: 5 days overdue',detail:'Client: Sharma residence · ₹4,20,000',state:'Running',time:'11m'},
  {agent:'Customer Care',dept:'Customer Care',title:'Design change acknowledgement sent',detail:'Customer: Reddy · Extra room confirmed',state:'Completed',time:'18m'}
];

function App(){
 const [dark,setDark]=useState(true);
 React.useEffect(()=>{document.documentElement.classList.toggle('light',!dark);},[dark]);
 const [page,setPage]=useState('Overview'),[dept,setDept]=useState('All'),[query,setQuery]=useState(''),[agent,setAgent]=useState(null),[tasks,setTasks]=useState(seedTasks),[running,setRunning]=useState(true),[toast,setToast]=useState(''),[done,setDone]=useState([]),[scenarioStep,setScenarioStep]=useState(0),[scenarioPlaying,setScenarioPlaying]=useState(false);
 React.useEffect(()=>{
   if(!scenarioPlaying)return;
   if(scenarioStep>=scenarioSteps.length-1){setScenarioPlaying(false);return;}
   if(scenarioSteps[scenarioStep].pause){setScenarioPlaying(false);return;}
   const t=setTimeout(()=>setScenarioStep(s=>s+1),1500);
   return()=>clearTimeout(t);
 },[scenarioPlaying,scenarioStep]);
 const notify=s=>{setToast(s);setTimeout(()=>setToast(''),2600)};
 const visibleAgents=useMemo(()=>{
  const filtered=allAgents.filter(a=>(dept==='All'||a.department===dept)&&(`${a.name} ${a.department}`).toLowerCase().includes(query.toLowerCase()));
  return filtered;
 },[dept,query]);
 const shownDepartments=departments.filter(d=>dept==='All'||d.name===dept);
 const goAgent=a=>{setAgent(a);setPage('Agent detail')};
 const runAgent=a=>{setTasks([{agent:a.name,dept:a.department,title:`${a.name} started a new run`,detail:'Manual execution · Demo workspace',state:'Running',time:'Now'},...tasks]);setAgent(null);notify(`${a.name} queued in demo mode`)};
 const approve=i=>{setDone([...done,i]);notify('Approval recorded in local demo state')};
 const AgentCard=({a})=><button className="agent-card" onClick={()=>goAgent(a)}><span className="agent-mark" style={{'--c':a.color}}><a.icon size={15}/></span><span className="agent-main"><b>{a.name}</b><small>{a.department}</small></span><span className={'state-dot '+a.status.toLowerCase().replace(' ','-')}></span><ChevronRight size={15}/></button>;
 return <div className="shell">
  <aside className="sidebar"><div className="logo"><div className="logo-icon"><Command size={20}/></div><div><b>ORDIENT<span> OS</span></b><small>AGENT OS · MULTI-AGENT</small></div></div>
   <div className="workspace"><div className="workspace-avatar">O</div><div><b>Ordient</b><small>Construction · Agent OS</small></div><ChevronDown size={15}/></div>
   <div className="nav-caption">CONTROL ROOM</div>{[['Overview',LayoutDashboard],['Agent network',Network],['All agents',Users],['Workflows',Workflow],['Activity & tasks',Activity],['Approvals',ShieldCheck],['Agent scenario',Play],['Stack',Layers3],['Audit log',GitBranch]].map(([n,I])=><button key={n} className={'nav '+(page===n?'active':'')} onClick={()=>{setPage(n);setAgent(null);setDept('All')}}><I size={17}/>{n}{n==='Approvals'&&<i>3</i>}</button>)}
   <div className="nav-caption gap">DEPARTMENTS</div>{departments.slice(1,8).map(d=><button key={d.name} className={'nav deptnav '+(dept===d.name?'active':'')} onClick={()=>{setDept(d.name);setPage('All agents');setAgent(null)}}><span style={{background:d.color}}></span>{d.name}</button>)}
   <div className="sidebar-foot"><div className="online"></div><div><b>Demo environment online</b><small>Local simulation · No APIs connected</small></div></div>
  </aside>
  <main className="main">
   <header><div className="breadcrumb">Ordient workspace <ChevronRight size={14}/><b>{agent?'Agent detail':page}</b></div><div className="head-actions"><span className="system-state"><i/> DEMO MODE · NOT CONNECTED</span><button className="head-icon" title={dark?'Switch to light mode':'Switch to dark mode'} onClick={()=>setDark(d=>!d)}>{dark?<Sun size={16}/>:<Moon size={16}/>}</button><button className="head-icon" onClick={()=>notify('No new notifications')}><Bell size={17}/></button><div className="profile">O</div></div></header>
   {page==='Overview'&&!agent&&<><section className="hero"><div className="hero-copy"><div className="eyebrow"><span/> MULTI-AGENT CONTROL PLANE · ZOHO</div><h1>Ordient.<br/><em>Built on agents.</em></h1><p>One control plane for Sales, Site, Design, Accounts and every other department. Agents work autonomously. Zoho stays in sync. You stay in control.</p><div className="hero-actions"><button className="primary" onClick={()=>{setPage('All agents');setDept('All')}}>Explore agents <ArrowUpRight size={16}/></button><button className="secondary" onClick={()=>setPage('Agent network')}>View agent map <Network size={15}/></button></div></div><div className="hero-visual"><div className="ring ring1"></div><div className="ring ring2"></div><div className="ring ring3"></div><div className="brain"><BrainCircuit size={35}/><b>THE BRAIN</b><small>AI ORCHESTRATOR</small></div>{departments.slice(1,7).map((d,i)=><div key={d.name} className={'sat s'+i} style={{'--c':d.color}}><d.icon size={16}/></div>)}</div></section>
   <section className="metrics"><div><span>AGENT CATALOGUE</span><b>{totalAgents}</b><i>Specialist agents</i></div><div><span>DEPARTMENTS</span><b>13</b><i>12 operational · 1 orchestrator</i></div><div><span>ACTIVE RUNS</span><b>{tasks.filter(t=>t.state==='Running').length+12}</b><i>Simulated in this demo</i></div><div><span>NEEDS YOUR REVIEW</span><b>03</b><i>Human approval queue</i></div></section>
   <section className="catalogue-head"><div><div className="eyebrow">ORDIENT AGENT MAP</div><h2>Specialist agents for construction</h2><p>{totalAgents} specialist agents. One orchestrator. All connected through Zoho MCP.</p></div></section>
   <div className="dept-overview">{departments.map((d)=><button key={d.name} className="dept-tile" onClick={()=>{setDept(d.name);setPage('All agents')}} style={{'--c':d.color}}><span className="dept-tile-icon"><d.icon size={18}/></span><span><b>{d.name}</b><small>{d.roles.length} specialists in catalogue</small></span><ChevronRight size={15}/></button>)}</div>
   <section className="network-preview"><div className="section-title"><div><div className="eyebrow">LIVE TOPOLOGY</div><h2>How the agents connect</h2><p>Departments route tasks through the central orchestration layer.</p></div><button className="text-button" onClick={()=>setPage('Agent network')}>Open full map <ArrowUpRight size={15}/></button></div><div className="topology"><div className="topo-lines"></div><div className="topo-core"><BrainCircuit size={22}/><b>ORCHESTRATOR</b><small>ROUTER · APPROVALS</small></div><div className="topo-nodes">{departments.slice(1,9).map((d)=><button key={d.name} onClick={()=>{setDept(d.name);setPage('All agents')}} style={{'--c':d.color}}><d.icon size={17}/><b>{d.name}</b><small>{d.roles.length} agents</small></button>)}</div></div></section>
   <section className="bottom-grid"><div className="panel"><div className="panel-head"><div><div className="eyebrow">RECENT EXECUTION</div><h3>Company activity</h3></div><button onClick={()=>setPage('Activity & tasks')}>View log <ArrowRight size={14}/></button></div>{tasks.slice(0,4).map((t,i)=><div key={i} className="activity-row"><div className="activity-icon"><Activity size={15}/></div><div><b>{t.title}</b><small>{t.agent} · {t.detail}</small></div><span className={'pill '+t.state.toLowerCase().replace(' ','-')}>{t.state}</span></div>)}</div><div className="panel approvals-panel"><div className="panel-head"><div><div className="eyebrow">HUMAN IN THE LOOP</div><h3>Review queue</h3></div><span className="count">03</span></div>{[['Stage 3 invoice: Sharma residence','Accounts','₹4,20,000 · Confirm before sending — Accounts head'],['Material request: 100 bags cement','Site','Hebbal site · Stage 3 — Project manager'],['Revised quotation v3','Quotation','220 sq ft added · ₹2,10,000 delta — Head of Sales']].map((x,i)=><div key={i} className="review-row"><div><b>{x[0]}</b><small>{x[1]} · {x[2]}</small></div><button onClick={()=>approve(i)}>{done.includes(i)?<Check size={14}/>:<CheckCircle2 size={14}/>} {done.includes(i)?'Approved':'Review'}</button></div>)}</div></section></>}
   {page==='Agent network'&&!agent&&<section className="page-content"><div className="page-title"><div className="eyebrow">VISUAL EXPLORER</div><h1>Agent network</h1><p>Explore how specialist departments connect to the central AI orchestrator.</p></div><div className="network-large"><div className="network-center"><BrainCircuit size={34}/><b>ORCHESTRATOR</b><small>ROUTER · APPROVALS</small></div><div className="network-spokes">{departments.map(d=><button key={d.name} style={{'--c':d.color}} onClick={()=>{setDept(d.name);setPage('All agents')}}><d.icon size={19}/><b>{d.name}</b><small>{d.roles.length} agents</small><span>Explore team <ArrowUpRight size={12}/></span></button>)}</div></div></section>}
   {page==='All agents'&&!agent&&<section className="page-content"><div className="page-title"><div className="eyebrow">AGENT DIRECTORY</div><h1>{dept==='All'?'All specialist agents':dept+' team'}</h1><p>Open any agent to inspect its role, functions, tools, inputs, outputs and workflow.</p></div><div className="filters"><div className="search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search agent or department..."/></div><select value={dept} onChange={e=>setDept(e.target.value)}><option>All</option>{departments.map(d=><option key={d.name}>{d.name}</option>)}</select><span>{visibleAgents.length} agents shown</span></div>{shownDepartments.map(d=><div key={d.name} className="agent-group"><div className="group-title"><span style={{background:d.color}}></span><b>{d.name}</b><small>{d.roles.length} agents</small></div><div className="agent-list">{visibleAgents.filter(a=>a.department===d.name).map(a=><AgentCard key={a.id} a={a}/>)}</div></div>)}</section>}
   {page==='Agent detail'&&agent&&(()=>{
     const hasDetail=!!agentDetail[agent.department];
     if(!hasDetail)console.warn(`agentDetail: no entry for department "${agent.department}"`);
     const d=agentDetail[agent.department]||{};
     return <section className="page-content"><button className="back" onClick={()=>{setPage('All agents');setAgent(null)}}><ArrowLeft size={15}/> Back to agent directory</button><div className="detail-hero"><div className="detail-icon" style={{'--c':agent.color}}><agent.icon size={27}/></div><div><div className="eyebrow">{agent.department.toUpperCase()} · SPECIALIST AGENT</div><h1>{agent.name}</h1><p>{agent.description}</p><div className="detail-badges"><span className="badge-live"><i/> {agent.status}</span><span>DEMO AGENT</span><span>{agent.runs.toLocaleString()} sample runs</span></div></div><button className="primary run-agent" onClick={()=>runAgent(agent)}><Play size={15}/> Run agent</button></div><div className="detail-stats"><div><span>SUCCESS RATE</span><b>{agent.success}%</b></div><div><span>SAMPLE RUNS</span><b>{agent.runs.toLocaleString()}</b></div><div><span>DEPARTMENT</span><b>{agent.department}</b></div><div><span>STATUS</span><b>{agent.status}</b></div></div>
     {!hasDetail
       ?<div className="panel" style={{padding:'20px',textAlign:'center',color:'#778174',fontSize:10,marginTop:16}}>Agent detail not yet configured for <b>{agent.department}</b>. Check back after the next update.</div>
       :<div className="detail-grid"><div className="detail-card"><div className="eyebrow">01 · SKILLS</div><h3>What this agent does</h3><ul style={{paddingLeft:16,margin:'10px 0'}}>{(d.skills||[]).map((s,i)=><li key={i} style={{padding:'4px 0',color:'#bac4b5',fontSize:9,lineHeight:1.5}}>{s}</li>)}</ul></div><div className="detail-card"><div className="eyebrow">02 · ZOHO MCP TOOLS</div><h3>Connected Zoho apps</h3>{(d.zohoTools||[]).map((x,i)=>{const parts=x.split(': ');return <div key={i} className="data-chip"><Database size={13}/>{parts[0]} · {parts[1]||''}</div>})}</div><div className="detail-card"><div className="eyebrow">03 · DOES ALONE</div><h3>Autonomous actions</h3><ul style={{paddingLeft:16,margin:'10px 0'}}>{(d.doesAlone||[]).map((s,i)=><li key={i} style={{padding:'4px 0',color:'#bac4b5',fontSize:9,lineHeight:1.5}}>{s}</li>)}</ul></div><div className="detail-card"><div className="eyebrow">04 · NEEDS APPROVAL</div><h3>Human gate</h3><p style={{fontSize:10,color:'#929c8e',lineHeight:1.7,margin:0}}>{d.needsApproval||'—'}</p></div><div className="detail-card"><div className="eyebrow">05 · HANDS OVER TO</div><h3>Downstream agents</h3><p style={{fontSize:10,color:'#929c8e',lineHeight:1.7,margin:0}}>{d.handsOverTo||'—'}</p></div><div className="detail-card"><div className="eyebrow">06 · SAFETY & CONTROL</div><h3>Execution boundaries</h3><div className="safety"><ShieldCheck size={17}/><span><b>Human approval gate</b><small>External, financial or irreversible actions should require review before execution.</small></span></div><div className="safety"><Activity size={17}/><span><b>Audit trail</b><small>Record inputs, outputs, run status and errors for traceability.</small></span></div></div></div>}
     </section>;
   })()}
   {page==='Workflows'&&!agent&&<section className="page-content"><div className="page-title"><div className="eyebrow">AUTOMATION DESIGN</div><h1>Workflows</h1><p>Sample cross-department workflows for construction projects.</p></div><div className="workflow-grid">{[['Lead-to-quote','Sales → Quotation → Customer Care','Qualify a construction enquiry, generate a package-based estimate, and send for client approval.'],['Design-to-site','Design → Purchase → Site','Release approved drawings, raise purchase orders, and update site schedule.'],['Site-to-invoice','Site → Accounts → Customer Care','Log stage completion, prepare invoice, and notify the client.'],['Change management','Customer Care → Design → Quotation','Receive a change request, revise drawings and cost, and get approval before proceeding.'],['Morning briefing','All departments → Management','Collect daily summaries, flag delays and approvals, and prepare a director briefing.'],['Vendor onboarding','Purchase → HR → Accounts','Onboard a new supplier with compliance checks, rate agreement, and payment terms.']].map((w,i)=><div key={i} className="workflow-card"><span>0{i+1}</span><h3>{w[0]}</h3><b>{w[1]}</b><p>{w[2]}</p><button onClick={()=>notify('Workflow preview opened in demo mode')}>View workflow <ArrowUpRight size={13}/></button></div>)}</div></section>}
   {(page==='Activity & tasks'||page==='Approvals')&&!agent&&<section className="page-content"><div className="page-title"><div className="eyebrow">OPERATIONS LOG</div><h1>{page==='Approvals'?'Human approval queue':'Activity & tasks'}</h1><p>Sample task events generated inside this local demo.</p></div><div className="panel task-panel">{tasks.map((t,i)=><div key={i} className="activity-row"><div className="activity-icon"><Activity size={15}/></div><div><b>{t.title}</b><small>{t.agent} · {t.dept} · {t.detail}</small></div><span className={'pill '+t.state.toLowerCase().replace(' ','-')}>{t.state}</span></div>)}</div></section>}
   {page==='Agent scenario'&&!agent&&<section className="page-content">
  <div className="page-title">
    <div className="eyebrow">AGENT SCENARIO</div>
    <h1>Design Change — Step by Step</h1>
    <p>One event travels across five agents. Each handover is explicit.</p>
  </div>
  <div style={{display:'flex',alignItems:'center',gap:10,margin:'18px 0',flexWrap:'wrap'}}>
    <button className="primary" onClick={()=>{
      if(scenarioStep>=scenarioSteps.length-1){setScenarioStep(0);setScenarioPlaying(false);}
      else setScenarioPlaying(p=>!p);
    }}>
      {scenarioPlaying?<Pause size={15}/>:<Play size={15}/>}
      {scenarioPlaying?'Pause':'Play scenario'}
    </button>
    <button className="secondary" onClick={()=>{setScenarioStep(0);setScenarioPlaying(false);}}>Reset</button>
    {!scenarioPlaying&&scenarioStep<scenarioSteps.length-1&&(
      scenarioSteps[scenarioStep].pause
        ?<button className="primary" style={{background:'#f3c56e',color:'#1a1200',border:'none'}} onClick={()=>setScenarioStep(s=>Math.min(s+1,scenarioSteps.length-1))}>Approve &amp; continue <ArrowRight size={14}/></button>
        :<button className="secondary" onClick={()=>setScenarioStep(s=>Math.min(s+1,scenarioSteps.length-1))}>Next step <ArrowRight size={14}/></button>
    )}
    <span style={{fontFamily:'DM Mono',fontSize:9,color:'#889383',marginLeft:'auto'}}>Step {Math.min(scenarioStep+1,scenarioSteps.length)} of {scenarioSteps.length}</span>
  </div>
  <div style={{display:'flex',flexDirection:'column',gap:10}}>
    {scenarioSteps.map((s,i)=>{
      const isDone=i<scenarioStep;
      const current=i===scenarioStep;
      const future=i>scenarioStep;
      return <div key={i} style={{padding:'14px 16px',borderRadius:9,border:`1px solid ${current?'#d7ff57':isDone?'#2a3429':'#1e2820'}`,background:current?'#1a2415':isDone?'#131913':'#0e140f',opacity:future?0.4:1,transition:'all 0.3s'}}>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:8,flexWrap:'wrap'}}>
          <span style={{fontFamily:'DM Mono',fontSize:8,color:'#d7ff57',minWidth:20}}>0{i+1}</span>
          <span style={{display:'inline-flex',alignItems:'center',gap:5,fontSize:9,fontWeight:700}}>
            <span style={{width:8,height:8,borderRadius:'50%',background:s.fromColor,display:'inline-block'}}/>{s.from}
          </span>
          <ArrowRight size={13} style={{color:'#667064'}}/>
          <span style={{display:'inline-flex',alignItems:'center',gap:5,fontSize:9,fontWeight:700}}>
            <span style={{width:8,height:8,borderRadius:'50%',background:s.toColor,display:'inline-block'}}/>{s.to}
          </span>
          {s.pause&&<span style={{marginLeft:'auto',fontFamily:'DM Mono',fontSize:7,background:'#f3c56e18',color:'#f3c56e',border:'1px solid #66502c',borderRadius:4,padding:'2px 6px'}}>APPROVAL GATE · Manual approval required</span>}
        </div>
        <div style={{fontSize:11,fontWeight:700,marginBottom:4,color:current?'#edf0e9':'#b8c5b4'}}>{s.event}</div>
        <div style={{fontSize:9,color:'#929c8e',marginBottom:6}}>{s.detail}</div>
        <div style={{fontSize:8,fontFamily:'DM Mono',color:'#667064'}}>{s.action}</div>
      </div>;
    })}
  </div>
</section>}
   {page==='Stack'&&!agent&&<section className="page-content">
  <div className="page-title">
    <div className="eyebrow">ARCHITECTURE</div>
    <h1>The Ordient Agent Stack</h1>
    <p>How channels, agents, Zoho MCP and the control layer fit together.</p>
  </div>
  <div style={{display:'flex',flexDirection:'column',gap:0,marginTop:20,maxWidth:720}}>
    {[
      {label:'CHANNELS',content:<div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{['WhatsApp','Web form','Email'].map(c=><span key={c} style={{background:'#1a2518',border:'1px solid #354132',borderRadius:5,padding:'5px 10px',fontSize:9,fontFamily:'DM Mono',color:'#c6cec1'}}>{c}</span>)}</div>},
      {label:'ORCHESTRATOR',content:<span style={{fontSize:10,color:'#b8c5b4'}}>The Brain · Routes tasks · Manages approvals · Audit log</span>},
      {label:'AGENTS (13 — Orchestrator + 12 departments)',content:<div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:7}}>{departments.slice(1).map(d=><div key={d.name} style={{padding:'9px 10px',background:'#131913',border:`1px solid color-mix(in srgb,${d.color} 35%,#2a3429)`,borderRadius:7}}><div style={{display:'flex',alignItems:'center',gap:6,marginBottom:5}}><span style={{width:7,height:7,borderRadius:'50%',background:d.color,display:'inline-block'}}/><b style={{fontSize:9}}>{d.name}</b></div><div style={{display:'flex',gap:4,flexWrap:'wrap'}}>{['Model','Instructions','Tools','Memory'].map(x=><span key={x} style={{fontSize:7,fontFamily:'DM Mono',color:'#667064',background:'#182019',border:'1px solid #242a24',borderRadius:3,padding:'2px 5px'}}>{x}</span>)}</div></div>)}</div>},
      {label:'CONTROL LAYER',content:<div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{['Permissions','Approval queue','Audit log'].map(c=><span key={c} style={{background:'#1a2518',border:'1px solid #354132',borderRadius:5,padding:'5px 10px',fontSize:9,fontFamily:'DM Mono',color:'#c6cec1'}}>{c}</span>)}</div>},
      {label:'MCP · MODEL CONTEXT PROTOCOL',content:<span style={{fontSize:10,color:'#b8c5b4'}}>Zoho's MCP gives agents controlled, permissioned access to Zoho apps.</span>,accent:true},
      {label:'ZOHO',content:<div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{['CRM','Projects','Books','Inventory','WorkDrive','Desk','People','Campaigns','Analytics'].map(c=><span key={c} style={{background:'#1b2010',border:'1px solid #48552b',borderRadius:5,padding:'5px 10px',fontSize:9,fontFamily:'DM Mono',color:'#d7ff57'}}>{c}</span>)}</div>,accent:true}
    ].reduce((acc,band,i,arr)=>[
      ...acc,
      <div key={band.label} style={{padding:'18px 20px',background:band.accent?'#141c0e':'#111713',border:`1px solid ${band.accent?'#48552b':'#293329'}`,borderRadius:9}}>
        <div style={{fontFamily:'DM Mono',fontSize:8,letterSpacing:'1.2px',color:band.accent?'#d7ff57':'#778174',marginBottom:10}}>{band.label}</div>
        {band.content}
      </div>,
      ...(i<arr.length-1?[<div key={'arr'+i} style={{display:'flex',justifyContent:'center',padding:'4px 0',color:'#48552b',fontSize:18}}>↓</div>]:[])
    ],[])}
  </div>
</section>}
   {page==='Audit log'&&!agent&&<section className="page-content">
  <div className="page-title">
    <div className="eyebrow">TRACEABILITY</div>
    <h1>Audit Log</h1>
    <p>Every autonomous action is recorded. Approved actions show who approved them.</p>
  </div>
  <div className="panel task-panel" style={{marginTop:22}}>
    {auditLog.map((r,i)=><div key={i} className="activity-row">
      <span style={{fontFamily:'DM Mono',fontSize:8,color:'#778174',minWidth:36,flexShrink:0}}>{r.time}</span>
      <span style={{display:'inline-flex',alignItems:'center',gap:6,minWidth:120}}>
        <span style={{width:7,height:7,borderRadius:'50%',background:r.color,display:'inline-block',flexShrink:0}}/>
        <b style={{fontSize:9}}>{r.agent}</b>
      </span>
      <div style={{flex:1,minWidth:0}}>
        <b style={{fontSize:9,display:'block'}}>{r.action}</b>
        <span style={{fontFamily:'DM Mono',fontSize:7,color:'#778174',background:'#182019',border:'1px solid #2b3829',borderRadius:3,padding:'1px 5px',marginTop:3,display:'inline-block'}}>{r.zohoRecord}</span>
      </div>
      <span style={{fontFamily:'DM Mono',fontSize:7,padding:'3px 7px',borderRadius:4,border:`1px solid ${r.approvedBy==='Auto'?'#2a3429':'#66502c'}`,color:r.approvedBy==='Auto'?'#76d8b3':'#f3c56e',background:r.approvedBy==='Auto'?'#76d8b30c':'#f3c56e0c',flexShrink:0,textAlign:'right'}}>{r.approvedBy}</span>
    </div>)}
  </div>
</section>}
   <footer>
  <span>ORDIENT AGENT OS <b>·</b> MULTI-AGENT CONTROL PLANE ON ZOHO</span>
  <span>Concept demo for Ordient · Sample data · Not yet connected to Ordient's Zoho</span>
</footer>
  </main>
  {toast&&<div className="toast"><CheckCircle2 size={16}/>{toast}</div>}
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
