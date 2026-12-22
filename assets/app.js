// CKA 오답노트: 코드 복사, 정답 가리기, 목차 위치 표시, 학습 순서와 지도, 복습 체크 저장
// quiz.js도 여기의 store와 ROUTE를 쓴다(window.CKA)
(() => {
  'use strict';

  const store = {
    get(key) {
      try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch { /* 저장이 막힌 환경이면 무시 */ }
    },
  };

  // 코드 블록 복사 버튼
  document.querySelectorAll('.code').forEach((box) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy';
    button.textContent = '복사';
    button.addEventListener('click', async () => {
      const text = box.querySelector('code').innerText;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const area = document.createElement('textarea');
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
      }
      button.textContent = '복사됨';
      setTimeout(() => { button.textContent = '복사'; }, 1200);
    });
    box.appendChild(button);
  });

  // 정답 가리기: "알게 된 것"을 흐리게, 누르면 하나씩 보임
  const quizButton = document.querySelector('.quiz-toggle');
  if (quizButton) {
    const apply = (on) => {
      document.body.classList.toggle('quiz', on);
      quizButton.setAttribute('aria-pressed', String(on));
      quizButton.textContent = on ? '정답 보이기' : '정답 가리기';
      // 키보드로도 하나씩 열 수 있게
      document.querySelectorAll('.lab li.answer, .lab li.why').forEach((el) => {
        if (on) el.tabIndex = 0;
        else el.removeAttribute('tabindex');
      });
    };
    let on = store.get('cka-quiz') === '1';
    apply(on);
    quizButton.addEventListener('click', () => {
      on = !on;
      store.set('cka-quiz', on ? '1' : '0');
      document.querySelectorAll('.revealed').forEach((el) => el.classList.remove('revealed'));
      apply(on);
    });
    document.addEventListener('click', (event) => {
      if (!document.body.classList.contains('quiz')) return;
      const item = event.target.closest('.lab li.answer, .lab li.why');
      if (item && !item.classList.contains('revealed')) {
        item.classList.add('revealed');
        event.preventDefault();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' || !document.body.classList.contains('quiz')) return;
      if (event.target.matches('.lab li.answer, .lab li.why')) event.target.classList.add('revealed');
    });
  }

  // 목차: 좁은 화면에서는 접어 두고, 지금 읽는 위치를 표시
  const toc = document.querySelector('.toc details');
  if (toc) {
    const narrow = window.matchMedia('(max-width: 1099px)');
    toc.open = !narrow.matches;
    narrow.addEventListener('change', (event) => { toc.open = !event.matches; });
  }

  const links = [...document.querySelectorAll('.toc a[href^="#"]')];
  const targets = links
    .map((a) => [a, document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)))])
    .filter(([, el]) => el);
  if (targets.length) {
    let ticking = false;
    const update = () => {
      ticking = false;
      let current = null;
      for (const [a, el] of targets) {
        if (el.getBoundingClientRect().top <= 110) current = a;
        else break;
      }
      links.forEach((a) => a.classList.toggle('active', a === current));
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  // 학습 순서: index.html의 단계 목록과 같은 순서로 둔다
  const ROUTE = [
    ['큰 그림 잡기', [['01-architecture', '아키텍처 큰 그림']]],
    ['앱 띄우기', [['26-pod-config', '파드 스펙'], ['11-rollout', '롤링 업데이트 · 롤백'], ['32-secret', 'Secret'], ['12-sidecar', '사이드카 · 로그'], ['33-statefulset-daemonset', 'StatefulSet · DaemonSet']]],
    ['앱에 접속하기', [['14-pod-network', '파드 네트워크'], ['22-service-ingress', 'Service · Ingress'], ['23-gateway-api', 'Gateway API']]],
    ['데이터 남기기', [['21-storage', 'PV · PVC']]],
    ['자원과 배치 정하기', [['27-hpa', 'requests · HPA'], ['28-metrics-top', 'kubectl top'], ['31-affinity', 'node affinity'], ['03-drain-taint', 'drain · taint']]],
    ['접속과 권한', [['07-kubeconfig', 'kubeconfig'], ['04-pki', '인증서'], ['06-csr', 'CSR'], ['08-rbac', 'RBAC']]],
    ['클러스터 만들고 관리하기', [['13-cri-cni', 'CRI · CNI'], ['29-kubeadm-install', 'kubeadm 설치 · HA'], ['15-cni-networkpolicy', 'CNI 설치 · NetworkPolicy'], ['02-upgrade', '업그레이드'], ['05-etcd', 'etcd 백업 · 복구']]],
    ['YAML 묶고 기능 더하기', [['10-kustomize', 'Kustomize'], ['09-helm', 'Helm'], ['30-crd-operator', 'CRD · 오퍼레이터']]],
    ['고장 찾고 시험 준비', [['18-pod-pending', 'Pod Pending'], ['16-control-plane', '컨트롤 플레인 고장'], ['17-kubelet', 'kubelet 고장'], ['19-kube-proxy', 'kube-proxy 고장'], ['25-network-debug', '네트워크 고장'], ['24-two-tier-app', '웹 + DB 앱 고장'], ['20-exam', '시험장 팁']]],
  ];

  window.CKA = { store, ROUTE };

  const path = ROUTE.flatMap(([step, notes], i) =>
    notes.map(([file, title]) => ({ step: `${i + 1}단계 ${step}`, num: file.slice(0, 2), file, title })));
  const readKey = (num) => 'cka-read-' + num;
  const isRead = (num) => store.get(readKey(num)) === '1';

  // 노트 끝: 다 봤다고 표시하고 학습 순서의 다음 노트로
  const pager = document.querySelector('.note-page .pager');
  const here = path.findIndex(({ file }) => decodeURIComponent(location.pathname).replace(/\.html$/, '').endsWith('/' + file));
  if (pager && here >= 0) {
    const note = path[here];
    const next = path[here + 1];
    const box = document.createElement('nav');
    box.className = 'route-next';
    box.setAttribute('aria-label', '학습 순서');
    const where = document.createElement('p');
    where.textContent = `${note.step} · 전체 ${path.length}개 중 ${here + 1}번째`;
    const go = document.createElement('a');
    go.className = 'start';
    go.href = next ? `${next.file}.html` : '../index.html#체크리스트';
    const small = document.createElement('span');
    small.textContent = '다 봤으면 다음으로';
    const big = document.createElement('strong');
    big.textContent = next ? `${next.num} ${next.title}` : '시험 직전 체크리스트';
    go.append(small, big);
    go.addEventListener('click', () => store.set(readKey(note.num), '1'));
    const back = document.createElement('a');
    back.className = 'second';
    back.href = '../index.html#지도';
    back.textContent = '지도로 돌아가기';
    const test = document.createElement('a');
    test.className = 'second';
    test.href = `../quiz.html?note=${note.num}`;
    test.textContent = '이 노트 퀴즈 풀기';
    const label = document.createElement('label');
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = isRead(note.num);
    check.addEventListener('change', () => store.set(readKey(note.num), check.checked ? '1' : '0'));
    label.append(check, ' 이 노트 다 봄');
    const row = document.createElement('div');
    row.className = 'start-row';
    row.append(go, test, back, label);
    box.append(where, row);
    pager.before(box);
  }

  // 첫 화면: 펼친 단계를 지도에 표시, 다 본 노트 표시, 이어서 볼 노트 안내
  const kmap = document.querySelector('.kmap');
  if (kmap) {
    const stages = [...document.querySelectorAll('.route details')];
    const mark = () => {
      const open = stages.find((d) => d.open);
      const nums = open ? open.dataset.notes.split(' ') : [];
      kmap.querySelectorAll('.node').forEach((node) => {
        let on = false;
        node.querySelectorAll('.chip').forEach((chip) => {
          const hit = nums.includes(chip.dataset.note);
          chip.classList.toggle('on', hit);
          on = on || hit;
        });
        node.classList.toggle('on', on);
      });
    };
    stages.forEach((d) => d.addEventListener('toggle', () => {
      // details의 name을 모르는 브라우저에서도 하나만 펼친다
      if (d.open) stages.forEach((other) => { if (other !== d) other.open = false; });
      mark();
    }));

    // 상자의 빈 곳을 눌러도 첫 노트로 간다
    kmap.addEventListener('click', (event) => {
      if (event.target.closest('a')) return;
      const link = event.target.closest('.node')?.querySelector('.chip');
      if (link) link.click();
    });

    const refresh = () => {
      document.querySelectorAll('.chip[data-note]').forEach((chip) => {
        chip.classList.toggle('done', isRead(chip.dataset.note));
      });
      stages.forEach((d) => d.classList.toggle('done', d.dataset.notes.split(' ').every(isRead)));
      const count = path.filter(({ num }) => isRead(num)).length;
      if (!count) return;
      const next = path.find(({ num }) => !isRead(num));
      document.getElementById('progress').textContent = `노트 ${path.length}개 중 ${count}개를 봤다. 단계를 누르면 볼 노트가 나온다.`;
      const start = document.getElementById('start');
      start.href = next ? `notes/${next.file}.html` : '#체크리스트';
      start.querySelector('span').textContent = next ? '이어서 보기' : '노트를 모두 봤다';
      start.querySelector('strong').textContent = next ? `${next.num} ${next.title}` : '시험 직전 체크리스트';
      if (next) stages.forEach((d) => { d.open = d.dataset.notes.split(' ').includes(next.num); });
    };
    refresh();
    mark();
    // 뒤로 가기로 돌아왔을 때도 표시를 맞춘다
    window.addEventListener('pageshow', (event) => { if (event.persisted) refresh(); });
  }

  // 목차 페이지: 복습 체크 상태 저장
  document.querySelectorAll('input[data-key]').forEach((box) => {
    const key = 'cka-todo-' + box.dataset.key;
    box.checked = store.get(key) === '1';
    box.addEventListener('change', () => store.set(key, box.checked ? '1' : '0'));
  });
})();
