document.querySelectorAll('[data-current-year]').forEach(node=>node.textContent=new Date().getFullYear());
const $=s=>document.querySelector(s);const yearNode=$('#year');if(yearNode)yearNode.textContent=new Date().getFullYear();const intro=$('#intro');const closeIntro=()=>{if(intro)intro.classList.add('done')};$('#enter')?.addEventListener('click',closeIntro);if(intro){window.setTimeout(closeIntro,5000)}const menuButton=$('#hamb');const nav=$('#nav');menuButton?.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(opened))});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')}));
const sets={
 overview:{name:'VISÃO GERAL',title:'Painel de infraestrutura',desc:'Resumo operacional de um ambiente fictício de laboratório. Os indicadores mudam ao navegar entre as ferramentas.',tag:'NOC / OVERVIEW',metrics:[['ATIVOS MONITORADOS','24','inventário de demonstração'],['DISPONIBILIDADE','99,7%','últimas 24 horas'],['EVENTOS ABERTOS','03','1 atenção · 2 informativos'],['SERVIÇOS','18 / 18','serviços de teste']],series:[35,38,34,42,48,45,52,49,57,54,61,58,65,62,70,66,73,68,76,72,78,74,81,77],events:[['09:42','Servidor Linux · OK','badge'],['09:37','AP-Recepção · sinal baixo','badge warning'],['09:31','Backup de teste concluído','badge'],['09:18','Switch laboratório · OK','badge']]},
 grafana:{name:'GRAFANA',title:'Infrastructure / Overview',desc:'Visão consolidada de recursos e serviços. Alterne o período e observe a atualização dos indicadores de demonstração.',tag:'DASHBOARD · GRAFANA',metrics:[['CPU MÉDIA','34,8%','normal'],['MEMÓRIA','68,2%','16 GB disponíveis'],['TRÁFEGO','82 Mb/s','entrada agregada'],['UPTIME','99,94%','janela de 30 dias']],series:[24,31,29,35,42,38,46,43,50,47,56,53,59,55,63,58,67,62,71,65,73,68,76,72],events:[['app-api','UP · 24 ms','badge'],['db-lab','UP · 4 ms','badge'],['srv-linux-01','CPU 34,8%','badge'],['backup-job','Execução concluída','badge']]},
 zabbix:{name:'ZABBIX',title:'Monitoring / Hosts',desc:'Painel inspirado em rotinas de monitoramento por agente e SNMP. Os estados e os hosts abaixo são dados inventados para esta demonstração.',tag:'ZABBIX · MONITORING',metrics:[['HOSTS','24','inventário fictício'],['DISPONÍVEIS','22','91,7% do total'],['PROBLEMAS','02','1 média · 1 baixa'],['ITENS RECEBIDOS','1.284','coleta de demonstração']],series:[78,78,78,79,78,80,79,78,77,78,78,79,80,79,78,78,79,78,80,79,78,78,79,80],events:[['09:42','SRV-LINUX-01 · Disponível','badge'],['09:37','AP-LAB-04 · sinal fraco','badge warning'],['09:31','PRN-LAB-02 · toner baixo','badge warning'],['09:18','SW-CORE-LAB · Disponível','badge']]},
 prometheus:{name:'PROMETHEUS',title:'Metrics / Targets',desc:'Exemplo de coleta de séries temporais por exporters. Execute a consulta PromQL para ver uma resposta de demonstração.',tag:'PROMQL · METRICS',metrics:[['TARGETS UP','8 / 9','1 alvo indisponível'],['SCRAPE INTERVAL','15 s','configuração ilustrativa'],['SÉRIES ATIVAS','2.418','amostra de laboratório'],['REGRAS','12','regras de teste']],series:[18,20,22,21,25,27,24,29,31,28,34,36,33,39,42,38,44,46,43,49,51,48,54,57],events:[['node-exporter:9100','UP','badge'],['prometheus:9090','UP','badge'],['app-demo:8080','UP','badge'],['db-exporter:9100','DOWN','badge critical']]},
 loki:{name:'GRAFANA LOKI',title:'Explore / Logs',desc:'Exemplo de exploração de logs com filtros LogQL. Os registros são fictícios e servem para demonstrar a lógica de consulta.',tag:'LOGQL · LOG EXPLORATION',metrics:[['LINHAS / 5 MIN','8.421','volume de teste'],['NÍVEL ERROR','12','janela de demonstração'],['APLICAÇÕES','06','fontes fictícias'],['INGESTÃO','1,8 MB/s','taxa simulada']],series:[15,18,16,22,25,20,27,29,26,32,30,35,38,33,40,43,39,45,47,42,49,52,48,55],events:[['09:42:13','INFO · request completed 200','badge'],['09:41:58','WARN · cache latency 420ms','badge warning'],['09:41:21','ERROR · connection timeout','badge critical'],['09:40:56','INFO · healthcheck passed','badge']]},
 proxmox:{name:'PROXMOX VE',title:'Datacenter / Lab-PVE',desc:'Visão demonstrativa de um nó de virtualização, suas VMs e recursos. Não há conexão com um servidor Proxmox real.',tag:'VIRTUALIZATION · PVE',metrics:[['NÓS','01','pve-lab-01'],['VMs ATIVAS','04','máquinas fictícias'],['CPU DO NÓ','28%','8 vCPU'],['MEMÓRIA','11,4 GB','de 32 GB']],series:[22,24,21,26,25,29,27,31,28,32,30,34,33,31,35,32,36,34,38,35,39,37,40,38],events:[['VM 101','srv-linux · running','badge'],['VM 102','srv-monitor · running','badge'],['VM 103','win-server · running','badge'],['CT 201','web-container · running','badge']]}
};
function chart(vals){let w=760,h=150,p=8,pts=vals.map((v,i)=>`${p+i*(w-2*p)/(vals.length-1)},${h-10-v*1.25}`).join(' ');let area=`${p},${h} ${pts} ${w-p},${h}`;return `<svg class="chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="Série temporal ilustrativa"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#80b8d2" stop-opacity=".25"/><stop offset="1" stop-color="#80b8d2" stop-opacity="0"/></linearGradient></defs>${[30,65,100,135].map(y=>`<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="#2c3e49" stroke-dasharray="3 5"/>`).join('')}<polygon points="${area}" fill="url(#fill)"/><polyline points="${pts}" fill="none" stroke="#8fc1d7" stroke-width="2.4" vector-effect="non-scaling-stroke"/>${vals.map((v,i)=>`<circle cx="${p+i*(w-2*p)/(vals.length-1)}" cy="${h-10-v*1.25}" r="2" fill="#c1dce8"/>`).join('')}</svg>`}
function render(key){
let d=sets[key];
if(key==='grafana'){
  renderIndustrialGrafana('network');
  return;
}$('#tool-name').textContent=d.name;let metrics=d.metrics.map(m=>`<div class="metric-card"><small>${m[0]}</small><strong>${m[1]}</strong><em>${m[2]}</em></div>`).join('');let ev=d.events.map(e=>`<li><span>${e[0]} &nbsp; ${e[1]}</span><b class="${e[2]}">●</b></li>`).join('');let query=key==='loki'?' {app="api"} |= "error" ':key==='prometheus'?'up':'rate(node_cpu_seconds_total[5m])';let placeholder=key==='loki'?'Digite uma consulta LogQL':key==='prometheus'?'Digite uma consulta PromQL':'Experimente alterar a consulta';$('#tool-panel').innerHTML=`<div class="tool-heading"><div><h3>${d.title}</h3><p>${d.desc}</p></div><span class="tool-tag">${d.tag}</span></div><div class="metric-grid">${metrics}</div><div class="chart-layout"><div class="chart-box"><div class="box-title">${key==='loki'?'VOLUME DE LOGS':key==='proxmox'?'UTILIZAÇÃO DO NÓ':'UTILIZAÇÃO / SÉRIE TEMPORAL'} <span>ÚLTIMA HORA</span></div>${chart(d.series)}<div class="box-title"><span>60 MIN ATRÁS</span><span>AGORA</span></div></div><div class="event-box"><div class="box-title">${key==='loki'?'REGISTROS RECENTES':key==='proxmox'?'RECURSOS / VMs':'ESTADO / EVENTOS'} <span>LAB</span></div><ul class="events">${ev}</ul></div></div><div class="query-row"><input id="query" value="${query.trim().replaceAll('"','&quot;')}" aria-label="Consulta de demonstração" placeholder="${placeholder}"><button id="run-query">Executar consulta</button></div><div class="query-output" id="query-output">Pronto. Execute a consulta para visualizar uma resposta de exemplo.</div>`;$('#run-query').addEventListener('click',()=>{let q=$('#query').value.trim();if(!q){$('#query-output').textContent='Digite uma consulta antes de executar.';$('#query').focus();return;}let result=key==='loki'?`Consulta LogQL recebida: ${q}
3 linhas correspondentes (dados fictícios)
09:41:21 ERROR api connection timeout
09:40:08 ERROR api upstream unavailable
09:38:44 ERROR api retry limit reached`:key==='prometheus'?`Consulta PromQL recebida: ${q}
up{job="node-exporter"} 1
up{job="api-demo"} 1
up{job="db-exporter"} 0
Resposta ilustrativa — séries de teste`:key==='proxmox'?`Consulta de inventário: ${q}
VM 101  srv-linux       running
VM 102  srv-monitor     running
VM 103  win-server      running
CT 201  web-container   running`:key==='zabbix'?`Filtro aplicado: ${q}
SRV-LINUX-01  Available
AP-LAB-04     Warning
PRN-LAB-02    Warning`: `Consulta aplicada: ${q}
Série de demonstração retornada com ${d.series.length} pontos.
Os valores são ilustrativos e não vêm de um datasource conectado.`;$('#query-output').textContent=result;});}

// Grafana industrial: dois painéis demonstrativos com telemetria de rede OT e PLCs.
function renderIndustrialGrafana(view){
  $('#tool-name').textContent='GRAFANA · INDUSTRIAL OT';
  const panel=$('#tool-panel');
  const netActive=view==='network'?'active':'';
  const plcActive=view==='plc'?'active':'';
  panel.innerHTML=`
    <div class="tool-heading industrial-heading">
      <div><div class="industrial-eyebrow"><i class="live-dot"></i> PLANTA INDUSTRIAL / AMBIENTE DE DEMONSTRAÇÃO</div>
      <h3>Operação industrial · visão em tempo real</h3>
      <p>Exemplo conceitual de supervisão de infraestrutura OT: conectividade entre rede industrial, células de produção e controladores. Indicadores e estados são simulados localmente.</p></div>
      <span class="tool-tag">GRAFANA / OT MONITORING</span>
    </div>
    <div class="industrial-toolbar"><div class="plant-select"><label for="plant-area">UNIDADE</label><select id="plant-area"><option>Linha de envase · Unidade 01</option><option>Utilidades · Unidade 01</option><option>Expedição · Unidade 01</option></select></div>
      <div class="range-pills"><button class="range-pill active" type="button">Últimos 15 min</button><button class="range-pill" type="button">Última hora</button><span class="refresh-label"><i class="live-dot"></i> ATUALIZAÇÃO LOCAL</span></div></div>
    <div class="industrial-tabs"><button class="industrial-tab ${netActive}" data-industrial-view="network">Rede industrial</button><button class="industrial-tab ${plcActive}" data-industrial-view="plc">Monitoramento de CLPs</button></div>
    <div id="industrial-view"></div>
    <div class="industrial-footnote">DADOS FICTÍCIOS PARA PORTFÓLIO · NÃO HÁ CONEXÃO COM CLPs, SCADA, PLCs OU REDES DE PRODUÇÃO.</div>`;
  panel.querySelectorAll('[data-industrial-view]').forEach(b=>b.addEventListener('click',()=>renderIndustrialGrafana(b.dataset.industrialView)));
  panel.querySelectorAll('.range-pill').forEach(b=>b.addEventListener('click',()=>{panel.querySelectorAll('.range-pill').forEach(x=>x.classList.remove('active'));b.classList.add('active');}));
  panel.querySelector('#plant-area').addEventListener('change',e=>{
    const label=e.target.value;
    const sub=panel.querySelector('.industrial-eyebrow');
    if(sub) sub.innerHTML='<i class="live-dot"></i> '+label.toUpperCase()+' / AMBIENTE DE DEMONSTRAÇÃO';
  });
  const viewRoot=$('#industrial-view');
  if(view==='network'){
    viewRoot.innerHTML=`
      <div class="metric-grid industrial-metrics">
        <div class="metric-card"><small>DISPOSITIVOS OT ONLINE</small><strong id="ot-online">18 / 19</strong><em><span class="good-dot"></span> 1 dispositivo em atenção</em></div>
        <div class="metric-card"><small>DISPONIBILIDADE DA REDE</small><strong>99,92%</strong><em>janela demonstrativa de 24 h</em></div>
        <div class="metric-card"><small>LATÊNCIA ENTRE VLANs</small><strong id="ot-latency">3,8 ms</strong><em>gateway de automação → supervisório</em></div>
        <div class="metric-card"><small>TRÁFEGO OT</small><strong id="ot-traffic">18,4 Mb/s</strong><em>tráfego agregado ilustrativo</em></div>
      </div>
      <div class="industrial-grid">
        <div class="industrial-card network-card"><div class="box-title">TOPOLOGIA / REDE DE AUTOMAÇÃO <span>VLAN 120 · OT</span></div>
          <svg class="ot-topology" viewBox="0 0 760 250" role="img" aria-label="Diagrama conceitual da rede industrial">
            <defs><marker id="ot-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#75b8d1"/></marker></defs>
            <path class="ot-link" d="M380 52 V91 M380 91 H125 V147 M380 91 V147 M380 91 H635 V147 M125 178 V210 M380 178 V210 M635 178 V210"/>
            <path class="ot-flow" d="M380 52 V91 H125 V147 M380 91 V147 M380 91 H635 V147"/>
            <g class="ot-node central"><rect x="300" y="15" width="160" height="38" rx="4"/><text x="380" y="31">FIREWALL / CORE</text><text x="380" y="44" class="sub">ROTEAMENTO OT</text></g>
            <g class="ot-node"><rect x="300" y="91" width="160" height="39" rx="4"/><text x="380" y="108">SWITCH INDUSTRIAL</text><text x="380" y="121" class="sub">GERENCIÁVEL · SNMP</text></g>
            <g class="ot-node endpoint"><rect x="55" y="147" width="140" height="34" rx="4"/><text x="125" y="168">CÉLULA 01</text><rect x="310" y="147" width="140" height="34" rx="4"/><text x="380" y="168">CÉLULA 02</text><rect x="565" y="147" width="140" height="34" rx="4"/><text x="635" y="168">SUPERVISÓRIO</text></g>
            <g class="ot-endpoint-label"><text x="125" y="229">CLP-ENV-01 · 3 DISPOSITIVOS</text><text x="380" y="229">CLP-ROT-02 · 4 DISPOSITIVOS</text><text x="635" y="229">SCADA / HISTORIADOR</text></g>
            <g class="ot-packet"><circle r="4"><animateMotion dur="3.8s" repeatCount="indefinite" path="M380 52 V91 H125 V147"/></circle></g>
            <g class="ot-packet second"><circle r="4"><animateMotion dur="4.4s" begin="1s" repeatCount="indefinite" path="M380 52 V91 H635 V147"/></circle></g>
          </svg>
          <div class="topology-legend"><span><i class="legend-online"></i> Conectado</span><span><i class="legend-warn"></i> Atenção</span><span><i class="legend-line"></i> Fluxo de comunicação ilustrativo</span></div>
        </div>
        <div class="industrial-card"><div class="box-title">SAÚDE DOS SEGMENTOS <span>ICMP / SNMP</span></div>
          <div class="segment-list"><div><span><b class="good-dot"></b> VLAN 110 · TI CORPORATIVA</span><strong>OK</strong><small>2,1 ms · 8 hosts</small></div><div><span><b class="good-dot"></b> VLAN 120 · AUTOMAÇÃO</span><strong>OK</strong><small>3,8 ms · 11 hosts</small></div><div><span><b class="warn-dot"></b> VLAN 130 · CFTV INDUSTRIAL</span><strong>ATENÇÃO</strong><small>18,6 ms · 1 câmera sem resposta</small></div><div><span><b class="good-dot"></b> VLAN 140 · SUPERVISÃO</span><strong>OK</strong><small>2,9 ms · 4 hosts</small></div></div>
        </div>
      </div>
      <div class="industrial-card trend-card"><div class="box-title">TRÁFEGO DA REDE OT <span>MBIT/S · SÉRIE TEMPORAL ILUSTRATIVA</span></div><div class="ot-chart-wrap"><svg class="ot-trend" viewBox="0 0 760 150" preserveAspectRatio="none"><g class="chart-grid">${[25,60,95,130].map(y=>`<line x1="0" y1="${y}" x2="760" y2="${y}"/>`).join('')}</g><path class="ot-area" d="M0 115 C45 105 60 85 100 91 S160 112 205 76 S265 62 310 79 S365 45 410 61 S470 90 515 56 S580 38 620 57 S700 35 760 43 V150 H0Z"/><path class="ot-line" d="M0 115 C45 105 60 85 100 91 S160 112 205 76 S265 62 310 79 S365 45 410 61 S470 90 515 56 S580 38 620 57 S700 35 760 43"/></svg></div><div class="chart-axis"><span>15 MIN ATRÁS</span><span>10 MIN</span><span>5 MIN</span><span>AGORA</span></div></div>`;
  } else {
    viewRoot.innerHTML=`
      <div class="metric-grid industrial-metrics">
        <div class="metric-card"><small>CLPs COMUNICANDO</small><strong id="plc-online">5 / 5</strong><em><span class="good-dot"></span> comunicação estabelecida</em></div>
        <div class="metric-card"><small>CICLO MÉDIO</small><strong id="plc-cycle">18,4 ms</strong><em>tempo de ciclo ilustrativo</em></div>
        <div class="metric-card"><small>ALARMES ATIVOS</small><strong id="plc-alarms">02</strong><em>1 aviso · 1 manutenção</em></div>
        <div class="metric-card"><small>PRODUÇÃO / TURNO</small><strong id="plc-count">1.248</strong><em>unidades processadas · simulado</em></div>
      </div>
      <div class="industrial-grid plc-layout">
        <div class="industrial-card"><div class="box-title">CONTROLADORES / STATUS DE COMUNICAÇÃO <span>MODBUS TCP · EXEMPLO</span></div>
          <div class="plc-table-wrap"><table class="plc-table"><thead><tr><th>CONTROLADOR</th><th>ÁREA</th><th>ESTADO</th><th>CPU</th><th>UPTIME</th></tr></thead><tbody>
            <tr class="plc-row selected" data-plc="0"><td><b>CLP-ENV-01</b><small>192.0.2.11</small></td><td>Envase</td><td><i class="good-dot"></i> RUN</td><td>32%</td><td>18d 04h</td></tr>
            <tr class="plc-row" data-plc="1"><td><b>CLP-ROT-02</b><small>192.0.2.12</small></td><td>Rotulagem</td><td><i class="good-dot"></i> RUN</td><td>41%</td><td>12d 09h</td></tr>
            <tr class="plc-row" data-plc="2"><td><b>CLP-EST-03</b><small>192.0.2.13</small></td><td>Esteiras</td><td><i class="warn-dot"></i> WARN</td><td>67%</td><td>08d 16h</td></tr>
            <tr class="plc-row" data-plc="3"><td><b>CLP-UTIL-04</b><small>192.0.2.14</small></td><td>Utilidades</td><td><i class="good-dot"></i> RUN</td><td>28%</td><td>31d 02h</td></tr>
            <tr class="plc-row" data-plc="4"><td><b>CLP-PAL-05</b><small>192.0.2.15</small></td><td>Paletização</td><td><i class="good-dot"></i> RUN</td><td>36%</td><td>06d 11h</td></tr>
          </tbody></table></div>
          <small class="simulation-note">Endereços TEST-NET reservados para documentação; não representam dispositivos reais.</small>
        </div>
        <div class="industrial-card plc-detail"><div class="box-title">TELEMETRIA DO CONTROLADOR <span id="plc-detail-name">CLP-ENV-01</span></div>
          <div class="plc-machine"><div class="machine-top"><span class="machine-led"></span><b id="plc-machine-title">LINHA DE ENVASE</b><span class="machine-state" id="plc-machine-state">EM OPERAÇÃO</span></div>
            <div class="conveyor"><div class="conveyor-belt"><i></i><i></i><i></i><i></i><i></i></div><div class="bottle bottle-one"></div><div class="bottle bottle-two"></div><div class="sensor-beam"></div></div>
            <div class="machine-readouts"><div><small>VELOCIDADE</small><b id="plc-speed">42,0 <em>un/min</em></b></div><div><small>TEMPERATURA</small><b id="plc-temp">36,8 <em>°C</em></b></div><div><small>PRESSÃO</small><b id="plc-pressure">5,4 <em>bar</em></b></div></div>
          </div>
          <div class="plc-sparkline"><div class="box-title">VARIÁVEIS DE PROCESSO <span>ATUALIZAÇÃO 2 S</span></div><div class="spark-bars" id="plc-spark">${Array.from({length:28},(_,i)=>`<i style="--h:${25+(i*17)%65}%"></i>`).join('')}</div></div>
        </div>
      </div>
      <div class="industrial-card alarm-strip"><div class="box-title">EVENTOS DE AUTOMAÇÃO <span>ÚLTIMOS EVENTOS</span></div><div class="automation-events"><div><time>14:32:08</time><b class="warn-text">WARN</b><span>CLP-EST-03 · tempo de ciclo acima da referência</span></div><div><time>14:29:41</time><b>INFO</b><span>CLP-ENV-01 · contador de produção atualizado</span></div><div><time>14:24:16</time><b class="warn-text">WARN</b><span>CLP-ROT-02 · manutenção preventiva próxima</span></div></div></div>`;
    const names=['CLP-ENV-01','CLP-ROT-02','CLP-EST-03','CLP-UTIL-04','CLP-PAL-05'];
    const areas=['LINHA DE ENVASE','ROTULAGEM','ESTEIRAS','UTILIDADES','PALETIZAÇÃO'];
    const values=[[42,36.8,5.4],[38,39.2,5.1],[31,42.6,5.8],[0,29.4,6.2],[27,34.1,5.6]];
    panel.querySelectorAll('.plc-row').forEach(row=>row.addEventListener('click',()=>{
      panel.querySelectorAll('.plc-row').forEach(r=>r.classList.remove('selected'));row.classList.add('selected');
      const i=Number(row.dataset.plc),v=values[i];
      $('#plc-detail-name').textContent=names[i];$('#plc-machine-title').textContent=areas[i];
      $('#plc-speed').innerHTML=`${v[0].toFixed(1)} <em>un/min</em>`;
      $('#plc-temp').innerHTML=`${v[1].toFixed(1)} <em>°C</em>`;
      $('#plc-pressure').innerHTML=`${v[2].toFixed(1)} <em>bar</em>`;
      $('#plc-machine-state').textContent=i===2?'ATENÇÃO':i===3?'EM ESPERA':'EM OPERAÇÃO';
    }));
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!reduced){
      const update=()=>{
        const speed=$('#plc-speed'),temp=$('#plc-temp'),pressure=$('#plc-pressure'),count=$('#plc-count'),cycle=$('#plc-cycle');
        if(speed&&$('#plc-machine-title').textContent==='LINHA DE ENVASE'){
          speed.innerHTML=`${(41+Math.random()*2).toFixed(1)} <em>un/min</em>`;
          temp.innerHTML=`${(36.5+Math.random()*.8).toFixed(1)} <em>°C</em>`;
          pressure.innerHTML=`${(5.2+Math.random()*.4).toFixed(1)} <em>bar</em>`;
        }
        if(count)count.textContent=(1248+Math.floor(Math.random()*7)).toLocaleString('pt-BR');
        if(cycle)cycle.textContent=(18+Math.random()*1.2).toFixed(1)+' ms';
      };
      const timer=setInterval(update,2200);
      // Stop old PLC ticker when leaving this dashboard or switching tab.
      panel.querySelectorAll('[data-industrial-view]').forEach(b=>b.addEventListener('click',()=>clearInterval(timer),{once:true}));
    }
  }
}

document.querySelectorAll('.tool').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tool').forEach(x=>x.classList.remove('active'));b.classList.add('active');render(b.dataset.tool)}));render('overview');

// Relógio e telemetria local: valores ilustrativos, sem chamadas de rede.
(function initDemoTelemetry(){
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $id = id => document.getElementById(id);
  const clock = () => new Date().toLocaleTimeString('pt-BR', {hour12:false});
  function tick(){
    const now = clock();
    ['net-clock','lab-clock'].forEach(id=>{const el=$id(id); if(el) el.textContent=now;});
    const latency = 3 + Math.floor(Math.random()*5);
    const lat1=$id('net-latency'), lat2=$id('lab-latency');
    if(lat1) lat1.textContent=latency+' ms';
    if(lat2) lat2.textContent=latency+' ms';
    const hosts=$id('lab-hosts');
    if(hosts) hosts.textContent=String(23 + Math.floor(Math.random()*2));
    const events=$id('lab-events');
    if(events) events.textContent=String(2 + Math.floor(Math.random()*3)).padStart(2,'0');
    const state=$id('network-state');
    if(state) state.textContent = latency > 6 ? 'LATÊNCIA EM OBSERVAÇÃO' : 'MONITORAMENTO ATIVO';
  }
  tick();
  if(!reduced) window.setInterval(tick, 2600);
})();


// Exercício guiado de resposta a incidente. Toda a simulação roda no navegador.
(function incidentExercise(){
  const start=document.getElementById('incident-start');
  const reset=document.getElementById('incident-reset');
  const log=document.getElementById('incident-log');
  if(!start||!reset||!log)return;
  const host=document.querySelector('.incident-host');
  const status=document.getElementById('incident-status');
  const hostState=document.getElementById('incident-hoststate');
  const hostDesc=document.getElementById('incident-hostdesc');
  const progress=document.getElementById('incident-progress');
  let timers=[];
  let step=0;
  const clear=()=>{timers.forEach(clearTimeout);timers=[];};
  const add=(time,message,alert=false)=>{
    const li=document.createElement('li');
    if(alert)li.className='alert';
    const t=document.createElement('time');t.textContent=time;
    const s=document.createElement('span');s.textContent=message;
    li.append(t,s);log.append(li);log.scrollTop=log.scrollHeight;
  };
  const normal=()=>{
    clear();step=0;log.innerHTML='';
    host.classList.remove('failed');hostState.textContent='ONLINE';
    hostDesc.textContent='Aplicação disponível · resposta 42 ms';
    status.textContent='AMBIENTE NORMAL';status.className='status-ok';
    progress.style.width='0%';add('AGORA','Verificação inicial concluída. Nenhuma anomalia detectada.');
    start.disabled=false;reset.disabled=true;start.textContent='Iniciar incidente';
  };
  const stages=[
    ()=>{host.classList.add('failed');hostState.textContent='OFFLINE';hostDesc.textContent='Sem resposta · timeout após 5 s';status.textContent='INCIDENTE DETECTADO';status.className='status-alert';progress.style.width='25%';add('T+00:05','Zabbix: servidor SRV-APP-01 sem resposta ao ICMP.',true);},
    ()=>{progress.style.width='50%';add('T+00:12','Grafana: queda abrupta na disponibilidade da aplicação.',true);},
    ()=>{progress.style.width='75%';add('T+00:20','Loki: logs de aplicação indicam falha de conexão com o serviço.',true);},
    ()=>{progress.style.width='100%';add('T+00:30','Diagnóstico sugerido: verificar serviço da aplicação, conectividade e dependências.');add('NOTA','A simulação demonstra correlação de sinais; não executa correção automática.');reset.disabled=false;start.disabled=true;start.textContent='Incidente concluído';}
  ];
  start.addEventListener('click',()=>{
    normal();start.disabled=true;start.textContent='Simulando…';
    stages.forEach((fn,i)=>timers.push(setTimeout(()=>{step=i+1;fn();},(i+1)*1150)));
  });
  reset.addEventListener('click',normal);
  normal();
})();


// Camada complementar: detalhes das competências e central de documentação técnica.
// Os relatos profissionais abaixo são resumidos do currículo; o inventário é fictício.
const skillDetails={
  servers:{title:'Servidores e sistemas',summary:'Sustentação de serviços Windows e Linux, com atenção à disponibilidade, aos acessos e à continuidade do ambiente.',activities:['Atuação com servidores Windows Server e Linux (Rocky Linux).','Conhecimentos em Active Directory, DNS, DHCP e Group Policy (GPO).','Administração de serviços Linux com Systemd e apoio à manutenção do ambiente.','Diagnóstico de falhas e suporte a aplicações e serviços corporativos.'],experience:[['Gala Embalagens','Analista de Tecnologia da Informação Sênior · Mar/2026–Atual','Suporte a servidores Windows e Linux, serviços de rede e ativos de infraestrutura.'],['Alcoolvale S/A','Analista de Tecnologia da Informação Pleno · Abr/2025–Mar/2026','Administração e sustentação de servidores Windows e Linux em ambiente industrial.'],['Frigosul Ltda','Assistente Técnico em Informática · Set/2024–Abr/2025','Apoio à administração de Windows Server e manutenção do ambiente de TI.']],tools:'Windows Server · Active Directory · DNS · DHCP · GPO · Rocky Linux · Systemd'},
  networks:{title:'Redes e segurança',summary:'Experiência com conectividade corporativa e telecomunicações, incluindo redes cabeadas, wireless e equipamentos de rede.',activities:['Contato e atuação com equipamentos Cisco, Aruba/HPE e Ubiquiti (UniFi, EdgeRouter e EdgeSwitch).','Conhecimentos em TCP/IP, VLAN, trunk, STP, redes cabeadas e wireless.','Atuação com fibra óptica, enlaces de rádio 5,8 GHz e conectividade remota, 4G e Starlink.','Conhecimentos em firewall Sophos, segmentação e diagnóstico de conectividade.'],experience:[['Alcoolvale S/A','Analista de Tecnologia da Informação Pleno · Abr/2025–Mar/2026','Monitoramento de equipamentos de rede por SNMP e suporte à conectividade de ambientes industriais e agrícolas.'],['Taboado Net','Instalador e Reparador · Out/2016–Dez/2016','Instalação e manutenção de enlaces de rádio 5,8 GHz e configuração de equipamentos de rede.'],['Diego Gomes Souza','Técnico em Manutenção Eletrônica · Mai/2014–Abr/2016','Instalação de fibra óptica e suporte à infraestrutura de telecomunicações.']],tools:'Cisco · Aruba/HPE · TCP/IP · VLAN · STP · UniFi · EdgeRouter · EdgeSwitch · Sophos · Fibra óptica · Wireless'},
  monitoring:{title:'Monitoramento',summary:'Atuação com implantação, configuração e evolução de monitoramento de infraestrutura, coleta de dados e visualização operacional.',activities:['Implantação, configuração e evolução de monitoramento com Zabbix e Grafana.','Coleta e acompanhamento de equipamentos de rede por SNMP.','Criação de dashboards operacionais para acompanhamento da infraestrutura.','Análise de eventos, disponibilidade e desempenho para apoiar o diagnóstico de incidentes.'],experience:[['Alcoolvale S/A','Analista de Tecnologia da Informação Pleno · Abr/2025–Mar/2026','Implantação e evolução do monitoramento com Zabbix e Grafana, incluindo dashboards e monitoramento SNMP.'],['Gala Embalagens','Analista de Tecnologia da Informação Sênior · Mar/2026–Atual','Monitoramento do ambiente tecnológico, análise e tratamento de incidentes.']],tools:'Zabbix 7.x · Grafana · SNMP · Zabbix Agent · Dashboards · Análise de eventos'},
  observability:{title:'Métricas e logs',summary:'Conhecimentos em ferramentas que ajudam a observar séries temporais, métricas e registros de eventos.',activities:['Conhecimentos em Prometheus para coleta e consulta de métricas.','Conhecimentos em Grafana Loki para gerenciamento e análise de logs.','Uso do Grafana para visualização de indicadores e apoio à investigação de eventos.','Correlação de sinais de monitoramento como abordagem demonstrativa no laboratório.'],experience:[['Base profissional','Infraestrutura, monitoramento e diagnóstico','O currículo registra atuação com monitoramento, análise de eventos e acompanhamento da disponibilidade dos serviços. Prometheus e Loki constam como competências técnicas.']],tools:'Prometheus · Grafana · Grafana Loki · PromQL (exemplos) · LogQL (exemplos)',note:'Prometheus e Loki estão listados como conhecimentos técnicos no currículo. Esta página não atribui a eles uma implantação específica em empregador.'},
  virtualization:{title:'Virtualização e containers',summary:'Conhecimentos e atuação com ambientes virtualizados, máquinas virtuais e tecnologias de containers.',activities:['Atuação com virtualização e administração de máquinas virtuais.','Conhecimentos em Proxmox VE, Hyper-V e VirtualBox.','Conhecimentos em Docker e gerenciamento de contêineres.','Apoio à conectividade remota e sustentação de serviços em ambientes virtuais.'],experience:[['Alcoolvale S/A','Analista de Tecnologia da Informação Pleno · Abr/2025–Mar/2026','O currículo registra atuação com virtualização e conectividade remota em ambiente industrial e agrícola.'],['Projetos e atuação técnica','Currículo profissional','O currículo registra implantação, migração e manutenção de máquinas virtuais em ambientes Windows e Linux.']],tools:'Proxmox VE · Hyper-V · VirtualBox · Docker · Windows · Linux'},
  automation:{title:'Automação e integração',summary:'Conhecimentos em desenvolvimento, integração entre sistemas e manutenção de aplicações e serviços de apoio.',activities:['Conhecimentos em Python e PHP para automação e desenvolvimento.','Integração por APIs e manutenção de aplicações web. Conhecimentos em TOTVS/PIMS, Senior ERP, GLPI e D-Guard.','Conhecimentos em MariaDB e MySQL.','Integração de sistemas e dispositivos em contextos corporativos e industriais.'],experience:[['Projetos e atuação técnica','Currículo profissional','O currículo registra automação de processos, integração entre sistemas e dispositivos e manutenção de aplicações web.'],['Alcoolvale S/A','Analista de Tecnologia da Informação Pleno · Abr/2025–Mar/2026','Atuação com integração de dispositivos e sistemas utilizados nas operações industriais e agrícolas.']],tools:'Python · PHP · APIs · MariaDB · MySQL · TOTVS/PIMS · Senior ERP · GLPI · D-Guard'}
};
const skillModal=document.querySelector('#skill-modal');
function openSkill(key){
 const d=skillDetails[key];if(!d||!skillModal)return;
 document.querySelector('#skill-modal-title').textContent=d.title;
 const experience=d.experience.map(e=>`<article class="skill-experience"><b>${e[0]}</b><small>${e[1]}</small><p>${e[2]}</p></article>`).join('');
 const activities=d.activities.map(x=>`<li>${x}</li>`).join('');
 document.querySelector('#skill-modal-content').innerHTML=`<p class="skill-summary">${d.summary}</p><h3>Atividades e conhecimentos</h3><ul class="skill-activity-list">${activities}</ul><h3>Experiência relacionada</h3><div class="skill-experience-list">${experience}</div><div class="skill-tools"><small>FERRAMENTAS E TECNOLOGIAS</small><p>${d.tools}</p></div>${d.note?`<p class="skill-note">${d.note}</p>`:''}<a class="skill-lab-link" href="#lab" data-close-skill>Explorar bancada técnica relacionada ↗</a>`;
 skillModal.classList.add('open');skillModal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
 skillModal.querySelector('.skill-modal-close').focus();
}
function closeSkill(){if(!skillModal)return;skillModal.classList.remove('open');skillModal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open')}
document.querySelectorAll('.skill-open').forEach(card=>{
 card.addEventListener('click',()=>openSkill(card.dataset.skill));
 card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openSkill(card.dataset.skill)}});
});
skillModal?.querySelectorAll('.skill-modal-backdrop,[data-close-skill]:not(a)').forEach(el=>el.addEventListener('click',closeSkill));
skillModal?.addEventListener('click',e=>{const link=e.target.closest('.skill-lab-link');if(link){closeSkill();document.querySelector('#lab')?.scrollIntoView({behavior:'smooth'})}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&skillModal?.classList.contains('open'))closeSkill()});

const docsData={
 infra:{title:'Infraestrutura',assets:[
  ['SRV-AD-001','Servidor de diretório','Autenticação e políticas','Alta','Servidor lógico de diretório','Sistema: Windows Server (exemplo). Serviços relacionados: Active Directory, DNS e GPO.','Acompanhar disponibilidade dos serviços, replicação quando aplicável, uso de CPU/memória, espaço em disco e eventos do sistema.','Verificar serviço afetado, consultar eventos, validar conectividade e DNS; registrar evidências antes de qualquer alteração.'],
  ['SRV-LNX-001','Servidor Linux','Serviços internos e aplicações','Alta','Servidor Linux de aplicações','Sistema: Rocky Linux (exemplo). Gerenciamento de serviços por Systemd.','Acompanhar carga, memória, disco, status dos serviços e logs do sistema.','Verificar systemctl status, dependências, espaço em disco e logs; aplicar mudança somente após avaliar impacto.'],
  ['VM-MON-001','Máquina virtual','Monitoramento de infraestrutura','Média','VM dedicada a ferramentas de monitoramento','Hipervisor: Proxmox VE ou Hyper-V (exemplo). Pode hospedar componentes de coleta e visualização.','Acompanhar estado da VM, CPU, memória, armazenamento e conectividade.','Validar primeiro o nó físico e o armazenamento; depois verificar estado da VM e serviços internos.'],
  ['STO-BKP-001','Repositório de backup','Armazenamento de cópias','Alta','Destino de cópias de segurança','Capacidade, retenção e janela de backup definidos conforme política do ambiente.','Acompanhar capacidade, execução dos jobs, retenção e testes periódicos de restauração.','Investigar falhas de job, capacidade e conectividade; validar restauração em ambiente controlado.']
 ]},
 network:{title:'Redes e conectividade',assets:[
  ['SW-CORE-001','Switch de núcleo','Agregação de rede','Crítica','Agregação dos segmentos de rede','Gerenciamento por SNMP (exemplo). VLANs e portas documentadas conforme desenho lógico.','Acompanhar disponibilidade, uso de interfaces, erros, descartes, temperatura e estado das fontes.','Identificar interface e segmento afetados; verificar camada física, VLAN, gateway e logs antes de alterar configuração.'],
  ['RTR-EDGE-001','Roteador de borda','Roteamento e saída WAN','Alta','Interligação da LAN com a WAN','Interfaces WAN/LAN e rotas documentadas; endereços reservados para demonstração.','Acompanhar latência, perda de pacotes, disponibilidade dos links e utilização de interfaces.','Executar testes em sequência: link físico, interface, gateway, rota, DNS e destino externo.'],
  ['AP-WIFI-004','Ponto de acesso','Conectividade wireless','Média','Cobertura Wi-Fi de área administrativa','Controladora e SSIDs ilustrativos; sem credenciais ou rede real.','Acompanhar disponibilidade, clientes conectados, qualidade do sinal e interferência.','Verificar alimentação, uplink, VLAN, canal, potência e concentração de clientes.'],
  ['FW-EDGE-001','Firewall','Controle e segmentação','Crítica','Políticas de segurança e tráfego entre zonas','Fabricante/modelo não especificado; Sophos consta entre os conhecimentos do currículo.','Acompanhar estado do equipamento, uso de recursos, interfaces e eventos de segurança.','Analisar regra, origem, destino, serviço e logs; mudanças devem seguir aprovação e plano de reversão.']
 ]},
 endpoints:{title:'Estações e periféricos',assets:[
  ['PC-ADM-014','Estação de trabalho','Atendimento administrativo','Baixa','Computador de usuário','Sistema operacional e softwares devem ser registrados no inventário real.','Acompanhar saúde do disco, atualizações, antivírus, conectividade e chamados.','Identificar usuário e patrimônio; reproduzir o problema, verificar eventos e registrar solução.'],
  ['NB-TI-003','Notebook técnico','Suporte e administração','Média','Notebook de equipe de TI','Registro de patrimônio, responsável e condição de garantia.','Acompanhar atualizações, criptografia, integridade do disco e acesso remoto.','Validar rede, VPN/acesso remoto, políticas e logs; não armazenar senhas na documentação.'],
  ['PRN-ADM-002','Impressora de rede','Impressão departamental','Baixa','Impressora compartilhada via rede','Monitoramento por SNMP quando suportado; endereço fictício.','Acompanhar disponibilidade, papel, toner, alertas e contador de páginas.','Verificar painel local, conectividade, fila de impressão, consumíveis e mensagens de erro.']
 ]},
 monitoring:{title:'Monitoramento',assets:[
  ['ZBX-SRV-001','Servidor Zabbix','Coleta e alertas','Alta','Monitoramento de hosts, serviços e ativos','Itens por agente e SNMP; templates e triggers devem ser documentados por ativo.','Acompanhar fila de processamento, disponibilidade, proxies, histórico e eventos.','Validar host, interface, item, intervalo de coleta e trigger; confirmar se o alerta representa falha real.'],
  ['GRAFANA-001','Instância Grafana','Dashboards operacionais','Média','Visualização de métricas e indicadores','Datasources, pastas, dashboards e permissões documentados.','Acompanhar disponibilidade, consultas lentas e estado dos datasources.','Validar datasource, intervalo de tempo, variável e consulta antes de concluir que houve falha no ativo.'],
  ['PROM-001','Servidor Prometheus','Coleta de métricas','Média','Scrape de exporters e consulta PromQL','Targets, jobs, labels e intervalos definidos no arquivo de configuração do ambiente.','Acompanhar targets UP/DOWN, duração de scrape, regras e armazenamento.','Consultar /targets, verificar conectividade com exporter e validar configuração do job.']
 ]},
 ot:{title:'Ambiente industrial / OT',assets:[
  ['OT-GW-001','Gateway industrial','Comunicação entre segmentos','Crítica','Interligação controlada entre rede industrial e sistemas de supervisão','Protocolos possíveis dependem da arquitetura; exemplo não estabelece conexão Modbus ou OPC UA real.','Acompanhar disponibilidade, latência, interfaces e eventos de comunicação.','Validar camada física e segmentação; seguir procedimento de mudança e coordenação com operação.'],
  ['PLC-LINHA-01','Controlador lógico (CLP)','Controle de processo','Crítica','Controlador ilustrativo de uma linha de produção','Estado RUN/STOP e variáveis apresentados apenas como exemplo de ficha de ativo.','Acompanhar estado, alarmes, ciclo e variáveis autorizadas pelo responsável de automação.','Não alterar lógica ou parâmetros por rotina de TI; registrar alarme e acionar automação conforme procedimento.'],
  ['HMI-OP-001','Interface homem-máquina','Supervisão da operação','Alta','Visualização de processo e alarmes','Projeto de telas, permissões e comunicação devem ser documentados pela equipe responsável.','Acompanhar disponibilidade, comunicação com controlador e alarmes do supervisório.','Verificar conectividade e serviço de supervisão; preservar evidências e não reconhecer/limpar alarmes sem autorização.']
 ]}
};
function renderDocsSector(key){
 const d=docsData[key];if(!d)return;
 document.querySelector('#docs-sector-title').textContent=d.title;
 document.querySelector('#docs-count').textContent=`${String(d.assets.length).padStart(2,'0')} ATIVOS`;
 document.querySelector('#docs-assets').innerHTML=d.assets.map((a,i)=>`<tr><td><b>${a[0]}</b></td><td>${a[1]}</td><td>${a[2]}</td><td><span class="criticality ${a[3]==='Crítica'?'critical':a[3]==='Alta'?'high':a[3]==='Média'?'medium':'low'}">${a[3]}</span></td><td><button class="asset-open" data-asset="${i}" type="button">ABRIR ↗</button></td></tr>`).join('');
 document.querySelector('#docs-detail').innerHTML='<div class="docs-empty"><span>SELECIONE UM ATIVO</span><p>Abra um registro para visualizar sua ficha técnica e procedimentos de referência.</p></div>';
 document.querySelectorAll('.asset-open').forEach(btn=>btn.addEventListener('click',()=>renderAssetDetail(d.assets[Number(btn.dataset.asset)])));
}
function renderAssetDetail(a){
 document.querySelector('#docs-detail').innerHTML=`<div class="asset-detail-head"><div><small>FICHA TÉCNICA / ATIVO SELECIONADO</small><h3>${a[0]}</h3><p>${a[1]} · ${a[2]}</p></div><span class="criticality ${a[3]==='Crítica'?'critical':a[3]==='Alta'?'high':a[3]==='Média'?'medium':'low'}">${a[3]}</span></div><div class="asset-facts"><div><small>IDENTIFICAÇÃO</small><b>${a[0]}</b></div><div><small>CLASSIFICAÇÃO</small><b>${a[1]}</b></div><div><small>FINALIDADE</small><b>${a[2]}</b></div><div><small>CRITICIDADE</small><b>${a[3]}</b></div></div><div class="asset-doc-grid"><article><h4>Descrição técnica</h4><p>${a[4]}</p><h4>Parâmetros e dependências</h4><p>${a[5]}</p></article><article><h4>Rotina de acompanhamento</h4><p>${a[6]}</p><h4>Procedimento inicial de diagnóstico</h4><p>${a[7]}</p></article></div><div class="asset-doc-foot">MODELO DE DOCUMENTAÇÃO · DADOS FICTÍCIOS · VALIDAR PROCEDIMENTOS COM A EQUIPE RESPONSÁVEL</div>`;
}
document.querySelectorAll('.docs-sector').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.docs-sector').forEach(x=>x.classList.remove('active'));
 btn.classList.add('active');renderDocsSector(btn.dataset.sector);
}));
renderDocsSector('infra');

const sectionNavLinks=[...document.querySelectorAll('#nav a')];const sectionForLink=href=>href==='#top'?document.querySelector('.hero'):document.querySelector(href);if('IntersectionObserver' in window){const navObserver=new IntersectionObserver(entries=>{const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(!visible)return;const id=visible.target.matches('.hero')?'top':visible.target.id;sectionNavLinks.forEach(link=>{const current=link.getAttribute('href')===`#${id}`;link.classList.toggle('active',current);if(current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})},{rootMargin:'-20% 0px -60% 0px',threshold:[0,.2,.5]});sectionNavLinks.forEach(link=>{const target=sectionForLink(link.getAttribute('href'));if(target)navObserver.observe(target)})}
