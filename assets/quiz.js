// 4지선다 퀴즈: 문제 고르기, 채점, 푼 기록 저장. 문제는 quiz-data.js, 노트 순서와 저장소는 app.js에 있다.
(() => {
  'use strict';

  const { store, ROUTE } = window.CKA;
  const ALL = window.CKA_QUIZ.map((q) => ({ ...q, note: q.id.slice(0, 2) }));
  const BY_ID = new Map(ALL.map((q) => [q.id, q]));
  const NOTES = ROUTE.flatMap(([, notes], stage) =>
    notes.map(([file, title]) => ({ num: file.slice(0, 2), file, title, stage: String(stage + 1) })));
  const NOTE = new Map(NOTES.map((n) => [n.num, n]));
  const MASTERED = 2; // 이어서 맞힌 횟수

  const $ = (id) => document.getElementById(id);
  const load = (key, fallback) => {
    try { return JSON.parse(store.get(key)) ?? fallback; } catch { return fallback; }
  };

  // 기록: { 문제 id: 이어서 맞힌 횟수 }. 0이면 마지막에 틀린 문제, 없으면 안 푼 문제
  let stats = load('cka-q-stats', {});
  // 하던 퀴즈: { list: [{ id, order }], at, picked: [고른 보기], scope, pick, count }
  let session = load('cka-q-session', null);
  if (session && !session.list?.every((item) => BY_ID.has(item.id))) session = null;

  const save = () => {
    store.set('cka-q-stats', JSON.stringify(stats));
    store.set('cka-q-session', JSON.stringify(session));
  };

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) rich(node, text);
    return node;
  };
  // `백틱` 부분만 <code>로 바꾼다
  const rich = (node, text) => {
    node.replaceChildren(...text.split('`').map((part, i) => {
      if (i % 2 === 0) return document.createTextNode(part);
      const code = document.createElement('code');
      code.textContent = part;
      return code;
    }));
  };
  const shuffle = (list) => {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };
  const show = (id) => {
    ['setup', 'play', 'result'].forEach((name) => { $(name).hidden = name !== id; });
    window.scrollTo(0, 0);
  };
  const bar = (node, parts, label) => {
    node.replaceChildren(...parts.map(([kind, count]) => {
      const piece = document.createElement('i');
      piece.className = kind;
      piece.style.flexGrow = count;
      return piece;
    }));
    node.setAttribute('aria-label', label);
  };

  const inScope = (scope) => ALL.filter((q) =>
    scope === 'all' || scope === q.note || scope === `s${NOTE.get(q.note)?.stage}`);
  const isWrong = (q) => stats[q.id] === 0;
  const isNew = (q) => stats[q.id] === undefined;
  const isDone = (q) => stats[q.id] >= MASTERED;
  const candidates = (scope, pick) => inScope(scope).filter((q) =>
    (pick === 'wrong' ? isWrong(q) : pick === 'new' ? isNew(q) : true));

  // "알아서": 틀린 것은 절반까지, 그다음 안 푼 것, 한 번 맞힌 것, 외운 것 순서로 채운다
  const choose = (scope, pick, count) => {
    const pool = shuffle(candidates(scope, pick));
    if (!count || count >= pool.length) return pool;
    if (pick !== 'auto') return pool.slice(0, count);
    const wrong = pool.filter(isWrong);
    const half = Math.ceil(count / 2);
    const ranked = [
      ...wrong.slice(0, half),
      ...pool.filter(isNew),
      ...pool.filter((q) => stats[q.id] === 1),
      ...wrong.slice(half),
      ...pool.filter(isDone),
    ];
    return shuffle(ranked.slice(0, count));
  };

  /* ---------- 처음 화면 ---------- */

  const scope = $('scope');
  const option = (value, text) => new Option(text, value);
  scope.append(option('all', '전체'));
  const stages = document.createElement('optgroup');
  stages.label = '단계';
  ROUTE.forEach(([title], i) => stages.append(option(`s${i + 1}`, `${i + 1}단계 ${title}`)));
  const singles = document.createElement('optgroup');
  singles.label = '노트';
  NOTES.forEach((n) => singles.append(option(n.num, `${n.num} ${n.title}`)));
  scope.append(stages, singles);

  const form = $('form');
  const settings = () => ({
    scope: scope.value,
    pick: form.elements.pick.value,
    count: Number(form.elements.count.value),
  });
  const refreshHint = () => {
    const { scope: s, pick, count } = settings();
    const have = candidates(s, pick).length;
    $('go').disabled = !have;
    if (have) $('hint').textContent = `고를 수 있는 ${have}문제 중 ${count ? Math.min(count, have) : have}문제를 푼다.`;
    else $('hint').textContent = pick === 'wrong' ? '이 범위에는 틀린 문제가 없다.' : '이 범위는 모두 한 번씩 풀었다.';
  };

  const renderSetup = () => {
    const total = ALL.length;
    const done = ALL.filter(isDone).length;
    const wrong = ALL.filter(isWrong).length;
    const once = ALL.filter((q) => stats[q.id] === 1).length;
    const rest = total - done - wrong - once;
    $('total').textContent = total;
    const text = `외움 ${done} · 한 번 맞힘 ${once} · 틀림 ${wrong} · 남음 ${rest}`;
    $('stat-text').textContent = text;
    bar($('stat-bar'), [['good', done], ['half', once], ['bad', wrong], ['rest', rest]], text);

    $('resume').hidden = !session;
    if (session) $('resume-text').textContent = `${session.list.length}문제 중 ${session.at + 1}번째`;

    $('by-note').replaceChildren(...ROUTE.map(([title], i) => {
      const group = el('div', 'q-group');
      group.append(el('h3', '', `${i + 1}단계 ${title}`));
      const grid = el('div', 'q-notes');
      NOTES.filter((n) => n.stage === String(i + 1)).forEach((n) => {
        const list = inScope(n.num);
        if (!list.length) return;
        const known = list.filter(isDone).length;
        const button = el('button', known === list.length ? 'done' : '');
        button.type = 'button';
        button.append(el('b', '', n.num), el('span', '', n.title), el('small', '', `${known}/${list.length}`));
        button.addEventListener('click', () => start({ scope: n.num, pick: 'auto', count: 0 }));
        grid.append(button);
      });
      group.append(grid);
      return group;
    }));
    refreshHint();
    show('setup');
  };

  /* ---------- 문제 풀기 ---------- */

  const begin = (questions, options) => {
    if (!questions.length) { renderSetup(); return; }
    session = {
      list: questions.map((q) => ({ id: q.id, order: shuffle([0, 1, 2, 3]) })),
      at: 0,
      picked: [],
      ...options,
    };
    save();
    renderQuestion();
  };
  const start = (options) => begin(choose(options.scope, options.pick, options.count), options);

  const noteLink = (q) => {
    const n = NOTE.get(q.note);
    const a = el('a', '', `${n.num} ${n.title} 노트에서 보기`);
    a.href = `notes/${n.file}.html#${encodeURIComponent(q.at)}`;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  };

  const renderQuestion = () => {
    const { list, at, picked } = session;
    const q = BY_ID.get(list[at].id);
    const right = picked.filter((p) => p === 0).length;
    const answered = picked.length;
    $('where').textContent = `${at + 1} / ${list.length}`;
    bar($('play-bar'), [['good', right], ['bad', answered - right], ['rest', list.length - answered]],
      `${list.length}문제 중 ${answered}문제 풀었고 ${right}문제 맞힘`);
    $('q-note').textContent = `${q.note} ${NOTE.get(q.note).title}`;
    rich($('question'), q.q);
    $('q-code').hidden = !q.code;
    $('q-code').querySelector('code').textContent = q.code ?? '';
    $('options').replaceChildren(...list[at].order.map((index, i) => {
      const item = document.createElement('li');
      const button = el('button');
      button.type = 'button';
      button.dataset.index = index;
      button.append(el('b', '', String(i + 1)), el('span', '', q.a[index]));
      button.addEventListener('click', () => answer(index));
      item.append(button);
      return item;
    }));
    $('feedback').replaceChildren();
    $('next').hidden = true;
    show('play');
    if (picked[at] !== undefined) reveal();
    else $('question').focus({ preventScroll: true });
  };

  const answer = (index) => {
    const { list, at, picked } = session;
    if (picked[at] !== undefined) return;
    picked[at] = index;
    const { id } = list[at];
    stats[id] = index === 0 ? (stats[id] ?? 0) + 1 : 0;
    save();
    reveal();
  };

  const reveal = () => {
    const { list, at, picked } = session;
    const q = BY_ID.get(list[at].id);
    const chosen = picked[at];
    $('options').querySelectorAll('button').forEach((button) => {
      const index = Number(button.dataset.index);
      button.disabled = true;
      if (index === 0) { button.classList.add('right'); button.append(el('em', '', '정답')); }
      else if (index === chosen) { button.classList.add('wrong'); button.append(el('em', '', '고른 답')); }
    });
    const box = el('div', chosen === 0 ? 'q-why right' : 'q-why wrong');
    const link = el('p');
    link.append(noteLink(q));
    box.append(el('strong', '', chosen === 0 ? '맞았다' : '틀렸다'), el('p', '', q.why), link);
    $('feedback').replaceChildren(box);
    const next = $('next');
    next.querySelector('strong').textContent = at + 1 < list.length ? '다음 문제' : '결과 보기';
    next.hidden = false;
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: 'nearest' });
  };

  const goNext = () => {
    if (session.at + 1 < session.list.length) {
      session.at += 1;
      save();
      renderQuestion();
    } else finish();
  };

  /* ---------- 결과 ---------- */

  const finish = () => {
    const { list, picked, scope: s, pick, count } = session;
    const missed = list.map((item, i) => [BY_ID.get(item.id), picked[i]]).filter(([, p]) => p !== 0);
    const right = list.length - missed.length;
    session = null;
    save();
    $('score').textContent = `${list.length}문제 중 ${right}문제 맞힘`;
    $('score-sub').textContent = missed.length
      ? '틀린 문제는 "틀린 것만"으로 언제든 다시 풀 수 있다.'
      : '모두 맞혔다. 한 번 더 맞히면 외운 문제가 된다.';
    $('retry').hidden = !missed.length;
    $('retry').onclick = () => begin(shuffle(missed.map(([q]) => q)), { scope: s, pick, count });
    $('more').hidden = !candidates(s, pick).length;
    $('more').onclick = () => start({ scope: s, pick, count });
    const review = $('review');
    review.replaceChildren();
    if (missed.length) review.append(el('h2', '', '틀린 문제'));
    missed.forEach(([q, p]) => {
      const card = el('article', 'q-miss');
      card.append(el('h3', '', q.q));
      if (q.code) {
        const box = el('div', 'code');
        const pre = el('pre');
        const code = el('code');
        code.textContent = q.code;
        pre.append(code);
        box.append(pre);
        card.append(box);
      }
      const mine = el('p', 'mine', q.a[p]);
      mine.prepend(el('b', '', '고른 답'));
      const good = el('p', 'good', q.a[0]);
      good.prepend(el('b', '', '정답'));
      const link = el('p');
      link.append(noteLink(q));
      card.append(mine, good, el('p', '', q.why), link);
      review.append(card);
    });
    show('result');
    $('score').focus({ preventScroll: true });
  };

  /* ---------- 연결 ---------- */

  form.addEventListener('change', refreshHint);
  form.addEventListener('submit', (event) => { event.preventDefault(); start(settings()); });
  $('resume-go').addEventListener('click', renderQuestion);
  $('next').addEventListener('click', goNext);
  $('quit').addEventListener('click', renderSetup);
  $('home').addEventListener('click', renderSetup);

  // 두 번 눌러야 지운다
  const reset = $('reset');
  let armed = false;
  reset.addEventListener('click', () => {
    if (!armed) {
      armed = true;
      reset.textContent = '정말 지우려면 한 번 더 누르기';
      return;
    }
    armed = false;
    reset.textContent = '기록 지우기';
    stats = {};
    session = null;
    save();
    renderSetup();
  });

  document.addEventListener('keydown', (event) => {
    if ($('play').hidden || event.ctrlKey || event.metaKey || event.altKey) return;
    if (/^[1-4]$/.test(event.key)) $('options').querySelectorAll('button')[event.key - 1].click();
  });

  // quiz.html?note=26 으로 들어오면 그 노트 문제를 바로 시작한다
  const wanted = new URLSearchParams(location.search).get('note');
  if (NOTE.has(wanted)) {
    history.replaceState(null, '', location.pathname);
    scope.value = wanted;
    if (session?.scope === wanted) renderQuestion();
    else start({ scope: wanted, pick: 'auto', count: 0 });
  } else renderSetup();
})();
