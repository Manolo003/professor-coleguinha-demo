/* Professor Particular — PWA de estudos (coleguinha de CC)
   Dados: window.PP_DATA (data.js). Progresso: localStorage. */
(function () {
  'use strict';

  var DATA = window.PP_DATA || {};
  var disciplines = Array.isArray(DATA.disciplines) ? DATA.disciplines : [];
  // Matérias atuais do Manoel na Estácio (2026-12-16): código/nome oficiais
  // apontando pras disciplinas correspondentes aqui do Coleguinha.
  var currentSubjects = Array.isArray(DATA.currentSubjects) ? DATA.currentSubjects : [];
  var trails = Array.isArray(DATA.trails) ? DATA.trails : [];
  var glossary = Array.isArray(DATA.glossary) ? DATA.glossary : [];
  var cheats = Array.isArray(DATA.cheats) ? DATA.cheats : [];
  var flashcards = Array.isArray(DATA.flashcards) ? DATA.flashcards : [];
  var materials = Array.isArray(DATA.materials) ? DATA.materials : [];
  var audioList = Array.isArray(DATA.audio) ? DATA.audio : [];
  var videoList = Array.isArray(DATA.video) && DATA.video.length ? DATA.video : [{
    id: 'videoaula-01-tcp-ip-camadas',
    title: 'Videoaula 01 — TCP/IP e as camadas da rede',
    format: 'Videoaula', duration: '10min08s',
    file: 'video/videoaula-01-tcp-ip-camadas.mp4',
    desc: 'A pilha TCP/IP camada por camada, com o caminho de um pacote da tua casa até o servidor — a base pra entender IP, TCP, DNS e HTTP.'
  }];
  var mediaList = videoList.concat(audioList);
  var codeExamples = Array.isArray(DATA.codeExamples) ? DATA.codeExamples : [];
  var challenges = Array.isArray(DATA.challenges) ? DATA.challenges : [];

  /* Biblioteca/atividades: descarta entrada malformada em vez de derrubar
     a tela inteira (um item quebrado não pode apagar a seção toda). */
  trails = trails.filter(function (t) { return t && t.title && Array.isArray(t.steps); });
  glossary = glossary.filter(function (g) { return g && g.term && g.def; });
  cheats = cheats.filter(function (c) { return c && c.title && Array.isArray(c.items); });
  flashcards = flashcards.filter(function (f) { return f && f.front && f.back; });

  /* Atividades de treino (data.js): 6 matérias da Estácio, múltipla escolha
     com gabarito comentado + exercícios abertos. As alternativas são
     embaralhadas de forma determinística (semente = id da questão) pra
     resposta certa não morar sempre na mesma letra — e a ordem é estável
     entre aberturas, então o progresso salvo continua valendo. */
  function seededShuffle(list, seedText) {
    var h = 2166136261;
    for (var i = 0; i < seedText.length; i++) {
      h ^= seedText.charCodeAt(i); h = Math.imul(h, 16777619);
    }
    var out = list.slice();
    for (var j = out.length - 1; j > 0; j--) {
      h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
      var k = Math.abs(h) % (j + 1);
      var tmp = out[j]; out[j] = out[k]; out[k] = tmp;
    }
    return out;
  }
  var activities = (Array.isArray(DATA.activities) ? DATA.activities : [])
    .filter(function (s) { return s && s.code && s.name && Array.isArray(s.questions); })
    .map(function (s) {
      return {
        code: s.code, name: s.name, icon: s.icon || '📝',
        questions: s.questions.filter(function (q) {
          return q && q.id && q.q && Array.isArray(q.options) && q.options.length >= 2 &&
            q.answer >= 0 && q.answer < q.options.length;
        }).map(function (q) {
          var order = seededShuffle(q.options.map(function (_, i) { return i; }), String(q.id));
          return {
            id: q.id, topic: q.topic || '', q: q.q, why: q.why || '',
            options: order.map(function (i) { return q.options[i]; }),
            answer: order.indexOf(q.answer)
          };
        }),
        open: (Array.isArray(s.open) ? s.open : []).filter(function (q) {
          return q && q.id && q.q && q.answer;
        })
      };
    });

  var view = document.getElementById('view');
  var tabbar = document.getElementById('tabbar');

  /* ---------- armazenamento local ---------- */
  function load(key, fallback) {
    try {
      var raw = localStorage.getItem('pp_' + key);
      if (!raw) return fallback;
      var value = JSON.parse(raw);
      /* Estado salvo com tipo errado (backup importado torto, escrita
         parcial, versão antiga) NÃO pode derrubar o app: antes, um
         pp_flashKnown="null" fazia Object.keys(null) explodir e a
         Biblioteca/Início abriam em branco. Tipo não bateu com o
         esperado → volta pro padrão e se autocura sobrescrevendo. */
      if (value == null || typeof value !== typeof fallback ||
          Array.isArray(value) !== Array.isArray(fallback)) {
        save(key, fallback);
        return fallback;
      }
      return value;
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem('pp_' + key, JSON.stringify(value)); } catch (e) { /* sem espaço */ }
  }
  var topicStatus = load('topicStatus', {});   // "discId/topicId" -> status
  var topicNotes = load('topicNotes', {});     // "discId/topicId" -> texto
  var flashKnown = load('flashKnown', {});     // índice -> true/false
  var challengeDone = load('challengeDone', {}); // id -> true
  var audioPos = load('audioPos', {});         // id -> segundos
  var audioSpeed = load('audioSpeed', 1);
  var profile = load('profile', {});           // { name }
  var studyDays = load('studyDays', {});       // "AAAA-MM-DD" -> true
  var audioStats = load('audioStats', {});     // id -> {sec, done}
  var videoPos = load('videoPos', {});         // id -> segundos
  var videoSpeed = load('videoSpeed', 1);
  var videoStats = load('videoStats', {});     // id -> {sec, done}
  var activityLog = load('activityLog', []);   // [{d:'AAAA-MM-DD', t:tipo}]
  activityLog = activityLog.filter(function (e) { return e && e.d && e.t; });
  var activityProgress = load('activities', { answers: {}, openDone: {}, openText: {} });
  // pp_activities: answers[qid]={choice,correct} · openDone[qid]=true · openText[qid]=texto
  ['answers', 'openDone', 'openText'].forEach(function (k) {
    if (!activityProgress[k] || typeof activityProgress[k] !== 'object' ||
        Array.isArray(activityProgress[k])) activityProgress[k] = {};
  });
  function dayKey(dt) {
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    return dt.getFullYear() + '-' + p2(dt.getMonth() + 1) + '-' + p2(dt.getDate());
  }
  function markStudyDay(type) {
    var key = dayKey(new Date());
    if (!studyDays[key]) { studyDays[key] = true; save('studyDays', studyDays); }
    if (type) {
      activityLog.push({ d: key, t: type });
      if (activityLog.length > 600) activityLog = activityLog.slice(-600);
      save('activityLog', activityLog);
    }
  }
  function studyStreak() {
    var streak = 0, d = new Date();
    if (!studyDays[dayKey(d)]) d.setDate(d.getDate() - 1); // hoje ainda dá tempo
    while (studyDays[dayKey(d)]) { streak++; d.setDate(d.getDate() - 1); }
    return streak;
  }

  /* ---------- persistência + backup em arquivo ----------
     O progresso mora no aparelho (localStorage). Pedimos armazenamento
     persistente ao navegador e oferecemos exportar/importar um arquivo
     .json de backup, pra não depender só do cache do aparelho. */
  var storagePersisted = null;
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persisted().then(function (yes) {
      storagePersisted = yes;
      if (!yes) return navigator.storage.persist().then(function (granted) {
        storagePersisted = granted;
      });
    }).catch(function () { /* navegador sem suporte: segue o jogo */ });
  }
  function collectBackup() {
    var data = {};
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf('pp_') === 0) data[k] = localStorage.getItem(k);
    }
    return {
      app: 'professor-particular',
      versao: 1,
      exportadoEm: new Date().toISOString(),
      dados: data
    };
  }
  function backupFilename() {
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return 'professor-particular-backup-' + d.getFullYear() + p(d.getMonth() + 1) +
      p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + '.json';
  }
  function exportBackup() {
    var text = JSON.stringify(collectBackup(), null, 2);
    var name = backupFilename();
    // Dentro do APK: ponte nativa salva o arquivo na pasta Downloads.
    if (window.AndroidBackup && window.AndroidBackup.saveBackup) {
      try {
        window.AndroidBackup.saveBackup(name, text);
        toast('Backup salvo em Downloads: ' + name + ' 💾');
        return;
      } catch (e) { /* cai pro download comum */ }
    }
    var blob = new Blob([text], { type: 'application/json' });
    // Celular: compartilhar o arquivo (Drive, WhatsApp, Arquivos…)
    try {
      var file = new File([blob], name, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: 'Backup do Professor Particular' })
          .catch(function () { /* usuário cancelou */ });
        return;
      }
    } catch (e) { /* sem share de arquivo: baixa direto */ }
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    toast('Backup baixado: ' + name + ' 💾');
  }
  function importBackup(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result || ''));
        var dados = parsed && parsed.dados;
        if (!dados || typeof dados !== 'object') throw new Error('formato');
        /* Só entra chave pp_* com valor JSON válido (é assim que o app
           grava). Valor torto no arquivo é ignorado em vez de envenenar
           o aparelho e quebrar as telas depois da importação. */
        var keys = Object.keys(dados).filter(function (k) {
          if (k.indexOf('pp_') !== 0 || typeof dados[k] !== 'string') return false;
          try { JSON.parse(dados[k]); return true; } catch (e) { return false; }
        });
        if (!keys.length) throw new Error('vazio');
        if (!window.confirm('Restaurar esse backup? Ele substitui o progresso e as anotações atuais deste aparelho.')) return;
        keys.forEach(function (k) { localStorage.setItem(k, String(dados[k])); });
        toast('Backup restaurado! Recarregando… 🎉');
        setTimeout(function () { window.location.reload(); }, 700);
      } catch (e) {
        toast('Esse arquivo não parece um backup do Professor. Confere e tenta de novo.');
      }
    };
    reader.onerror = function () { toast('Não consegui ler o arquivo. Tenta de novo.'); };
    reader.readAsText(file);
  }


  /* ---------- downloads (qualquer coisa do app) ----------
     APK novo: ponte nativa (DownloadManager p/ mídia, MediaStore p/ texto).
     APK antigo: saveBackup salva o texto em Downloads do mesmo jeito.
     Navegador/PWA: download direto (mídia) ou arquivo gerado (texto). */
  function friendlyMediaName(item) {
    var m = String(item.title || '').match(/(\d{1,2})\s*[—\-–:]\s*(.+)$/);
    var base = m ? (m[1].length < 2 ? '0' + m[1] : m[1]) + ' - ' + m[2] : String(item.title || item.id || 'arquivo');
    base = base.replace(/[\\/:*?"<>|]/g, '').trim();
    var ext = (String(item.file || '').match(/\.[a-z0-9]+$/i) || [''])[0];
    return base + ext;
  }
  function downloadMedia(item) {
    var name = friendlyMediaName(item);
    var abs = new URL(item.file, window.location.href).href;
    if (window.AndroidBackup && window.AndroidBackup.downloadFile) {
      try {
        window.AndroidBackup.downloadFile(abs, name, /\.mp4$/i.test(name) ? 'video/mp4' : 'audio/mpeg');
        toast('Baixando pra Downloads: ' + name + ' ⬇');
        return;
      } catch (e) { /* cai pro navegador */ }
    }
    if (window.AndroidBackup && !window.AndroidBackup.downloadFile) {
      toast('Pra baixar mídia dentro do app, instala o APK novo (v1.2). No navegador o download já funciona.');
      return;
    }
    var a = document.createElement('a');
    a.href = item.file; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    toast('Baixando: ' + name + ' ⬇');
  }
  function downloadText(filename, text, mime) {
    mime = mime || 'text/markdown';
    if (window.AndroidBackup && window.AndroidBackup.saveTextFile) {
      try { window.AndroidBackup.saveTextFile(filename, text, mime);
        toast('Salvo em Downloads: ' + filename + ' ⬇'); return; } catch (e) {}
    }
    if (window.AndroidBackup && window.AndroidBackup.saveBackup) {
      try { window.AndroidBackup.saveBackup(filename, text);
        toast('Salvo em Downloads: ' + filename + ' ⬇'); return; } catch (e) {}
    }
    var blob = new Blob([text], { type: mime + ';charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    toast('Baixado: ' + filename + ' ⬇');
  }
  function slugName(t) {
    return norm(t).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'arquivo';
  }
  function trailsMd(list) {
    return (list || trails).map(function (t) {
      return '## ' + t.title + '\n\n' + (t.desc ? t.desc + '\n\n' : '') +
        (t.steps || []).map(function (st, i) {
          return (i + 1) + '. ' + (typeof st === 'string' ? st : (st.title || st.text || ''));
        }).join('\n') + '\n';
    }).join('\n');
  }
  function glossaryMd() {
    return glossary.slice().sort(function (a, b) {
      return String(a.term).localeCompare(String(b.term), 'pt-BR');
    }).map(function (g) { return '- **' + g.term + '** — ' + g.def; }).join('\n') + '\n';
  }
  function cheatsMd(list) {
    return (list || cheats).map(function (c) {
      return '## ' + c.title + '\n\n' + (c.items || []).map(function (i) { return '- ' + i; }).join('\n') + '\n';
    }).join('\n');
  }
  function flashcardsMd() {
    return flashcards.map(function (f, i) {
      return '## Cartão ' + (i + 1) + '\n\n**Pergunta:** ' + f.front + '\n\n**Resposta:** ' + f.back + '\n';
    }).join('\n');
  }
  function libraryMd() {
    return '# Biblioteca do Coleguinha — Professor Particular\n\n' +
      '# Trilhas\n\n' + trailsMd() + '\n# Glossário\n\n' + glossaryMd() +
      '\n# Colas de bolso\n\n' + cheatsMd() + '\n# Flashcards\n\n' + flashcardsMd();
  }
  function topicMd(d, t) {
    var out = '## ' + t.title + '\n\n';
    if (t.summary) out += t.summary + '\n\n';
    var l = t.lesson || null;
    if (l && l.analogy) out += '**Pra imaginar:** ' + l.analogy + '\n\n';
    if (l) (l.explain || []).forEach(function (p) { out += p + '\n\n'; });
    if ((t.points || []).length) {
      out += '**Pontos-chave:**\n\n' + t.points.map(function (p) { return '- ' + p; }).join('\n') + '\n\n';
    }
    if (l && l.example) out += '**Exemplo resolvido:**\n\n' + l.example + '\n\n';
    if (l && l.exercise) out += '**Tenta aí:**\n\n' + l.exercise + '\n\n';
    if (l && l.answer) out += '**Resposta:**\n\n' + l.answer + '\n\n';
    var note = topicNotes[topicKey(d.id, t.id)];
    if (note && String(note).trim()) out += '**Minha anotação:**\n\n' + String(note).trim() + '\n\n';
    return out;
  }
  function disciplineMd(d) {
    var cur = currentForDisc(d.id).map(function (s) {
      return '⭐ Matéria atual na Estácio: ' + s.code + ' — ' + s.name +
        ' (turma ' + (s.class || '') + ', ' + (s.mode || '') + ')\n\n';
    }).join('');
    return '# ' + d.name + (d.period != null ? ' (' + d.period + 'º período)' : '') +
      ' — Professor Particular\n\n' + cur +
      (d.topics || []).map(function (t) { return topicMd(d, t); }).join('\n');
  }
  function materialsMd() {
    return '# Materiais coletados — Professor Particular\n\n' + materials.map(function (m) {
      return '## ' + m.title + '\n\n' +
        (m.type ? '- Tipo: ' + m.type + '\n' : '') +
        (m.discipline ? '- Disciplina: ' + m.discipline + '\n' : '') +
        (m.source ? '- Fonte: ' + m.source + '\n' : '') +
        (m.url ? '- Link: ' + m.url + '\n' : '') +
        (m.summary ? '\n' + m.summary + '\n' : '');
    }).join('\n');
  }
  function notesMd() {
    var keys = Object.keys(topicNotes).filter(function (k) {
      return String(topicNotes[k] || '').trim().length > 0;
    });
    if (!keys.length) return '# Minhas notas — Professor Particular\n\n(Nenhuma anotação ainda.)\n';
    return '# Minhas notas — Professor Particular\n\n' + keys.map(function (key) {
      var parts = key.split('/'), disc = findDisc(parts[0]), topic = null;
      if (disc) (disc.topics || []).forEach(function (t) {
        if (String(t.id) === String(parts[1])) topic = t;
      });
      return '## ' + (topic ? topic.title : 'Tópico') +
        (disc ? ' — ' + disc.name : '') + '\n\n' + String(topicNotes[key]).trim() + '\n';
    }).join('\n');
  }

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function $(sel, root) { return (root || view).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || view).querySelectorAll(sel)); }
  function toast(msg) {
    var old = document.querySelector('.toast');
    if (old) old.remove();
    var t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2600);
  }
  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  var STATUS = [
    { id: 'quero', label: 'Quero estudar', badge: 'badge-info', icon: '📌' },
    { id: 'estudando', label: 'Tô estudando', badge: 'badge-warn', icon: '📖' },
    { id: 'sei', label: 'Já sei', badge: 'badge-ok', icon: '✅' },
    { id: 'revisar', label: 'Revisar', badge: 'badge-accent', icon: '🔁' }
  ];
  function statusInfo(id) {
    for (var i = 0; i < STATUS.length; i++) if (STATUS[i].id === id) return STATUS[i];
    return null;
  }
  function topicKey(discId, topicId) { return discId + '/' + topicId; }

  function allTopics() {
    var out = [];
    disciplines.forEach(function (d) {
      (d.topics || []).forEach(function (t) { out.push({ disc: d, topic: t }); });
    });
    return out;
  }
  function progressStats() {
    var topics = allTopics();
    var counts = { quero: 0, estudando: 0, sei: 0, revisar: 0, none: 0 };
    topics.forEach(function (x) {
      var s = topicStatus[topicKey(x.disc.id, x.topic.id)];
      if (s && counts[s] != null) counts[s]++; else counts.none++;
    });
    var pct = topics.length ? Math.round((counts.sei / topics.length) * 100) : 0;
    return { total: topics.length, counts: counts, pct: pct };
  }
  var LEVELS = [
    { xp: 0, name: 'Calouro curioso 🌱' },
    { xp: 100, name: 'Coleguinha em aquecimento 🔥' },
    { xp: 300, name: 'Pegando o ritmo 📚' },
    { xp: 600, name: 'Dev em formação 💻' },
    { xp: 1000, name: 'Quase veterano 🎓' },
    { xp: 1800, name: 'Veterano da grade 🏅' },
    { xp: 3000, name: 'Lenda do coleguinha 🏆' }
  ];
  function xpInfo() {
    var st = progressStats();
    var known = Object.keys(flashKnown).filter(function (k) { return flashKnown[k]; }).length;
    var doneCh = Object.keys(challengeDone).filter(function (k) { return challengeDone[k]; }).length;
    var notes = Object.keys(topicNotes).filter(function (k) {
      return String(topicNotes[k] || '').trim().length > 0;
    }).length;
    var days = Object.keys(studyDays).length;
    var act = activityStats();
    var xp = st.counts.sei * 50 + st.counts.estudando * 15 + st.counts.revisar * 20 +
      st.counts.quero * 5 + known * 10 + doneCh * 40 + notes * 10 + days * 5 +
      act.correct * 10 + act.openDone * 15;
    var level = 0;
    LEVELS.forEach(function (l, i) { if (xp >= l.xp) level = i; });
    var next = LEVELS[level + 1] || null;
    var span = next ? next.xp - LEVELS[level].xp : 1;
    var pct = next ? Math.min(100, Math.round(((xp - LEVELS[level].xp) / span) * 100)) : 100;
    return { xp: xp, level: level + 1, levelName: LEVELS[level].name, next: next,
      pct: pct, known: known, doneCh: doneCh, notes: notes, days: days, stats: st,
      actCorrect: act.correct, actOpenDone: act.openDone };
  }
  function findDisc(id) {
    for (var i = 0; i < disciplines.length; i++) if (String(disciplines[i].id) === String(id)) return disciplines[i];
    return null;
  }
  // Matérias atuais (Estácio): quais disciplinas daqui correspondem a cada uma
  function currentForDisc(discId) {
    return currentSubjects.filter(function (s) {
      return (s.discIds || []).indexOf(discId) !== -1;
    });
  }
  function isCurrentDisc(discId) { return currentForDisc(discId).length > 0; }
  function currentBadgeHtml(discId) {
    return currentForDisc(discId).map(function (s) {
      return '<span class="badge badge-current">⭐ Estácio · ' + esc(s.code) + ' ' + esc(s.name) + '</span>';
    }).join(' ');
  }
  function subjectProgress(subject) {
    var total = 0, known = 0, studying = 0;
    (subject.discIds || []).forEach(function (id) {
      var d = findDisc(id);
      if (!d) return;
      (d.topics || []).forEach(function (t) {
        total++;
        var st = topicStatus[topicKey(d.id, t.id)];
        if (st === 'sei') known++;
        if (st === 'estudando') studying++;
      });
    });
    return { total: total, known: known, studying: studying,
      pct: total ? Math.round(known / total * 100) : 0 };
  }
  /* Atividades de treino: progresso por matéria (acertos/respondidas/abertas) */
  function subjectActivityStats(subject) {
    var answered = 0, correct = 0, openDone = 0;
    subject.questions.forEach(function (q) {
      var a = activityProgress.answers[q.id];
      if (a) { answered++; if (a.correct) correct++; }
    });
    subject.open.forEach(function (q) { if (activityProgress.openDone[q.id]) openDone++; });
    return { total: subject.questions.length, answered: answered, correct: correct,
      openTotal: subject.open.length, openDone: openDone,
      pct: subject.questions.length ? Math.round(correct / subject.questions.length * 100) : 0 };
  }
  function activityStats() {
    var out = { total: 0, answered: 0, correct: 0, openTotal: 0, openDone: 0 };
    activities.forEach(function (s) {
      var st = subjectActivityStats(s);
      out.total += st.total; out.answered += st.answered; out.correct += st.correct;
      out.openTotal += st.openTotal; out.openDone += st.openDone;
    });
    return out;
  }
  function findFocusTopic() {
    // foco atual: Matemática Discreta — Conjuntos/subconjuntos (busca tolerante)
    var disc = null;
    disciplines.forEach(function (d) {
      if (!disc && norm(d.name).indexOf('discreta') !== -1) disc = d;
    });
    if (!disc) return null;
    var topic = null;
    (disc.topics || []).forEach(function (t) {
      var n = norm(t.title);
      if (!topic && (n.indexOf('conjunto') !== -1)) topic = t;
    });
    return { disc: disc, topic: topic || (disc.topics || [])[0] || null };
  }

  /* ---------- navegação ---------- */
  var TABS = [
    { id: 'inicio', label: 'Início', icon: '🏠' },
    { id: 'disciplinas', label: 'Matérias', icon: '📚' },
    { id: 'atividades', label: 'Atividades', icon: '📝' },
    { id: 'biblioteca', label: 'Biblioteca', icon: '🧰' },
    { id: 'codar', label: 'Codar', icon: '💻' },
    { id: 'ouvir', label: 'Ouvir', icon: '🎬' },
    { id: 'materiais', label: 'Materiais', icon: '🔗' },
    { id: 'voce', label: 'Você', icon: '🙋' }
  ];
  var currentTab = 'inicio';

  function renderTabs() {
    tabbar.innerHTML = TABS.map(function (t) {
      return '<button type="button" data-tab="' + t.id + '"' +
        (t.id === currentTab ? ' aria-current="page"' : '') + '>' +
        '<span class="ic" aria-hidden="true">' + t.icon + '</span>' + esc(t.label) + '</button>';
    }).join('');
    $all('button[data-tab]', tabbar).forEach(function (b) {
      b.addEventListener('click', function () { go(b.getAttribute('data-tab')); });
    });
  }

  function go(tab, arg) {
    if (tab !== 'ouvir' && typeof parkVideo === 'function') parkVideo();
    currentTab = tab;
    renderTabs();
    window.scrollTo(0, 0);
    /* Rede de segurança: se alguma tela tropeçar, mostra um aviso com
       botão de tentar de novo em vez de deixar a tela em branco
       (era esse o “erro” sem explicação que o Manoel via). */
    try {
      if (tab === 'inicio') renderHome();
      else if (tab === 'disciplinas') renderDisciplines(arg);
      else if (tab === 'atividades') renderActivities(arg);
      else if (tab === 'biblioteca') renderLibrary(arg);
      else if (tab === 'codar') renderCode(arg);
      else if (tab === 'ouvir') renderAudio();
      else if (tab === 'materiais') renderMaterials();
      else if (tab === 'voce') renderProfile();
    } catch (e) {
      view.innerHTML = '<div class="empty"><span class="big">😅</span>' +
        'Opa, essa tela tropeçou aqui no aparelho.<br>Teu progresso tá salvo e seguro.<br><br>' +
        '<button class="btn btn-teal" type="button" id="retryTab">Tentar de novo</button></div>';
      var rb = document.getElementById('retryTab');
      if (rb) rb.addEventListener('click', function () { go(tab, arg); });
    }
    view.focus({ preventScroll: true });
  }
  // expõe para botões gerados em HTML (onclick) quando necessário
  window.PP = { go: go };

  /* ---------- INÍCIO ---------- */
  function renderHome() {
    var st = progressStats();
    var focus = findFocusTopic();
    var studying = allTopics().filter(function (x) {
      return topicStatus[topicKey(x.disc.id, x.topic.id)] === 'estudando';
    }).slice(0, 3);
    var knownCards = Object.keys(flashKnown).filter(function (k) { return flashKnown[k]; }).length;
    var doneCh = Object.keys(challengeDone).filter(function (k) { return challengeDone[k]; }).length;

    var html = '';
    html += '<section class="card hero">';
    html += '<p class="kicker">🎯 Foco atual</p>';
    html += '<h1>Matemática Discreta</h1>';
    html += '<p class="muted" style="margin:0 0 14px">Conjuntos e subconjuntos — sem pressa, um passo de cada vez, coleguinha. ' +
      'Analogia primeiro, símbolo depois.</p>';
    if (focus && focus.topic) {
      html += '<button class="btn btn-teal" type="button" id="focusBtn">Continuar: ' + esc(focus.topic.title) + ' →</button>';
    } else if (focus) {
      html += '<button class="btn btn-teal" type="button" id="focusBtn">Abrir Matemática Discreta →</button>';
    }
    html += '</section>';

    if (currentSubjects.length) {
      html += '<h2>⭐ Minhas matérias — Estácio</h2>';
      html += '<p class="lead">Teu período atual, coleguinha: Ciência da Computação, turma 9001, tudo on-line. ' +
        'Toca numa matéria pra abrir o conteúdo dela aqui no app.</p>';
      currentSubjects.forEach(function (s) {
        var p = subjectProgress(s);
        html += '<section class="card current-subject">';
        html += '<p class="current-meta"><span class="badge badge-current">' + esc(s.code) + '</span> ' +
          '<span class="small">Turma ' + esc(s.class || '') + ' · ' + esc(s.mode || '') + '</span></p>';
        html += '<h3>' + esc(s.name) + '</h3>';
        if (s.note) html += '<p class="current-note">' + esc(s.note) + '</p>';
        html += '<div class="progress" role="progressbar" aria-valuenow="' + p.pct +
          '" aria-valuemin="0" aria-valuemax="100" aria-label="Progresso em ' + esc(s.name) +
          '"><i style="width:' + p.pct + '%"></i></div>';
        html += '<p class="small" style="margin:8px 0 12px">' + p.known + ' de ' + p.total +
          ' tópicos “já sei” (' + p.pct + '%)' +
          (p.studying ? ' · ' + p.studying + ' em andamento 📖' : '') + '</p>';
        html += '<div class="btn-row" style="margin:0">';
        (s.discIds || []).forEach(function (id, i) {
          var d = findDisc(id);
          if (!d) return;
          html += '<button class="btn ' + (i === 0 ? 'btn-teal' : 'btn-ghost') +
            ' current-open" type="button" data-open-disc="' + esc(d.id) + '">Abrir ' +
            esc(d.name) + ' →</button>';
        });
        html += '<button class="btn btn-primary current-open" type="button" data-train="' +
          esc(s.code) + '">📝 Treinar esta matéria</button>';
        html += '</div></section>';
      });
    }

    html += '<section class="card"><h3>Seu progresso geral</h3>';
    html += '<div class="progress" role="progressbar" aria-valuenow="' + st.pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Tópicos que você já sabe"><i style="width:' + st.pct + '%"></i></div>';
    html += '<p class="small" style="margin:8px 0 0">' + st.counts.sei + ' de ' + st.total + ' tópicos marcados como “já sei” (' + st.pct + '%). ' +
      'Tá construindo, e isso conta. 💪</p>';
    html += '<div class="stat-row">' +
      '<div class="stat"><b>' + disciplines.length + '</b><span>disciplinas</span></div>' +
      '<div class="stat"><b>' + st.counts.estudando + '</b><span>tô estudando</span></div>' +
      '<div class="stat"><b>' + knownCards + '/' + flashcards.length + '</b><span>flashcards</span></div>' +
      '<div class="stat"><b>' + doneCh + '/' + challenges.length + '</b><span>desafios</span></div>' +
      '</div></section>';

    if (studying.length) {
      html += '<h2>📖 Você tá estudando</h2>';
      studying.forEach(function (x) {
        html += '<button class="list-item" type="button" data-open-topic="' + esc(x.disc.id) + '|' + esc(x.topic.id) + '">' +
          '<span class="grow"><strong>' + esc(x.topic.title) + '</strong>' +
          '<span class="sub">' + esc(x.disc.name) + '</span></span><span class="chev">›</span></button>';
      });
    }

    html += '<h2>Atalhos</h2><div class="grid">';
    var shortcuts = [
      ['disciplinas', '📚', 'Disciplinas', disciplines.length + ' matérias por período'],
      ['atividades', '📝', 'Atividades', 'Treino das tuas 6 matérias, com gabarito comentado'],
      ['biblioteca', '🧰', 'Biblioteca', 'Trilhas, glossário, colas e flashcards'],
      ['codar', '💻', 'Codar', 'JS e Python direto no celular'],
      ['ouvir', '🎬', 'Ouvir/Assistir', videoList.length + ' videoaula + ' + audioList.length + ' áudios pra revisar'],
      ['materiais', '🔗', 'Materiais', materials.length + ' links selecionados'],
      ['biblioteca:flashcards', '🃏', 'Flashcards', 'Revisão rápida, virando cartão'],
      ['voce', '🙋', 'Você', 'Nível, notas e backup do progresso']
    ];
    shortcuts.forEach(function (s) {
      html += '<button class="shortcut" type="button" data-shortcut="' + s[0] + '">' +
        '<span class="ic" aria-hidden="true">' + s[1] + '</span><strong>' + esc(s[2]) + '</strong>' +
        '<span>' + esc(s[3]) + '</span></button>';
    });
    html += '</div>';

    if (!disciplines.length) {
      html += '<div class="callout warn"><h3>⚠️ Cadê os dados?</h3><p style="margin:0">O arquivo <code>data.js</code> ainda não carregou. ' +
        'Confere se ele tá na mesma pasta do app e recarrega a página.</p></div>';
    }

    view.innerHTML = html;
    var fb = $('#focusBtn');
    if (fb && focus) fb.addEventListener('click', function () {
      if (focus.topic) openTopic(focus.disc.id, focus.topic.id);
      else openDiscipline(focus.disc.id);
    });
    bindTopicButtons();
    $all('[data-open-disc]').forEach(function (b) {
      b.addEventListener('click', function () { openDiscipline(b.getAttribute('data-open-disc')); });
    });
    $all('[data-train]').forEach(function (b) {
      b.addEventListener('click', function () { go('atividades', b.getAttribute('data-train')); });
    });
    $all('[data-shortcut]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-shortcut').split(':');
        go(v[0], v[1]);
      });
    });
  }

  function bindTopicButtons() {
    $all('[data-open-topic]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-open-topic').split('|');
        openTopic(p[0], p[1]);
      });
    });
  }



  function fmtDuration(sec) {
    sec = Math.round(sec || 0);
    if (sec < 60) return sec + 's';
    var m = Math.round(sec / 60);
    if (m < 60) return m + ' min';
    var h = Math.floor(m / 60);
    return h + 'h' + (m % 60 ? ' ' + (m % 60) + 'min' : '');
  }
  function audioMetrics() {
    var done = 0, started = 0, sec = 0;
    audioList.forEach(function (a) {
      var st = audioStats[a.id] || {};
      if (st.done) done++;
      if (st.done || (audioPos[a.id] || 0) > 5 || (st.sec || 0) > 5) started++;
      sec += st.sec || 0;
    });
    videoList.forEach(function (v) {
      var st = videoStats[v.id] || {};
      if (st.done) done++;
      if (st.done || (videoPos[v.id] || 0) > 5 || (st.sec || 0) > 5) started++;
      sec += st.sec || 0;
    });
    return { done: done, started: started, sec: sec, total: audioList.length + videoList.length };
  }
  function weekMetrics() {
    var now = new Date();
    var monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7)); // segunda
    var days = [], counts = { topico: 0, flashcard: 0, desafio: 0, nota: 0, audio: 0, atividade: 0 };
    for (var i = 0; i < 7; i++) {
      var d = new Date(monday); d.setDate(monday.getDate() + i);
      var key = dayKey(d);
      var acts = activityLog.filter(function (e) { return e.d === key; });
      acts.forEach(function (e) { if (counts[e.t] != null) counts[e.t]++; });
      days.push({ key: key, label: 'STQQSSD'[i], active: !!studyDays[key],
        count: acts.length, today: key === dayKey(now), future: d > now });
    }
    return { days: days, counts: counts,
      activeDays: days.filter(function (d) { return d.active; }).length };
  }
  function disciplineMetrics() {
    return disciplines.map(function (d) {
      var topics = d.topics || [], sei = 0, estudando = 0, touched = 0;
      topics.forEach(function (t) {
        var s = topicStatus[topicKey(d.id, t.id)];
        if (s) touched++;
        if (s === 'sei') sei++;
        if (s === 'estudando') estudando++;
      });
      return { name: d.name, total: topics.length, sei: sei,
        estudando: estudando, touched: touched };
    }).filter(function (d) { return d.total > 0; });
  }

  /* ---------- VOCÊ (perfil) ---------- */
  function renderProfile() {
    var info = xpInfo();
    var st = info.stats;
    var name = String(profile.name || '').trim();
    var streak = studyStreak();
    var initial = (name || 'C').charAt(0).toUpperCase();

    var html = '';
    html += '<section class="card hero profile-head">';
    html += '<div class="avatar" aria-hidden="true">' + esc(initial) + '</div>';
    html += '<div class="grow"><p class="kicker">🙋 Sua página</p>';
    html += '<h1>' + esc(name || 'Coleguinha') + '</h1>';
    html += '<p class="profile-level">Nível ' + info.level + ' · ' + esc(info.levelName) + '</p>';
    html += '<div class="progress" role="progressbar" aria-valuenow="' + info.pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Progresso para o próximo nível"><i style="width:' + info.pct + '%"></i></div>';
    html += '<p class="small" style="margin:8px 0 0">' + info.xp + ' XP' +
      (info.next ? ' · faltam ' + (info.next.xp - info.xp) + ' XP pro próximo nível (' + esc(info.next.name) + ')'
                 : ' · nível máximo, lenda! 🏆') + '</p>';
    html += '</div></section>';

    html += '<section class="card"><h3>✏️ Como o coleguinha te chama?</h3>' +
      '<div class="name-row"><input id="profileName" type="text" maxlength="40" autocomplete="name" ' +
      'placeholder="Teu nome ou apelido" value="' + esc(name) + '" aria-label="Seu nome" />' +
      '<button class="btn btn-teal" type="button" id="saveNameBtn">Salvar</button></div>' +
      '<p class="saved-hint" id="nameHint"></p></section>';

    var am = audioMetrics();
    var wm = weekMetrics();
    var dms = disciplineMetrics();
    var startedDisc = dms.filter(function (d) { return d.touched > 0; })
      .sort(function (a, b) { return (b.sei / b.total) - (a.sei / a.total) || b.touched - a.touched; });
    var notStarted = dms.length - startedDisc.length;

    html += '<section class="card"><h3>📈 Teu progresso geral</h3>';
    html += '<div class="progress big" role="progressbar" aria-valuenow="' + st.pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Tópicos que você já sabe"><i style="width:' + st.pct + '%"></i></div>';
    html += '<p class="metric-lead">' + st.counts.sei + ' de ' + st.total +
      ' tópicos “já sei” · <strong>' + st.pct + '% da grade</strong></p>';
    html += '<div class="stat-row">' +
      '<div class="stat"><b>' + st.counts.estudando + '</b><span>tô estudando</span></div>' +
      '<div class="stat"><b>' + st.counts.revisar + '</b><span>pra revisar</span></div>' +
      '<div class="stat"><b>' + st.counts.quero + '</b><span>quero estudar</span></div>' +
      '<div class="stat"><b>' + info.notes + '</b><span>notas escritas</span></div>' +
      '</div></section>';

    html += '<section class="card"><h3>🗓️ Esta semana</h3>';
    html += '<div class="week-row">' + wm.days.map(function (d) {
      return '<div class="week-day' + (d.active ? ' active' : '') + (d.today ? ' today' : '') +
        (d.future ? ' future' : '') + '"><span>' + d.label + '</span><b>' +
        (d.active ? '✓' : '·') + '</b></div>';
    }).join('') + '</div>';
    html += '<p class="metric-lead">' + wm.activeDays +
      (wm.activeDays === 1 ? ' dia ativo' : ' dias ativos') + ' nesta semana' +
      (streak ? ' · sequência de <strong>🔥 ' + streak + (streak === 1 ? ' dia' : ' dias') + '</strong>' : '') +
      ' · ' + info.days + (info.days === 1 ? ' dia de estudo no total' : ' dias de estudo no total') + '</p>';
    var weekActs = wm.counts.topico + wm.counts.flashcard + wm.counts.desafio + wm.counts.nota + wm.counts.audio + wm.counts.atividade;
    if (weekActs) {
      html += '<div class="stat-row">' +
        '<div class="stat"><b>' + wm.counts.topico + '</b><span>tópicos mexidos</span></div>' +
        '<div class="stat"><b>' + wm.counts.atividade + '</b><span>atividades</span></div>' +
        '<div class="stat"><b>' + wm.counts.flashcard + '</b><span>flashcards</span></div>' +
        '<div class="stat"><b>' + wm.counts.desafio + '</b><span>desafios</span></div>' +
        '<div class="stat"><b>' + wm.counts.audio + '</b><span>audioaulas</span></div>' +
        '</div>';
    } else {
      html += '<p class="small" style="margin:0">O resumo da semana conta a partir de agora: ' +
        'mexeu num tópico, atividade, flashcard, desafio ou audioaula, entra aqui.</p>';
    }
    html += '</section>';

    html += '<section class="card"><h3>🧠 Flashcards e desafios</h3>';
    var flashPct = flashcards.length ? Math.round((info.known / flashcards.length) * 100) : 0;
    html += '<p class="metric-label">🃏 Flashcards dominados <strong>' + info.known + '/' + flashcards.length + '</strong></p>' +
      '<div class="progress big"><i style="width:' + flashPct + '%"></i></div>';
    var chPct = challenges.length ? Math.round((info.doneCh / challenges.length) * 100) : 0;
    html += '<p class="metric-label">💻 Desafios de código vencidos <strong>' + info.doneCh + '/' + challenges.length + '</strong></p>' +
      '<div class="progress big"><i style="width:' + chPct + '%"></i></div>';
    html += '</section>';

    var actAll = activityStats();
    html += '<section class="card"><h3>📝 Atividades de treino</h3>';
    var actPct = actAll.total ? Math.round((actAll.correct / actAll.total) * 100) : 0;
    html += '<p class="metric-label">Questões acertadas <strong>' + actAll.correct + '/' + actAll.total +
      '</strong> · respondidas ' + actAll.answered + ' · abertas feitas ' +
      actAll.openDone + '/' + actAll.openTotal + '</p>' +
      '<div class="progress big"><i style="width:' + actPct + '%"></i></div>';
    activities.forEach(function (s) {
      var ss = subjectActivityStats(s);
      html += '<p class="metric-label">' + esc(s.icon) + ' ' + esc(s.name) +
        ' <strong>' + ss.correct + '/' + ss.total + ' acertos</strong></p>' +
        '<div class="progress big"><i style="width:' + ss.pct + '%"></i></div>';
    });
    html += '<p class="small" style="margin:10px 0 12px">Cada acerto vale 10 XP e cada exercício aberto feito vale 15 XP — já somados no teu nível aqui em cima.</p>' +
      '<div class="btn-row" style="margin:0"><button class="btn btn-teal" type="button" id="goActivities">📝 Treinar agora</button></div></section>';

    html += '<section class="card"><h3>🎧🎬 Audioaulas e videoaulas</h3>';
    var audioPct = am.total ? Math.round((am.done / am.total) * 100) : 0;
    html += '<p class="metric-label">Terminadas <strong>' + am.done + '/' + am.total + '</strong></p>' +
      '<div class="progress big"><i style="width:' + audioPct + '%"></i></div>';
    html += '<div class="stat-row">' +
      '<div class="stat"><b>' + am.started + '</b><span>começadas</span></div>' +
      '<div class="stat"><b>' + fmtDuration(am.sec) + '</b><span>tempo ouvido/assistido</span></div>' +
      '</div>';
    html += '<p class="small" style="margin:0">O tempo ouvido passou a ser contado agora; ' +
      'o que tu ouviu antes disso não entra na conta, pra não inventar número.</p>';
    html += '</section>';

    html += '<section class="card"><h3>📚 Avanço por disciplina</h3>';
    if (!startedDisc.length) {
      html += '<p class="small" style="margin:0">Nenhuma disciplina começada ainda. ' +
        'Marca um tópico como “tô estudando” ou “já sei” e a barra aparece aqui.</p>';
    } else {
      startedDisc.slice(0, 8).forEach(function (d) {
        var seiPct = Math.round((d.sei / d.total) * 100);
        var estPct = Math.round((d.estudando / d.total) * 100);
        html += '<p class="metric-label">' + esc(d.name) +
          ' <strong>' + d.sei + '/' + d.total + '</strong></p>' +
          '<div class="progress big stacked"><i style="width:' + seiPct + '%"></i>' +
          '<i class="seg-estudando" style="width:' + estPct + '%"></i></div>';
      });
      html += '<p class="small" style="margin:8px 0 0">Verde-azulado = já sei · amarelo = tô estudando.' +
        (startedDisc.length > 8 ? ' Mostrando as 8 mais avançadas de ' + startedDisc.length + ' começadas.' : '') +
        (notStarted ? ' ' + notStarted + (notStarted === 1 ? ' disciplina' : ' disciplinas') + ' ainda sem começar.' : '') +
        '</p>';
    }
    html += '</section>';

    // notas reunidas
    var noteKeys = Object.keys(topicNotes).filter(function (k) {
      return String(topicNotes[k] || '').trim().length > 0;
    });
    html += '<h2>📝 Suas notas (' + noteKeys.length + ')</h2>';
    if (!noteKeys.length) {
      html += '<div class="empty"><span class="big">📝</span>Nenhuma anotação ainda.<br>' +
        'Abre um tópico em Matérias e escreve com tuas palavras — fica tudo reunido aqui.</div>';
    } else {
      noteKeys.forEach(function (key) {
        var parts = key.split('/');
        var disc = findDisc(parts[0]);
        var topic = null;
        if (disc) (disc.topics || []).forEach(function (t) {
          if (String(t.id) === String(parts[1])) topic = t;
        });
        var text = String(topicNotes[key]).trim();
        var preview = text.length > 180 ? text.slice(0, 180) + '…' : text;
        html += '<button class="list-item note-item" type="button" data-open-topic="' +
          esc(parts[0]) + '|' + esc(parts[1]) + '">' +
          '<span class="grow"><strong>' + esc(topic ? topic.title : 'Tópico') + '</strong>' +
          '<span class="sub">' + esc(disc ? disc.name : '') + '</span>' +
          '<span class="note-preview">' + esc(preview) + '</span></span>' +
          '<span class="chev">›</span></button>';
      });
    }

    if (noteKeys.length) {
      html += '<div class="btn-row"><button class="btn btn-ghost" type="button" id="dlNotesBtn">⬇ Baixar minhas notas (.md)</button></div>';
    }
    html += '<section class="card"><h3>💾 Backup do teu progresso</h3>' +
      '<p class="small" style="margin:0 0 12px">Nome, nível, status dos tópicos, notas, flashcards, desafios, atividades de treino e ' +
      'posição das audioaulas ficam guardados neste aparelho, sem login. Exporta um backup em arquivo de vez em ' +
      'quando: se limpar o cache ou trocar de celular, é só importar de volta.</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button class="btn btn-teal" type="button" id="exportBackupBtn">Exportar backup</button>' +
      '<button class="btn btn-ghost" type="button" id="importBackupBtn">Importar backup</button>' +
      '<input id="importBackupFile" type="file" accept=".json,application/json" hidden />' +
      '</div></section>';

    view.innerHTML = html;
    bindTopicButtons();
    var nameInput = $('#profileName');
    function saveName() {
      profile.name = nameInput.value.trim();
      save('profile', profile);
      toast(profile.name ? 'Pronto, ' + profile.name + '! 🙋' : 'Nome apagado, coleguinha.');
      renderProfile();
    }
    $('#saveNameBtn').addEventListener('click', saveName);
    nameInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') saveName(); });
    var goAct = $('#goActivities');
    if (goAct) goAct.addEventListener('click', function () { go('atividades'); });
    var dlN = $('#dlNotesBtn');
    if (dlN) dlN.addEventListener('click', function () {
      downloadText('professor-particular-minhas-notas.md', notesMd());
    });
    var expBtn = $('#exportBackupBtn');
    if (expBtn) expBtn.addEventListener('click', exportBackup);
    var impBtn = $('#importBackupBtn');
    var impFile = $('#importBackupFile');
    if (impBtn && impFile) {
      impBtn.addEventListener('click', function () { impFile.click(); });
      impFile.addEventListener('change', function () {
        if (impFile.files && impFile.files[0]) importBackup(impFile.files[0]);
        impFile.value = '';
      });
    }
  }

  /* ---------- DISCIPLINAS ---------- */
  function renderDisciplines() {
    var periods = [];
    disciplines.forEach(function (d) {
      var p = d.period != null ? String(d.period) : 'Sem período';
      if (periods.indexOf(p) === -1) periods.push(p);
    });
    periods.sort(function (a, b) { return (parseInt(a, 10) || 99) - (parseInt(b, 10) || 99); });

    view.innerHTML =
      '<h1>📚 Disciplinas</h1>' +
      '<p class="lead">Todas as matérias do curso, por período. As com ⭐ são as tuas matérias atuais da Estácio. ' +
      'Toca numa pra ver os tópicos — sem medo, coleguinha.</p>' +
      '<div class="searchbar"><input id="discSearch" type="search" placeholder="Buscar disciplina, tópico ou código (ex.: DGT0284)…" aria-label="Buscar disciplina ou tópico" /></div>' +
      '<div class="btn-row"><button class="btn btn-ghost" type="button" id="dlAllDisc">⬇ Baixar todas as matérias (.md)</button></div>' +
      '<div id="discList"></div>';
    $('#dlAllDisc').addEventListener('click', function () {
      downloadText('professor-particular-todas-as-materias.md',
        '# Todas as matérias — Professor Particular\n\n' +
        disciplines.map(disciplineMd).join('\n---\n\n'));
    });

    function draw(q) {
      q = norm(q || '');
      var html = '', found = 0;
      periods.forEach(function (p) {
        var items = disciplines.filter(function (d) {
          return String(d.period != null ? d.period : 'Sem período') === p;
        }).filter(function (d) {
          if (!q) return true;
          if (norm(d.name).indexOf(q) !== -1) return true;
          var cur = currentForDisc(d.id);
          for (var i = 0; i < cur.length; i++) {
            if (norm(cur[i].code + ' ' + cur[i].name + ' estacio').indexOf(q) !== -1) return true;
          }
          return (d.topics || []).some(function (t) { return norm(t.title).indexOf(q) !== -1; });
        });
        // matérias atuais da Estácio primeiro dentro do período
        items.sort(function (a, b) {
          return (isCurrentDisc(b.id) ? 1 : 0) - (isCurrentDisc(a.id) ? 1 : 0);
        });
        if (!items.length) return;
        html += '<p class="period-title">' + (/^\d+$/.test(p) ? p + 'º período' : esc(p)) + '</p>';
        items.forEach(function (d) {
          found++;
          var topics = d.topics || [];
          var known = topics.filter(function (t) { return topicStatus[topicKey(d.id, t.id)] === 'sei'; }).length;
          var pct = topics.length ? Math.round(known / topics.length * 100) : 0;
          var curBadge = currentBadgeHtml(d.id);
          html += '<button class="list-item" type="button" data-disc="' + esc(d.id) + '">' +
            '<span class="grow"><strong>' + esc(d.name) + '</strong>' +
            (curBadge ? '<span class="sub">' + curBadge + '</span>' : '') +
            '<span class="sub">' + topics.length + ' tópicos · ' + known + ' já sei (' + pct + '%)</span></span>' +
            '<span class="chev">›</span></button>';
        });
      });
      $('#discList').innerHTML = found ? html :
        '<div class="empty"><span class="big">🔎</span>Nada por aqui com esse nome. Tenta outra palavra.</div>';
      $all('[data-disc]').forEach(function (b) {
        b.addEventListener('click', function () { openDiscipline(b.getAttribute('data-disc')); });
      });
    }
    draw('');
    $('#discSearch').addEventListener('input', function (e) { draw(e.target.value); });
  }

  function openDiscipline(discId) {
    var d = findDisc(discId);
    if (!d) { renderDisciplines(); return; }
    currentTab = 'disciplinas'; renderTabs();
    window.scrollTo(0, 0);
    var topics = d.topics || [];
    var known = topics.filter(function (t) { return topicStatus[topicKey(d.id, t.id)] === 'sei'; }).length;

    var html = '<button class="back-btn" type="button" id="backDisc">‹ Todas as disciplinas</button>';
    html += '<h1>' + esc(d.name) + '</h1>';
    html += '<p class="lead">' + (d.period != null ? d.period + 'º período · ' : '') +
      topics.length + ' tópicos · ' + known + ' marcados como “já sei”. ' +
      'Marca o status de cada um pra gente saber onde você tá.</p>';
    currentForDisc(d.id).forEach(function (s) {
      html += '<div class="callout"><h3>⭐ Tua matéria atual na Estácio</h3>' +
        '<p style="margin:0"><strong>' + esc(s.code) + ' — ' + esc(s.name) + '</strong> · Turma ' +
        esc(s.class || '') + ' · ' + esc(s.mode || '') + '. ' + esc(s.note || '') + '</p></div>';
    });

    html += '<div class="btn-row"><button class="btn btn-ghost" type="button" id="dlDisc">⬇ Baixar esta disciplina (.md)</button></div>';
    if (!topics.length) html += '<div class="empty"><span class="big">🌱</span>Os tópicos dessa matéria ainda vão entrar aqui.</div>';
    topics.forEach(function (t, i) {
      var s = statusInfo(topicStatus[topicKey(d.id, t.id)]);
      html += '<button class="list-item" type="button" data-open-topic="' + esc(d.id) + '|' + esc(t.id) + '">' +
        '<span class="grow"><strong>' + (i + 1) + '. ' + esc(t.title) + '</strong>' +
        (t.summary ? '<span class="sub">' + esc(t.summary) + '</span>' : '') + '</span>' +
        (s ? '<span class="badge ' + s.badge + '">' + s.icon + ' ' + s.label + '</span>' : '') +
        '<span class="chev">›</span></button>';
    });
    view.innerHTML = html;
    $('#backDisc').addEventListener('click', function () { go('disciplinas'); });
    var dlD = $('#dlDisc');
    if (dlD) dlD.addEventListener('click', function () {
      downloadText('professor-particular-' + slugName(d.name) + '.md', disciplineMd(d));
    });
    bindTopicButtons();
  }

  function openTopic(discId, topicId) {
    var d = findDisc(discId);
    if (!d) { go('disciplinas'); return; }
    var topic = null, idx = -1;
    (d.topics || []).forEach(function (t, i) { if (String(t.id) === String(topicId)) { topic = t; idx = i; } });
    if (!topic) { openDiscipline(discId); return; }
    currentTab = 'disciplinas'; renderTabs();
    window.scrollTo(0, 0);
    var key = topicKey(d.id, topic.id);
    var lesson = topic.lesson || null;

    var html = '<button class="back-btn" type="button" id="backTopic">‹ ' + esc(d.name) + '</button>';
    html += '<p class="small" style="margin:0">' + esc(d.name) + (d.period != null ? ' · ' + d.period + 'º período' : '') + '</p>';
    html += '<h1>' + esc(topic.title) + '</h1>';
    html += '<div class="lesson">';

    if (lesson) {
      if (lesson.analogy) {
        html += '<div class="callout"><h3>🧩 Pra imaginar</h3><p style="margin:0">' + esc(lesson.analogy) + '</p></div>';
      }
      if (topic.summary) html += '<p>' + esc(topic.summary) + '</p>';
      (lesson.explain || []).forEach(function (p) { html += '<p>' + esc(p) + '</p>'; });
      if ((topic.points || []).length) {
        html += '<h2>📌 Pontos-chave</h2><ul class="points">' +
          topic.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
      }
      if (lesson.example) {
        html += '<div class="callout violet"><h3>✏️ Exemplo resolvido</h3><p style="margin:0;white-space:pre-wrap">' + esc(lesson.example) + '</p></div>';
      }
      if (lesson.exercise) {
        html += '<div class="callout warn"><h3>🏋️ Tenta aí</h3><p style="margin:0;white-space:pre-wrap">' + esc(lesson.exercise) + '</p></div>';
        if (lesson.answer) {
          html += '<details class="answer"><summary>Ver a resposta (só depois de tentar, hein)</summary>' +
            '<p style="white-space:pre-wrap">' + esc(lesson.answer) + '</p></details>';
        }
      }
    } else {
      // aula montada a partir de summary + points, no tom coleguinha
      html += '<div class="callout"><h3>💬 Em palavras simples</h3><p style="margin:0">' +
        esc(topic.summary || 'Esse tópico ainda tá ganhando a aula completa. Por enquanto, guarda os pontos-chave aqui embaixo e marca teu status.') +
        '</p></div>';
      if ((topic.points || []).length) {
        html += '<h2>📌 Pontos-chave</h2><p class="muted">Se você conseguir explicar cada item desses com suas palavras, já tá no caminho:</p><ul class="points">' +
          topic.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
      }
      html += '<p class="muted">Quer fixar de verdade? Escreve uma anotação com suas palavras aqui embaixo — ' +
        'ensinar pra si mesmo é o truque mais antigo (e funciona).</p>';
    }
    html += '</div>';

    // convites pra Codar / Ouvir quando faz sentido
    var relatedCode = codeExamples.filter(function (c) {
      return c.topic && (norm(c.topic) === norm(topic.title) || norm(topic.title).indexOf(norm(c.topic)) !== -1 || norm(c.topic).indexOf(norm(topic.title)) !== -1);
    });
    var isCodey = /program|algoritm|estrutura de dados|codigo|python|javascript|logica/.test(norm(d.name + ' ' + topic.title));
    html += '<div class="btn-row">';
    html += '<button class="btn btn-ghost" type="button" id="dlTopic">⬇ Baixar esta aula (.md)</button>';
    if (relatedCode.length || isCodey) html += '<button class="btn btn-primary" type="button" id="goCode">💻 Praticar no Codar</button>';
    if (audioList.length) html += '<button class="btn btn-ghost" type="button" id="goAudio">🎬 Ouvir/assistir uma aula</button>';
    html += '</div>';

    // status
    html += '<h2>Como tá esse tópico pra você?</h2><div class="status-row" role="group" aria-label="Status do tópico">';
    STATUS.forEach(function (s) {
      html += '<button class="status-btn" type="button" data-status="' + s.id + '" aria-pressed="' +
        (topicStatus[key] === s.id) + '">' + s.icon + ' ' + s.label + '</button>';
    });
    html += '</div>';

    // anotação pessoal
    html += '<h2>✍️ Minha anotação</h2>' +
      '<textarea class="note" id="topicNote" placeholder="Escreve aqui do teu jeito: o que entendeu, onde travou, um exemplo teu…" aria-label="Anotação pessoal">' +
      esc(topicNotes[key] || '') + '</textarea>' +
      '<p class="saved-hint" id="noteHint"></p>';

    // anterior / próximo
    var prev = (d.topics || [])[idx - 1], next = (d.topics || [])[idx + 1];
    html += '<div class="btn-row" style="justify-content:space-between">';
    html += prev ? '<button class="btn btn-ghost" type="button" id="prevTopic">‹ Anterior</button>' : '<span></span>';
    html += next ? '<button class="btn btn-primary" type="button" id="nextTopic">Próximo tópico ›</button>' : '';
    html += '</div>';

    view.innerHTML = html;
    $('#backTopic').addEventListener('click', function () { openDiscipline(d.id); });
    var dlT = $('#dlTopic');
    if (dlT) dlT.addEventListener('click', function () {
      downloadText('professor-particular-' + slugName(d.name) + '-' + slugName(topic.title) + '.md',
        '# ' + topic.title + ' — ' + d.name + '\n\n' + topicMd(d, topic));
    });
    var gc = $('#goCode'); if (gc) gc.addEventListener('click', function () { go('codar'); });
    var ga = $('#goAudio'); if (ga) ga.addEventListener('click', function () { go('ouvir'); });
    $all('[data-status]').forEach(function (b) {
      b.addEventListener('click', function () {
        var s = b.getAttribute('data-status');
        if (topicStatus[key] === s) delete topicStatus[key]; else topicStatus[key] = s;
        save('topicStatus', topicStatus); markStudyDay('topico');
        $all('[data-status]').forEach(function (x) {
          x.setAttribute('aria-pressed', String(topicStatus[key] === x.getAttribute('data-status')));
        });
        if (s === 'sei' && topicStatus[key] === 'sei') toast('Boa! Mais um tópico no bolso ✅');
      });
    });
    var noteTimer = null;
    $('#topicNote').addEventListener('input', function (e) {
      clearTimeout(noteTimer);
      noteTimer = setTimeout(function () {
        topicNotes[key] = e.target.value;
        save('topicNotes', topicNotes); markStudyDay('nota');
        $('#noteHint').textContent = 'Anotação salva neste aparelho ✓';
      }, 400);
    });
    var pv = $('#prevTopic'); if (pv) pv.addEventListener('click', function () { openTopic(d.id, prev.id); });
    var nx = $('#nextTopic'); if (nx) nx.addEventListener('click', function () { openTopic(d.id, next.id); });
  }

  /* ---------- ATIVIDADES DE TREINO ----------
     Treino gerado pelo Coleguinha pras 6 matérias atuais da Estácio.
     NÃO são as atividades avaliativas oficiais da faculdade.
     Progresso em pp_activities (entra no backup pp_*), XP na aba Você. */
  function activitiesMd(subject) {
    var out = '# Atividades de treino — ' + subject.code + ' ' + subject.name +
      '\n\nTreino gerado pelo Professor Particular pra estudar. Não é atividade avaliativa oficial.\n\n';
    subject.questions.forEach(function (q, i) {
      out += '## Questão ' + (i + 1) + (q.topic ? ' — ' + q.topic : '') + '\n\n' + q.q + '\n\n' +
        q.options.map(function (o, j) { return '- ' + 'ABCD'[j] + ') ' + o; }).join('\n') +
        '\n\n**Gabarito:** ' + 'ABCD'[q.answer] + ') ' + q.options[q.answer] +
        (q.why ? '\n\n**Por quê:** ' + q.why : '') + '\n\n';
    });
    subject.open.forEach(function (q, i) {
      out += '## Exercício aberto ' + (i + 1) + (q.topic ? ' — ' + q.topic : '') + '\n\n' + q.q +
        (q.hint ? '\n\nDica: ' + q.hint : '') + '\n\n**Resposta modelo:** ' + q.answer + '\n\n';
    });
    return out;
  }

  function renderActivities(code) {
    var subject = null;
    activities.forEach(function (s) { if (s.code === code) subject = s; });
    if (subject) { renderActivitySubject(subject); return; }

    var all = activityStats();
    var html = '<h1>📝 Atividades</h1>' +
      '<p class="lead">Treino das tuas 6 matérias da Estácio, coleguinha: questão, resposta na hora ' +
      'e o porquê explicado. <strong>É treino nosso pra estudar — não é a atividade avaliativa oficial da faculdade.</strong></p>';
    if (!activities.length) {
      html += '<div class="empty"><span class="big">📝</span>As atividades ainda vão entrar aqui.</div>';
      view.innerHTML = html; return;
    }
    html += '<section class="card hero"><h3>Teu treino até aqui</h3>' +
      '<div class="progress big" role="progressbar" aria-valuenow="' +
      (all.total ? Math.round(all.correct / all.total * 100) : 0) +
      '" aria-valuemin="0" aria-valuemax="100" aria-label="Acertos nas atividades"><i style="width:' +
      (all.total ? Math.round(all.correct / all.total * 100) : 0) + '%"></i></div>' +
      '<p class="metric-lead">' + all.correct + ' acertos de ' + all.total + ' questões · ' +
      all.answered + ' respondidas · ' + all.openDone + '/' + all.openTotal + ' exercícios abertos feitos</p>' +
      '<p class="small" style="margin:6px 0 0">Acerto vale 10 XP, exercício aberto feito vale 15 XP — somando no teu nível na aba Você. 🙋</p></section>';

    activities.forEach(function (s) {
      var st = subjectActivityStats(s);
      html += '<section class="card current-subject">' +
        '<p class="current-meta"><span class="badge badge-current">' + esc(s.code) + '</span></p>' +
        '<h3>' + esc(s.icon) + ' ' + esc(s.name) + '</h3>' +
        '<div class="progress" role="progressbar" aria-valuenow="' + st.pct +
        '" aria-valuemin="0" aria-valuemax="100" aria-label="Acertos em ' + esc(s.name) +
        '"><i style="width:' + st.pct + '%"></i></div>' +
        '<p class="small" style="margin:8px 0 12px">' + st.correct + ' acertos de ' + st.total +
        ' questões (' + st.pct + '%) · ' + st.answered + ' respondidas · ' +
        st.openDone + '/' + st.openTotal + ' abertas feitas</p>' +
        '<div class="btn-row" style="margin:0"><button class="btn btn-teal current-open" type="button" data-activity="' +
        esc(s.code) + '">' + (st.answered ? 'Continuar treino →' : 'Começar treino →') + '</button></div></section>';
    });
    view.innerHTML = html;
    $all('[data-activity]').forEach(function (b) {
      b.addEventListener('click', function () { go('atividades', b.getAttribute('data-activity')); });
    });
  }

  function questionCardHtml(subject, q, idx) {
    var saved = activityProgress.answers[q.id];
    var html = '<section class="card act-card" id="act-' + esc(q.id) + '">';
    html += '<p class="act-meta">Questão ' + (idx + 1) + ' de ' + subject.questions.length +
      (q.topic ? ' · <span class="badge">' + esc(q.topic) + '</span>' : '') + '</p>';
    html += '<p class="act-q">' + esc(q.q) + '</p>';
    html += '<div class="act-opts">';
    q.options.forEach(function (opt, j) {
      var cls = 'opt-btn', mark = '';
      if (saved) {
        if (j === q.answer) { cls += ' opt-correct'; mark = ' ✅'; }
        else if (j === saved.choice) { cls += ' opt-wrong'; mark = ' ❌'; }
      }
      html += '<button class="' + cls + '" type="button" data-opt="' + j + '"' +
        (saved ? ' disabled' : '') + '><span class="opt-letter">' + 'ABCD'[j] + '</span>' +
        '<span class="grow">' + esc(opt) + mark + '</span></button>';
    });
    html += '</div>';
    if (saved) {
      html += '<div class="act-feedback ' + (saved.correct ? 'ok' : 'bad') + '" role="status">' +
        '<strong>' + (saved.correct
          ? '✅ Acertou, coleguinha! +10 XP'
          : '❌ Não foi dessa vez — olha o porquê:') + '</strong>' +
        (q.why ? '<p>' + esc(q.why) + '</p>' : '') + '</div>' +
        '<div class="btn-row" style="margin:12px 0 0"><button class="btn btn-ghost" type="button" data-retry-q="' +
        esc(q.id) + '">↺ Tentar de novo</button></div>';
    }
    html += '</section>';
    return html;
  }

  function bindQuestionCard(subject, q, idx) {
    var card = document.getElementById('act-' + q.id);
    if (!card) return;
    $all('[data-opt]', card).forEach(function (b) {
      b.addEventListener('click', function () {
        var choice = Number(b.getAttribute('data-opt'));
        activityProgress.answers[q.id] = { choice: choice, correct: choice === q.answer };
        save('activities', activityProgress);
        markStudyDay('atividade');
        refreshQuestionCard(subject, q, idx);
        refreshActivitySummary(subject);
      });
    });
    var retry = card.querySelector('[data-retry-q]');
    if (retry) retry.addEventListener('click', function () {
      delete activityProgress.answers[q.id];
      save('activities', activityProgress);
      refreshQuestionCard(subject, q, idx);
      refreshActivitySummary(subject);
    });
  }
  function refreshQuestionCard(subject, q, idx) {
    var old = document.getElementById('act-' + q.id);
    if (!old) return;
    var wrap = document.createElement('div');
    wrap.innerHTML = questionCardHtml(subject, q, idx);
    old.replaceWith(wrap.firstChild);
    bindQuestionCard(subject, q, idx);
  }
  function activitySummaryHtml(subject) {
    var st = subjectActivityStats(subject);
    return '<div class="progress big" role="progressbar" aria-valuenow="' + st.pct +
      '" aria-valuemin="0" aria-valuemax="100" aria-label="Acertos em ' + esc(subject.name) +
      '"><i style="width:' + st.pct + '%"></i></div>' +
      '<p class="metric-lead" style="margin-top:10px">' + st.correct + ' acertos de ' + st.total +
      ' questões (' + st.pct + '%) · ' + st.answered + ' respondidas · ' +
      st.openDone + '/' + st.openTotal + ' abertas feitas</p>';
  }
  function refreshActivitySummary(subject) {
    var el = document.getElementById('actSummary');
    if (el) el.innerHTML = activitySummaryHtml(subject);
  }

  function renderActivitySubject(subject) {
    var html = '<button class="back-btn" type="button" id="backActivities">‹ Todas as atividades</button>';
    html += '<p class="current-meta"><span class="badge badge-current">' + esc(subject.code) + '</span></p>';
    html += '<h1>' + esc(subject.icon) + ' ' + esc(subject.name) + '</h1>';
    html += '<p class="lead">Treino nosso pra estudar, com gabarito comentado — não é a atividade avaliativa oficial. ' +
      'Responde sem medo: errou, lê o porquê e tenta de novo. É assim que fixa. 💪</p>';
    html += '<section class="card" id="actSummary">' + activitySummaryHtml(subject) + '</section>';
    html += '<div class="btn-row"><button class="btn btn-ghost" type="button" id="dlActivities">⬇ Baixar este treino (.md)</button>' +
      '<button class="btn btn-ghost" type="button" id="resetActivities">↺ Refazer matéria do zero</button></div>';

    html += '<h2>🎯 Múltipla escolha (' + subject.questions.length + ')</h2>';
    subject.questions.forEach(function (q, i) { html += questionCardHtml(subject, q, i); });

    if (subject.open.length) {
      html += '<h2>✍️ Exercícios abertos (' + subject.open.length + ')</h2>' +
        '<p class="lead">Escreve com tuas palavras primeiro — depois abre a resposta modelo e compara. ' +
        'Quando fizer, marca como feito pra ganhar os 15 XP.</p>';
      subject.open.forEach(function (q, i) {
        var done = !!activityProgress.openDone[q.id];
        html += '<section class="card act-card" id="act-' + esc(q.id) + '">' +
          '<p class="act-meta">Exercício aberto ' + (i + 1) + ' de ' + subject.open.length +
          (q.topic ? ' · <span class="badge">' + esc(q.topic) + '</span>' : '') +
          (done ? ' · <span class="badge badge-ok">✅ feito</span>' : '') + '</p>' +
          '<p class="act-q">' + esc(q.q) + '</p>' +
          (q.hint ? '<p class="small">💡 ' + esc(q.hint) + '</p>' : '') +
          '<textarea class="note" data-open-text="' + esc(q.id) + '" placeholder="Escreve tua resposta aqui, do teu jeito…" ' +
          'aria-label="Tua resposta do exercício aberto ' + (i + 1) + '">' +
          esc(activityProgress.openText[q.id] || '') + '</textarea>' +
          '<details class="answer"><summary>Ver a resposta modelo (só depois de tentar, hein)</summary>' +
          '<p style="white-space:pre-wrap">' + esc(q.answer) + '</p></details>' +
          '<div class="btn-row" style="margin:0"><button class="btn ' + (done ? 'btn-ghost' : 'btn-teal') +
          '" type="button" data-open-done="' + esc(q.id) + '">' +
          (done ? '↺ Desmarcar feito' : '✅ Já fiz — marcar feito (+15 XP)') + '</button></div></section>';
      });
    }
    view.innerHTML = html;

    $('#backActivities').addEventListener('click', function () { go('atividades'); });
    $('#dlActivities').addEventListener('click', function () {
      downloadText('professor-particular-atividades-' + slugName(subject.name) + '.md', activitiesMd(subject));
    });
    $('#resetActivities').addEventListener('click', function () {
      if (!window.confirm('Refazer ' + subject.name + ' do zero? Os acertos e marcações desta matéria serão apagados (o texto dos exercícios abertos fica).')) return;
      subject.questions.forEach(function (q) { delete activityProgress.answers[q.id]; });
      subject.open.forEach(function (q) { delete activityProgress.openDone[q.id]; });
      save('activities', activityProgress);
      renderActivitySubject(subject);
      toast('Matéria zerada. Bora treinar de novo! 📝');
    });
    subject.questions.forEach(function (q, i) { bindQuestionCard(subject, q, i); });

    var textTimers = {};
    $all('[data-open-text]').forEach(function (ta) {
      ta.addEventListener('input', function () {
        var id = ta.getAttribute('data-open-text');
        clearTimeout(textTimers[id]);
        textTimers[id] = setTimeout(function () {
          activityProgress.openText[id] = ta.value;
          save('activities', activityProgress);
        }, 400);
      });
    });
    $all('[data-open-done]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-open-done');
        if (activityProgress.openDone[id]) delete activityProgress.openDone[id];
        else { activityProgress.openDone[id] = true; markStudyDay('atividade'); toast('Exercício feito! +15 XP ✍️'); }
        save('activities', activityProgress);
        var y = window.scrollY;
        renderActivitySubject(subject);
        window.scrollTo(0, y);
      });
    });
  }

  /* ---------- BIBLIOTECA ---------- */
  var libSection = 'trilhas';
  var flashIdx = 0, flashFlipped = false, flashOnlyUnknown = false;
  var flashOrder = null; // ordem de exibição (embaralhar não mexe nos índices salvos)

  function renderLibrary(section) {
    var sections = [
      ['trilhas', '🛤️ Trilhas'], ['glossario', '📖 Glossário'],
      ['colas', '🗂️ Colas de bolso'], ['flashcards', '🃏 Flashcards']
    ];
    if (section && sections.some(function (s) { return s[0] === section; })) libSection = section;
    /* Conteúdo da seção PRIMEIRO, card de baixar depois: antes o card de
       exportação empurrava trilhas/glossário/colas/flashcards pra baixo
       da dobra e parecia que a seção não tinha aberto (“dando erro”). */
    view.innerHTML =
      '<h1>🧰 Biblioteca</h1>' +
      '<p class="lead">Teu kit de sobrevivência: caminho guiado, palavras traduzidas, resumos de bolso e revisão rápida.</p>' +
      '<div class="seg" role="group" aria-label="Seções da biblioteca">' +
      sections.map(function (s) {
        return '<button type="button" data-lib="' + s[0] + '" aria-pressed="' + (libSection === s[0]) + '">' + s[1] + '</button>';
      }).join('') + '</div>' +
      '<div id="libBody"></div>' +
      '<section class="card export-card"><h3>⬇ Baixar da biblioteca</h3>' +
      '<p class="small" style="margin:0 0 10px">Arquivo de texto (.md) gerado no aparelho — abre em qualquer lugar, sem internet.</p>' +
      '<div class="btn-row" style="margin:0">' +
      '<button class="btn btn-teal" type="button" data-dl-lib="tudo">Biblioteca completa</button>' +
      '<button class="btn btn-ghost" type="button" data-dl-lib="trilhas">Trilhas</button>' +
      '<button class="btn btn-ghost" type="button" data-dl-lib="glossario">Glossário</button>' +
      '<button class="btn btn-ghost" type="button" data-dl-lib="colas">Colas</button>' +
      '<button class="btn btn-ghost" type="button" data-dl-lib="flashcards">Flashcards</button>' +
      '</div></section>';
    $all('[data-dl-lib]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-dl-lib');
        if (k === 'tudo') downloadText('professor-particular-biblioteca-completa.md', libraryMd());
        else if (k === 'trilhas') downloadText('professor-particular-trilhas.md', '# Trilhas — Professor Particular\n\n' + trailsMd());
        else if (k === 'glossario') downloadText('professor-particular-glossario.md', '# Glossário — Professor Particular\n\n' + glossaryMd());
        else if (k === 'colas') downloadText('professor-particular-colas-de-bolso.md', '# Colas de bolso — Professor Particular\n\n' + cheatsMd());
        else downloadText('professor-particular-flashcards.md', '# Flashcards — Professor Particular\n\n' + flashcardsMd());
      });
    });
    $all('[data-lib]').forEach(function (b) {
      b.addEventListener('click', function () { renderLibrary(b.getAttribute('data-lib')); });
    });
    try {
      if (libSection === 'trilhas') renderTrails();
      else if (libSection === 'glossario') renderGlossary();
      else if (libSection === 'colas') renderCheats();
      else renderFlashcards();
    } catch (e) {
      var body = $('#libBody');
      if (body) {
        body.innerHTML = '<div class="empty"><span class="big">😅</span>' +
          'Essa seção tropeçou aqui no aparelho. Teu progresso tá salvo.<br><br>' +
          '<button class="btn btn-teal" type="button" id="retryLib">Tentar de novo</button></div>';
        var rb = $('#retryLib');
        if (rb) rb.addEventListener('click', function () { renderLibrary(libSection); });
      }
    }
  }

  function renderTrails() {
    var body = $('#libBody');
    if (!trails.length) { body.innerHTML = '<div class="empty"><span class="big">🛤️</span>As trilhas ainda vão entrar aqui.</div>'; return; }
    body.innerHTML = trails.map(function (t, i) {
      return '<section class="card"><h3>' + esc(t.title) + '</h3>' +
        '<div class="btn-row"><button class="btn btn-ghost dl-btn" type="button" data-dl-trail="' + i + '">⬇ Baixar trilha (.md)</button></div>' +
        (t.desc ? '<p class="muted" style="margin:0 0 10px">' + esc(t.desc) + '</p>' : '') +
        '<ol class="points">' + (t.steps || []).map(function (s) {
          return '<li>' + esc(typeof s === 'string' ? s : (s.title || s.text || '')) + '</li>';
        }).join('') + '</ol></section>';
    }).join('');
    $all('[data-dl-trail]').forEach(function (b) {
      b.addEventListener('click', function () {
        var t = trails[Number(b.getAttribute('data-dl-trail'))];
        if (t) downloadText('professor-particular-trilha-' + slugName(t.title) + '.md',
          '# Trilha — Professor Particular\n\n' + trailsMd([t]));
      });
    });
  }

  function renderGlossary() {
    var body = $('#libBody');
    body.innerHTML = '<div class="searchbar"><input id="glossSearch" type="search" placeholder="Buscar termo… (ex.: conjunto, variável)" aria-label="Buscar no glossário" /></div><div id="glossList"></div>';
    function draw(q) {
      q = norm(q || '');
      var items = glossary.filter(function (g) {
        return !q || norm(g.term).indexOf(q) !== -1 || norm(g.def).indexOf(q) !== -1;
      }).slice().sort(function (a, b) { return String(a.term).localeCompare(String(b.term), 'pt-BR'); });
      $('#glossList').innerHTML = items.length ? items.map(function (g) {
        return '<section class="card"><h3 style="margin-bottom:4px">' + esc(g.term) + '</h3><p class="muted" style="margin:0">' + esc(g.def) + '</p></section>';
      }).join('') : '<div class="empty"><span class="big">🔎</span>Termo não encontrado. Tenta outra palavra.</div>';
    }
    draw('');
    $('#glossSearch').addEventListener('input', function (e) { draw(e.target.value); });
  }

  function renderCheats() {
    var body = $('#libBody');
    if (!cheats.length) { body.innerHTML = '<div class="empty"><span class="big">🗂️</span>As colas de bolso ainda vão entrar aqui.</div>'; return; }
    body.innerHTML = cheats.map(function (c, i) {
      return '<section class="card"><h3>' + esc(c.title) + '</h3><ul class="points">' +
        (c.items || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<div class="btn-row"><button class="btn btn-ghost dl-btn" type="button" data-dl-cheat="' + i + '">⬇ Baixar cola (.md)</button></div></section>';
    }).join('');
    $all('[data-dl-cheat]').forEach(function (b) {
      b.addEventListener('click', function () {
        var c = cheats[Number(b.getAttribute('data-dl-cheat'))];
        if (c) downloadText('professor-particular-cola-' + slugName(c.title) + '.md',
          '# Cola de bolso — Professor Particular\n\n' + cheatsMd([c]));
      });
    });
  }

  function flashDeck() {
    if (!flashOrder || flashOrder.length !== flashcards.length) {
      flashOrder = flashcards.map(function (_, i) { return i; });
    }
    var idxs = flashOrder.slice();
    if (flashOnlyUnknown) idxs = idxs.filter(function (i) { return !flashKnown[i]; });
    return idxs;
  }
  function flashTxtClass(text) {
    var n = String(text || '').length;
    return n > 70 ? 'txt len-l' : (n > 42 ? 'txt len-m' : 'txt');
  }
  function renderFlashcards() {
    var body = $('#libBody');
    if (!flashcards.length) { body.innerHTML = '<div class="empty"><span class="big">🃏</span>Os flashcards ainda vão entrar aqui.</div>'; return; }
    var known = Object.keys(flashKnown).filter(function (k) { return flashKnown[k]; }).length;
    var deck = flashDeck();
    if (flashIdx >= deck.length) flashIdx = 0;
    var cardIdx = deck.length ? deck[flashIdx] : -1;
    var card = cardIdx >= 0 ? flashcards[cardIdx] : null;

    var html = '<p class="muted" style="margin:0 0 12px;font-size:16px">Lê a pergunta, tenta responder de cabeça e só depois toca no cartão pra virar. 😉</p>';
    html += '<div class="seg flash-seg"><button type="button" id="flashAll" aria-pressed="' + (!flashOnlyUnknown) + '">Todos</button>' +
      '<button type="button" id="flashUnknown" aria-pressed="' + flashOnlyUnknown + '">Só os que não sei</button>' +
      '<button type="button" id="flashShuffle">🔀 Embaralhar</button></div>';

    if (!card) {
      html += '<div class="empty"><span class="big">🎉</span>Você marcou todos como “sei”. Mandou bem, coleguinha!</div>';
    } else {
      var pct = Math.round(((flashIdx + 1) / deck.length) * 100);
      html += '<div class="flash-head"><span class="flash-count">Cartão ' + (flashIdx + 1) + ' de ' + deck.length + '</span>' +
        '<span class="flash-known">✅ já sei ' + known + ' de ' + flashcards.length + '</span></div>';
      html += '<div class="flash-progress" role="progressbar" aria-valuemin="1" aria-valuemax="' + deck.length +
        '" aria-valuenow="' + (flashIdx + 1) + '" aria-label="Progresso dos flashcards"><i style="width:' + pct + '%"></i></div>';
      html += '<div class="flash-wrap"><div class="flash' + (flashFlipped ? ' flipped' : '') + '" id="flashCard" role="button" tabindex="0" aria-label="Cartão de revisão. Toca para virar">' +
        '<div class="flash-inner">' +
        '<div class="flash-face"><span class="tag">Pergunta</span><span class="' + flashTxtClass(card.front) + '">' + esc(card.front) + '</span>' +
        '<span class="hint">👆 toca no cartão pra ver a resposta</span></div>' +
        '<div class="flash-face back"><span class="tag">Resposta</span><span class="' + flashTxtClass(card.back) + '">' + esc(card.back) + '</span>' +
        '<span class="hint">👆 toca pra voltar pra pergunta</span></div>' +
        '</div></div></div>';
      html += '<div class="flash-actions">' +
        '<button class="btn" type="button" id="flashDontKnow">😅 Errei</button>' +
        '<button class="btn btn-teal" type="button" id="flashKnow">✅ Acertei</button></div>';
      html += '<div class="flash-nav">' +
        '<button class="btn btn-ghost" type="button" id="flashPrev">‹ Anterior</button>' +
        '<button class="btn btn-ghost" type="button" id="flashNext">Próximo ›</button></div>';
    }
    body.innerHTML = html;

    $('#flashAll').addEventListener('click', function () { flashOnlyUnknown = false; flashIdx = 0; flashFlipped = false; renderFlashcards(); });
    $('#flashUnknown').addEventListener('click', function () { flashOnlyUnknown = true; flashIdx = 0; flashFlipped = false; renderFlashcards(); });
    $('#flashShuffle').addEventListener('click', function () {
      flashDeck(); // garante flashOrder inicializado
      for (var i = flashOrder.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = flashOrder[i]; flashOrder[i] = flashOrder[j]; flashOrder[j] = tmp;
      }
      flashIdx = 0; flashFlipped = false; renderFlashcards();
      toast('Cartões embaralhados 🔀');
    });
    if (!card) return;
    function flip() {
      flashFlipped = !flashFlipped;
      $('#flashCard').classList.toggle('flipped', flashFlipped);
    }
    $('#flashCard').addEventListener('click', flip);
    $('#flashCard').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
    });
    function move(delta) {
      var d = flashDeck();
      if (!d.length) return;
      flashIdx = (flashIdx + delta + d.length) % d.length;
      flashFlipped = false; renderFlashcards();
    }
    $('#flashPrev').addEventListener('click', function () { move(-1); });
    $('#flashNext').addEventListener('click', function () { move(1); });
    $('#flashKnow').addEventListener('click', function () {
      flashKnown[cardIdx] = true; save('flashKnown', flashKnown); markStudyDay('flashcard'); move(1);
    });
    $('#flashDontKnow').addEventListener('click', function () {
      flashKnown[cardIdx] = false; save('flashKnown', flashKnown); markStudyDay('flashcard'); move(1);
    });
  }

  /* ---------- MATERIAIS ---------- */
  function renderMaterials() {
    var discs = [], types = [];
    materials.forEach(function (m) {
      if (m.discipline && discs.indexOf(m.discipline) === -1) discs.push(m.discipline);
      if (m.type && types.indexOf(m.type) === -1) types.push(m.type);
    });
    discs.sort(); types.sort();

    view.innerHTML =
      '<h1>🔗 Materiais</h1>' +
      '<p class="lead">Apostilas, vídeos e docs selecionados pra você. Abre em nova aba, sem perder o app.</p>' +
      '<div class="btn-row"><button class="btn btn-ghost" type="button" id="dlMaterials">⬇ Baixar lista de materiais (.md)</button></div>' +
      '<p class="small">Material externo mora no site da fonte: o botão Baixar tenta o arquivo direto quando a fonte permite; ' +
      'quando não permite, abre a página pra baixar por lá — sem prometer o que é dos outros.</p>' +
      '<div class="searchbar"><input id="matSearch" type="search" placeholder="Buscar material…" aria-label="Buscar material" /></div>' +
      '<div class="filters">' +
      '<select id="matDisc" aria-label="Filtrar por disciplina"><option value="">Todas as disciplinas</option>' +
      discs.map(function (d) { return '<option value="' + esc(d) + '">' + esc(d) + '</option>'; }).join('') + '</select>' +
      '<select id="matType" aria-label="Filtrar por tipo"><option value="">Todos os tipos</option>' +
      types.map(function (t) { return '<option value="' + esc(t) + '">' + esc(t) + '</option>'; }).join('') + '</select>' +
      '</div><div id="matList"></div>';

    function draw() {
      var q = norm($('#matSearch').value);
      var dsel = $('#matDisc').value, tsel = $('#matType').value;
      var items = materials.filter(function (m) {
        if (dsel && m.discipline !== dsel) return false;
        if (tsel && m.type !== tsel) return false;
        if (!q) return true;
        return norm([m.title, m.source, m.discipline, m.summary].join(' ')).indexOf(q) !== -1;
      });
      $('#matList').innerHTML = items.length ? items.map(function (m) {
        return '<section class="card"><h3 style="margin-bottom:6px">' + esc(m.title) + '</h3>' +
          '<p style="margin:0 0 8px">' +
          (m.type ? '<span class="badge badge-accent">' + esc(m.type) + '</span> ' : '') +
          (m.discipline ? '<span class="badge">' + esc(m.discipline) + '</span> ' : '') +
          (m.lang ? '<span class="badge">' + esc(m.lang) + '</span>' : '') + '</p>' +
          (m.summary ? '<p class="muted" style="margin:0 0 8px">' + esc(m.summary) + '</p>' : '') +
          (m.source ? '<p class="small" style="margin:0 0 12px">Fonte: ' + esc(m.source) + '</p>' : '') +
          (m.url ? '<div class="btn-row" style="margin:0"><a class="btn btn-primary" href="' + esc(m.url) + '" target="_blank" rel="noopener noreferrer">Abrir material ↗</a>' +
            '<a class="btn btn-ghost" href="' + esc(m.url) + '" target="_blank" rel="noopener noreferrer" download data-mat-dl="1">⬇ Baixar</a></div>' : '') +
          '</section>';
      }).join('') : '<div class="empty"><span class="big">🔎</span>Nenhum material com esses filtros. Afrouxa um pouquinho.</div>';
      $all('[data-mat-dl]').forEach(function (a) {
        a.addEventListener('click', function () {
          toast('Tentando baixar da fonte… se abrir a página, baixa por lá. ⬇');
        });
      });
    }
    draw();
    $('#dlMaterials').addEventListener('click', function () {
      downloadText('professor-particular-materiais.md', materialsMd());
    });
    $('#matSearch').addEventListener('input', draw);
    $('#matDisc').addEventListener('change', draw);
    $('#matType').addEventListener('change', draw);
  }

  /* ---------- CODAR ---------- */
  var codeDraft = load('codeDraft', { lang: 'js', js: '', py: '' });
  var codeLang = codeDraft.lang === 'py' ? 'py' : 'js';
  var currentChallenge = null;
  var pyodidePromise = null;

  function langNorm(l) {
    var n = norm(l || '');
    if (n.indexOf('py') === 0) return 'py';
    return 'js';
  }
  function starterFor(lang) {
    return lang === 'py'
      ? '# Escreve teu Python aqui, coleguinha\nprint("Olá, mundo!")\n'
      : '// Escreve teu JavaScript aqui, coleguinha\nconsole.log("Olá, mundo!");\n';
  }
  function deepEqual(a, b) {
    if (a === b) return true;
    if (typeof a !== typeof b) return false;
    if (a && b && typeof a === 'object') {
      if (Array.isArray(a) !== Array.isArray(b)) return false;
      var ka = Object.keys(a), kb = Object.keys(b);
      if (ka.length !== kb.length) return false;
      return ka.every(function (k) { return deepEqual(a[k], b[k]); });
    }
    return false;
  }
  function expectedValue(exp) {
    if (typeof exp === 'string') {
      var t = exp.trim();
      if (/^[[{"\-0-9]|^(true|false|null)$/.test(t)) {
        try { return JSON.parse(t); } catch (e) { return exp; }
      }
    }
    return exp;
  }
  function showValue(v) {
    try { return typeof v === 'string' ? JSON.stringify(v) : JSON.stringify(v); }
    catch (e) { return String(v); }
  }

  function renderCode() {
    var examples = codeExamples.filter(function (c) { return langNorm(c.lang) === codeLang; });
    var doneCount = challenges.filter(function (c) { return challengeDone[c.id]; }).length;

    var html = '<h1>💻 Codar</h1>' +
      '<p class="lead">Programa direto no celular, sem instalar nada. Errou? Normal — erro é o computador te contando onde olhar. 😉</p>';
    html += '<div class="seg" role="group" aria-label="Linguagem">' +
      '<button type="button" data-lang="js" aria-pressed="' + (codeLang === 'js') + '">JavaScript</button>' +
      '<button type="button" data-lang="py" aria-pressed="' + (codeLang === 'py') + '">Python</button></div>';

    if (examples.length) {
      html += '<div class="filters"><select id="exampleSel" aria-label="Exemplos prontos">' +
        '<option value="">📂 Carregar um exemplo pronto…</option>' +
        examples.map(function (c, i) {
          return '<option value="' + i + '">' + esc(c.title) + (c.topic ? ' · ' + esc(c.topic) : '') + '</option>';
        }).join('') + '</select></div><p class="small" id="exampleDesc"></p>';
    }

    var initial = codeDraft[codeLang] || starterFor(codeLang);
    html += '<label class="small" for="editor">Teu código (' + (codeLang === 'py' ? 'Python' : 'JavaScript') + ')</label>' +
      '<textarea class="code-editor" id="editor" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Editor de código">' +
      esc(initial) + '</textarea>';
    html += '<div class="btn-row">' +
      '<button class="btn btn-teal" type="button" id="runBtn">▶ Rodar</button>' +
      '<button class="btn btn-ghost" type="button" id="clearConsole">Limpar console</button>' +
      '<button class="btn btn-ghost" type="button" id="resetCode">Recomeçar</button>' +
      '<button class="btn btn-ghost" type="button" id="dlCode">⬇ Baixar meu código</button>' +
      '<button class="btn btn-ghost" type="button" id="dlChallenges">⬇ Baixar exemplos e desafios (.md)</button></div>';
    html += '<h3>Console</h3><div class="console" id="consoleOut" aria-live="polite"><span class="dim">A saída do teu código aparece aqui.</span></div>';

    html += '<h2>🏆 Desafios <span class="badge badge-ok">' + doneCount + '/' + challenges.length + ' feitos</span></h2>';
    if (!challenges.length) {
      html += '<div class="empty"><span class="big">🏆</span>Os desafios ainda vão entrar aqui.</div>';
    } else {
      html += challenges.map(function (c) {
        var done = challengeDone[c.id];
        var active = currentChallenge && String(currentChallenge.id) === String(c.id);
        return '<button class="list-item" type="button" data-challenge="' + esc(c.id) + '">' +
          '<span class="grow"><strong>' + esc(c.title) + '</strong>' +
          '<span class="sub">' + (langNorm(c.lang) === 'py' ? 'Python' : 'JavaScript') +
          ((c.tests || []).length ? ' · ' + c.tests.length + ' testes' : '') + '</span></span>' +
          (done ? '<span class="badge badge-ok">✅ feito</span>' : '') +
          (active ? '<span class="badge badge-accent">aberto</span>' : '') +
          '<span class="chev">›</span></button>';
      }).join('');
      if (currentChallenge) {
        var c = currentChallenge;
        html += '<section class="card" id="challengeCard"><h3>' + esc(c.title) + '</h3>' +
          '<p class="muted" style="white-space:pre-wrap">' + esc(c.desc || '') + '</p>' +
          (c.hint ? '<details class="answer"><summary>💡 Preciso de uma dica</summary><p>' + esc(c.hint) + '</p></details>' : '') +
          '<div class="btn-row">' +
          '<button class="btn btn-ghost" type="button" id="loadStarter">Carregar código inicial</button>' +
          '<button class="btn btn-primary" type="button" id="verifyBtn">✓ Verificar minha solução</button></div>' +
          '<div id="testResults"></div></section>';
      }
    }
    view.innerHTML = html;

    var editor = $('#editor');
    function persistDraft() {
      codeDraft[codeLang] = editor.value;
      codeDraft.lang = codeLang;
      save('codeDraft', codeDraft);
    }
    editor.addEventListener('input', persistDraft);
    editor.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      e.preventDefault();
      var indent = codeLang === 'py' ? '    ' : '  ';
      var start = editor.selectionStart, end = editor.selectionEnd;
      editor.setRangeText(indent, start, end, 'end');
      persistDraft();
    });

    $all('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        persistDraft();
        codeLang = b.getAttribute('data-lang');
        codeDraft.lang = codeLang; save('codeDraft', codeDraft);
        renderCode();
      });
    });

    var exSel = $('#exampleSel');
    if (exSel) exSel.addEventListener('change', function () {
      if (exSel.value === '') return;
      var ex = examples[parseInt(exSel.value, 10)];
      if (!ex) return;
      editor.value = ex.code || '';
      persistDraft();
      $('#exampleDesc').textContent = ex.desc || '';
      toast('Exemplo carregado: ' + ex.title);
    });

    function printConsole(lines) {
      var out = $('#consoleOut');
      if (!out) return;
      out.innerHTML = lines.length ? lines.map(function (l) {
        return l.err ? '<span class="err">' + esc(l.text) + '</span>' : esc(l.text);
      }).join('\n') : '<span class="dim">(rodou sem imprimir nada — usa ' +
        (codeLang === 'py' ? 'print(...)' : 'console.log(...)') + ' pra ver a saída)</span>';
    }

    $('#dlCode').addEventListener('click', function () {
      downloadText('professor-particular-meu-codigo.' + (codeLang === 'py' ? 'py' : 'js'),
        editor.value, 'text/plain');
    });
    $('#dlChallenges').addEventListener('click', function () {
      var md = '# Exemplos e desafios — Professor Particular\n\n## Exemplos\n\n' +
        codeExamples.map(function (c) {
          return '### ' + c.title + ' (' + c.lang + ')\n\n' + (c.desc || '') +
            '\n\n```\n' + (c.code || '') + '\n```\n';
        }).join('\n') + '\n## Desafios\n\n' +
        challenges.map(function (c) {
          return '### ' + c.title + ' (' + c.lang + ')\n\n' + (c.desc || '') +
            (c.hint ? '\n\nDica: ' + c.hint : '') + '\n';
        }).join('\n');
      downloadText('professor-particular-exemplos-e-desafios.md', md);
    });
    $('#clearConsole').addEventListener('click', function () { printConsole([]); $('#consoleOut').innerHTML = '<span class="dim">Console limpo.</span>'; });
    $('#resetCode').addEventListener('click', function () {
      editor.value = starterFor(codeLang); persistDraft();
    });

    $('#runBtn').addEventListener('click', function () {
      persistDraft();
      runCode(editor.value, codeLang).then(printConsole);
    });

    $all('[data-challenge]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-challenge');
        currentChallenge = null;
        challenges.forEach(function (c) { if (String(c.id) === String(id)) currentChallenge = c; });
        persistDraft();
        if (currentChallenge && langNorm(currentChallenge.lang) !== codeLang) {
          codeLang = langNorm(currentChallenge.lang);
          codeDraft.lang = codeLang; save('codeDraft', codeDraft);
        }
        renderCode();
        var card = $('#challengeCard');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    var ls = $('#loadStarter');
    if (ls) ls.addEventListener('click', function () {
      var starter = currentChallenge.starter || starterFor(codeLang);
      if (editor.value.trim() && editor.value !== starter &&
          !window.confirm('Isso troca o código atual pelo código inicial do desafio. Continuar?')) return;
      editor.value = starter; persistDraft();
      editor.scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast('Código inicial carregado. Bora! 💻');
    });
    var vb = $('#verifyBtn');
    if (vb) vb.addEventListener('click', function () {
      persistDraft();
      vb.disabled = true; vb.textContent = 'Verificando…';
      verifyChallenge(currentChallenge, editor.value).then(function (results) {
        vb.disabled = false; vb.textContent = '✓ Verificar minha solução';
        var passed = results.filter(function (r) { return r.ok; }).length;
        var allOk = results.length > 0 && passed === results.length;
        if (allOk) {
          challengeDone[currentChallenge.id] = true;
          save('challengeDone', challengeDone); markStudyDay('desafio');
          toast('Desafio vencido! 🏆');
        }
        $('#testResults').innerHTML =
          '<p><strong>' + passed + ' de ' + results.length + ' testes passaram</strong>' +
          (allOk ? ' — mandou bem demais, coleguinha! 🎉' : ' — quase lá, olha onde divergiu:') + '</p>' +
          results.map(function (r) {
            return '<div class="test-row"><span>' + (r.ok ? '✅' : '❌') + '</span><span>' +
              esc(r.input) + '<br>esperado: ' + esc(showValue(r.expected)) +
              '<br>teu resultado: ' + esc(r.error ? ('erro: ' + r.error) : showValue(r.got)) + '</span></div>';
          }).join('') +
          (allOk ? '<div class="btn-row"><button class="btn btn-ghost" type="button" id="refreshChallenges">Ver lista atualizada</button></div>' : '');
        var rc = $('#refreshChallenges');
        if (rc) rc.addEventListener('click', renderCode);
      });
    });
  }

  /* execução JS: captura console.log e erros */
  function runJS(code, returnExpr) {
    var lines = [];
    var fakeConsole = {
      log: function () { lines.push({ text: Array.prototype.map.call(arguments, formatArg).join(' ') }); },
      error: function () { lines.push({ text: Array.prototype.map.call(arguments, formatArg).join(' '), err: true }); },
      warn: function () { lines.push({ text: Array.prototype.map.call(arguments, formatArg).join(' ') }); }
    };
    function formatArg(a) {
      if (typeof a === 'string') return a;
      try { var s = JSON.stringify(a); return s === undefined ? String(a) : s; }
      catch (e) { return String(a); }
    }
    var result, error = null;
    try {
      var body = code + (returnExpr ? '\n;return (' + returnExpr + ');' : '');
      result = new Function('console', body)(fakeConsole);
    } catch (e) {
      error = e && e.message ? e.message : String(e);
      lines.push({ text: 'Erro: ' + error, err: true });
    }
    return { lines: lines, result: result, error: error };
  }

  /* execução Python via Pyodide (CDN, sob demanda) */
  function loadPyodideOnce() {
    if (pyodidePromise) return pyodidePromise;
    pyodidePromise = new Promise(function (resolve, reject) {
      if (window.loadPyodide) { resolve(window.loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/' })); return; }
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
      s.onload = function () {
        window.loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/' }).then(resolve, reject);
      };
      s.onerror = function () {
        pyodidePromise = null;
        reject(new Error('Não consegui baixar o Python (Pyodide). Confere tua internet e tenta de novo — sem internet, o Python não roda, mas o JavaScript continua funcionando.'));
      };
      document.head.appendChild(s);
    });
    return pyodidePromise;
  }

  function runPython(code, returnExpr) {
    var lines = [];
    return loadPyodideOnce().then(function (py) {
      py.setStdout({ batched: function (t) { lines.push({ text: t }); } });
      py.setStderr({ batched: function (t) { lines.push({ text: t, err: true }); } });
      return py.runPythonAsync(code).then(function () {
        if (!returnExpr) return { lines: lines, result: undefined, error: null };
        return py.runPythonAsync(returnExpr).then(function (r) {
          var val = r;
          if (r && typeof r.toJs === 'function') {
            val = r.toJs({ dict_converter: Object.fromEntries });
            if (r.destroy) r.destroy();
          }
          return { lines: lines, result: val, error: null };
        });
      });
    }).catch(function (e) {
      var msg = e && e.message ? e.message : String(e);
      // limpa traceback gigante: fica com a última linha útil
      var parts = msg.split('\n').filter(function (l) { return l.trim(); });
      var short = parts.length > 3 ? parts[parts.length - 1] : msg;
      lines.push({ text: 'Erro: ' + short, err: true });
      return { lines: lines, result: undefined, error: short };
    });
  }

  function runCode(code, lang) {
    if (lang === 'py') {
      var out = document.getElementById('consoleOut');
      if (out) out.innerHTML = '<span class="dim">Carregando o Python… na primeira vez demora um pouquinho (baixa da internet).</span>';
      return runPython(code).then(function (r) { return r.lines; });
    }
    return Promise.resolve(runJS(code).lines);
  }

  function verifyChallenge(challenge, code) {
    var tests = challenge.tests || [];
    var lang = langNorm(challenge.lang);
    var results = [];
    var chain = Promise.resolve();
    tests.forEach(function (t) {
      chain = chain.then(function () {
        var run = lang === 'py' ? runPython(code, t.input) : Promise.resolve(runJS(code, t.input));
        return run.then(function (r) {
          var exp = expectedValue(t.expected);
          results.push({
            input: t.input, expected: exp, got: r.result,
            error: r.error, ok: !r.error && deepEqual(r.result, exp)
          });
        });
      });
    });
    return chain.then(function () { return results; });
  }

  /* ---------- OUVIR/ASSISTIR: áudio + vídeo, PiP, Media Session ----------
     Player de áudio e de vídeo são elementos únicos que sobrevivem à
     troca de aba interna. Media Session expõe título/capa/controles pro
     sistema (tela de bloqueio/notificação onde o navegador/WebView
     suporta). PiP: API web quando existe; no APK, ponte nativa. */
  var playerAudio = null;
  var currentAudioId = null;
  var playerVideo = null;
  var currentVideoId = null;
  var mediaHolder = null; // esconde o <video> fora da aba sem parar a reprodução

  function activeMediaEl() {
    if (playerVideo && currentVideoId != null && !playerVideo.paused) return playerVideo;
    if (playerAudio && currentAudioId != null && !playerAudio.paused) return playerAudio;
    return playerVideo && currentVideoId != null ? playerVideo : playerAudio;
  }
  function mediaItemById(id) {
    var found = null;
    mediaList.forEach(function (m) { if (String(m.id) === String(id)) found = m; });
    return found;
  }
  function isVideoItem(item) {
    return videoList.some(function (v) { return String(v.id) === String(item.id); });
  }
  function setupMediaSession(item, el) {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: item.title,
        artist: 'Professor Particular',
        album: item.format || (isVideoItem(item) ? 'Videoaula' : 'Audioaula'),
        artwork: [
          { src: new URL('icons/icon-192.png', window.location.href).href, sizes: '192x192', type: 'image/png' },
          { src: new URL('icons/icon-512.png', window.location.href).href, sizes: '512x512', type: 'image/png' }
        ]
      });
    } catch (e) { /* sem metadata: segue */ }
    function setHandler(action, fn) {
      try { navigator.mediaSession.setActionHandler(action, fn); } catch (e) {}
    }
    var idx = mediaList.indexOf(item);
    setHandler('play', function () { el.play(); });
    setHandler('pause', function () { el.pause(); });
    setHandler('stop', function () { el.pause(); });
    setHandler('seekbackward', function (d) {
      el.currentTime = Math.max(0, el.currentTime - ((d && d.seekOffset) || 15));
    });
    setHandler('seekforward', function (d) {
      var t = el.currentTime + ((d && d.seekOffset) || 15);
      el.currentTime = isFinite(el.duration) ? Math.min(el.duration, t) : t;
    });
    setHandler('seekto', function (d) {
      if (d && d.seekTime != null) el.currentTime = d.seekTime;
    });
    setHandler('previoustrack', idx > 0 ? function () { playMediaItem(mediaList[idx - 1]); } : null);
    setHandler('nexttrack', idx >= 0 && idx < mediaList.length - 1
      ? function () { playMediaItem(mediaList[idx + 1]); } : null);
    setHandler('enterpictureinpicture', function () { enterPiP(); });
    updateMediaSessionState(el);
  }
  function updateMediaSessionState(el) {
    if (!('mediaSession' in navigator) || !el) return;
    try {
      navigator.mediaSession.playbackState = el.paused ? 'paused' : 'playing';
      if (isFinite(el.duration) && el.duration > 0 && navigator.mediaSession.setPositionState) {
        navigator.mediaSession.setPositionState({
          duration: el.duration,
          playbackRate: el.playbackRate || 1,
          position: Math.min(el.currentTime || 0, el.duration)
        });
      }
    } catch (e) { /* posição inválida momentânea: ignora */ }
  }
  function playMediaItem(item) {
    if (isVideoItem(item)) playVideoItem(item); else playAudioItem(item);
    if (currentTab !== 'ouvir') go('ouvir');
  }
  function notifyNativeVideoPlaying(playing) {
    try {
      if (window.AndroidBackup && window.AndroidBackup.setVideoPlaying) {
        window.AndroidBackup.setVideoPlaying(!!playing);
      }
    } catch (e) {}
  }
  function enterPiP() {
    var v = ensureVideo();
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture().catch(function () {});
      return;
    }
    if (v.requestPictureInPicture && document.pictureInPictureEnabled) {
      v.requestPictureInPicture().catch(function () { nativePiPFallback(); });
      return;
    }
    if (v.webkitSetPresentationMode) { // Safari/iOS
      try { v.webkitSetPresentationMode('picture-in-picture'); return; } catch (e) {}
    }
    nativePiPFallback();
  }
  function nativePiPFallback() {
    try {
      if (window.AndroidBackup && window.AndroidBackup.enterPip) {
        window.AndroidBackup.enterPip();
        return;
      }
    } catch (e) {}
    toast('PiP não disponível aqui — no APK novo (v1.2) ou no Chrome ele funciona. O vídeo segue tocando nesta tela.');
  }

  function ensurePlayer() {
    if (playerAudio) return playerAudio;
    playerAudio = new Audio();
    playerAudio.preload = 'metadata';
    playerAudio.playbackRate = audioSpeed || 1;
    var lastAudioT = 0, unsavedSec = 0;
    playerAudio.addEventListener('timeupdate', function () {
      if (currentAudioId == null) return;
      audioPos[currentAudioId] = playerAudio.currentTime;
      save('audioPos', audioPos);
      var delta = playerAudio.currentTime - lastAudioT;
      lastAudioT = playerAudio.currentTime;
      if (delta > 0 && delta < 2 && !playerAudio.paused) {
        var st = audioStats[currentAudioId] || (audioStats[currentAudioId] = { sec: 0, done: false });
        st.sec = (st.sec || 0) + delta;
        unsavedSec += delta;
        if (unsavedSec >= 5) { unsavedSec = 0; save('audioStats', audioStats); }
      }
      updateMediaSessionState(playerAudio);
      syncPlayerUI();
    });
    playerAudio.addEventListener('seeked', function () { lastAudioT = playerAudio.currentTime; });
    playerAudio.addEventListener('loadedmetadata', syncPlayerUI);
    playerAudio.addEventListener('play', function () {
      lastAudioT = playerAudio.currentTime;
      if (playerVideo && !playerVideo.paused) playerVideo.pause();
      var item = mediaItemById(currentAudioId);
      if (item) setupMediaSession(item, playerAudio);
      if (currentAudioId != null) {
        var st = audioStats[currentAudioId] || (audioStats[currentAudioId] = { sec: 0, done: false });
        if (st.lastDay !== dayKey(new Date())) {
          st.lastDay = dayKey(new Date()); save('audioStats', audioStats);
          markStudyDay('audio');
        }
      }
      syncPlayerUI();
    });
    playerAudio.addEventListener('pause', function () {
      updateMediaSessionState(playerAudio); syncPlayerUI();
    });
    playerAudio.addEventListener('ended', function () {
      if (currentAudioId != null) {
        audioPos[currentAudioId] = 0; save('audioPos', audioPos);
        var st = audioStats[currentAudioId] || (audioStats[currentAudioId] = { sec: 0, done: false });
        if (!st.done) { st.done = true; toast('Audioaula ouvida até o fim! 🎧✅'); }
        save('audioStats', audioStats);
      }
      syncPlayerUI();
    });
    playerAudio.addEventListener('error', function () {
      var el = document.getElementById('playerError');
      if (el) el.textContent = 'Não consegui tocar esse áudio. Se você tá offline e nunca ouviu ele, conecta uma vez pra ele ficar salvo.';
    });
    return playerAudio;
  }
  function syncPlayerUI() {
    if (!playerAudio) return;
    var seek = document.getElementById('seek');
    var cur = document.getElementById('timeCur');
    var dur = document.getElementById('timeDur');
    var btn = document.getElementById('playBtn');
    if (seek && isFinite(playerAudio.duration) && playerAudio.duration > 0) {
      seek.max = playerAudio.duration;
      if (document.activeElement !== seek) seek.value = playerAudio.currentTime;
    }
    if (cur) cur.textContent = fmtTime(playerAudio.currentTime);
    if (dur) dur.textContent = isFinite(playerAudio.duration) ? fmtTime(playerAudio.duration) : '--:--';
    if (btn) btn.textContent = playerAudio.paused ? '▶' : '⏸';
    btn && btn.setAttribute('aria-label', playerAudio.paused ? 'Tocar' : 'Pausar');
    $all('[data-audio]').forEach(function (b) {
      var dot = b.querySelector('.playing-dot');
      if (dot) dot.textContent = (String(currentAudioId) === b.getAttribute('data-audio') && !playerAudio.paused) ? '🔊 ' : '';
    });
  }

  function ensureVideo() {
    if (playerVideo) return playerVideo;
    playerVideo = document.createElement('video');
    playerVideo.controls = true;
    playerVideo.playsInline = true;
    playerVideo.setAttribute('playsinline', '');
    playerVideo.preload = 'metadata';
    playerVideo.poster = 'icons/icon-512.png';
    playerVideo.className = 'video-el';
    playerVideo.playbackRate = videoSpeed || 1;
    var lastT = 0, unsaved = 0;
    playerVideo.addEventListener('timeupdate', function () {
      if (currentVideoId == null) return;
      videoPos[currentVideoId] = playerVideo.currentTime;
      save('videoPos', videoPos);
      var delta = playerVideo.currentTime - lastT;
      lastT = playerVideo.currentTime;
      if (delta > 0 && delta < 2 && !playerVideo.paused) {
        var st = videoStats[currentVideoId] || (videoStats[currentVideoId] = { sec: 0, done: false });
        st.sec = (st.sec || 0) + delta;
        unsaved += delta;
        if (unsaved >= 5) { unsaved = 0; save('videoStats', videoStats); }
      }
      updateMediaSessionState(playerVideo);
    });
    playerVideo.addEventListener('seeked', function () { lastT = playerVideo.currentTime; });
    playerVideo.addEventListener('play', function () {
      lastT = playerVideo.currentTime;
      if (playerAudio && !playerAudio.paused) playerAudio.pause();
      notifyNativeVideoPlaying(true);
      var item = mediaItemById(currentVideoId);
      if (item) setupMediaSession(item, playerVideo);
      if (currentVideoId != null) {
        var st = videoStats[currentVideoId] || (videoStats[currentVideoId] = { sec: 0, done: false });
        if (st.lastDay !== dayKey(new Date())) {
          st.lastDay = dayKey(new Date()); save('videoStats', videoStats);
          markStudyDay('audio');
        }
      }
    });
    playerVideo.addEventListener('pause', function () {
      notifyNativeVideoPlaying(false);
      updateMediaSessionState(playerVideo);
    });
    playerVideo.addEventListener('ended', function () {
      notifyNativeVideoPlaying(false);
      if (currentVideoId != null) {
        videoPos[currentVideoId] = 0; save('videoPos', videoPos);
        var st = videoStats[currentVideoId] || (videoStats[currentVideoId] = { sec: 0, done: false });
        if (!st.done) { st.done = true; toast('Videoaula assistida até o fim! 🎬✅'); }
        save('videoStats', videoStats);
      }
    });
    playerVideo.addEventListener('error', function () {
      var el = document.getElementById('videoError');
      if (el) el.textContent = 'Não consegui tocar esse vídeo. Confere a internet — ou baixa ele pelo botão ⬇ pra assistir offline.';
    });
    // saiu do app com vídeo tocando: tenta PiP automático onde o navegador permite
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && playerVideo && !playerVideo.paused &&
          document.pictureInPictureEnabled && !document.pictureInPictureElement &&
          playerVideo.requestPictureInPicture) {
        playerVideo.requestPictureInPicture().catch(function () {
          /* sem PiP automático: o áudio segue via Media Session onde suportado */
        });
      }
    });
    return playerVideo;
  }
  function parkVideo() {
    // troca de aba interna não para o vídeo: ele mora num cantinho fora da tela
    if (!playerVideo || !playerVideo.parentNode) return;
    if (!mediaHolder) {
      mediaHolder = document.createElement('div');
      mediaHolder.setAttribute('aria-hidden', 'true');
      mediaHolder.style.cssText = 'position:fixed;left:-9999px;top:0;width:320px;height:180px;overflow:hidden;pointer-events:none';
      document.body.appendChild(mediaHolder);
    }
    mediaHolder.appendChild(playerVideo);
  }

  function clearMediaSession() {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.playbackState = 'none';
      ['play','pause','stop','seekbackward','seekforward','seekto',
       'previoustrack','nexttrack','enterpictureinpicture'].forEach(function (a) {
        try { navigator.mediaSession.setActionHandler(a, null); } catch (e) {}
      });
    } catch (e) {}
  }
  function closeAudioPlayer() {
    var a = ensurePlayer();
    if (currentAudioId != null) { audioPos[currentAudioId] = a.currentTime; save('audioPos', audioPos); }
    a.pause();
    currentAudioId = null;
    clearMediaSession();
    renderAudio();
    toast('Audioaula fechada — tua posição ficou salva pra retomar depois 🎧');
  }
  function closeVideoPlayer() {
    var v = ensureVideo();
    if (currentVideoId != null) { videoPos[currentVideoId] = v.currentTime; save('videoPos', videoPos); }
    v.pause();
    notifyNativeVideoPlaying(false);
    if (document.pictureInPictureElement) document.exitPictureInPicture().catch(function () {});
    currentVideoId = null;
    clearMediaSession();
    parkVideo();
    renderAudio();
    toast('Videoaula fechada — tua posição ficou salva pra retomar depois 🎬');
  }

  function playAudioItem(item) {
    var a = ensurePlayer();
    if (String(currentAudioId) === String(item.id) && a.src) {
      if (a.paused) a.play(); else a.pause();
      return;
    }
    currentAudioId = item.id;
    a.src = item.file;
    a.playbackRate = audioSpeed || 1;
    var saved = audioPos[item.id] || 0;
    var onMeta = function () {
      a.removeEventListener('loadedmetadata', onMeta);
      if (saved > 5 && isFinite(a.duration) && saved < a.duration - 5) {
        a.currentTime = saved;
        toast('Continuando de onde você parou (' + fmtTime(saved) + ') 🎧');
      }
    };
    a.addEventListener('loadedmetadata', onMeta);
    renderAudio();
    a.play().catch(function () {
      var el = document.getElementById('playerError');
      if (el) el.textContent = 'Toque em ▶ pra começar (o navegador às vezes pede um toque).';
    });
  }
  function playVideoItem(item) {
    var v = ensureVideo();
    if (String(currentVideoId) === String(item.id) && v.src) {
      if (currentTab === 'ouvir') { if (v.paused) v.play(); else v.pause(); }
      else go('ouvir');
      return;
    }
    currentVideoId = item.id;
    v.src = item.file;
    v.playbackRate = videoSpeed || 1;
    var saved = videoPos[item.id] || 0;
    var onMeta = function () {
      v.removeEventListener('loadedmetadata', onMeta);
      if (saved > 5 && isFinite(v.duration) && saved < v.duration - 5) {
        v.currentTime = saved;
        toast('Continuando de onde você parou (' + fmtTime(saved) + ') 🎬');
      }
    };
    v.addEventListener('loadedmetadata', onMeta);
    renderAudio();
    v.play().catch(function () {
      var el = document.getElementById('videoError');
      if (el) el.textContent = 'Toque no ▶ do vídeo pra começar.';
    });
  }

  function formatBadge(a) {
    var f = String(a.format || '').toLowerCase();
    if (f === 'podcast') return '<span class="badge badge-accent">🎙 Podcast</span>';
    if (f === 'videoaula') return '<span class="badge badge-ok">🎬 Videoaula</span>';
    return '<span class="badge badge-info">Audioaula</span>';
  }
  function mediaItemHtml(item, kind) {
    var pos = kind === 'video' ? (videoPos[item.id] || 0) : (audioPos[item.id] || 0);
    var isCurrent = kind === 'video'
      ? String(currentVideoId) === String(item.id)
      : String(currentAudioId) === String(item.id);
    return '<div class="list-item media-item">' +
      '<button class="media-main" type="button" data-' + kind + '="' + esc(item.id) + '">' +
      '<span class="grow"><strong><span class="playing-dot"></span>' + esc(item.title) + '</strong>' +
      '<span class="sub">' + formatBadge(item) + ' ' + (item.duration ? esc(item.duration) + ' · ' : '') +
      (pos > 5 ? 'você parou em ' + fmtTime(pos) : 'não começou ainda') +
      (item.desc ? '<br>' + esc(item.desc) : '') + '</span></span>' +
      '<span class="chev">' + (isCurrent ? '⏯' : '▶') + '</span></button>' +
      '<button class="btn btn-ghost dl-btn" type="button" data-dl-media="' + esc(item.id) + '" ' +
      'aria-label="Baixar ' + esc(item.title) + '">⬇ Baixar</button></div>';
  }

  function renderAudio() {
    var current = null, currentVideo = null;
    audioList.forEach(function (a) { if (String(a.id) === String(currentAudioId)) current = a; });
    videoList.forEach(function (v) { if (String(v.id) === String(currentVideoId)) currentVideo = v; });
    var speeds = [0.75, 1, 1.25, 1.5, 2];

    var html = '<h1>🎬 Ouvir/Assistir</h1>' +
      '<p class="lead">Videoaulas, audioaulas e podcasts pra revisar no ônibus, na fila, onde der. ' +
      'Tua posição fica salva, dá pra baixar tudo ⬇, usar picture-in-picture e seguir ouvindo fora do app.</p>';

    html += '<h2>🎬 Videoaulas</h2>';
    if (!videoList.length) {
      html += '<div class="empty"><span class="big">🎬</span>As videoaulas ainda vão entrar aqui.</div>';
    } else {
      videoList.forEach(function (v) { html += mediaItemHtml(v, 'video'); });
    }
    if (currentVideo) {
      html += '<section class="player video-player" aria-label="Player de vídeo">' +
        '<div class="player-head"><h3>' + esc(currentVideo.title) + ' ' + formatBadge(currentVideo) + '</h3>' +
        '<button class="close-player" type="button" id="closeVideoBtn" aria-label="Parar e fechar a videoaula">✕</button></div>' +
        (currentVideo.desc ? '<p class="small" style="margin:0 0 10px">' + esc(currentVideo.desc) + '</p>' : '') +
        '<div id="videoSlot"></div>' +
        '<p class="small" id="videoError" style="color:var(--warn);margin:6px 0 0"></p>' +
        '<div class="btn-row" style="justify-content:center">' +
        '<button class="btn btn-ghost" type="button" id="vBack15">−15s</button>' +
        '<button class="btn btn-teal" type="button" id="pipBtn">🖼 Picture-in-picture</button>' +
        '<button class="btn btn-ghost" type="button" id="vFwd15">+15s</button>' +
        '<button class="btn btn-ghost" type="button" data-dl-media="' + esc(currentVideo.id) + '">⬇ Baixar vídeo</button>' +
        '</div>' +
        '<div class="speed-row" role="group" aria-label="Velocidade do vídeo">' +
        speeds.map(function (s) {
          return '<button type="button" data-vspeed="' + s + '" aria-pressed="' + (Number(videoSpeed) === s) + '">' +
            String(s).replace('.', ',') + 'x</button>';
        }).join('') + '</div>' +
        '<p class="small" style="text-align:center;margin:10px 0 0">Saiu do app com o vídeo tocando? ' +
        'Ele tenta virar janelinha (PiP) sozinho; o áudio segue com controles na tela de bloqueio onde o aparelho permite.</p>' +
        '</section>';
    }

    html += '<h2>🎧 Audioaulas e podcasts</h2>';
    if (!audioList.length) {
      html += '<div class="empty"><span class="big">🎧</span>As audioaulas ainda vão entrar aqui.</div>';
    } else {
      audioList.forEach(function (a) { html += mediaItemHtml(a, 'audio'); });
    }

    if (current) {
      html += '<section class="player" aria-label="Player de áudio">' +
        '<div class="player-head"><h3>' + esc(current.title) + ' ' + formatBadge(current) + '</h3>' +
        '<button class="close-player" type="button" id="closeAudioBtn" aria-label="Parar e fechar a audioaula">✕</button></div>' +
        (current.desc ? '<p class="small" style="margin:0">' + esc(current.desc) + '</p>' : '') +
        '<p class="small" id="playerError" style="color:var(--warn);margin:6px 0 0"></p>' +
        '<input class="seek" id="seek" type="range" min="0" max="100" step="1" value="0" aria-label="Progresso do áudio" />' +
        '<div class="time-row"><span id="timeCur">0:00</span><span id="timeDur">--:--</span></div>' +
        '<div class="player-controls">' +
        '<button class="round-btn" type="button" id="back15" aria-label="Voltar 15 segundos">−15s</button>' +
        '<button class="round-btn play-btn" type="button" id="playBtn" aria-label="Tocar">▶</button>' +
        '<button class="round-btn" type="button" id="fwd15" aria-label="Avançar 15 segundos">+15s</button></div>' +
        '<div class="btn-row" style="justify-content:center;margin:6px 0 0">' +
        '<button class="btn btn-ghost" type="button" data-dl-media="' + esc(current.id) + '">⬇ Baixar áudio</button></div>' +
        '<div class="speed-row" role="group" aria-label="Velocidade">' +
        speeds.map(function (s) {
          return '<button type="button" data-speed="' + s + '" aria-pressed="' + (Number(audioSpeed) === s) + '">' +
            String(s).replace('.', ',') + 'x</button>';
        }).join('') + '</div></section>';
    }
    view.innerHTML = html;

    if (currentVideo) {
      var slot = document.getElementById('videoSlot');
      if (slot) slot.appendChild(ensureVideo());
      $('#pipBtn').addEventListener('click', enterPiP);
      $('#closeVideoBtn').addEventListener('click', closeVideoPlayer);
      $('#vBack15').addEventListener('click', function () {
        var v = ensureVideo(); v.currentTime = Math.max(0, v.currentTime - 15);
      });
      $('#vFwd15').addEventListener('click', function () {
        var v = ensureVideo();
        v.currentTime = isFinite(v.duration) ? Math.min(v.duration, v.currentTime + 15) : v.currentTime + 15;
      });
      $all('[data-vspeed]').forEach(function (b) {
        b.addEventListener('click', function () {
          videoSpeed = Number(b.getAttribute('data-vspeed'));
          save('videoSpeed', videoSpeed);
          ensureVideo().playbackRate = videoSpeed;
          $all('[data-vspeed]').forEach(function (x) {
            x.setAttribute('aria-pressed', String(Number(x.getAttribute('data-vspeed')) === videoSpeed));
          });
        });
      });
    }
    $all('[data-video]').forEach(function (b) {
      b.addEventListener('click', function () {
        var item = mediaItemById(b.getAttribute('data-video'));
        if (item) playVideoItem(item);
      });
    });
    $all('[data-audio]').forEach(function (b) {
      b.addEventListener('click', function () {
        var item = mediaItemById(b.getAttribute('data-audio'));
        if (item) playAudioItem(item);
      });
    });
    $all('[data-dl-media]').forEach(function (b) {
      b.addEventListener('click', function () {
        var item = mediaItemById(b.getAttribute('data-dl-media'));
        if (item) downloadMedia(item);
      });
    });
    if (current) {
      var a = ensurePlayer();
      $('#closeAudioBtn').addEventListener('click', closeAudioPlayer);
      $('#playBtn').addEventListener('click', function () {
        if (a.paused) a.play(); else a.pause();
      });
      $('#back15').addEventListener('click', function () { a.currentTime = Math.max(0, a.currentTime - 15); });
      $('#fwd15').addEventListener('click', function () {
        a.currentTime = isFinite(a.duration) ? Math.min(a.duration, a.currentTime + 15) : a.currentTime + 15;
      });
      $('#seek').addEventListener('input', function (e) { a.currentTime = Number(e.target.value); });
      $all('[data-speed]').forEach(function (b) {
        b.addEventListener('click', function () {
          audioSpeed = Number(b.getAttribute('data-speed'));
          save('audioSpeed', audioSpeed);
          a.playbackRate = audioSpeed;
          $all('[data-speed]').forEach(function (x) {
            x.setAttribute('aria-pressed', String(Number(x.getAttribute('data-speed')) === audioSpeed));
          });
        });
      });
      syncPlayerUI();
    }
  }

  /* ---------- PWA: atualização automática silenciosa ---------- */
  // Sem botão de instalar (ele usa o APK) e sem aviso de atualização:
  // o sw.js usa skipWaiting + clients.claim, então a versão nova assume
  // sozinha e a página recarrega ao trocar o controller.
  if ('serviceWorker' in navigator) {
    var hadController = !!navigator.serviceWorker.controller;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        reg.update().catch(function () { /* offline: tenta na próxima abertura */ });
        setInterval(function () { reg.update().catch(function () {}); }, 30 * 60 * 1000);
      }).catch(function () { /* sem SW o app continua funcionando online */ });

      var refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        // só recarrega quando uma versão nova substitui a antiga
        // (na primeira instalação não há o que atualizar)
        if (!hadController || refreshing) return;
        refreshing = true;
        window.location.reload();
      });
    });
  }

  /* ---------- início ---------- */
  go('inicio');
})();
