(function(){
  const path=location.pathname.toLowerCase();
  const urls=['/01-retail-sales-performance-dashboard/cs-001.html','/cs/002.html','/cs/003.html'];
  const tasks=path==='/ai-tasks.html';
  const study=tasks?2:urls.indexOf(path);
  const links=[['/index.html','Home'],...urls.map((url,i)=>[url,'Case Study '+['One','Two','Three'][i]]),['/articles.html','Articles']];
  const navigation=links.map(([url,label])=>{
    const active=url===(path==='/'?'/index.html':path);
    return `<a href="${url}" ${active?'aria-current="page"':''}>${label}</a>`;
  }).join('');
  const nav=document.querySelector('.detleng-nav');
  if(nav){
    nav.innerHTML=`<div class="site-nav-inner"><a class="site-brand" href="/index.html" aria-label="DeTLeng Case Studies home"><span class="site-brand-mark" aria-hidden="true">D</span><span class="site-brand-copy"><strong>DeTLeng Case Studies</strong><small>Systems, evidence, decisions</small></span></a><button class="menu-button" type="button" aria-expanded="false" aria-controls="site-menu">Menu</button><div class="site-menu" id="site-menu">${navigation}<a class="site-cta" href="https://automation.detleng.com/#desk" target="_blank" rel="noopener noreferrer" aria-label="Discuss at Automation Desk, opens in a new tab">Discuss at Automation Desk ↗</a></div></div>`;
    const aiLink=document.createElement('a');
    aiLink.href='/ai-tasks.html';
    aiLink.className='top-tasks';
    aiLink.innerHTML='AI Tasks &nbsp;<small>100</small>';
    if(tasks) aiLink.setAttribute('aria-current','page');
    nav.querySelector('.site-menu a[href="/cs/003.html"]').after(aiLink);
    const button=nav.querySelector('.menu-button'),menu=nav.querySelector('.site-menu');
    button.addEventListener('click',()=>{const open=menu.classList.toggle('is-open');button.setAttribute('aria-expanded',String(open));});
  }
  document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{const box=a.closest('div');if(box)box.classList.add('legacy-contact-hidden');else a.classList.add('legacy-contact-hidden');});
  document.querySelectorAll('.detleng-sticky-btn,.sticky-consultation,.consultation-button').forEach(el=>el.classList.add('legacy-contact-hidden'));
  if(!document.querySelector('.site-footer')){
    const footer=document.createElement('footer');footer.className='site-footer';
    footer.innerHTML=`<div class="footer-inner"><div class="footer-grid"><div><h2>DeTLeng Case Studies</h2><p>Practical data, analytics and AI systems—explained through evidence, architecture and honest build records.</p></div><div><h3>Explore</h3><div class="footer-links">${navigation}</div></div><div><h3>DeTLeng ecosystem</h3><div class="footer-links"><a href="https://www.detleng.com/" target="_blank" rel="noopener noreferrer">DeTLeng — Main website ↗</a><a href="https://lfds.detleng.com/" target="_blank" rel="noopener noreferrer">LFDS — Logic First Digital Solutions ↗</a><a href="https://network.detleng.com/" target="_blank" rel="noopener noreferrer">DeTLeng Network — Explore the network ↗</a></div></div><div><h3>Let’s talk</h3><p>Have a workflow or data problem that should work better? Start with the problem.</p><a href="https://automation.detleng.com/#desk" target="_blank" rel="noopener noreferrer" aria-label="Discuss at Automation Desk, opens in a new tab">Discuss at Automation Desk ↗</a></div></div><div class="footer-bottom"><span>casestudy.detleng.com</span><span>© ${new Date().getFullYear()} DeTLeng</span></div></div>`;
    document.body.appendChild(footer);
  }
  const projects=[
    {
      question:'Which markets drive revenue?',
      summary:'Trace a sale from the source file to a country breakdown in Power BI.',
      phases:[
        ['Source','Source Data Acquisition','Start with the retail files and check which fields identify an invoice, a product and a customer.'],
        ['Prepare','Data Quality Assessment','Inspect missing values and column types before calculating sales.'],
        ['Measure','Revenue Analytics','Follow the DAX measures that turn individual lines into revenue totals.'],
        ['Report','Interactive Dashboard Filtering','See how filters change the view of sales across markets and time.']
      ]
    },{
      question:'Can different reports use the same sales figures?',
      summary:'Follow the BigQuery pipeline that prepares a shared dataset for Power BI, Excel and Looker Studio.',
      phases:[
        ['Ingest','Data Warehouse Setup','See where the original records land in BigQuery before any transformations.'],
        ['Validate','Initial Data Validation','Compare the raw and staged records before using them in reports.'],
        ['Model','Analytics Layer Development','Inspect how the reporting tables bring business rules into one place.'],
        ['Explore','Top Revenue Countries','Use the prepared data to compare markets and identify leading countries.']
      ]
    },{
      question:'How does a sales question reach BigQuery?',
      summary:'Follow a question through FastAPI and MCP, then choose one of 100 tasks to try in Ask Analytics AI.',
      phases:[
        ['Warehouse','Building the Raw Layer','Start with source tables and follow the records through staging.'],
        ['Model','Building the Analytics Layer','See how facts and dimensions give the assistant a consistent view of orders.'],
        ['Tools','Engineering the DeTLeng MCP','Inspect the tools that connect business questions to the analytics layer.'],
        ['Demo','Live Demonstration','See the conversation in action or open AI Tasks above to try a question.']
      ]
    }
  ];
  function selectable(buttons,update){
    buttons.forEach((button,i)=>button.onclick=()=>{
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      update(i);
    });
  }
  selectable(document.querySelectorAll('.hero-proof .choices button'),i=>{
    document.querySelector('#question').textContent=projects[i].question;
    document.querySelector('#answer').textContent=projects[i].summary;
    const link=document.querySelector('#openStudy');
    link.href=urls[i];
    link.textContent='Open '+links[i+1][1]+' →';
  });
  const article=document.querySelector('.detleng-content');
  if(study===2){
    const mount=tasks?document.querySelector('main'):article;
    mount.insertAdjacentHTML(tasks?'afterbegin':'beforebegin',`
      <div class="study-tabs" role="navigation" aria-label="Case Study Three">
        <a href="/cs/003.html" ${tasks?'':'aria-current="page"'}>Overview</a>
        <a href="/ai-tasks.html" ${tasks?'aria-current="page"':''}>AI Tasks <small>100</small></a>
      </div>`);
  }
  if(study<0 || tasks || !article)return;
  document.body.classList.add('reader');
  const project=projects[study];
  document.title=links[study+1][1]+' | '+article.querySelector('h1').textContent.trim();
  const headings=[...article.querySelectorAll('h1,h2')].filter(h=>!h.closest('.site-footer,.legacy-contact-hidden'));
  const images=[...document.images].filter(img=>!img.closest('.detleng-nav,.site-footer,.legacy-contact-hidden'));
  const guide=document.createElement('section');
  guide.className='guide';
  guide.id='guide';
  guide.innerHTML=`<div class="guide-inner"><div class="guide-label">${links[study+1][1]} &nbsp; / &nbsp; Build walkthrough</div>
    <h2>${project.question}</h2>
    <div class="choices">${project.phases.map(([name],i)=>`<button>0${i+1} &nbsp; ${name}</button>`).join('')}</div>
    <div class="explain" aria-live="polite"><div></div><a></a></div></div>`;
  article.before(guide);
  const buttons=guide.querySelectorAll('button');
  selectable(buttons,i=>{
    const [,match,detail]=project.phases[i];
    const target=headings.find(h=>h.textContent.includes(match))||article;
    if(!target.id)target.id='phase-'+(i+1);
    guide.querySelector('.explain div').textContent=detail;
    const jump=guide.querySelector('a');
    jump.href='#'+target.id;
    jump.textContent='View step 0'+(i+1)+' ↓';
  });
  buttons[0].click();
  const bar=document.createElement('div');
  bar.className='reading-tools';
  bar.innerHTML='<a href="#guide">↑ Guide</a><select aria-label="Jump to section"></select><button>Gallery ('+images.length+')</button><i></i>';
  guide.after(bar);
  const select=bar.querySelector('select');
  headings.forEach((h,i)=>{
    if(!h.id||document.getElementById(h.id)!==h)h.id='chapter-'+i;
    select.add(new Option(h.textContent.trim().replace(/\s+/g,' '),h.id));
  });
  select.onchange=()=>location.hash=select.value;
  function track(){
    const at=headings.findLastIndex(h=>h.getBoundingClientRect().top<=185 && h.offsetHeight);
    select.selectedIndex=Math.max(0,at);
    bar.lastElementChild.style.width=Math.min(100,100*scrollY/Math.max(1,document.scrollingElement.scrollHeight-innerHeight))+'%';
  }
  addEventListener('scroll',track,{passive:true});
  track();
  const viewer=document.createElement('dialog');
  viewer.className='evidence-view';
  viewer.setAttribute('aria-label','Project screenshots');
  viewer.innerHTML='<div><button aria-label="Previous image">←</button><button aria-label="Next image">→</button><button>Zoom</button><button>Close ×</button></div><strong aria-live="polite"></strong><section><img alt=""></section><a target="_blank" rel="noopener">Open original ↗</a>';
  document.body.append(viewer);
  const [prev,next,zoom,close]=viewer.querySelectorAll('button');
  const photo=viewer.querySelector('img');
  let position=0;
  function show(index){
    position=(index+images.length)%images.length;
    const img=images[position];
    const heading=headings.filter(h=>h.compareDocumentPosition(img)&4).pop();
    photo.alt=heading?.textContent.trim()||'Screenshot';
    photo.src=img.currentSrc||img.src;
    viewer.querySelector('a').href=img.closest('a')?.href||photo.src;
    viewer.querySelector('strong').textContent=(position+1)+' / '+images.length+' · '+photo.alt;
    photo.className='';
    zoom.textContent='Zoom';
    if(!viewer.open)viewer.showModal();
    photo.parentElement.scrollTo(0,0);
  }
  prev.onclick=()=>show(position-1);
  next.onclick=()=>show(position+1);
  zoom.onclick=()=>zoom.textContent=photo.classList.toggle('large')?'Fit':'Zoom';
  close.onclick=()=>viewer.close();
  viewer.onkeydown=e=>{
    if(e.key==='ArrowRight')next.click();
    if(e.key==='ArrowLeft')prev.click();
  };
  bar.querySelector('button').onclick=()=>show(0);
  images.forEach((img,i)=>{
    img.style.cursor='zoom-in';
    img.addEventListener('click',e=>{e.preventDefault();show(i)});
    if(!img.closest('a')){
      img.tabIndex=0;
      img.setAttribute('role','button');
      img.setAttribute('aria-label','Enlarge screenshot '+(i+1));
      img.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();show(i)}};
    }
  });
})();
