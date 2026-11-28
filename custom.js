// ===== DEFAULTS =====
const CD = {
  bg:null, bgOpacity:100, bgSize:'cover', bgPosX:50, bgPosY:50, bgZoom:100,
  bgOverlay:0, bgGrad:false, bgGradA:'#1a0533', bgGradB:'#001a33', bgGradAngle:135,
  blurAmt:12,
  accent:'#7c5cfc',
  cardBgColor:'#1e2340', cardBgOpacity:80, cardTextColor:'#e8eaf6', cardMetaColor:'#9095b5',
  cardShadow:true, cardShadowColor:'#000000', cardShadowOpacity:30,
  borderColorRaw:'#2d3358', borderWidth:1, borderOpacity:100, borderRadius:12,
  headerColor:'#131629', headerOpacity:85, pageBgColor:'#0d0f1a',
  font:'Inter', fontSize:15,
  tabAnime:'#f97316', tabGames:'#06b6d4', tabSeries:'#a855f7', tabFilms:'#ec4899',
  showStats:true, showSearch:true,
  icons:{
    anime:null, games:null, series:null, films:null,
    fab:null, check:null, edit:null, del:null, logo:null,
    search:null
  },
  customCats:[],
  rgb:{ border:false, text:false, accent:false, header:false, card:false, metaText:false, speed:3, sat:80, light:55 },
  ui:{ layout:'top', tools:'collapse', toolsOpen:false, view:'list', colsM:1, galMin:150, maxw:860, gap:10, tl:1, btnS:30, pw:46, cardSize:100, showPoster:true, showNotes:true, showChips:true, chipsWrap:false, actHover:false, showSync:true, logo:'', posterColor:true, glow:0, glowC:'#7c5cfc', grad:false, gA:'#7c5cfc', gB:'#ec4899', par:false, parS:20, css:'', nav:false, fabL:false, hide:true, cols:2, dens:1, vib:true, video:'', split:false },
  constructorMode: false,
  customFont: null,
};
let C = JSON.parse(JSON.stringify(CD));

// ===== RGB ENGINE =====
let rgbHue = 0, rgbRaf = null;
function anyRgbOn(){ return ['border','text','accent','header','card','metaText'].some(k=>C.rgb[k]); }
function hsl(h,s,l){ return `hsl(${h},${s}%,${l}%)`; }
function hsla(h,s,l,a){ return `hsla(${h},${s}%,${l}%,${a})`; }

function startRgb(){ if(rgbRaf)return; (function tick(){ applyRgbFrame(); rgbHue=(rgbHue+360/(60*C.rgb.speed))%360; rgbRaf=requestAnimationFrame(tick); })(); }
function stopRgb(){ if(rgbRaf){cancelAnimationFrame(rgbRaf);rgbRaf=null;} }

function applyRgbFrame(){
  const h=rgbHue, s=C.rgb.sat, l=C.rgb.light, r=document.documentElement;
  if(C.rgb.border) r.style.setProperty('--border-color', hsla(h,s,l,C.borderOpacity/100));
  if(C.rgb.text){ document.querySelectorAll('.item-title').forEach(el=>el.style.color=hsl(h,s,l)); r.style.setProperty('--card-text',hsl(h,s,l)); r.style.setProperty('--card-meta-text',hsl((h+40)%360,s,l)); }
  if(C.rgb.metaText) document.querySelectorAll('.item-meta').forEach(el=>el.style.color=hsl((h+40)%360,s,l));
  if(C.rgb.accent){ r.style.setProperty('--accent',hsl(h,s,l)); r.style.setProperty('--accent2',hsl((h+30)%360,s,Math.min(l+15,90))); r.style.setProperty('--accent-glow',hsla(h,s,l,0.3)); }
  if(C.rgb.header) r.style.setProperty('--header-bg', hsla(h,s,Math.max(l-30,10),C.headerOpacity/100));
  if(C.rgb.card)   r.style.setProperty('--card-bg',   hsla(h,s,Math.max(l-30,10),C.cardBgOpacity/100));
}

function toggleRgb(key,val){ C.rgb[key]=val; saveCustom(); if(anyRgbOn())startRgb(); else{stopRgb();applyCustom();} }
function setRgbSpeed(v){ C.rgb.speed=+v; document.getElementById('rgbSpeedVal').textContent=v+'с'; saveCustom(); }
function setRgbSat(v)  { C.rgb.sat=+v;   document.getElementById('rgbSatVal').textContent=v+'%';   saveCustom(); }
function setRgbLight(v){ C.rgb.light=+v;  document.getElementById('rgbLightVal').textContent=v+'%'; saveCustom(); }

// ===== ПРЕСЕТЫ (шаблоны) =====
const PRESETS = {
  'Минимал': { accent:'#ffffff', pageBgColor:'#0a0a0a', cardBgColor:'#1a1a1a', cardTextColor:'#e0e0e0', cardMetaColor:'#888', borderColorRaw:'#333', borderRadius:4, font:'Inter', fontSize:14, rgb:{border:false,text:false,accent:false,header:false,card:false,metaText:false,speed:3,sat:80,light:55}, ui:{glow:0,grad:false,par:false,showPoster:true,showNotes:true,showChips:true,view:'list',cols:2,dens:1} },
  'Неон': { accent:'#00f0ff', pageBgColor:'#05000f', cardBgColor:'#12002b', cardTextColor:'#e0faff', borderColorRaw:'#ff00e6', borderRadius:8, font:'Russo One', rgb:{border:true,text:true,accent:true,header:true,card:false,metaText:true,speed:2,sat:90,light:60}, ui:{glow:20,glowC:'#00f0ff',grad:true,gA:'#00f0ff',gB:'#ff00e6',par:true,parS:25,showPoster:true,showNotes:true,showChips:true,view:'list',cols:2,dens:1} },
  'Сакура': { accent:'#ff7eb6', pageBgColor:'#1a0f14', cardBgColor:'#2a1520', cardTextColor:'#ffe6ef', cardMetaColor:'#d9a3b8', borderColorRaw:'#ff9ec7', borderRadius:16, font:'Comfortaa', fontSize:15, rgb:{border:false,text:false,accent:false,header:false,card:false,metaText:false,speed:3,sat:80,light:55}, ui:{glow:8,glowC:'#ff7eb6',grad:false,par:true,parS:15,showPoster:true,showNotes:true,showChips:true,view:'list',cols:2,dens:1} },
  'Терминал': { accent:'#22ff66', pageBgColor:'#000000', cardBgColor:'#001a08', cardTextColor:'#22ff66', cardMetaColor:'#14a040', borderColorRaw:'#22ff66', borderWidth:1, borderRadius:2, font:'Fira Code', fontSize:13, rgb:{border:false,text:false,accent:false,header:false,card:false,metaText:false,speed:3,sat:80,light:55}, ui:{glow:0,grad:false,par:false,showPoster:false,showNotes:true,showChips:true,view:'list',cols:1,dens:1.2} },
  'Галерея': { accent:'#a855f7', pageBgColor:'#0d0f1a', cardBgColor:'#1e2340', cardTextColor:'#e8eaf6', borderRadius:12, font:'Inter', fontSize:14, rgb:{border:false,text:false,accent:false,header:false,card:false,metaText:false,speed:3,sat:80,light:55}, ui:{glow:5,glowC:'#a855f7',grad:false,par:false,showPoster:true,showNotes:false,showChips:false,view:'gal',cols:3,dens:1,galMin:180} },
  'Компакт': { accent:'#7c5cfc', pageBgColor:'#0d0f1a', cardBgColor:'#1e2340', cardTextColor:'#e8eaf6', borderRadius:8, font:'Inter', fontSize:12, rgb:{border:false,text:false,accent:false,header:false,card:false,metaText:false,speed:3,sat:80,light:55}, ui:{glow:0,grad:false,par:false,showPoster:false,showNotes:false,showChips:true,view:'cmp',cols:1,dens:1.4,tl:1} },
  'Ретро': { accent:'#f59e0b', pageBgColor:'#1b1033', cardBgColor:'#2b1b52', cardTextColor:'#fff3c4', borderColorRaw:'#f59e0b', borderWidth:3, borderRadius:0, font:'Press Start 2P', fontSize:10, rgb:{border:false,text:false,accent:false,header:false,card:false,metaText:false,speed:3,sat:80,light:55}, ui:{glow:0,grad:false,par:false,showPoster:true,showNotes:true,showChips:true,view:'list',cols:2,dens:1} },
  'Океан': { accent:'#06b6d4', pageBgColor:'#0a1628', cardBgColor:'#0f2847', cardTextColor:'#e0f4ff', cardMetaColor:'#7dd3fc', borderColorRaw:'#06b6d4', borderRadius:14, font:'Nunito', fontSize:15, rgb:{border:false,text:false,accent:false,header:false,card:false,metaText:false,speed:3,sat:80,light:55}, ui:{glow:10,glowC:'#06b6d4',grad:false,par:true,parS:20,showPoster:true,showNotes:true,showChips:true,view:'list',cols:2,dens:1} },
  'Закат': { accent:'#ec4899', pageBgColor:'#1a0f0f', cardBgColor:'#2a1520', cardTextColor:'#ffe6ef', cardMetaColor:'#f9a8d4', borderColorRaw:'#ec4899', borderRadius:12, font:'Raleway', fontSize:15, rgb:{border:false,text:false,accent:false,header:false,card:false,metaText:false,speed:3,sat:80,light:55}, ui:{glow:12,glowC:'#ec4899',grad:true,gA:'#ec4899',gB:'#f97316',par:true,parS:18,showPoster:true,showNotes:true,showChips:true,view:'list',cols:2,dens:1} },
  'Лес': { accent:'#22c55e', pageBgColor:'#0a1a0f', cardBgColor:'#0f2a15', cardTextColor:'#e0ffe6', cardMetaColor:'#86efac', borderColorRaw:'#22c55e', borderRadius:10, font:'Comfortaa', fontSize:14, rgb:{border:false,text:false,accent:false,header:false,card:false,metaText:false,speed:3,sat:80,light:55}, ui:{glow:8,glowC:'#22c55e',grad:false,par:true,parS:15,showPoster:true,showNotes:true,showChips:true,view:'list',cols:2,dens:1} },
  'Киберпанк': { accent:'#f97316', pageBgColor:'#0a0a0f', cardBgColor:'#12121a', cardTextColor:'#f0f0ff', borderColorRaw:'#f97316', borderWidth:2, borderRadius:0, font:'Fira Code', fontSize:13, rgb:{border:true,text:false,accent:true,header:true,card:false,metaText:false,speed:1.5,sat:100,light:65}, ui:{glow:25,glowC:'#f97316',grad:true,gA:'#f97316',gB:'#a855f7',par:true,parS:30,showPoster:true,showNotes:true,showChips:true,view:'list',cols:2,dens:1} },
  'Minecraft': { accent:'#5cb85c', pageBgColor:'#1a1a2e', cardBgColor:'#2a2a3e', cardTextColor:'#ffffff', borderColorRaw:'#5cb85c', borderWidth:2, borderRadius:0, font:'Minecraft', fontSize:14, rgb:{border:false,text:false,accent:false,header:false,card:false,metaText:false,speed:3,sat:80,light:55}, ui:{glow:0,grad:false,par:false,showPoster:true,showNotes:true,showChips:true,view:'list',cols:2,dens:1} },
};

function applyPreset(name) {
  const p = PRESETS[name]; if (!p) return;
  const { ui, rgb, ...rest } = p;
  Object.assign(C, rest);
  if (ui) C.ui = { ...C.ui, ...ui };
  if (rgb) C.rgb = { ...C.rgb, ...rgb };
  saveCustom(); applyCustom(); syncControls(); if (anyRgbOn()) startRgb(); else stopRgb();
  toast('Применён шаблон: ' + name);
}
function exportPreset() {
  const name = (document.getElementById('presetName')?.value || 'preset').trim();
  const { bg, icons, customCats, rgb, ...p } = C;
  const data = { ...p, ui: { ...C.ui }, rgb: { ...C.rgb }, name, ts: Date.now() };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name + '.json';
  a.click(); URL.revokeObjectURL(url);
  toast('Пресет экспортирован');
}

function importPreset(inp) {
  const f = inp.files[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      const { ui, rgb, ...rest } = data;
      Object.assign(C, rest);
      if (ui) C.ui = { ...C.ui, ...ui };
      if (rgb) C.rgb = { ...C.rgb, ...rgb };
      saveCustom(); applyCustom(); syncControls();
      if (anyRgbOn()) startRgb(); else stopRgb();
      toast('Пресет импортирован: ' + (data.name || f.name));
      renderConstructor();
    } catch (err) {
      toast('Ошибка импорта: ' + err.message);
    }
  };
  reader.readAsText(f);
}
function toggleFocusMode() { document.body.classList.toggle('focus-mode'); C.ui = C.ui || {}; C.ui.focusMode = document.body.classList.contains('focus-mode'); saveCustom(); }
function toggleReadingMode() { document.body.classList.toggle('reading-mode'); C.ui = C.ui || {}; C.ui.readingMode = document.body.classList.contains('reading-mode'); saveCustom(); }
function toggleStatusColors() { document.body.classList.toggle('status-colors'); C.ui = C.ui || {}; C.ui.statusColors = document.body.classList.contains('status-colors'); saveCustom(); }
function openLightbox(url) { const lb = document.createElement('div'); lb.className = 'lightbox'; lb.innerHTML = `<img src="${url}">`; lb.onclick = () => lb.remove(); document.body.appendChild(lb); }
function haptic(type) { if (navigator.vibrate) { const patterns = { light: 10, medium: 25, heavy: 50, success: [10, 50, 10], error: [50, 30, 50] }; navigator.vibrate(patterns[type] || 10); } }
function toggleConstructor() {
  C.constructorMode = !C.constructorMode;
  saveCustom();
  const panel = document.getElementById('constructorPanel');
  const dim = document.getElementById('constructorDim');
  if (panel) {
    panel.style.display = C.constructorMode ? 'flex' : 'none';
    panel.classList.toggle('open', C.constructorMode);
    if (C.constructorMode) renderConstructor();
  }
  if (dim) dim.style.display = C.constructorMode ? 'block' : 'none';
}

function renderConstructor() {
  const panel = document.getElementById('constructorContent');
  if (!panel) return;
function renderConstructor() {
  const panel = document.getElementById('constructorPanel');
  if (!panel) return;
  const presets = Object.keys(PRESETS).map(n => `<button class="upload-btn" onclick="applyPreset('${n}')" style="margin:4px">${n}</button>`).join('');
  const userPresets = JSON.parse(localStorage.getItem('wl_user_presets') || '{}');
  const userPresetBtns = Object.keys(userPresets).map(n => `<button class="upload-btn" onclick="applyUserPreset('${n}')" style="margin:4px">${n} <span onclick="event.stopPropagation();deleteUserPreset('${n}')" style="cursor:pointer;margin-left:4px">✕</span></button>`).join('') || '<small style="color:var(--text3)">Нет сохранённых пресетов</small>';

  // Block system
  const blocks = C.ui?.blocks || ['header', 'tabs', 'toolbar', 'cards', 'footer'];
  const blockLabels = { header: 'Шапка', tabs: 'Табы', toolbar: 'Панель инструментов', cards: 'Карточки', footer: 'Футер', sidebar: 'Боковая панель', search: 'Поиск', fab: 'FAB-кнопка' };
  const blockVariants = {
    header: ['Полная', 'Минимал', 'Скрытая', 'Прозрачная'],
    tabs: ['Горизонтальные', 'Боковая панель', 'Dropdown', 'Скрытые'],
    toolbar: ['Полная', 'Компактная', 'Скрытая'],
    cards: ['Классический', 'Галерея', 'Компактный', 'Таблица', 'Минимал', 'Постер-фон', 'Плитка'],
    footer: ['Статистика', 'Минимал', 'Скрытый'],
    sidebar: ['Фильтры', 'Статистика', 'Инструменты', 'Скрытая'],
    search: ['В шапке', 'Плавающий', 'Скрытый'],
    fab: ['Вкл', 'Выкл'],
  };

  const blockListHtml = blocks.map((b, i) => `
    <div class="constructor-block" draggable="true" data-block="${b}" data-idx="${i}"
         ondragstart="dragStart(event,${i})" ondragover="dragOver(event)" ondrop="dragDrop(event,${i})" ondragend="dragEnd(event)"
         style="display:flex;align-items:center;gap:8px;padding:8px;margin:4px 0;background:var(--bg2);border-radius:8px;cursor:grab;border:1px solid var(--border-color)">
      <span style="cursor:grab">☰</span>
      <span style="flex:1;font-weight:500">${blockLabels[b] || b}</span>
      <select class="cp-select" style="width:140px" onchange="setBlockVariant('${b}',this.value)">
        ${(blockVariants[b] || []).map(v => `<option ${ (C.ui?.blockVariants?.[b] || blockVariants[b][0]) === v ? 'selected' : ''}>${v}</option>`).join('')}
      </select>
      <button class="reset-sm" onclick="removeBlock('${b}')" title="Убрать блок">✕</button>
    </div>`).join('');

  const availableBlocks = Object.keys(blockLabels).filter(b => !blocks.includes(b));
  const addBlockHtml = availableBlocks.length ? `
    <div style="margin-top:8px">
      <select class="cp-select" id="addBlockSelect">${availableBlocks.map(b => `<option value="${b}">${blockLabels[b]}</option>`).join('')}</select>
      <button class="upload-btn" onclick="addBlock()" style="margin-left:4px">+ Добавить</button>
    </div>` : '<small style="color:var(--text3)">Все блоки добавлены</small>';

  panel.innerHTML = `
    <div class="modal-title">🎨 Конструктор</div>
    <div class="cs"><div class="cs-title">Шаблоны</div><div style="display:flex;flex-wrap:wrap;gap:4px">${presets}</div></div>
    <div class="sep"></div>
    <div class="cs"><div class="cs-title">Мои пресеты</div>
      <div class="cr"><input id="presetName" class="cp-select" placeholder="Название пресета"><button class="upload-btn" onclick="savePreset()">💾 Сохранить текущее</button></div>
      <div style="margin-top:8px">${userPresetBtns}</div>
    </div>
    <div class="sep"></div>
    <div class="cs"><div class="cs-title">Вариант карточки</div>
      <select class="cp-select" onchange="setU('cardVariant',this.value)" style="width:100%">
        <option value="classic" ${U().cardVariant==='classic'?'selected':''}>Классический</option>
        <option value="gal" ${U().cardVariant==='gal'?'selected':''}>Галерея</option>
        <option value="cmp" ${U().cardVariant==='cmp'?'selected':''}>Компактный</option>
        <option value="table" ${U().cardVariant==='table'?'selected':''}>Таблица</option>
        <option value="min" ${U().cardVariant==='min'?'selected':''}>Минимал</option>
        <option value="bg" ${U().cardVariant==='bg'?'selected':''}>Постер-фон</option>
        <option value="tile" ${U().cardVariant==='tile'?'selected':''}>Плитка</option>
      </select>
    </div>
    <div class="sep"></div>
    <div class="cs"><div class="cs-title">Варианты блоков</div>
      <div class="rr"><span class="cl">Шапка</span><select class="cp-select" onchange="setU('headerVariant',this.value)"><option value="full" ${U().headerVariant==='full'?'selected':''}>Полная</option><option value="minimal" ${U().headerVariant==='minimal'?'selected':''}>Минимал</option><option value="hidden" ${U().headerVariant==='hidden'?'selected':''}>Скрытая</option><option value="transparent" ${U().headerVariant==='transparent'?'selected':''}>Прозрачная</option></select></div>
      <div class="rr"><span class="cl">Табы</span><select class="cp-select" onchange="setU('tabsVariant',this.value)"><option value="horizontal" ${U().tabsVariant==='horizontal'?'selected':''}>Горизонтальные</option><option value="side" ${U().tabsVariant==='side'?'selected':''}>Боковая панель</option><option value="dropdown" ${U().tabsVariant==='dropdown'?'selected':''}>Dropdown</option><option value="hidden" ${U().tabsVariant==='hidden'?'selected':''}>Скрытые</option></select></div>
      <div class="rr"><span class="cl">Панель</span><select class="cp-select" onchange="setU('toolbarVariant',this.value)"><option value="full" ${U().toolbarVariant==='full'?'selected':''}>Полная</option><option value="compact" ${U().toolbarVariant==='compact'?'selected':''}>Компактная</option><option value="hidden" ${U().toolbarVariant==='hidden'?'selected':''}>Скрытая</option></select></div>
    </div>
    <div class="sep"></div>
    <div class="cs"><div class="cs-title">Блоки (перетащи для изменения порядка)</div>
      <div id="blockList">${blockListHtml}</div>
      ${addBlockHtml}
      <div style="margin-top:8px"><button class="upload-btn" onclick="showConstructorPreview()">👁 Показать превью</button></div>
      <div id="constructorPreview" style="display:none;margin-top:12px;border:1px solid var(--border-color);border-radius:8px;overflow:hidden;transform:scale(0.5);transform-origin:top left;width:200%;height:400px;background:var(--bg)"></div>
    </div>
    <div class="sep"></div>
    <div class="cs"><div class="cs-title">Шрифт</div>
      <select class="cp-select" onchange="setCustomFont(this.value)" style="width:100%">
        <option value="">Системный</option>
        <option value="Inter">Inter</option>
        <option value="Roboto">Roboto</option>
        <option value="Montserrat">Montserrat</option>
        <option value="Playfair Display">Playfair Display</option>
        <option value="Fira Code">Fira Code</option>
        <option value="Russo One">Russo One</option>
        <option value="Unbounded">Unbounded</option>
        <option value="Comfortaa">Comfortaa</option>
        <option value="Raleway">Raleway</option>
        <option value="Nunito">Nunito</option>
        <option value="Press Start 2P">Press Start 2P</option>
        <option value="Minecraft">Minecraft</option>
        ${C.customFont ? `<option value="${C.customFont.name}" selected>${C.customFont.name}</option>` : ''}
      </select>
      <div style="margin-top:8px"><input type="file" accept=".woff,.woff2,.ttf,.otf" onchange="loadCustomFont(this)"></div>
    </div>
    <div class="sep"></div>
    <div class="cs"><div class="cs-title">Дополнительные функции</div>
      <div class="rr"><span class="cl">Режим фокуса</span><label class="toggle"><input type="checkbox" ${C.ui?.focusMode?'checked':''} onchange="toggleFocusMode()"><span class="tslider"></span></label></div>
      <div class="rr"><span class="cl">Режим чтения</span><label class="toggle"><input type="checkbox" ${C.ui?.readingMode?'checked':''} onchange="toggleReadingMode()"><span class="tslider"></span></label></div>
      <div class="rr"><span class="cl">Цвета по статусу</span><label class="toggle"><input type="checkbox" ${C.ui?.statusColors?'checked':''} onchange="toggleStatusColors()"><span class="tslider"></span></label></div>
      <div class="rr"><span class="cl">Анимация при скролле</span><label class="toggle"><input type="checkbox" ${C.ui?.scrollAnim?'checked':''} onchange="setU('scrollAnim',this.checked)"><span class="tslider"></span></label></div>
      <div class="rr"><span class="cl">Вибрация</span><label class="toggle"><input type="checkbox" ${C.ui?.vib?'checked':''} onchange="setU('vib',this.checked)"><span class="tslider"></span></label></div>
    </div>
    <div class="sep"></div>
    <div class="cs"><div class="cs-title">Расширенные настройки</div>
      <div style="display:flex;flex-wrap:wrap;gap:4px">
        <button class="upload-btn" onclick="switchCpTab('bg');document.querySelector('.cp-tabs').style.display='flex'">🖼 Фон</button>
        <button class="upload-btn" onclick="switchCpTab('cards');document.querySelector('.cp-tabs').style.display='flex'">🃏 Карточки</button>
        <button class="upload-btn" onclick="switchCpTab('rgb');document.querySelector('.cp-tabs').style.display='flex'">🌈 RGB</button>
        <button class="upload-btn" onclick="switchCpTab('ui');document.querySelector('.cp-tabs').style.display='flex'">🖥 UI</button>
        <button class="upload-btn" onclick="switchCpTab('icons');document.querySelector('.cp-tabs').style.display='flex'">🖼 Иконки</button>
        <button class="upload-btn" onclick="switchCpTab('cats');document.querySelector('.cp-tabs').style.display='flex'">📂 Категории</button>
      </div>
      <div style="margin-top:8px"><button class="upload-btn" onclick="document.querySelector('.cp-tabs').style.display='none';switchCpTab('constructor')">← Вернуться в конструктор</button></div>
    </div>
    <div class="sep"></div>
    <div class="btn-row"><button class="btn btn-secondary" onclick="toggleCustom()">Закрыть</button></div>`;
  renderUserPresets();
}

// Drag & drop for blocks
let dragIdx = null;
function dragStart(e, idx) { dragIdx = idx; e.dataTransfer.effectAllowed = 'move'; }
function dragOver(e) { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; }
function dragDrop(e, idx) {
  e.preventDefault();
  if (dragIdx === null || dragIdx === idx) return;
  const blocks = [...(C.ui?.blocks || ['header','tabs','toolbar','cards','footer'])];
  const [moved] = blocks.splice(dragIdx, 1);
  blocks.splice(idx, 0, moved);
  if (!C.ui) C.ui = {};
  C.ui.blocks = blocks;
  saveCustom();
  renderConstructor();
}
function dragEnd(e) { dragIdx = null; }

function addBlock() {
  const sel = document.getElementById('addBlockSelect');
  if (!sel) return;
  const b = sel.value;
  if (!C.ui) C.ui = {};
  if (!C.ui.blocks) C.ui.blocks = ['header','tabs','toolbar','cards','footer'];
  if (!C.ui.blocks.includes(b)) C.ui.blocks.push(b);
  saveCustom();
  renderConstructor();
}

function removeBlock(b) {
  if (!C.ui?.blocks) return;
  C.ui.blocks = C.ui.blocks.filter(x => x !== b);
  saveCustom();
  renderConstructor();
}

function setBlockVariant(block, variant) {
  if (!C.ui) C.ui = {};
  if (!C.ui.blockVariants) C.ui.blockVariants = {};
  C.ui.blockVariants[block] = variant;
  saveCustom();
}

function showConstructorPreview() {
  const preview = document.getElementById('constructorPreview');
  if (!preview) return;
  if (preview.style.display === 'none' || !preview.style.display) {
    preview.style.display = 'block';
    preview.style.transform = 'scale(0.4)';
    preview.style.transformOrigin = 'top left';
    preview.style.width = '250%';
    preview.style.height = '600px';
    preview.style.overflow = 'hidden';
    preview.style.border = '1px solid var(--border-color)';
    preview.style.borderRadius = '8px';
    preview.innerHTML = '<div style="padding:20px;text-align:center;color:var(--text3)">Превью загружается...</div>';
    setTimeout(() => {
      const list = document.getElementById('list');
      if (list) {
        preview.innerHTML = list.outerHTML;
      }
    }, 100);
  } else {
    preview.style.display = 'none';
  }
}
  const presets = Object.keys(PRESETS).map(n => `<button class="upload-btn" onclick="applyPreset('${n}')" style="margin:4px">${n}</button>`).join('');
  panel.innerHTML = `
    <div class="modal-title">🎨 Конструктор</div>
    <div class="cs"><div class="cs-title">Шаблоны</div><div style="display:flex;flex-wrap:wrap;gap:4px">${presets}</div></div>
    <div class="sep"></div>
    <div class="cs"><div class="cs-title">Свой пресет</div>
      <div class="cr"><input id="presetName" class="cp-select" placeholder="Название пресета"><button class="upload-btn" onclick="savePresetToCloud()">💾 Сохранить текущее</button></div>
      <div style="margin-top:8px"><button class="upload-btn" onclick="loadPresetsFromCloud()">☁️ Загрузить из облака</button></div>
      <div style="margin-top:8px"><button class="upload-btn" onclick="exportPreset()">⬇️ Экспорт JSON</button><label class="upload-btn" style="margin-left:4px;cursor:pointer">⬆️ Импорт JSON<input type="file" accept=".json" onchange="importPreset(this)" style="display:none"></label></div>
      <div id="userPresets" style="margin-top:8px"></div>
    </div>
    <div class="sep"></div>
    <div class="cs"><div class="cs-title">Шрифт</div>
      <select class="cp-select" onchange="setCustomFont(this.value)">
        <option value="">Системный</option>
        <option value="Inter">Inter</option>
        <option value="Roboto">Roboto</option>
        <option value="Montserrat">Montserrat</option>
        <option value="Playfair Display">Playfair Display</option>
        <option value="Fira Code">Fira Code</option>
        <option value="Russo One">Russo One</option>
        <option value="Unbounded">Unbounded</option>
        <option value="Comfortaa">Comfortaa</option>
        <option value="Raleway">Raleway</option>
        <option value="Nunito">Nunito</option>
        <option value="Press Start 2P">Press Start 2P</option>
        <option value="Minecraft">Minecraft</option>
      </select>
      <div style="margin-top:8px"><input type="file" accept=".woff,.woff2,.ttf,.otf" onchange="loadCustomFont(this)"></div>
    </div>
    <div class="sep"></div>
    <div class="btn-row"><button class="btn btn-secondary" onclick="toggleConstructor()">Закрыть</button></div>`;
  renderUserPresets();
}

function renderUserPresets() {
  const el = document.getElementById('userPresets');
  if (!el) return;
  const presets = JSON.parse(localStorage.getItem('wl_user_presets') || '{}');
  el.innerHTML = Object.keys(presets).map(n => `<button class="upload-btn" onclick="applyUserPreset('${n}')" style="margin:4px">${n} <span onclick="event.stopPropagation();deleteUserPreset('${n}')" style="cursor:pointer;margin-left:4px">✕</span></button>`).join('') || '<small style="color:var(--text3)">Нет сохранённых пресетов</small>';
}

async function savePresetToCloud() {
  const name = (document.getElementById('presetName')?.value || '').trim();
  if (!name) { toast('Введи название пресета'); return; }
  const presets = JSON.parse(localStorage.getItem('wl_user_presets') || '{}');
  const { bg, icons, customCats, rgb, ...p } = C;
  const presetData = { ...p, ui: { ...C.ui }, rgb: { ...C.rgb }, name, ts: Date.now() };
  presets[name] = presetData;
  localStorage.setItem('wl_user_presets', JSON.stringify(presets));
  // Also save to Supabase
  try {
    await sbFetch('/settings', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify({ id: 'preset_' + ME + '_' + name, data: presetData, updated_at: Date.now() }) });
    toast('Пресет «' + name + '» сохранён (локально + облако)');
  } catch (e) {
    toast('Пресет сохранён локально (облако недоступно)');
  }
  renderUserPresets();
}

async function loadPresetsFromCloud() {
  try {
    const rows = await sbFetch('/settings?id=like.preset_' + encodeURIComponent(ME) + '_*');
    if (rows && rows.length) {
      const presets = JSON.parse(localStorage.getItem('wl_user_presets') || '{}');
      rows.forEach(r => {
        if (r.data && r.data.name) presets[r.data.name] = r.data;
      });
      localStorage.setItem('wl_user_presets', JSON.stringify(presets));
      renderUserPresets();
      toast('Загружено пресетов из облака: ' + rows.length);
    }
  } catch (e) {
    toast('Не удалось загрузить пресеты из облака');
  }
}
function savePreset() {
  const name = (document.getElementById('presetName')?.value || '').trim();
  if (!name) { toast('Введи название пресета'); return; }
  const presets = JSON.parse(localStorage.getItem('wl_user_presets') || '{}');
  const { bg, icons, customCats, rgb, ...p } = C;
  presets[name] = { ...p, ui: { ...C.ui }, rgb: { ...C.rgb } };
  localStorage.setItem('wl_user_presets', JSON.stringify(presets));
  renderUserPresets();
  toast('Пресет «' + name + '» сохранён');
}

function applyUserPreset(name) {
  const presets = JSON.parse(localStorage.getItem('wl_user_presets') || '{}');
  const p = presets[name];
  if (!p) return;
  const { ui, rgb, ...rest } = p;
  Object.assign(C, rest);
  if (ui) C.ui = { ...C.ui, ...ui };
  if (rgb) C.rgb = { ...C.rgb, ...rgb };
  saveCustom(); applyCustom(); syncControls();
  if (anyRgbOn()) startRgb(); else stopRgb();
  toast('Применён пресет: ' + name);
}

function deleteUserPreset(name) {
  const presets = JSON.parse(localStorage.getItem('wl_user_presets') || '{}');
  delete presets[name];
  localStorage.setItem('wl_user_presets', JSON.stringify(presets));
  renderUserPresets();
  toast('Пресет удалён');
}

async function loadCustomFont(inp) {
  const f = inp.files[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const dataUrl = e.target.result;
    const fontName = 'CustomFont_' + Date.now();
    const style = document.createElement('style');
    style.textContent = `@font-face { font-family: '${fontName}'; src: url('${dataUrl}'); }`;
    document.head.appendChild(style);
    C.customFont = { name: fontName, dataUrl };
    C.font = fontName;
    saveCustom(); applyCustom(); syncControls();
    toast('Шрифт загружен: ' + f.name);
  };
  reader.readAsDataURL(f);
}

function setCustomFont(v) {
  if (v) { C.font = v; }
  else if (C.customFont) { C.font = C.customFont.name; }
  else { C.font = 'Inter'; }
  saveCustom(); applyCustom(); syncControls();
}
function saveCustom(){
  try{ localStorage.setItem('wl_custom', JSON.stringify(C)); }catch(e){}
  emit('customSaved');
}
function loadCustom(){
  try{
    const s=localStorage.getItem('wl_custom');
    if(s){ const p=JSON.parse(s); C={...JSON.parse(JSON.stringify(CD)),...p}; if(!C.icons)C.icons={...CD.icons}; else C.icons={...CD.icons,...p.icons}; if(!C.rgb)C.rgb={...CD.rgb}; if(!C.customCats)C.customCats=[]; }
  }catch(e){}
  applyCustom(); syncControls();
  if(anyRgbOn()) startRgb();
}
function resetAllCustom(){ if(!confirm('Сбросить всё оформление?'))return; stopRgb(); C=JSON.parse(JSON.stringify(CD)); saveCustom(); applyCustom(); syncControls(); renderTabs(); }

// ===== HELPERS =====
function hexToRgb(hex){ const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16); return`${r},${g},${b}`; }
function lighten(hex,a){ const n=parseInt(hex.replace('#',''),16); const r=Math.min(255,(n>>16)+a),g=Math.min(255,((n>>8)&0xff)+a),b=Math.min(255,(n&0xff)+a); return'#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1); }

// ===== APPLY ALL =====
function applyCustom(){
  const r=document.documentElement;
  if(!C.rgb.accent){ r.style.setProperty('--accent',C.accent); r.style.setProperty('--accent2',lighten(C.accent,30)); r.style.setProperty('--accent-glow',C.accent+'40'); }
  if(!C.rgb.card)   r.style.setProperty('--card-bg',`rgba(${hexToRgb(C.cardBgColor)},${C.cardBgOpacity/100})`);
  r.style.setProperty('--card-text', C.cardTextColor);
  r.style.setProperty('--card-meta-text', C.cardMetaColor||'#9095b5');
  if(!C.rgb.border) r.style.setProperty('--border-color',`rgba(${hexToRgb(C.borderColorRaw)},${C.borderOpacity/100})`);
  r.style.setProperty('--border-width', C.borderWidth+'px');
  r.style.setProperty('--border-radius', C.borderRadius+'px');
  if(!C.rgb.header) r.style.setProperty('--header-bg',`rgba(${hexToRgb(C.headerColor)},${C.headerOpacity/100})`);
  r.style.setProperty('--bg2',`rgba(${hexToRgb(C.headerColor)},${Math.max(0.3,C.headerOpacity/100-0.1)})`);
  r.style.setProperty('--bg3',`rgba(${hexToRgb(C.headerColor)},${Math.max(0.4,C.headerOpacity/100)})`);
  r.style.setProperty('--bg', C.pageBgColor);
  document.body.style.background = C.pageBgColor;
  // shadow
  if(C.cardShadow){ r.style.setProperty('--card-shadow',`0 2px 12px rgba(${hexToRgb(C.cardShadowColor||'#000000')},${(C.cardShadowOpacity||30)/100})`); }
  else r.style.setProperty('--card-shadow','none');
  // font
  if (C.customFont && C.customFont.dataUrl) {
    if (!document.getElementById('customFontStyle')) {
      const style = document.createElement('style');
      style.id = 'customFontStyle';
      style.textContent = `@font-face { font-family: '${C.customFont.name}'; src: url('${C.customFont.dataUrl}'); }`;
      document.head.appendChild(style);
    }
  }
  const fontMap={'Press Start 2P':"'Press Start 2P',monospace",'Fira Code':"'Fira Code',monospace",'Russo One':"'Russo One',sans-serif",'Unbounded':"'Unbounded',sans-serif",'Comfortaa':"'Comfortaa',cursive",'Raleway':"'Raleway',sans-serif",'Nunito':"'Nunito',sans-serif",'Inter':"'Inter',sans-serif",'Minecraft':"'Minecraft',monospace"};
  r.style.setProperty('--font', fontMap[C.font] || (C.customFont && C.font === C.customFont.name ? `'${C.customFont.name}',sans-serif` : "'Inter',sans-serif"));
  document.body.style.fontSize = C.fontSize+'px';
  document.body.className = C.font==='Press Start 2P'?'font-ps2':C.font==='Fira Code'?'font-fira':'';
  // tabs
  r.style.setProperty('--tab-anime',C.tabAnime); r.style.setProperty('--tab-games',C.tabGames);
  r.style.setProperty('--tab-series',C.tabSeries); r.style.setProperty('--tab-films',C.tabFilms);
  // layout / UI
  const u=C.ui||{};
  r.style.setProperty('--colsm',u.colsM||1);r.style.setProperty('--gal',(u.galMin||150)+'px');r.style.setProperty('--maxw',(u.maxw||860)+'px');r.style.setProperty('--gap',(u.gap||10)+'px');
  r.style.setProperty('--tl',u.tl||1);r.style.setProperty('--bs',(u.btnS||30)+'px');r.style.setProperty('--pw',(u.pw||46)+'px');r.style.setProperty('--ph',Math.round((u.pw||46)*1.4)+'px');r.style.setProperty('--cs',(u.cardSize||100)/100);
  // bg
  applyBg();
  // blur
  document.querySelectorAll('header,.body-wrap,.setup-wrap').forEach(el=>{ el.style.backdropFilter=`blur(${C.blurAmt}px)`; el.style.webkitBackdropFilter=`blur(${C.blurAmt}px)`; });
  // stats/search visibility
  const statsBar=document.getElementById('statsBar'); if(statsBar) statsBar.style.display=C.showStats?'flex':'none';
  const sw=document.getElementById('searchWrap'); if(sw) sw.style.display=C.showSearch?'block':'none';
  // icons
  applyAllIcons();
  // Apply D8 modes
  if (C.ui?.focusMode) document.body.classList.add('focus-mode');
  if (C.ui?.readingMode) document.body.classList.add('reading-mode');
  if (C.ui?.statusColors) document.body.classList.add('status-colors');
  emit('customApplied');
}

function applyBg(){
  const bgImg=document.getElementById('bgImg');
  const bgGrad=document.getElementById('bgGrad');
  const bgOverlay=document.getElementById('bgOverlay');
  if(C.bgGrad){
    bgGrad.style.background=`linear-gradient(${C.bgGradAngle}deg,${C.bgGradA},${C.bgGradB})`;
    bgGrad.classList.add('show');
    if(bgImg) bgImg.style.backgroundImage='';
  } else {
    bgGrad.classList.remove('show');
    if(C.bg && bgImg){
      const zoom = C.bgZoom/100;
      let size;
      if(C.bgSize==='contain') size=`contain`;
      else if(C.bgSize==='fill') size=`100% 100%`;
      else size=`${zoom*100}%`; // cover mode with zoom
      bgImg.style.backgroundImage=`url(${C.bg})`;
      bgImg.style.backgroundSize=size;
      bgImg.style.backgroundPosition=`${C.bgPosX}% ${C.bgPosY}%`;
      bgImg.style.opacity=C.bgOpacity/100;
      const prev=document.getElementById('bgPreview');
      if(prev){ prev.src=C.bg; prev.classList.add('show'); }
    } else {
      if(bgImg){ bgImg.style.backgroundImage=''; bgImg.style.opacity=1; }
      const prev=document.getElementById('bgPreview'); if(prev) prev.classList.remove('show');
    }
  }
  if(bgOverlay) bgOverlay.style.background=`rgba(0,0,0,${C.bgOverlay/100})`;
}

// ===== ICONS =====
const ICON_DEFS = {
  anime:'🎌', games:'🎮', series:'📺', films:'🎬',
  fab:'＋', check:'✓', edit:'✏️', del:'🗑️', logo:'', search:'🔍'
};
const ICON_LABELS = {
  anime:'Вкладка Аниме', games:'Вкладка Игры', series:'Вкладка Сериалы', films:'Вкладка Фильмы',
  fab:'Кнопка добавить (+)', check:'Галочка выполнено', edit:'Кнопка редактировать', del:'Кнопка удалить', logo:'Иконка логотипа', search:'Иконка поиска'
};

function applyAllIcons(){
  // tab icons
  ['anime','games','series','films'].forEach(cat=>{
    const ic=C.icons[cat];
    ['icon-','pi-'].forEach(pfx=>{
      const el=document.getElementById(pfx+cat);
      if(!el)return;
      if(ic) el.innerHTML=`<img src="${ic}" style="width:22px;height:22px;object-fit:cover;border-radius:4px;">`;
      else el.innerHTML=ICON_DEFS[cat]||'';
    });
    const pimg=document.getElementById('pimg-'+cat); if(pimg){if(ic){pimg.src=ic;pimg.classList.add('show');}else pimg.classList.remove('show');}
  });
  // custom cats
  if(C.customCats) C.customCats.forEach(cat=>{
    const ic=C.icons[cat.id]; const el=document.getElementById('icon-'+cat.id);
    if(el){ if(ic) el.innerHTML=`<img src="${ic}" style="width:22px;height:22px;object-fit:cover;border-radius:4px;">`; else el.innerHTML=cat.icon||'📂'; }
  });
  // fab
  const fab=document.getElementById('fab');
  if(fab){ if(C.icons.fab) fab.innerHTML=`<img src="${C.icons.fab}">`; else fab.textContent='+'; }
  // logo icon
  const logoIcon=document.getElementById('logoIcon');
  if(logoIcon){ if(C.icons.logo) logoIcon.innerHTML=`<img src="${C.icons.logo}">`; else logoIcon.innerHTML=''; logoIcon.style.display=C.icons.logo?'flex':'none'; }
  // check icons in list (re-render handled by render())
  // search icon
  const si=document.getElementById('searchIconEl');
  if(si){ if(C.icons.search) si.innerHTML=`<img src="${C.icons.search}" style="width:14px;height:14px;object-fit:cover;border-radius:2px;">`; else si.textContent='🔍'; }
  // update icon panel previews
  renderIconPreviews();
}

function renderIconPreviews(){
  const container=document.getElementById('iconRowsContainer'); if(!container)return;
  const allKeys = Object.keys(ICON_LABELS);
  if(C.customCats) C.customCats.forEach(cat=>{ if(!ICON_LABELS[cat.id]) ICON_LABELS[cat.id]='Вкладка '+cat.name; allKeys.push(cat.id); });
  container.innerHTML = allKeys.map(key=>{
    const ic=C.icons[key];
    return `<div class="icon-row">
      <div class="icon-preview-box" id="iconbox-${key}">${ic?`<img src="${ic}">`:(ICON_DEFS[key]||'📂')}</div>
      <span class="cl">${ICON_LABELS[key]||key}</span>
      <button class="upload-btn" onclick="document.getElementById('iconfile-${key}').click()">Изменить</button>
      <button class="reset-sm" onclick="resetIcon('${key}')">✕</button>
      <input type="file" id="iconfile-${key}" accept="image/*" onchange="loadIcon(this,'${key}')">
    </div>`;
  }).join('');
}

// loadIcon живёт в theme.js: там картинка сжимается перед сохранением, здесь была устаревшая версия.
function resetIcon(key){ C.icons[key]=null; saveCustom(); applyAllIcons(); }

// ===== BG POSITION PAD =====
function initBgPosPad(){
  const pad=document.getElementById('bgPosPad'); if(!pad)return;
  const dot=document.getElementById('bgPosDot');
  function move(e){
    const rect=pad.getBoundingClientRect();
    const x=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));
    const y=Math.max(0,Math.min(1,(e.clientY-rect.top)/rect.height));
    C.bgPosX=Math.round(x*100); C.bgPosY=Math.round(y*100);
    dot.style.left=(x*100)+'%'; dot.style.top=(y*100)+'%';
    applyBg(); saveCustom();
  }
  let dragging=false;
  pad.addEventListener('mousedown',e=>{dragging=true;move(e);});
  document.addEventListener('mousemove',e=>{if(dragging)move(e);});
  document.addEventListener('mouseup',()=>dragging=false);
  pad.addEventListener('touchstart',e=>{const t=e.touches[0];move(t);},{passive:true});
  pad.addEventListener('touchmove',e=>{move(e.touches[0]);},{passive:true});
  // set initial dot position
  if(dot){ dot.style.left=C.bgPosX+'%'; dot.style.top=C.bgPosY+'%'; }
}

// ===== SYNC CONTROLS =====
function syncControls(){
  const sv=(id,v)=>{const el=document.getElementById(id);if(el)el.value=v;};
  const st=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
  const sc=(id,v)=>{const el=document.getElementById(id);if(el)el.checked=v;};
  sv('bgOpacity',C.bgOpacity);    st('bgOpacityVal',C.bgOpacity+'%');
  sv('bgZoom',C.bgZoom);          st('bgZoomVal',C.bgZoom+'%');
  sv('bgSizeSelect',C.bgSize);
  sv('bgOverlayRange',C.bgOverlay); st('bgOverlayVal',C.bgOverlay+'%');
  sc('bgGradToggle',C.bgGrad);
  sv('bgGradA',C.bgGradA); sv('bgGradB',C.bgGradB); sv('bgGradAngle',C.bgGradAngle); st('bgGradAngleVal',C.bgGradAngle+'°');
  sv('blurAmt',C.blurAmt);        st('blurVal',C.blurAmt+'px');
  sv('cardBgColor',C.cardBgColor); sv('cardBgOpacity',C.cardBgOpacity); st('cardBgOpacityVal',C.cardBgOpacity+'%');
  sv('cardTextColor',C.cardTextColor); sv('cardMetaColor',C.cardMetaColor||'#9095b5');
  sc('cardShadowToggle',C.cardShadow);
  sv('borderColorPick',C.borderColorRaw); sv('borderWidth',C.borderWidth); st('borderWidthVal',C.borderWidth+'px');
  sv('borderOpacity',C.borderOpacity); st('borderOpacityVal',C.borderOpacity+'%');
  sv('borderRadius',C.borderRadius); st('borderRadiusVal',C.borderRadius+'px');
  sv('headerColor',C.headerColor); sv('headerOpacity',C.headerOpacity); st('headerOpacityVal',C.headerOpacity+'%');
  sv('pageBgColor',C.pageBgColor); sv('accentPicker',C.accent);
  sv('fontSelect',C.font); sv('fontSize',C.fontSize); st('fontSizeVal',C.fontSize+'px');
  sv('tabAnime',C.tabAnime); sv('tabGames',C.tabGames); sv('tabSeries',C.tabSeries); sv('tabFilms',C.tabFilms);
  sc('showStatsToggle',C.showStats); sc('showSearchToggle',C.showSearch);
  ['border','text','accent','header','card','metaText'].forEach(k=>{
    const el=document.getElementById('rgb_'+k); if(el) el.checked=C.rgb[k];
  });
  sv('rgbSpeed',C.rgb.speed); st('rgbSpeedVal',C.rgb.speed+'с');
  sv('rgbSat',C.rgb.sat);     st('rgbSatVal',C.rgb.sat+'%');
  sv('rgbLight',C.rgb.light); st('rgbLightVal',C.rgb.light+'%');
  const bgPosDot=document.getElementById('bgPosDot'); if(bgPosDot){bgPosDot.style.left=C.bgPosX+'%';bgPosDot.style.top=C.bgPosY+'%';}
}

// ===== INDIVIDUAL SETTERS =====
function setBgOpacity(v){ C.bgOpacity=+v; document.getElementById('bgOpacityVal').textContent=v+'%'; applyBg(); saveCustom(); }
function setBgZoom(v){ C.bgZoom=+v; document.getElementById('bgZoomVal').textContent=v+'%'; applyBg(); saveCustom(); }
function setBgSize(v){ C.bgSize=v; applyBg(); saveCustom(); }
function setBgOverlay(v){ C.bgOverlay=+v; document.getElementById('bgOverlayVal').textContent=v+'%'; applyBg(); saveCustom(); }
function toggleBgGrad(v){ C.bgGrad=v; applyBg(); saveCustom(); }
function setBgGradA(v){ C.bgGradA=v; if(C.bgGrad)applyBg(); saveCustom(); }
function setBgGradB(v){ C.bgGradB=v; if(C.bgGrad)applyBg(); saveCustom(); }
function setBgGradAngle(v){ C.bgGradAngle=+v; document.getElementById('bgGradAngleVal').textContent=v+'°'; if(C.bgGrad)applyBg(); saveCustom(); }
function setBlur(v){ C.blurAmt=+v; document.getElementById('blurVal').textContent=v+'px'; document.querySelectorAll('header,.body-wrap,.setup-wrap').forEach(el=>{el.style.backdropFilter=`blur(${v}px)`;el.style.webkitBackdropFilter=`blur(${v}px)`;}); saveCustom(); }
function setCardBg(v){ C.cardBgColor=v; if(!C.rgb.card) document.documentElement.style.setProperty('--card-bg',`rgba(${hexToRgb(v)},${C.cardBgOpacity/100})`); saveCustom(); }
function setCardBgOpacity(v){ C.cardBgOpacity=+v; document.getElementById('cardBgOpacityVal').textContent=v+'%'; if(!C.rgb.card) document.documentElement.style.setProperty('--card-bg',`rgba(${hexToRgb(C.cardBgColor)},${v/100})`); saveCustom(); }
function setCardText(v){ C.cardTextColor=v; document.documentElement.style.setProperty('--card-text',v); saveCustom(); }
function setCardMeta(v){ C.cardMetaColor=v; document.documentElement.style.setProperty('--card-meta-text',v); saveCustom(); }
function toggleCardShadow(v){ C.cardShadow=v; applyCustom(); saveCustom(); }
function setBorderColor(v){ C.borderColorRaw=v; if(!C.rgb.border) document.documentElement.style.setProperty('--border-color',`rgba(${hexToRgb(v)},${C.borderOpacity/100})`); saveCustom(); }
function setBorderWidth(v){ C.borderWidth=+v; document.getElementById('borderWidthVal').textContent=v+'px'; document.documentElement.style.setProperty('--border-width',v+'px'); saveCustom(); }
function setBorderOpacity(v){ C.borderOpacity=+v; document.getElementById('borderOpacityVal').textContent=v+'%'; if(!C.rgb.border) document.documentElement.style.setProperty('--border-color',`rgba(${hexToRgb(C.borderColorRaw)},${v/100})`); saveCustom(); }
function setBorderRadius(v){ C.borderRadius=+v; document.getElementById('borderRadiusVal').textContent=v+'px'; document.documentElement.style.setProperty('--border-radius',v+'px'); saveCustom(); }
function setHeaderColor(v){ C.headerColor=v; if(!C.rgb.header)applyCustom(); saveCustom(); }
function setHeaderOpacity(v){ C.headerOpacity=+v; document.getElementById('headerOpacityVal').textContent=v+'%'; if(!C.rgb.header)applyCustom(); saveCustom(); }
function setPageBg(v){ C.pageBgColor=v; document.documentElement.style.setProperty('--bg',v); document.body.style.background=v; saveCustom(); }
function setAccent(v){ C.accent=v; if(!C.rgb.accent){document.documentElement.style.setProperty('--accent',v);document.documentElement.style.setProperty('--accent2',lighten(v,30));document.documentElement.style.setProperty('--accent-glow',v+'40');} saveCustom(); }
function setFont(v){ C.font=v; applyCustom(); saveCustom(); }
function setFontSize(v){ C.fontSize=+v; document.getElementById('fontSizeVal').textContent=v+'px'; document.body.style.fontSize=v+'px'; saveCustom(); }
function setTabColor(cat,v){ C['tab'+cat.charAt(0).toUpperCase()+cat.slice(1)]=v; document.documentElement.style.setProperty('--tab-'+cat,v); saveCustom(); }
function toggleShowStats(v){ C.showStats=v; applyCustom(); saveCustom(); }
function toggleShowSearch(v){ C.showSearch=v; applyCustom(); saveCustom(); }

// loadBg живёт в theme.js: он загружает файл в хранилище Supabase, а не в data:-URL.
function removeBg(){ C.bg=null; saveCustom(); applyBg(); }

// ===== CUSTOM PANEL TABS =====
function switchCpTab(name){
  document.querySelectorAll('.cp-tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===name));
  document.querySelectorAll('.cp-page').forEach(p=>p.classList.toggle('active',p.dataset.page===name));
  if (name === 'constructor') renderConstructor();
}
function toggleCustom(){ emit('panelOpen'); document.getElementById('customPanel').classList.toggle('open'); document.getElementById('panelDim').classList.toggle('show'); if (document.getElementById('customPanel').classList.contains('open')) { const activeTab = document.querySelector('.cp-tab.active'); if (activeTab?.dataset?.tab === 'constructor') renderConstructor(); } }
