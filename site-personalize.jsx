import React,{useEffect,useMemo,useState} from 'react';
import {asset} from './site-assets.js';
import {Sparkles,Palette,LayoutGrid,Navigation,Shapes,WandSparkles,Volume2,UserRound,MessageCircle,PanelsTopLeft,FolderHeart,SlidersHorizontal,Bell,Accessibility,Clapperboard,Clock,CalendarDays,Heart,Copy,Download,Upload,RotateCcw,Check,ChevronUp,ChevronDown,Eye,EyeOff,X,Play,Pause,Monitor,Smartphone,Move,Share2} from 'lucide-react';

export const DEFAULT_MIRA_PERSONALIZE={
  style:'Modern Glass',feedLayout:'list',feedSize:'normal',feedSpacing:14,navigation:'traditional',navLabels:true,iconPack:'minimal',
  motion:'hologram',motionSpeed:100,motionIntensity:70,reduceMotion:false,
  sounds:{notifications:true,messages:true,likes:true,interactions:true,navigation:false,volume:35,volumes:{notifications:35,messages:35,likes:35,interactions:35,navigation:25}},
  profile:{avatarFrame:'soft',avatarEffect:'none',bannerStyle:'wide',cardStyle:'glass',showTitles:true},
  dm:{bubble:'rounded',grouping:'comfortable',receive:'fade',readIndicator:'subtle',background:'glass',list:'comfortable',sounds:true},
  widgets:[],widgetSize:'medium',collection:'Galáxia Digital',
  feed:{borders:'soft',pinned:'glow',video:'theater'},
  notifications:{style:'cards',entry:'slide',duration:5,indicator:'dot',sounds:true},
  accessibility:{textScale:100,spacing:100,contrast:false,reduceMotion:false,largeControls:false,captions:true,simplified:false},
  componentOrder:['stories','composer','feed'],savedProfiles:[]
};

const SECTIONS=[
  ['styles','Mira Styles',Palette],['layout','Mira Layout',LayoutGrid],['navigation','Mira Navigation',Navigation],['icons','Mira Icons',Shapes],['motion','Mira Motion',WandSparkles],['sounds','Mira Sounds',Volume2],['profile','Mira Profile',UserRound],['dm','Mira DM Styles',MessageCircle],['widgets','Mira Widgets',PanelsTopLeft],['collections','Mira Collections',FolderHeart],['studio','Mira Studio',SlidersHorizontal],['feed','Personalização do feed',LayoutGrid],['notifications','Mira Notifications',Bell],['accessibility','Acessibilidade',Accessibility],['credits','Tela de créditos',Sparkles]
];
const STYLES=['Modern Glass','CyberTech','Minimal','Playful','Elegance','Holographic','Magazine','Compact'];
const MOTIONS=['Portal mágico','Chuva de partículas','Holograma digital','Onda de energia','Desfoque dimensional','Corte dimensional','Explosão estelar','Rotação 3D','Transformação','Transição Mirax','Transição Kwami'];
const WIDGETS=[['clock','Relógio digital'],['calendar','Calendário de eventos'],['kwami','Widget de Kwami'],['mirax','Widget de Mirax'],['shortcuts','Atalhos de equipes'],['notifications','Notificações'],['messages','Mensagens'],['activity','Atividades']];
const COLLECTIONS=['Galáxia Digital','Reino Mágico','RetroTech','Black Diamond','Coleção Sazonal','Evento Miraculous','MiraFriends Original'];
const clone=value=>JSON.parse(JSON.stringify(value));
function mergeConfig(saved={}){return {...clone(DEFAULT_MIRA_PERSONALIZE),...saved,sounds:{...DEFAULT_MIRA_PERSONALIZE.sounds,...saved.sounds,volumes:{...DEFAULT_MIRA_PERSONALIZE.sounds.volumes,...saved.sounds?.volumes}},profile:{...DEFAULT_MIRA_PERSONALIZE.profile,...saved.profile},dm:{...DEFAULT_MIRA_PERSONALIZE.dm,...saved.dm},feed:{...DEFAULT_MIRA_PERSONALIZE.feed,...saved.feed},notifications:{...DEFAULT_MIRA_PERSONALIZE.notifications,...saved.notifications},accessibility:{...DEFAULT_MIRA_PERSONALIZE.accessibility,...saved.accessibility},savedProfiles:Array.isArray(saved.savedProfiles)?saved.savedProfiles.slice(0,5):[]};}
function Choice({value,options,onChange}){return <div className="mira-choice-grid">{options.map(option=><button type="button" key={option} className={value===option?'selected':''} onClick={()=>onChange(option)}>{option}</button>)}</div>;}
function SwitchRow({label,checked,onChange,description}){return <label className="mira-switch-row"><span><b>{label}</b>{description&&<small>{description}</small>}</span><input type="checkbox" checked={Boolean(checked)} onChange={e=>onChange(e.target.checked)}/><i aria-hidden="true"/></label>;}
function RangeRow({label,value,min=0,max=100,step=1,onChange,suffix='%'}){return <label className="mira-range"><span>{label} <b>{value}{suffix}</b></span><input type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}/></label>;}
function SelectRow({label,value,options,onChange}){return <label className="mira-select-row"><span>{label}</span><select className="field" value={value} onChange={e=>onChange(e.target.value)}>{options.map(o=><option key={o} value={o}>{o}</option>)}</select></label>;}

export function MiraPersonalizeRuntime({config}){
  useEffect(()=>{
    const cfg=mergeConfig(config||(()=>{try{return JSON.parse(localStorage.getItem('mf-mira-personalize')||'{}')}catch{return {}}})());
    const root=document.documentElement;
    root.dataset.miraStyle=cfg.style.replaceAll(' ','-').toLowerCase();
    root.dataset.miraFeed=cfg.feedLayout;root.dataset.miraFeedSize=cfg.feedSize;
    root.dataset.miraNavigation=cfg.navigation;
    root.dataset.miraNavLabels=cfg.navLabels?'yes':'no';
    root.dataset.miraIcons=cfg.iconPack;
    root.style.setProperty('--mira-feed-gap',`${cfg.feedSpacing||14}px`);
    root.dataset.miraMotion=cfg.reduceMotion||cfg.accessibility?.reduceMotion?'reduced':cfg.motion.replaceAll(' ','-').toLowerCase();
    root.dataset.miraNotification=cfg.notifications.style;
    root.dataset.miraDm=cfg.dm.bubble;
    root.dataset.miraProfile=cfg.profile.avatarFrame;
    root.dataset.miraAvatarEffect=cfg.profile.avatarEffect;
    root.dataset.miraBanner=cfg.profile.bannerStyle;
    root.dataset.miraProfileCard=cfg.profile.cardStyle;
    root.dataset.miraProfileTitles=cfg.profile.showTitles?'yes':'no';
    root.dataset.miraDmGrouping=cfg.dm.grouping;
    root.dataset.miraDmReceive=cfg.dm.receive;
    root.dataset.miraDmBackground=cfg.dm.background;
    root.dataset.miraDmList=cfg.dm.list;
    root.dataset.miraDmRead=cfg.dm.readIndicator;
    root.dataset.miraFeedBorders=cfg.feed.borders;
    root.dataset.miraPinned=cfg.feed.pinned;
    root.dataset.miraVideo=cfg.feed.video;
    root.dataset.miraCollection=cfg.collection.toLowerCase().replaceAll(' ','-');
    root.dataset.miraWidgetSize=cfg.widgetSize;
    root.dataset.miraNotificationEntry=cfg.notifications.entry;
    root.dataset.miraNotificationIndicator=cfg.notifications.indicator;
    root.dataset.miraNavLabels=cfg.navLabels?'yes':'no';
    root.style.setProperty('--mira-text-scale',`${(cfg.accessibility?.textScale||100)/100}`);
    root.style.setProperty('--mira-spacing-scale',`${(cfg.accessibility?.spacing||100)/100}`);
    root.style.setProperty('--mira-control-scale',cfg.accessibility?.largeControls?'1.12':'1');
    root.style.setProperty('--mira-motion-speed',`${Math.max(40,Math.min(200,cfg.motionSpeed||100))}ms`);
    root.style.setProperty('--mira-motion-intensity',`${Math.max(0,Math.min(100,cfg.motionIntensity||70))/100}`);
    root.classList.toggle('mira-high-contrast',Boolean(cfg.accessibility?.contrast));
    root.classList.toggle('mira-simplified',Boolean(cfg.accessibility?.simplified));
    try{localStorage.setItem('mf-mira-personalize',JSON.stringify(cfg));}catch{}
    const applyOrder=()=>{
      document.querySelectorAll('video').forEach(video=>{try{Array.from(video.textTracks||[]).forEach(track=>{if(['captions','subtitles'].includes(track.kind))track.mode=cfg.accessibility?.captions?'showing':'hidden';});}catch{}});
      const feed=document.querySelector('.feed-page');if(!feed)return;
      feed.style.display='flex';feed.style.flexDirection='column';feed.style.gap=`${Math.max(4,cfg.feedSpacing||14)}px`;
      const selectors={stories:'.stories-row',composer:'.post-composer',feed:'.feed-post-list'};
      (cfg.componentOrder||[]).forEach((key,index)=>{const node=feed.querySelector(`:scope > ${selectors[key]||'.__none__'}`);if(node)node.style.order=String(index);});
    };
    applyOrder();
    const main=document.querySelector('.main-column');
    const observer=main&&window.MutationObserver?new MutationObserver(()=>applyOrder()):null;
    observer?.observe(main,{childList:true,subtree:true});
    const playSound=(frequency,category)=>{
      const sounds=cfg.sounds||{};const volume=Number(sounds.volumes?.[category]??sounds.volume??0);
      if(!sounds[category]||volume<=0||!window.AudioContext&&!window.webkitAudioContext)return;
      try{const Ctx=window.AudioContext||window.webkitAudioContext;const ctx=playSound.ctx||(playSound.ctx=new Ctx());if(ctx.state==='suspended')ctx.resume();const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.value=frequency;gain.gain.value=(volume/100)*.035;osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.065);}catch{}
    };
    const clickSound=event=>{
      const target=event.target?.closest?.('button,a,[role="button"]');if(!target)return;
      if(target.closest('.nav-item,.mobile-bottom-nav'))playSound(620,'navigation');
      else if(target.closest('.chat-compose,.chat-messages,.chat-panel')){if(cfg.dm?.sounds)playSound(520,'messages');}
      else if(target.closest('.like-button,.post-like,[aria-label*="Curtir"]'))playSound(780,'likes');
      else playSound(540,'interactions');
    };
    const notificationSound=()=>{if(cfg.notifications?.sounds)playSound(880,'notifications');};
    document.addEventListener('click',clickSound,true);document.addEventListener('mira:notification',notificationSound);
    return()=>{observer?.disconnect();document.removeEventListener('click',clickSound,true);document.removeEventListener('mira:notification',notificationSound);try{playSound.ctx?.close();}catch{}};
  },[config]);
  return null;
}

export function MiraWidgetDock({config,onNavigate}){
  const [time,setTime]=useState(()=>new Date());const [expanded,setExpanded]=useState(false);
  useEffect(()=>{const timer=setInterval(()=>setTime(new Date()),30000);return()=>clearInterval(timer);},[]);
  const cfg=mergeConfig(config||{});if(!cfg.widgets?.length)return null;
  const visible=cfg.widgets.map(id=>WIDGETS.find(w=>w[0]===id)).filter(Boolean);const targetFor={kwami:'kwami',mirax:'mirax',messages:'messages',notifications:'notifications',shortcuts:'friends',activity:'notifications'};
  return <aside className={`mira-widget-dock size-${cfg.widgetSize}`} aria-label="Widgets MiraFriends">
    <button className="mira-widget-toggle" onClick={()=>setExpanded(v=>!v)} aria-expanded={expanded}><Sparkles size={16}/><span>Widgets</span><span>{expanded?'−':'+'}</span></button>
    {expanded&&<div className="mira-widget-content">{visible.map(([id,label])=><button type="button" className="mira-widget" key={id} onClick={()=>targetFor[id]&&onNavigate?.(targetFor[id])}>
      {id==='clock'?<><Clock size={17}/><span><b>{time.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</b><small>{label}</small></span></>:id==='calendar'?<><CalendarDays size={17}/><span><b>{time.toLocaleDateString('pt-BR',{day:'2-digit',month:'short'})}</b><small>{label}</small></span></>:id==='kwami'?<><span className="mira-widget-emoji">✧</span><span><b>Seu Kwami</b><small>Pronto para conversar</small></span></>:id==='mirax'?<><Sparkles size={17}/><span><b>Mirax</b><small>Assistente do MiraFriends</small></span></>:id==='shortcuts'?<><Navigation size={17}/><span><b>Atalhos</b><small onClick={()=>onNavigate?.('mirax')}>Abrir Mirax</small></span></>:id==='notifications'?<><Bell size={17}/><span><b>Notificações</b><small>Central de avisos</small></span></>:id==='messages'?<><MessageCircle size={17}/><span><b>Mensagens</b><small>Abra o MiraDM</small></span></>:<><Heart size={17}/><span><b>Atividade</b><small>Seu universo em movimento</small></span></>}
    </button>)}</div>}
  </aside>;
}

export function MiraCreditsScreen({onClose,credits:creditsProp}){
  const credits=(Array.isArray(creditsProp)&&creditsProp.length?creditsProp:[{role:'Criador',name:'@mirafriendsequipe'},{role:'Disponibilizador da IA',name:'@ladysafaofc'},{role:'Apoio',name:'@o.wlzinn7'},{role:'Influencer e divulgação',name:'@felix_arg0s'},{role:'Programador',name:'@kaywill123'}]).map(x=>Array.isArray(x)?x:[x.role,x.name]);
  const [skip,setSkip]=useState(false);const [musicEnabled,setMusicEnabled]=useState(true);
  useEffect(()=>{if(!musicEnabled)return;const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;let ctx;let timer;let active=true;try{ctx=new Ctx();const master=ctx.createGain();master.gain.value=.035;master.connect(ctx.destination);const notes=[261.63,329.63,392,493.88,392,329.63,293.66,349.23,440,523.25,440,349.23];let index=0;const play=()=>{if(!active||ctx.state==='closed')return;const now=ctx.currentTime;const osc=ctx.createOscillator();const gain=ctx.createGain();osc.type='sine';osc.frequency.value=notes[index%notes.length];gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.16,now+.08);gain.gain.exponentialRampToValueAtTime(.0001,now+.75);osc.connect(gain);gain.connect(master);osc.start(now);osc.stop(now+.8);index++;};play();timer=setInterval(play,780);ctx.resume?.().catch(()=>{});}catch{}return()=>{active=false;clearInterval(timer);try{ctx?.close();}catch{}};},[musicEnabled]);
  return <div className={`mira-credits-overlay ${skip?'skipping':''}`} role="dialog" aria-modal="true" aria-label="Créditos MiraFriends">
    <div className="mira-credit-stars" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} style={{'--i':i,left:`${(i*37)%100}%`,top:`${(i*53)%100}%`,animationDelay:`${(i%6)*.22}s`,animationDuration:`${1.4+(i%5)*.4}s`}}/>)}</div>
    <div className="mira-credit-controls"><button className="mira-credit-skip" onClick={()=>setSkip(true)}>{skip?'Animação pulada':'Pular animação'}</button><button className="mira-credit-skip" onClick={()=>setMusicEnabled(v=>!v)}>{musicEnabled?'Desativar música':'Ativar música'}</button></div>
    <div className="mira-credits-stage"><div className="mira-credit-orbit orbit-one"/><div className="mira-credit-orbit orbit-two"/><div className="mira-credit-logo">✦</div><div className="mira-credit-kicker">UM UNIVERSO CRIADO EM CONJUNTO</div><h1>MiraFriends</h1><p className="mira-credit-subtitle">Toda grande jornada começa com uma ideia.</p>
      <div className="mira-credit-symbols" aria-label="Símbolos dos Miraculous">{['joaninha','gato','raposa','tartaruga','abelha'].map(slug=><img key={slug} src={asset(`asset-mira-${slug}-symbol.png`)} alt={`Símbolo ${slug}`} loading="lazy"/>)}</div>
      <div className="mira-credit-mirax"><b>✦ MIRAX</b><span>Uma presença especial nesta jornada digital.</span></div>
      <div className="mira-credit-list">{credits.map(([role,name],i)=><div className="mira-credit-item" key={`${role}-${i}`} style={{'--credit-index':i}}><small>{role}</small><b>{name}</b></div>)}</div>
      <div className="mira-credit-thanks">Obrigado por fazer parte desta história.</div><div className="mira-credit-footer">MIRAFRIENDS · UMA NOVA ERA CONTINUA</div>
    </div>
    <button className="mira-credit-close" onClick={onClose}><X size={16}/> Voltar ao aplicativo</button>
  </div>;
}

export default function MiraPersonalize({me,api,notify,onSaved}){
  const [config,setConfig]=useState(()=>mergeConfig(me?.preferences?.miraPersonalize));
  const [creditItems,setCreditItems]=useState([{role:'Criador',name:'@mirafriendsequipe'},{role:'Disponibilizador da IA',name:'@ladysafaofc'},{role:'Apoio',name:'@o.wlzinn7'},{role:'Influencer e divulgação',name:'@felix_arg0s'},{role:'Programador',name:'@kaywill123'}]);
  const [section,setSection]=useState('styles');const [saving,setSaving]=useState(false);const [credits,setCredits]=useState(false);const [presetName,setPresetName]=useState('');const [importBusy,setImportBusy]=useState(false);const [preview,setPreview]=useState(true);const [draggingOrder,setDraggingOrder]=useState(null);const [draggingWidget,setDraggingWidget]=useState(null);
  useEffect(()=>{setConfig(mergeConfig(me?.preferences?.miraPersonalize));},[me?.id,me?.preferences?.miraPersonalize]);
  useEffect(()=>{let alive=true;api('/api/public/credits').then(r=>{if(alive&&Array.isArray(r.items)&&r.items.length)setCreditItems(r.items);}).catch(()=>{});return()=>{alive=false;};},[api]);
  useEffect(()=>{
    const root=document.documentElement;
    root.dataset.miraStyle=config.style.replaceAll(' ','-').toLowerCase();root.dataset.miraFeed=config.feedLayout;root.dataset.miraFeedSize=config.feedSize;root.dataset.miraNavigation=config.navigation;root.dataset.miraNavLabels=config.navLabels?'yes':'no';root.dataset.miraIcons=config.iconPack;root.dataset.miraMotion=config.reduceMotion||config.accessibility?.reduceMotion?'reduced':config.motion.replaceAll(' ','-').toLowerCase();root.dataset.miraNotification=config.notifications.style;root.dataset.miraDm=config.dm.bubble;root.dataset.miraProfile=config.profile.avatarFrame;root.dataset.miraAvatarEffect=config.profile.avatarEffect;root.dataset.miraBanner=config.profile.bannerStyle;root.dataset.miraProfileCard=config.profile.cardStyle;root.dataset.miraProfileTitles=config.profile.showTitles?'yes':'no';root.dataset.miraDmGrouping=config.dm.grouping;root.dataset.miraDmReceive=config.dm.receive;root.dataset.miraDmBackground=config.dm.background;root.dataset.miraDmList=config.dm.list;root.dataset.miraDmRead=config.dm.readIndicator;root.dataset.miraFeedBorders=config.feed.borders;root.dataset.miraPinned=config.feed.pinned;root.dataset.miraVideo=config.feed.video;root.dataset.miraCollection=config.collection.toLowerCase().replaceAll(' ','-');root.dataset.miraWidgetSize=config.widgetSize;root.dataset.miraNotificationEntry=config.notifications.entry;root.dataset.miraNotificationIndicator=config.notifications.indicator;root.style.setProperty('--mira-feed-gap',`${config.feedSpacing||14}px`);root.style.setProperty('--mira-motion-speed',`${config.motionSpeed||100}ms`);root.style.setProperty('--mira-motion-intensity',`${(config.motionIntensity||70)/100}`);root.style.setProperty('--mira-text-scale',`${(config.accessibility?.textScale||100)/100}`);root.style.setProperty('--mira-spacing-scale',`${(config.accessibility?.spacing||100)/100}`);root.style.setProperty('--mira-control-scale',config.accessibility?.largeControls?'1.12':'1');root.classList.toggle('mira-high-contrast',Boolean(config.accessibility?.contrast));root.classList.toggle('mira-simplified',Boolean(config.accessibility?.simplified));
    document.querySelectorAll('video').forEach(video=>{try{Array.from(video.textTracks||[]).forEach(track=>{if(['captions','subtitles'].includes(track.kind))track.mode=config.accessibility?.captions?'showing':'hidden';});}catch{}});
    const feed=document.querySelector('.feed-page');if(feed){feed.style.display='flex';feed.style.flexDirection='column';feed.style.gap=`${Math.max(4,config.feedSpacing||14)}px`;const selectors={stories:'.stories-row',composer:'.post-composer',feed:'.feed-post-list'};(config.componentOrder||[]).forEach((key,index)=>{const node=feed.querySelector(`:scope > ${selectors[key]||'.__none__'}`);if(node)node.style.order=String(index);});}
  },[config]);
  const update=(key,value)=>setConfig(old=>({...old,[key]:value}));
  const nested=(group,key,value)=>setConfig(old=>({...old,[group]:{...old[group],[key]:value}}));
  const toggleWidget=id=>update('widgets',config.widgets.includes(id)?config.widgets.filter(x=>x!==id):[...config.widgets,id]);
  const moveWidget=(index,step)=>{const order=[...config.widgets],next=index+step;if(next<0||next>=order.length)return;[order[index],order[next]]=[order[next],order[index]];update('widgets',order);};
  const save=async(next=config)=>{setSaving(true);try{const result=await api('/api/account/settings',{method:'PATCH',body:{preferences:{miraPersonalize:next}}});try{localStorage.setItem('mf-mira-personalize',JSON.stringify(next));}catch{}onSaved?.(result.user||result);notify('Sua personalização foi salva e sincronizada na conta.');}catch(e){notify(`Não foi possível sincronizar agora: ${e.message}. A prévia continua aplicada neste aparelho.`);}finally{setSaving(false);}};
  const reset=async()=>{const next=clone(DEFAULT_MIRA_PERSONALIZE);setConfig(next);await save(next);};
  const savePreset=()=>{const name=presetName.trim();if(!name)return notify('Dê um nome para esta configuração.');if(config.savedProfiles.length>=5)return notify('Você já salvou cinco configurações. Exclua uma antes de criar outra.');const next={...config,savedProfiles:[...config.savedProfiles,{id:`preset-${Date.now()}`,name,config:{...config,savedProfiles:[]}}]};setConfig(next);setPresetName('');save(next);};
  const applyPreset=item=>{const next=mergeConfig({...item.config,savedProfiles:config.savedProfiles});setConfig(next);save(next);};
  const removePreset=id=>{const next={...config,savedProfiles:config.savedProfiles.filter(x=>x.id!==id)};setConfig(next);save(next);};
  const exportPreset=async()=>{const payload=JSON.stringify({app:'MiraFriends',format:1,config:{...config,savedProfiles:[]}},null,2);try{await navigator.clipboard.writeText(payload);notify('Configuração copiada. Compartilhe o texto com um amigo.');}catch{const blob=new Blob([payload],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='mirafriends-personalizacao.json';a.click();URL.revokeObjectURL(url);}};
  const importPreset=async file=>{if(!file)return;setImportBusy(true);try{const data=JSON.parse(await file.text());if(data?.app!=='MiraFriends'||!data?.config)throw new Error('Arquivo de personalização inválido.');const next=mergeConfig({...config,...data.config,savedProfiles:config.savedProfiles});setConfig(next);await save(next);notify('Configuração importada.');}catch(e){notify(e.message||'Não foi possível importar o arquivo.');}finally{setImportBusy(false);}};
  const moveOrder=(index,step)=>{const order=[...config.componentOrder];const next=index+step;if(next<0||next>=order.length)return;[order[index],order[next]]=[order[next],order[index]];update('componentOrder',order);};
  const active=useMemo(()=>SECTIONS.find(s=>s[0]===section),[section]);
  return <div className="mira-personalize">
    <div className="section-heading"><div><span className="pill">PROJETO MIRAPERSONALIZE</span><h2 style={{marginTop:8}}>Personalização completa</h2><p>Monte sua própria experiência sem alterar as cores, os fundos ou a identidade oficial do seu Miraculous.</p></div><Sparkles size={27} color="var(--accent-soft)"/></div>
    <div className="mira-personalize-layout">
      <nav className="mira-personalize-nav" aria-label="Categorias de personalização">{SECTIONS.map(([id,label,Icon])=><button type="button" className={section===id?'active':''} key={id} onClick={()=>setSection(id)}><Icon size={16}/><span>{label}</span></button>)}</nav>
      <section className="mira-personalize-editor">
        <div className="mira-personalize-title"><div><small>PERSONALIZAÇÃO</small><h3>{active?.[1]}</h3></div><button className="soft-button" onClick={()=>setPreview(v=>!v)}><Eye size={15}/>{preview?'Ocultar prévia':'Mostrar prévia'}</button></div>
        {section==='styles'&&<><p className="tiny muted">Escolha uma interface predefinida. Ela muda superfícies, espaçamento e disposição, não o esquema de cores do Miraculous.</p><Choice value={config.style} options={STYLES} onChange={v=>update('style',v)}/></>}
        {section==='layout'&&<><SelectRow label="Organização da tela inicial" value={config.feedLayout} options={['list','cards','mosaic','fullscreen','magazine']} onChange={v=>update('feedLayout',v)}/><SelectRow label="Tamanho dos componentes" value={config.feedSize} options={['compact','normal','large']} onChange={v=>update('feedSize',v)}/><RangeRow label="Espaçamento entre elementos" value={config.feedSpacing} min={4} max={28} suffix=" px" onChange={v=>update('feedSpacing',v)}/><div className="mira-order-list"><b>Ordem dos elementos da página inicial</b>{config.componentOrder.map((id,i)=><div className={`mira-order-item ${draggingOrder===id?'dragging':''}`} key={id} draggable onDragStart={()=>setDraggingOrder(id)} onDragOver={e=>e.preventDefault()} onDrop={()=>{if(draggingOrder&&draggingOrder!==id){const order=[...config.componentOrder];const from=order.indexOf(draggingOrder),to=order.indexOf(id);order.splice(from,1);order.splice(to,0,draggingOrder);update('componentOrder',order);}setDraggingOrder(null);}} onDragEnd={()=>setDraggingOrder(null)}><Move size={15}/>{id==='stories'?'Stories':id==='composer'?'Criar publicação':'Feed'}<span/><button className="icon-button" onClick={()=>moveOrder(i,-1)} disabled={i===0}><ChevronUp size={15}/></button><button className="icon-button" onClick={()=>moveOrder(i,1)} disabled={i===config.componentOrder.length-1}><ChevronDown size={15}/></button></div>)}</div></>}
        {section==='navigation'&&<><Choice value={config.navigation} options={['traditional','floating','side','radial','minimal']} onChange={v=>update('navigation',v)}/><SwitchRow label="Exibir legendas dos ícones" checked={config.navLabels} onChange={v=>update('navLabels',v)}/><p className="tiny muted">No celular, a navegação respeita a área segura e mantém os atalhos acessíveis.</p></>}
        {section==='icons'&&<><Choice value={config.iconPack} options={['minimal','futuristic','holographic','rounded','illustrated','geometric','themed']} onChange={v=>update('iconPack',v)}/><p className="tiny muted">O pacote altera o tratamento dos ícones, mantendo os símbolos e nomes das funções reconhecíveis.</p></>}
        {section==='motion'&&<><Choice value={config.motion} options={MOTIONS} onChange={v=>update('motion',v)}/><RangeRow label="Velocidade das animações" value={config.motionSpeed} min={40} max={200} step={10} onChange={v=>update('motionSpeed',v)}/><RangeRow label="Intensidade dos efeitos" value={config.motionIntensity} min={0} max={100} onChange={v=>update('motionIntensity',v)}/><SwitchRow label="Reduzir movimentos" checked={config.reduceMotion} onChange={v=>update('reduceMotion',v)}/><button className="soft-button" onClick={()=>{document.documentElement.dataset.miraPreviewMotion='1';setTimeout(()=>delete document.documentElement.dataset.miraPreviewMotion,1600);}}><Play size={15}/>Pré-visualizar animação</button></>}
        {section==='sounds'&&<>{[['notifications','Notificações'],['messages','Mensagens'],['likes','Curtidas'],['interactions','Interações'],['navigation','Navegação']].map(([id,label])=><React.Fragment key={id}><SwitchRow label={`Sons de ${label.toLowerCase()}`} checked={config.sounds[id]} onChange={v=>nested('sounds',id,v)}/><RangeRow label={`Volume: ${label.toLowerCase()}`} value={config.sounds.volumes?.[id]??config.sounds.volume} onChange={v=>nested('sounds','volumes',{...config.sounds.volumes,[id]:v})}/></React.Fragment>)}</>}
        {section==='profile'&&<><SelectRow label="Moldura de avatar" value={config.profile.avatarFrame} options={['none','soft','double','diamond','orbit','miraculous']} onChange={v=>nested('profile','avatarFrame',v)}/><SelectRow label="Efeito animado da foto" value={config.profile.avatarEffect} options={['none','pulse','sparkle','orbit']} onChange={v=>nested('profile','avatarEffect',v)}/><SelectRow label="Formato do banner" value={config.profile.bannerStyle} options={['wide','cinematic','rounded','minimal']} onChange={v=>nested('profile','bannerStyle',v)}/><SelectRow label="Cartão de perfil" value={config.profile.cardStyle} options={['glass','minimal','identity','magazine']} onChange={v=>nested('profile','cardStyle',v)}/><SwitchRow label="Exibir títulos especiais" checked={config.profile.showTitles} onChange={v=>nested('profile','showTitles',v)}/><p className="tiny muted">Estas opções decoram a apresentação; não alteram a foto, o banner nem o Miraculous salvo no perfil.</p></>}
        {section==='dm'&&<><SelectRow label="Formato das bolhas" value={config.dm.bubble} options={['rounded','square','pill','outline']} onChange={v=>nested('dm','bubble',v)}/><SelectRow label="Agrupamento de mensagens" value={config.dm.grouping} options={['comfortable','compact','separated']} onChange={v=>nested('dm','grouping',v)}/><SelectRow label="Efeito de recebimento" value={config.dm.receive} options={['fade','slide','pop','none']} onChange={v=>nested('dm','receive',v)}/><SelectRow label="Indicador de leitura" value={config.dm.readIndicator} options={['subtle','icon','text']} onChange={v=>nested('dm','readIndicator',v)}/><SelectRow label="Fundo da conversa" value={config.dm.background} options={['glass','plain','pattern']} onChange={v=>nested('dm','background',v)}/><SelectRow label="Lista de conversas" value={config.dm.list} options={['comfortable','compact','cards']} onChange={v=>nested('dm','list',v)}/><SwitchRow label="Sons de mensagens" checked={config.dm.sounds} onChange={v=>nested('dm','sounds',v)}/></>}
        {section==='widgets'&&<><p className="tiny muted">Ative os widgets que deseja ver no pequeno painel flutuante do aplicativo.</p>{WIDGETS.map(([id,label])=><SwitchRow key={id} label={label} checked={config.widgets.includes(id)} onChange={()=>toggleWidget(id)}/>)}{config.widgets.length>0&&<div className="mira-order-list"><b>Ordem dos widgets (arraste para reorganizar)</b>{config.widgets.map((id,index)=>{const label=WIDGETS.find(item=>item[0]===id)?.[1]||id;return <div className={`mira-order-item ${draggingWidget===id?'dragging':''}`} key={id} draggable onDragStart={()=>setDraggingWidget(id)} onDragOver={e=>e.preventDefault()} onDrop={()=>{if(draggingWidget&&draggingWidget!==id){const order=[...config.widgets];const from=order.indexOf(draggingWidget),to=order.indexOf(id);order.splice(from,1);order.splice(to,0,draggingWidget);update('widgets',order);}setDraggingWidget(null);}} onDragEnd={()=>setDraggingWidget(null)}><Move size={15}/><span>{label}</span><div className="mira-widget-order-controls"><button type="button" className="icon-button" aria-label={`Mover ${label} para cima`} disabled={index===0} onClick={()=>moveWidget(index,-1)}><ChevronUp size={14}/></button><button type="button" className="icon-button" aria-label={`Mover ${label} para baixo`} disabled={index===config.widgets.length-1} onClick={()=>moveWidget(index,1)}><ChevronDown size={14}/></button></div></div>})}</div>}<SelectRow label="Tamanho do painel" value={config.widgetSize} options={['small','medium','large']} onChange={v=>update('widgetSize',v)}/></>}
        {section==='collections'&&<><Choice value={config.collection} options={COLLECTIONS} onChange={v=>update('collection',v)}/><p className="tiny muted">Coleções mudam ornamentos e texturas de interface. A paleta oficial de cada Miraculous permanece preservada.</p></>}
        {section==='studio'&&<><div className="mira-studio-preview"><span className="mira-preview-brand">✦ MiraFriends</span><div className="mira-preview-cards"><i/><i/><i/></div><small>{config.style} · {config.feedLayout} · {config.navigation}</small></div><div className="row" style={{gap:8,flexWrap:'wrap'}}><input className="field" style={{flex:1,minWidth:120}} placeholder="Nome da configuração" value={presetName} onChange={e=>setPresetName(e.target.value)}/><button className="primary-button" onClick={savePreset} disabled={config.savedProfiles.length>=5}><Check size={15}/>Salvar configuração</button></div><div className="mira-saved-presets">{config.savedProfiles.map(item=><div className="mira-order-item" key={item.id}><b>{item.name}</b><span/><button className="soft-button" onClick={()=>applyPreset(item)}>Aplicar</button><button className="icon-button" onClick={()=>removePreset(item.id)} title="Excluir"><X size={15}/></button></div>)}{!config.savedProfiles.length&&<p className="tiny muted">Você ainda não salvou configurações. O limite é de cinco.</p>}</div><div className="row" style={{flexWrap:'wrap'}}><button className="soft-button" onClick={exportPreset}><Copy size={15}/>Compartilhar / copiar</button><label className="soft-button"><Upload size={15}/>{importBusy?'Importando...':'Importar configuração'}<input type="file" accept="application/json,.json" hidden onChange={e=>importPreset(e.target.files?.[0])}/></label></div></>}
        {section==='feed'&&<><Choice value={config.feedLayout} options={['list','cards','mosaic','fullscreen','magazine']} onChange={v=>update('feedLayout',v)}/><SelectRow label="Bordas das publicações" value={config.feed.borders} options={['none','soft','decorative']} onChange={v=>nested('feed','borders',v)}/><SelectRow label="Publicações fixadas" value={config.feed.pinned} options={['glow','frame','minimal']} onChange={v=>nested('feed','pinned',v)}/><SelectRow label="Visualização de vídeos" value={config.feed.video} options={['theater','compact','immersive']} onChange={v=>nested('feed','video',v)}/></>}
        {section==='notifications'&&<><SelectRow label="Formato" value={config.notifications.style} options={['cards','floating','compact']} onChange={v=>nested('notifications','style',v)}/><SelectRow label="Animação de entrada" value={config.notifications.entry} options={['slide','fade','pop','none']} onChange={v=>nested('notifications','entry',v)}/><RangeRow label="Duração visual" value={config.notifications.duration} min={2} max={12} suffix=" s" onChange={v=>nested('notifications','duration',v)}/><SelectRow label="Indicador" value={config.notifications.indicator} options={['dot','pill','ring','none']} onChange={v=>nested('notifications','indicator',v)}/><SwitchRow label="Sons personalizados" checked={config.notifications.sounds} onChange={v=>nested('notifications','sounds',v)}/></>}
        {section==='accessibility'&&<><RangeRow label="Tamanho do texto" value={config.accessibility.textScale} min={85} max={140} step={5} onChange={v=>nested('accessibility','textScale',v)}/><RangeRow label="Espaçamento" value={config.accessibility.spacing} min={80} max={140} step={5} onChange={v=>nested('accessibility','spacing',v)}/><SwitchRow label="Contraste reforçado" checked={config.accessibility.contrast} onChange={v=>nested('accessibility','contrast',v)}/><SwitchRow label="Redução de movimentos" checked={config.accessibility.reduceMotion} onChange={v=>nested('accessibility','reduceMotion',v)}/><SwitchRow label="Controles maiores" checked={config.accessibility.largeControls} onChange={v=>nested('accessibility','largeControls',v)}/><SwitchRow label="Preferir legendas em vídeos" checked={config.accessibility.captions} onChange={v=>nested('accessibility','captions',v)}/><SwitchRow label="Navegação simplificada" checked={config.accessibility.simplified} onChange={v=>nested('accessibility','simplified',v)}/></>}
        {section==='credits'&&<><div className="mira-credits-preview"><div className="mira-credit-mini-logo">✦</div><h3>Uma criação feita em equipe</h3><p>Reconhecendo quem ajudou a construir o universo MiraFriends.</p><button className="primary-button" onClick={()=>setCredits(true)}><Play size={15}/>Abrir tela de créditos animada</button></div>{creditItems.map(({role,name},i)=><div className="mira-credit-row" key={`${role}-${i}`}><span>{role}</span><b>{name}</b></div>)}</>}
        {preview&&section!=='credits'&&<div className="mira-live-preview"><div className="mira-live-preview-header"><span>PRÉ-VISUALIZAÇÃO</span><span>{config.style}</span></div><div className="mira-live-preview-brand"><i>✦</i><b>MiraFriends</b><small>{config.collection}</small></div><div className="mira-live-preview-layout"><div/><div/><div/></div><p>Assim sua interface aparecerá com o Miraculous atual, sem trocar suas cores oficiais.</p></div>}
        <div className="mira-personalize-actions"><button className="soft-button" onClick={reset} disabled={saving}><RotateCcw size={15}/>Restaurar original</button><button className="primary-button" onClick={()=>save()} disabled={saving}>{saving?'Salvando...':'Aplicar e sincronizar'}</button></div>
      </section>
    </div>
    {credits&&<MiraCreditsScreen credits={creditItems} onClose={()=>setCredits(false)}/>}
  </div>;
}
