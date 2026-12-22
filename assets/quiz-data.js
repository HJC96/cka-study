// 퀴즈 문제. 노트 내용으로 직접 만들었다. 실제 시험이나 유료 강의·모의시험의 문제는 넣지 않는다.
// id: 노트 번호-문제 번호. 푼 기록이 이 값에 묶이니 이미 있는 id는 바꾸지 않는다.
// 2026-12-23에 지엽적인 문제를 빼서 번호가 띄엄띄엄하다. 뺀 번호는 다시 쓰지 않고, 새 문제는 22번부터 더한다.
// 노트마다 3~7개만 둔다: 개념, 원인을 좁히는 판단, 자주 치는 명령. 외울 필요 없는 숫자나 드문 옵션은 넣지 않는다.
// at: 노트 안 섹션 id, q: 문제, code: 문제에 딸린 코드(없으면 생략)
// a: 보기 네 개. 맨 앞이 정답이고 화면에서는 섞어서 보여 준다. why: 해설. `백틱`은 코드로 보인다.
window.CKA_QUIZ = [
  // ---- 01 ----
  {
    id: "01-01", at: "모든-요청은-kube-apiserver를-거친다",
    q: "클러스터에서 etcd에 직접 접근하는 구성요소는?",
    a: [
      "kube-apiserver",
      "kube-scheduler",
      "kubelet",
      "kube-controller-manager",
    ],
    why: "나머지는 모두 apiserver를 통해서만 정보를 주고받는다. etcd에 직접 접근하는 것은 apiserver뿐이다.",
  },
  {
    id: "01-02", at: "구성요소와-식당-비유",
    q: "새 Pod를 어느 노드에 둘지 정하는 구성요소는?",
    a: [
      "kube-scheduler",
      "kube-controller-manager",
      "kubelet",
      "kube-proxy",
    ],
    why: "scheduler는 노드를 정하기만 한다. 실제로 띄우는 것은 그 노드의 kubelet이다.",
  },
  {
    id: "01-03", at: "구성요소와-식당-비유",
    q: "원하는 상태와 실제 상태를 계속 맞추는 구성요소는?",
    a: [
      "kube-controller-manager",
      "kube-scheduler",
      "etcd",
      "CoreDNS",
    ],
    why: "식당으로 치면 감독관이다. Deployment를 보고 ReplicaSet을 만들고, 모자란 Pod를 만들게 한다.",
  },
  {
    id: "01-06", at: "노드-네트워크-cni와-kube-proxy",
    q: "Pod IP로는 접속되는데 ClusterIP로는 안 된다. 먼저 의심할 것은?",
    a: [
      "kube-proxy",
      "CoreDNS",
      "CNI 플러그인",
      "kube-scheduler",
    ],
    why: "ClusterIP를 Pod IP로 바꾸는 규칙은 kube-proxy가 쓴다. Pod IP로 되니 CNI가 깐 길은 멀쩡하다.",
  },
  {
    id: "01-09", at: "static-pod",
    q: "static pod를 멈추는 방법은?",
    a: [
      "매니페스트 파일을 폴더 밖으로 옮긴다",
      "`systemctl stop`으로 그 Pod를 멈춘다",
      "`kubectl scale --replicas=0`을 쓴다",
      "`kubectl delete pod`로 지운다",
    ],
    why: "kubelet이 폴더를 보고 띄우므로 파일을 빼면 멈추고, 넣으면 다시 뜬다. `kubectl delete`로는 다시 나타난다.",
  },
  {
    id: "01-12", at: "요청이-처리되는-순서",
    q: "`kubectl create deployment`를 친 뒤 일어나는 순서로 맞는 것은?",
    a: [
      "apiserver 기록 → controller-manager가 Pod 생성 → scheduler 배정 → kubelet 실행",
      "scheduler 배정 → apiserver 기록 → controller-manager가 Pod 생성 → kubelet 실행",
      "apiserver 기록 → kubelet 실행 → scheduler 배정 → controller-manager가 Pod 생성",
      "controller-manager가 Pod 생성 → scheduler 배정 → apiserver 기록 → kubelet 실행",
    ],
    why: "먼저 기록되고, Pod가 만들어지고, 자리가 정해지고, 그 노드의 kubelet이 띄운다.",
  },
  // ---- 02 ----
  {
    id: "02-03", at: "버전-스큐-규칙",
    q: "버전 스큐 규칙으로 맞는 것은?",
    a: [
      "kubelet은 apiserver보다 새로우면 안 된다",
      "kubelet은 apiserver보다 먼저 올려야 한다",
      "apiserver는 kubelet보다 낮아야 한다",
      "kubectl은 apiserver와 똑같아야만 한다",
    ],
    why: "apiserver가 가장 새 버전이어야 한다. kubectl은 마이너 버전 하나 차이까지 지원된다.",
  },
  {
    id: "02-05", at: "버전-스큐-규칙",
    q: "1.35 클러스터를 1.37로 올리려면?",
    a: [
      "1.36으로 올린 뒤 1.37로 올린다",
      "`kubeadm upgrade apply v1.37.x`로 바로 올린다",
      "kubelet만 1.37로 먼저 올린다",
      "클러스터를 지우고 새로 만들어야만 한다",
    ],
    why: "마이너 버전은 건너뛸 수 없다.",
  },
  {
    id: "02-06", at: "업그레이드-중-버전-변화-136--137",
    q: "`kubeadm upgrade apply` 직후 `kubectl get nodes`가 아직 옛 버전이다. 왜 그런가?",
    a: [
      "kubelet을 아직 안 올렸기 때문. 정상이다",
      "apply가 실패했기 때문. 다시 해야 한다",
      "etcd를 따로 올려야 하기 때문",
      "kubectl이 옛 버전이기 때문",
    ],
    why: "apply는 컨트롤 플레인만 바꾼다. 노드 버전은 kubelet을 교체해야 바뀐다.",
  },
  {
    id: "02-07", at: "업그레이드-다섯-단계",
    q: "노드 업그레이드 다섯 단계의 순서로 맞는 것은?",
    a: [
      "kubeadm → kubeadm upgrade → drain → kubelet → uncordon",
      "drain → kubelet → kubeadm → kubeadm upgrade → uncordon",
      "kubelet → kubeadm → kubeadm upgrade → drain → uncordon",
      "kubeadm → kubelet → drain → uncordon → kubeadm upgrade",
    ],
    why: "도구 → 두뇌 → 비우기 → 손발 → 열기로 외운다.",
  },
  {
    id: "02-08", at: "순서의-이유",
    q: "워커 노드에서 치는 업그레이드 명령은?",
    a: [
      "`kubeadm upgrade node`",
      "`kubeadm upgrade apply`",
      "`kubeadm upgrade plan`",
      "`kubeadm init phase kubelet`",
    ],
    why: "apply는 첫 컨트롤 플레인에서 한 번만 한다. 워커와 나머지 컨트롤 플레인은 node를 쓴다.",
  },
  // ---- 03 ----
  {
    id: "03-01", at: "cordon-drain-uncordon",
    q: "`kubectl cordon`이 하는 일은?",
    a: [
      "새 Pod 배치만 막는다",
      "있던 Pod를 모두 내보낸다",
      "노드를 클러스터에서 제거한다",
      "노드의 kubelet을 멈춘다",
    ],
    why: "있던 Pod는 그대로 돈다. drain은 cordon에 퇴거를 더한 것이다.",
  },
  {
    id: "03-02", at: "drain이-멈추는-경우와-옵션",
    q: "drain할 때 DaemonSet Pod 때문에 막히면 붙이는 옵션은?",
    a: [
      "`--ignore-daemonsets`",
      "`--force`",
      "`--delete-emptydir-data`",
      "`--grace-period=0`",
    ],
    why: "DaemonSet Pod는 지워도 같은 노드에 다시 생기니 건너뛴다.",
  },
  {
    id: "03-04", at: "drain이-멈추는-경우와-옵션",
    q: "drain이 끝나지 않고 몇 초마다 다시 시도한다. 먼저 볼 것은?",
    a: [
      "PodDisruptionBudget의 ALLOWED DISRUPTIONS",
      "노드 describe의 podCIDR 값",
      "CoreDNS Pod의 최근 로그와 재시작 횟수",
      "kube-proxy의 mode",
    ],
    why: "PDB가 정한 최소 개수보다 적어지면 퇴거가 거절되고 계속 재시도한다. `kubectl get pdb -A`로 본다.",
  },
  {
    id: "03-07", at: "uncordon해도-pod는-돌아오지-않는다",
    q: "`kubectl uncordon node01`을 하면 옮겨 갔던 Pod는?",
    a: [
      "지금 있는 노드에 그대로 있다",
      "몇 분 뒤 node01로 돌아온다",
      "모두 재시작된다",
      "절반이 node01로 나뉜다",
    ],
    why: "떠 있는 Pod는 자동으로 재배치되지 않는다. 새로 생기는 Pod부터 node01에 갈 수 있다.",
  },
  {
    id: "03-11", at: "taint-effect는-세-가지",
    q: "이미 떠 있는 Pod까지 쫓아내는 taint effect는?",
    a: [
      "NoExecute",
      "NoSchedule",
      "PreferNoSchedule",
      "NoDisrupt",
    ],
    why: "NoSchedule과 PreferNoSchedule은 떠 있는 Pod를 그대로 둔다.",
  },
  // ---- 04 ----
  {
    id: "04-02", at: "파일-종류",
    q: "파일의 첫 줄이 `-----BEGIN CERTIFICATE REQUEST-----`다. 내용물은?",
    a: [
      "CSR(인증서 신청서)",
      "발급된 인증서",
      "비밀키",
      "CA의 비밀키",
    ],
    why: "BEGIN 뒤의 단어가 내용물을 알려 준다. PEM은 형식 이름일 뿐이다.",
  },
  {
    id: "04-03", at: "인증서-열어-보기",
    q: "인증서 내용을 사람이 읽을 수 있게 보는 명령은?",
    a: [
      "`openssl x509 -in apiserver.crt -text -noout`",
      "`openssl rsa -in apiserver.crt -text`",
      "`openssl req -in apiserver.crt -noout`",
      "`base64 -d apiserver.crt`",
    ],
    why: "인증서는 x509, 키는 rsa, CSR은 req로 본다.",
  },
  {
    id: "04-08", at: "apiserver-인증서의-san",
    q: "로드밸런서 도메인으로 apiserver에 접속했더니 `x509: certificate is valid for ..., not ...`이 나온다. 원인은?",
    a: [
      "그 이름이 apiserver 인증서의 SAN에 없다",
      "apiserver 인증서가 만료됐다",
      "kubeconfig의 user가 틀렸다",
      "RBAC 권한이 없다",
    ],
    why: "접속할 이름을 SAN에 넣어 인증서를 다시 발급해야 한다.",
  },
  {
    id: "04-12", at: "만료일-확인과-갱신",
    q: "`kubeadm certs renew all` 뒤에 꼭 해야 하는 일은?",
    a: [
      "apiserver 등 컨트롤 플레인 static pod를 다시 띄운다",
      "모든 워커를 reset한 뒤 다시 join시킨다",
      "`ca.crt`를 새로 만든다",
      "CNI를 다시 설치한다",
    ],
    why: "갱신하면 파일만 바뀐다. 떠 있는 프로세스는 다시 띄워야 새 인증서를 읽는다.",
  },
  // ---- 05 ----
  {
    id: "05-05", at: "백업",
    q: "etcd 백업 명령에 꼭 필요한 접속 정보 네 개는?",
    a: [
      "endpoints, cacert, cert, key",
      "endpoints, data-dir, cert, key",
      "name, cacert, cert, token",
      "endpoints, cacert, user, password",
    ],
    why: "주소, CA, 인증서, 키다. data-dir은 복구 때 쓴다.",
  },
  {
    id: "05-07", at: "스냅샷에-들어가는-것",
    q: "etcd 스냅샷에 들어 있지 않은 것은?",
    a: [
      "PV 안의 실제 데이터",
      "Secret",
      "RBAC 설정",
      "ConfigMap",
    ],
    why: "etcd의 키만 들어간다. 인증서 파일과 static pod 매니페스트도 안 들어간다.",
  },
  {
    id: "05-09", at: "복구",
    q: "스냅샷을 새 폴더에 푼 뒤 `etcd.yaml`에서 바꿀 값은?",
    a: [
      "`etcd-data` 볼륨의 hostPath",
      "컨테이너의 mountPath",
      "`--listen-client-urls`",
      "`--trusted-ca-file`",
    ],
    why: "hostPath만 새 폴더로 바꾼다. `--data-dir`과 mountPath는 컨테이너 안쪽 경로라 그대로 둔다.",
  },
  {
    id: "05-11", at: "복구",
    q: "restore까지 했는데 클러스터가 그대로다. 빠뜨린 것은?",
    a: [
      "etcd가 새 폴더를 보도록 매니페스트를 바꾸는 것",
      "`kubectl apply`로 스냅샷을 적용하는 것",
      "`kubeadm init`을 다시 하는 것",
      "`etcdctl snapshot save`를 한 번 더 하는 것",
    ],
    why: "복구는 새 폴더에 풀기, 그 폴더를 보게 바꾸기 두 단계다.",
  },
  // ---- 06 ----
  {
    id: "06-01", at: "생성",
    q: "CSR 객체의 `spec.request`에 넣는 값은?",
    a: [
      "csr 파일을 줄바꿈 없이 base64로 바꾼 값",
      "csr 파일의 내용 그대로",
      "비밀키를 base64로 바꾼 값",
      "CA 인증서를 base64로 바꾼 값",
    ],
    why: "`base64 -w 0 jiwoo.csr`로 한 줄로 만든다. 비밀키는 누구에게도 보내지 않는다.",
  },
  {
    id: "06-04", at: "생성",
    q: "사용자 인증서 CSR의 usages로 맞는 것은?",
    a: [
      "`client auth`",
      "`server auth`",
      "`cert sign`",
      "`code signing`",
    ],
    why: "signer와 usages가 안 맞으면 승인해도 Failed가 된다.",
  },
  {
    id: "06-05", at: "명령",
    q: "CSR을 승인하는 명령은?",
    a: [
      "`kubectl certificate approve jiwoo`",
      "`kubectl approve csr jiwoo`",
      "`kubectl csr approve jiwoo`",
      "`kubectl auth approve jiwoo`",
    ],
    why: "거절은 `kubectl certificate deny`다.",
  },
  {
    id: "06-08", at: "명령",
    q: "발급된 인증서는 CSR 객체의 어디에 있나?",
    a: [
      "`.status.certificate`",
      "`.spec.request`",
      "`.metadata.annotations`",
      "`.spec.certificate`",
    ],
    why: "base64로 돼 있으니 `base64 -d`로 풀어 .crt로 저장한다.",
  },
  // ---- 07 ----
  {
    id: "07-01", at: "구조",
    q: "kubeconfig에서 cluster와 user를 묶는 항목은?",
    a: [
      "contexts",
      "clusters",
      "users",
      "preferences",
    ],
    why: "context는 이름으로 둘을 가리키기만 한다. 지금 쓰는 것은 current-context다.",
  },
  {
    id: "07-04", at: "명령",
    q: "현재 context의 기본 네임스페이스를 dev로 바꾸는 명령은?",
    a: [
      "`kubectl config set-context --current --namespace=dev`",
      "`kubectl config use-context dev`",
      "`kubectl config set-namespace dev`",
      "`kubectl set namespace --current dev`",
    ],
    why: "use-context는 context 자체를 바꾼다.",
  },
  {
    id: "07-09", at: "에러로-막힌-단계-찾기",
    q: "`connection to the server localhost:8080 was refused`가 나왔다. 원인은?",
    a: [
      "kubeconfig를 찾지 못했다",
      "RBAC 권한이 없다",
      "인증서가 만료됐다",
      "context 이름에 오타가 있다",
    ],
    why: "워커 노드에서 kubectl을 칠 때 자주 본다.",
  },
  {
    id: "07-11", at: "에러로-막힌-단계-찾기",
    q: "`Forbidden` 에러는 무엇이 문제인가?",
    a: [
      "인증은 됐지만 권한이 없다",
      "인증서가 틀려 누구인지 모른다",
      "apiserver 주소가 틀렸다",
      "kubeconfig 파일이 없다",
    ],
    why: "Unauthorized가 인증 실패, Forbidden이 인가 실패다.",
  },
  // ---- 08 ----
  {
    id: "08-02", at: "인증과-인가",
    q: "401 Unauthorized가 뜻하는 것은?",
    a: [
      "누구인지 확인하지 못했다",
      "누구인지는 알지만 권한이 없다",
      "요청한 리소스가 없다",
      "서버가 바쁘다",
    ],
    why: "403 Forbidden은 권한 문제다.",
  },
  {
    id: "08-04", at: "authorization-mode",
    q: "RBAC에 대한 설명으로 맞는 것은?",
    a: [
      "허용 규칙만 있고 거부 규칙은 없다",
      "거부 규칙이 허용 규칙보다 먼저다",
      "규칙이 없으면 모두 허용된다",
      "바꿀 때마다 apiserver를 재시작한다",
    ],
    why: "허용한 것이 없으면 거부된다. 재시작이 필요한 것은 옛 방식인 ABAC이다.",
  },
  {
    id: "08-07", at: "만들고-확인하기",
    q: "ServiceAccount에 Role을 주는 옵션으로 맞는 것은?",
    a: [
      "`--serviceaccount=dev:builder`",
      "`--serviceaccount=builder`",
      "`--user=builder -n dev`",
      "`--serviceaccount=builder.dev`",
    ],
    why: "네임스페이스:이름 형식이다.",
  },
  {
    id: "08-08", at: "만들고-확인하기",
    q: "jiwoo가 Pod를 만들 수 있는지 확인하는 명령은?",
    a: [
      "`kubectl auth can-i create pods --as jiwoo`",
      "`kubectl auth whoami --user jiwoo`",
      "`kubectl can-i jiwoo create pods`",
      "`kubectl get role --as jiwoo`",
    ],
    why: "yes 또는 no로 답한다.",
  },
  {
    id: "08-10", at: "serviceaccount와-clusterrole",
    q: "PersistentVolume 조회 권한을 주려면 무엇을 써야 하나?",
    a: [
      "ClusterRole과 ClusterRoleBinding",
      "Role과 RoleBinding",
      "Role과 ClusterRoleBinding",
      "ClusterRole과 RoleBinding",
    ],
    why: "PV는 네임스페이스에 속하지 않는다. RoleBinding으로 묶으면 그 네임스페이스 안에서만 유효하다.",
  },
  {
    id: "08-11", at: "serviceaccount와-clusterrole",
    q: "ClusterRole을 RoleBinding으로 묶으면?",
    a: [
      "그 네임스페이스 안에서만 권한이 생긴다",
      "클러스터 전체에 권한이 생긴다",
      "만들 때 에러가 난다",
      "노드 리소스에만 권한이 생긴다",
    ],
    why: "같은 권한 내용을 여러 네임스페이스에서 재사용할 때 쓴다.",
  },
  // ---- 09 ----
  {
    id: "09-05", at: "values-우선순위",
    q: "values 우선순위가 낮은 것부터 높은 순으로 맞는 것은?",
    a: [
      "차트의 values.yaml → `-f` → `--set`",
      "`--set` → `-f` → 차트의 values.yaml",
      "`-f` → 차트의 values.yaml → `--set`",
      "차트의 values.yaml → `--set` → `-f`",
    ],
    why: "같은 키가 겹치면 `--set`이 이긴다.",
  },
  {
    id: "09-08", at: "install은-릴리스를-만들고-template은-yaml만-출력한다",
    q: "클러스터에 접속하지 않고 YAML만 만드는 명령은?",
    a: [
      "`helm template`",
      "`helm install`",
      "`helm get manifest`",
      "`helm status`",
    ],
    why: "template은 릴리스를 만들지 않는다. `get manifest`는 이미 설치된 릴리스의 YAML이다.",
  },
  {
    id: "09-14", at: "확인과-삭제에서-헷갈리는-것",
    q: "리비전 3에서 `helm rollback web 1`을 하면 새 리비전 번호는?",
    a: [
      "4",
      "1",
      "2",
      "3",
    ],
    why: "1의 내용이 4로 새로 쌓인다. history에 1도 그대로 남는다.",
  },
  {
    id: "09-15", at: "upgrade와-rollback-주의",
    q: "전에 `--set replicaCount=3`으로 설치했다. 이번에 `--set image.tag=2.0`만 주고 upgrade하면 replicaCount는?",
    a: [
      "차트 기본값으로 돌아간다",
      "3으로 유지된다",
      "0이 된다",
      "에러가 나서 upgrade가 멈춘다",
    ],
    why: "값을 하나라도 주면 이전 값은 버린다. 유지하려면 `--reuse-values`를 쓰거나 다시 준다.",
  },
  // ---- 10 ----
  {
    id: "10-02", at: "명령",
    q: "kustomization을 적용하지 않고 최종 YAML만 보는 명령은?",
    a: [
      "`kubectl kustomize overlays/prod`",
      "`kubectl apply -k overlays/prod`",
      "`kubectl apply -f overlays/prod`",
      "`kubectl get -k overlays/prod`",
    ],
    why: "적용 전에 출력해서 확인하는 습관을 들인다.",
  },
  {
    id: "10-04", at: "base와-overlay",
    q: "overlay가 base를 가져올 때 쓰는 항목은?",
    a: [
      "`resources`",
      "`patches`",
      "`namePrefix`",
      "`images`",
    ],
    why: "`resources: [../../base]`처럼 적는다. 적용은 overlay 폴더에 한다.",
  },
  {
    id: "10-05", at: "base와-overlay",
    q: "이미지 태그만 바꿀 때 kustomization.yaml에서 쓰는 항목은?",
    a: [
      "`images`의 `newTag`",
      "`labels`의 `tag`",
      "`namespace`의 `image`",
      "`configMapGenerator`의 `newTag`",
    ],
    why: "이미지 이름은 `name`으로 짝을 맞춘다.",
  },
  // ---- 11 ----
  {
    id: "11-01", at: "안에서는-replicaset이-교체된다",
    q: "Deployment의 이미지를 바꾸면 안에서 일어나는 일은?",
    a: [
      "새 ReplicaSet이 생기고 Pod가 조금씩 교체된다",
      "기존 ReplicaSet의 Pod 이미지가 그 자리에서 바뀐다",
      "Deployment가 삭제되고 다시 만들어진다",
      "노드의 kubelet이 이미지만 바꿔 재시작한다",
    ],
    why: "옛 ReplicaSet은 Pod 0개로 남아서 롤백에 쓰인다.",
  },
  {
    id: "11-03", at: "롤링-업데이트와-롤백-명령어",
    q: "바로 직전 버전으로 되돌리는 명령은?",
    a: [
      "`kubectl rollout undo deployment web`",
      "`kubectl rollout restart deployment web`",
      "`kubectl rollout history deployment web`",
      "`kubectl rollback deployment web`",
    ],
    why: "특정 리비전으로 가려면 `--to-revision=1`을 붙인다.",
  },
  {
    id: "11-04", at: "헷갈리기-쉬운-부분",
    q: "새 리비전이 생기는 경우는?",
    a: [
      "파드 템플릿(spec.template)이 바뀔 때",
      "`kubectl scale`로 개수를 바꿀 때",
      "Pod가 죽어서 다시 뜰 때",
      "Deployment에 라벨을 붙일 때",
    ],
    why: "replicas만 바꾸면 리비전은 그대로다.",
  },
  {
    id: "11-06", at: "안에서는-replicaset이-교체된다",
    q: "maxSurge의 뜻은?",
    a: [
      "replicas보다 추가로 더 띄울 수 있는 수",
      "동시에 빠져도 되는 수",
      "보관할 옛 ReplicaSet의 수",
      "노드마다 띄울 수 있는 최대 수",
    ],
    why: "동시에 빠져도 되는 수는 maxUnavailable이다. 기본값은 둘 다 25%다.",
  },
  {
    id: "11-12", at: "단독-pod와-다른-점",
    q: "준비가 안 된 새 Pod로 요청이 가지 않게 하려면 무엇이 있어야 하나?",
    a: [
      "readinessProbe",
      "livenessProbe",
      "maxSurge",
      "revisionHistoryLimit",
    ],
    why: "롤링 업데이트가 끊김 없이 되려면 필요하다.",
  },
  // ---- 12 ----
  {
    id: "12-01", at: "로그가-kubectl-logs까지-가는-길",
    q: "`kubectl logs`가 보여 주는 것은?",
    a: [
      "컨테이너가 stdout과 stderr로 낸 출력",
      "컨테이너 안 `/var/log`의 모든 파일",
      "노드의 systemd 로그",
      "Pod의 Events",
    ],
    why: "앱이 파일에만 쓰면 비어 있는 게 정상이다.",
  },
  {
    id: "12-03", at: "다른-컨테이너의-파일은-공유-볼륨으로-읽는다",
    q: "사이드카가 다른 컨테이너의 로그 파일을 읽게 하려면?",
    a: [
      "같은 emptyDir 볼륨을 두 컨테이너에 마운트한다",
      "두 컨테이너의 이름을 같게 한다",
      "두 컨테이너의 이미지를 같게 한다",
      "사이드카에 `hostNetwork: true`를 준다",
    ],
    why: "실제 파일은 노드 디스크의 한 폴더에 있고, 두 컨테이너가 그 폴더를 본다.",
  },
  {
    id: "12-09", at: "파드의-컨테이너-목록은-바꿀-수-없어-다시-만든다",
    q: "네이티브 사이드카를 만드는 방법은?",
    a: [
      "initContainers에 `restartPolicy: Always`를 준다",
      "containers에 `sidecar: true`를 준다",
      "containers에 `restartPolicy: Never`를 준다",
      "metadata에 sidecar 라벨을 붙인다",
    ],
    why: "v1.33에 정식 기능이 됐다.",
  },
  // ---- 13 ----
  {
    id: "13-01", at: "cri-소켓은-kubelet과-런타임-사이의-통로",
    q: "kubelet이 컨테이너 런타임에 요청할 때 쓰는 규격은?",
    a: [
      "CRI",
      "CNI",
      "CSI",
      "OIDC",
    ],
    why: "CNI는 네트워크, CSI는 스토리지 규격이다.",
  },
  {
    id: "13-06", at: "optcnibin은-실행-파일-etccninetd는-설정",
    q: "`/opt/cni/bin`에 있는 것은?",
    a: [
      "CNI 플러그인 실행 파일",
      "CNI 설정 파일",
      "CNI 로그",
      "CRI 소켓",
    ],
    why: "`/opt`는 추가로 설치한 프로그램, `/etc`는 설정 자리다.",
  },
  {
    id: "13-07", at: "optcnibin은-실행-파일-etccninetd는-설정",
    q: "CNI 설정 파일이 있는 기본 경로는?",
    a: [
      "`/etc/cni/net.d`",
      "`/etc/cni/bin`",
      "`/opt/cni/net.d`",
      "`/var/lib/cni/conf`",
    ],
    why: "앞부분과 뒷부분을 섞은 경로가 함정으로 헷갈리기 쉽다.",
  },
  {
    id: "13-12", at: "고장-났을-때-보이는-것",
    q: "`/etc/cni/net.d`가 비어 있으면 노드는?",
    a: [
      "NotReady가 된다",
      "Ready인 채로 새 Pod만 느려진다",
      "클러스터에서 삭제된다",
      "SchedulingDisabled가 된다",
    ],
    why: "kubelet 로그에 `cni config uninitialized` 같은 메시지가 나온다.",
  },
  // ---- 14 ----
  {
    id: "14-02", at: "cni는-규격-flannelcalico는-구현체",
    q: "NetworkPolicy를 집행하지 못하는 것은?",
    a: [
      "Flannel",
      "Calico",
      "Cilium",
      "셋 다 집행한다",
    ],
    why: "Flannel은 Pod 사이 통신만 만든다.",
  },
  {
    id: "14-05", at: "ip는-파드마다-하나-cni는-클러스터에-하나",
    q: "컨테이너가 3개인 Pod의 IP 개수는?",
    a: [
      "1개",
      "3개",
      "4개",
      "컨테이너마다 다르다",
    ],
    why: "IP는 Pod에 붙는다. 컨테이너끼리는 localhost로 통신한다.",
  },
  {
    id: "14-12", at: "cidr은-ip-범위를-한-줄로-쓰는-표기법",
    q: "노드, Pod, Service의 IP 대역에 대해 맞는 것은?",
    a: [
      "셋이 서로 겹치면 안 된다",
      "셋이 모두 같아야 한다",
      "Pod와 Service만 같아야 한다",
      "노드 대역 안에 나머지가 들어가야 한다",
    ],
    why: "겹치면 어디로 보낼지 정할 수 없다.",
  },
  // ---- 15 ----
  {
    id: "15-01", at: "정책은-있는데-막히지-않는다면",
    q: "NetworkPolicy를 만들었는데 아무것도 안 막힌다. 가장 먼저 볼 것은?",
    a: [
      "정책을 집행하는 CNI가 있는지",
      "kube-proxy의 mode",
      "CoreDNS가 떠 있는지",
      "Service의 type",
    ],
    why: "Flannel만 있으면 정책은 저장만 되고 경고도 없이 무시된다.",
  },
  {
    id: "15-10", at: "networkpolicy-읽는-법-받는-쪽과-출발지",
    q: "NetworkPolicy의 `spec.podSelector`가 고르는 것은?",
    a: [
      "정책이 보호할(적용될) Pod",
      "접속을 허용할 출발지 Pod",
      "접속을 거부할 Pod",
      "정책을 집행할 CNI Pod",
    ],
    why: "허용할 출발지는 `ingress.from`에 적는다.",
  },
  {
    id: "15-11", at: "networkpolicy-읽는-법-받는-쪽과-출발지",
    q: "여러 NetworkPolicy가 같은 Pod에 걸리면?",
    a: [
      "허용 규칙이 모두 합쳐진다",
      "가장 나중에 만든 것만 적용된다",
      "가장 엄격한 것만 적용된다",
      "이름순 첫 번째만 적용된다",
    ],
    why: "허용만 있고 거부가 없다. 그래서 default-deny를 두고 허용 정책을 더하면 된다.",
  },
  {
    id: "15-12", at: "networkpolicy-읽는-법-받는-쪽과-출발지",
    q: "아래 `from`의 뜻은?",
    code: "- from:\n  - namespaceSelector: {matchLabels: {team: a}}\n    podSelector: {matchLabels: {app: web}}",
    a: [
      "team=a 네임스페이스 안의 app=web Pod만 허용",
      "team=a 네임스페이스 전부, 또는 app=web Pod 허용",
      "모든 네임스페이스의 app=web Pod 허용",
      "team=a 네임스페이스의 모든 Pod 허용",
    ],
    why: "한 항목 안에 같이 쓰면 그리고(AND)다. `-`로 나누면 또는(OR)이 된다.",
  },
  {
    id: "15-13", at: "networkpolicy-읽는-법-받는-쪽과-출발지",
    q: "egress를 막았더니 Service 이름으로 접속이 안 된다. 같이 열어야 할 것은?",
    a: [
      "DNS(53번 포트)",
      "etcd(2379번 포트)",
      "kubelet(10250번 포트)",
      "apiserver(6443번 포트)",
    ],
    why: "UDP와 TCP 53을 kube-system 쪽으로 열어 준다.",
  },
  {
    id: "15-16", at: "정책이-안-먹으면-cni부터-확인한다",
    q: "backend를 보호하는 ingress 정책은 어느 네임스페이스에 만드나?",
    a: [
      "backend가 있는 네임스페이스",
      "요청을 보내는 frontend의 네임스페이스",
      "kube-system",
      "어디든 상관없다",
    ],
    why: "정책은 자기 네임스페이스의 Pod만 고를 수 있다.",
  },
  // ---- 16 ----
  {
    id: "16-01", at: "kubectl--apiserver--etcd",
    q: "kubectl이 응답하지 않을 때 컨테이너 상태를 보는 도구는?",
    a: [
      "crictl",
      "helm",
      "kubeadm",
      "etcdctl",
    ],
    why: "apiserver를 거치지 않고 노드의 런타임에 직접 묻는다.",
  },
  {
    id: "16-03", at: "crictl로-컨테이너-하나를-깊게-보기",
    q: "죽은 컨테이너까지 보려면?",
    a: [
      "`crictl ps -a`",
      "`crictl ps`",
      "`crictl images`",
      "`crictl pods -q`",
    ],
    why: "그냥 `crictl ps`는 떠 있는 것만 보여 준다.",
  },
  {
    id: "16-06", at: "로그와-원인-짝짓기",
    q: "apiserver 로그에 `dial tcp 127.0.0.1:2379: connect: connection refused`가 있다. 어디를 고치나?",
    a: [
      "etcd",
      "kube-scheduler",
      "kubelet",
      "CoreDNS",
    ],
    why: "2379는 etcd의 클라이언트 포트다.",
  },
  {
    id: "16-09", at: "kubectl은-되는데-pod가-이상할-때",
    q: "Pod가 Pending이고 Events가 비어 있다. 의심할 구성요소는?",
    a: [
      "kube-scheduler",
      "kube-controller-manager",
      "kube-proxy",
      "CoreDNS",
    ],
    why: "Events에 FailedScheduling이 있으면 scheduler는 살아 있는 것이다.",
  },
  {
    id: "16-10", at: "kubectl은-되는데-pod가-이상할-때",
    q: "Deployment를 만들었는데 ReplicaSet도 Pod도 없다. 의심할 구성요소는?",
    a: [
      "kube-controller-manager",
      "kube-scheduler",
      "kubelet",
      "containerd",
    ],
    why: "ReplicaSet과 Pod를 만들게 하는 담당이다. Pod가 있는데 Pending이면 scheduler다.",
  },
  {
    id: "16-13", at: "kubectl은-되는데-pod가-이상할-때",
    q: "직전에 죽은 컨테이너의 로그를 보는 옵션은?",
    a: [
      "`kubectl logs --previous`",
      "`kubectl logs --since=0`",
      "`kubectl logs --tail=1`",
      "`kubectl logs --follow`",
    ],
    why: "재시작 직후라 지금 로그가 비어 있을 때 쓴다.",
  },
  // ---- 17 ----
  {
    id: "17-01", at: "systemctl-status는-결과-journalctl은-원인",
    q: "`systemctl status kubelet`이 `activating (auto-restart)`다. 뜻은?",
    a: [
      "죽고 재시작하기를 반복하고 있다",
      "처음 켜지는 중이라 기다리면 된다",
      "정상적으로 떠 있다",
      "부팅 때 자동으로 켜지지 않는다",
    ],
    why: "start를 다시 쳐도 소용없다. journalctl로 원인을 읽는다.",
  },
  {
    id: "17-02", at: "한눈에-보는-판단-흐름",
    q: "kubelet이 `active (running)`인데 노드가 NotReady다. 먼저 볼 파일은?",
    a: [
      "`/etc/kubernetes/kubelet.conf`",
      "`/etc/kubernetes/admin.conf`",
      "`/etc/kubernetes/manifests/etcd.yaml`",
      "`/etc/fstab`",
    ],
    why: "떠 있는데 보고를 못 하면 접속 정보(server 주소, 인증서)를 의심한다. CNI 설정도 본다.",
  },
  {
    id: "17-03", at: "한눈에-보는-판단-흐름",
    q: "kubelet이 시작하자마자 죽는다. 먼저 의심할 파일은?",
    a: [
      "`/var/lib/kubelet/config.yaml`",
      "`~/.kube/config`",
      "`/etc/kubernetes/scheduler.conf`",
      "`/etc/cni/net.d/10-flannel.conflist`",
    ],
    why: "시작 단계 설정(config.yaml, 플래그)이 틀리면 아예 못 뜬다.",
  },
  {
    id: "17-04", at: "notready는-describe-node부터-노드-재부팅은-금지",
    q: "`kubectl describe node`의 Ready가 `Unknown`이다. 뜻은?",
    a: [
      "kubelet의 보고가 끊겼다",
      "kubelet이 스스로 준비가 안 됐다고 보고했다",
      "노드가 cordon됐다",
      "노드에 Pod가 하나도 없다",
    ],
    why: "False는 보고는 하지만 준비가 안 된 상태로, Message에 이유가 있다.",
  },
  {
    id: "17-08", at: "kubelet-옵션은-10-kubeadmconf가-네-변수로-조립한다",
    q: "`systemctl daemon-reload`가 필요한 경우는?",
    a: [
      "systemd unit이나 drop-in을 고쳤을 때",
      "`config.yaml`을 고쳤을 때",
      "`kubelet.conf`를 고쳤을 때",
      "static pod 매니페스트를 고쳤을 때",
    ],
    why: "kubelet이 읽는 파일만 고쳤으면 `systemctl restart kubelet`으로 충분하다.",
  },
  {
    id: "17-15", at: "과거-로그를-지금-원인으로-착각하지-않는다",
    q: "kubelet 로그를 최근 10분만 보는 명령은?",
    a: [
      "`journalctl -u kubelet --since \"10 min ago\"`",
      "`journalctl -u kubelet -n 10`",
      "`systemctl status kubelet --since 10`",
      "`kubectl logs kubelet --since=10m`",
    ],
    why: "오래된 줄을 지금 원인으로 착각하지 않게 범위를 자른다. `-n 10`은 마지막 10줄이다.",
  },
  // ---- 18 ----
  {
    id: "18-01", at: "pod-상태별로-볼-곳",
    q: "Pod가 Pending일 때 가장 먼저 볼 것은?",
    a: [
      "`kubectl describe pod`의 Events",
      "`kubectl logs`",
      "`kubectl exec`로 들어간 셸",
      "Service의 endpoints",
    ],
    why: "컨테이너가 시작도 안 해서 로그가 없다. 스케줄러가 남긴 이유를 읽는다.",
  },
  {
    id: "18-03", at: "pod-상태별로-볼-곳",
    q: "CrashLoopBackOff인 Pod는 어디부터 보나?",
    a: [
      "`kubectl logs --previous`",
      "`kubectl get nodes`",
      "노드의 taint",
      "`/etc/cni/net.d`",
    ],
    why: "앱 자체가 죽는 것이라 직전 실행의 로그가 단서다.",
  },
  {
    id: "18-04", at: "cni가-없으면-새-pod가-pending이-되는-이유",
    q: "CNI가 없을 때 새 Pod가 Pending이 되는 과정으로 맞는 것은?",
    a: [
      "net.d가 빔 → 노드 NotReady → NoSchedule taint → 배치 안 됨",
      "net.d가 빔 → 이미지 받기 실패 → 배치 안 됨",
      "노드 NotReady → CoreDNS 중단 → 이름 풀기 실패 → 배치 안 됨",
      "kube-proxy 중단 → 규칙 없음 → 배치 안 됨",
    ],
    why: "not-ready taint가 자동으로 붙어 새 Pod의 배치를 막는다.",
  },
  {
    id: "18-08", at: "flannel-network는-클러스터-파드-cidr과-같아야-한다",
    q: "Flannel의 Network가 클러스터 Pod 대역과 다르면?",
    a: [
      "노드는 Ready인데 Pod 사이 통신이 안 될 수 있다",
      "노드가 계속 NotReady다",
      "Flannel Pod가 이미지를 못 받는다",
      "apiserver가 재시작을 반복한다",
    ],
    why: "노드 Ready만 보고 끝내지 말고 앱까지 접속해 본다.",
  },
  {
    id: "18-12", at: "events와-kubectl-debug",
    q: "셸도 curl도 없는 이미지로 뜬 Pod를 들여다보려면?",
    a: [
      "`kubectl debug`로 도구가 든 컨테이너를 붙인다",
      "`kubectl exec`에 `--force`를 붙인다",
      "`kubectl cp`로 셸을 복사해 넣고 재시작한다",
      "`kubectl attach`로 셸을 연다",
    ],
    why: "Pod를 다시 띄우지 않고 임시 컨테이너를 붙인다.",
  },
  // ---- 19 ----
  {
    id: "19-01", at: "kube-proxy는-service-ip를-실제-파드로-연결한다",
    q: "kube-proxy가 하는 일은?",
    a: [
      "Service IP를 Pod IP로 바꾸는 규칙을 커널에 쓴다",
      "Service 이름을 IP로 바꿔 준다",
      "Pod에 IP를 나눠 준다",
      "모든 패킷을 직접 받아 Pod로 전달한다",
    ],
    why: "패킷을 옮기는 것은 커널이다. 이름은 CoreDNS, IP는 CNI의 일이다.",
  },
  {
    id: "19-03", at: "kube-proxy는-service-ip를-실제-파드로-연결한다",
    q: "kube-proxy가 죽은 뒤 가장 먼저 드러나는 문제는?",
    a: [
      "새로 만든 Service에 접속이 안 된다",
      "모든 Pod가 바로 재시작한다",
      "노드가 NotReady가 된다",
      "`kubectl` 명령이 모두 실패한다",
    ],
    why: "점점 어긋난다. 노드를 재부팅하면 남은 규칙도 사라진다.",
  },
  {
    id: "19-04", at: "kube-proxy는-service-ip를-실제-파드로-연결한다",
    q: "kube-proxy는 어떤 형태로 떠 있나?",
    a: [
      "DaemonSet",
      "Deployment",
      "static pod",
      "systemd 서비스",
    ],
    why: "모든 노드에 규칙이 있어야 해서 노드마다 하나씩 뜬다(kubeadm 기준).",
  },
  // ---- 20 ----
  {
    id: "20-03", at: "시험-환경",
    q: "시험에서 다른 노드로 옮겨 갈 때 맞는 방법은?",
    a: [
      "`exit`로 base에 나온 뒤 다시 ssh한다",
      "지금 노드에서 바로 다음 노드로 ssh한다",
      "노드를 재부팅한 뒤 접속한다",
      "`kubectl config use-context`만 친다",
    ],
    why: "ssh한 곳에서 또 ssh하는 것은 지원하지 않는다(2026-12-21 안내 기준).",
  },
  {
    id: "20-05", at: "자주-한-실수",
    q: "네임스페이스 이름을 잘못 적어 조회하면?",
    a: [
      "에러 없이 `No resources found`만 나온다",
      "`namespace not found` 에러가 난다",
      "default 네임스페이스의 결과가 나온다",
      "비슷한 이름을 추천해 준다",
    ],
    why: "비어 있다고 믿기 전에 이름부터 다시 본다.",
  },
  {
    id: "20-06", at: "습관",
    q: "필드 이름을 터미널에서 찾는 명령은?",
    a: [
      "`kubectl explain`",
      "`kubectl describe`",
      "`kubectl api-versions`",
      "`kubectl options`",
    ],
    why: "단, annotation 이름은 자유 형식이라 explain에 없다.",
  },
  {
    id: "20-07", at: "습관",
    q: "실제로 만들지 않고 YAML 뼈대만 뽑는 옵션은?",
    a: [
      "`--dry-run=client -o yaml`",
      "`--validate=false -o yaml`",
      "`--output=template`",
      "`--save-config`",
    ],
    why: "파일로 저장해 필드를 더한 뒤 apply한다.",
  },
  // ---- 21 ----
  {
    id: "21-05", at: "pv와-pvc",
    q: "PV와 PVC의 범위로 맞는 것은?",
    a: [
      "PV는 클러스터, PVC는 네임스페이스",
      "PV는 네임스페이스, PVC는 클러스터",
      "둘 다 네임스페이스",
      "둘 다 클러스터",
    ],
    why: "PV는 실제 저장소의 기록, PVC는 쓰겠다는 요청이다.",
  },
  {
    id: "21-06", at: "pv와-pvc",
    q: "PV와 PVC가 묶이는 조건이 아닌 것은?",
    a: [
      "이름이 같아야 한다",
      "accessModes가 맞아야 한다",
      "PV 용량이 요청 이상이어야 한다",
      "storageClassName이 같아야 한다",
    ],
    why: "이름은 달라도 된다. 하나라도 안 맞으면 PVC가 Pending이다.",
  },
  {
    id: "21-08", at: "reclaim-policy-pvc를-지운-뒤-pv를-어떻게-할지",
    q: "reclaimPolicy가 Retain일 때 PVC를 지우면 PV 상태는?",
    a: [
      "Released",
      "Available",
      "Bound",
      "Terminating",
    ],
    why: "데이터가 남아 있어 새 PVC가 자동으로 붙지 않는다.",
  },
  {
    id: "21-11", at: "accessmodes",
    q: "ReadWriteOnce의 뜻은?",
    a: [
      "한 노드에서 읽고 쓸 수 있다",
      "한 Pod에서만 읽고 쓸 수 있다",
      "한 번만 쓸 수 있다",
      "여러 노드에서 읽기만 할 수 있다",
    ],
    why: "같은 노드의 여러 Pod는 함께 쓸 수 있다. Pod 하나로 제한하는 것은 RWOP다.",
  },
  {
    id: "21-16", at: "pv와-pvc",
    q: "기본 StorageClass가 있는데, 클래스 없는 PV에 PVC를 묶으려면 PVC에?",
    a: [
      "`storageClassName: \"\"`를 적는다",
      "`storageClassName`을 아예 안 적는다",
      "`storageClassName: none`을 적는다",
      "`volumeMode: Block`을 적는다",
    ],
    why: "안 적으면 기본 클래스 이름이 자동으로 들어가 짝이 안 맞는다.",
  },
  {
    id: "21-17", at: "기본-클래스-지정과-용량-늘리기",
    q: "PVC 용량을 늘리는 방법으로 맞는 것은?",
    a: [
      "PVC의 `requests.storage`를 키운다",
      "PV의 `capacity`를 직접 키운다",
      "StorageClass에 새 용량을 적는다",
      "Pod의 `limits.storage`를 키운다",
    ],
    why: "클래스에 `allowVolumeExpansion: true`가 있어야 한다. 줄일 수는 없다.",
  },
  {
    id: "21-18", at: "volumebindingmode-언제-묶고-만들지",
    q: "`WaitForFirstConsumer`의 뜻은?",
    a: [
      "PVC를 쓰는 Pod가 생길 때까지 바인딩을 미룬다",
      "PVC를 만들자마자 바인딩한다",
      "가장 먼저 만든 PVC만 바인딩한다",
      "관리자가 승인할 때까지 기다린다",
    ],
    why: "Pod가 배치될 노드(존)에 맞춰 만들기 위해서다. 기본값은 Immediate다.",
  },
  // ---- 22 ----
  {
    id: "22-01", at: "라벨과-selector",
    q: "Service가 자기 Pod를 찾는 방법은?",
    a: [
      "selector와 일치하는 라벨",
      "Pod의 이름",
      "Deployment의 이름",
      "Pod의 IP 목록을 손으로 적기",
    ],
    why: "한 글자만 달라도 에러 없이 연결만 안 된다.",
  },
  {
    id: "22-04", at: "타입-어디까지-공개할지",
    q: "Service의 `targetPort`는?",
    a: [
      "요청을 보낼 Pod 쪽 포트",
      "Service가 받는 포트",
      "노드가 받는 포트",
      "Ingress가 받는 포트",
    ],
    why: "Service가 받는 것은 port, 노드가 받는 것은 nodePort다.",
  },
  {
    id: "22-08", at: "라벨과-selector",
    q: "endpoints가 비어 있다. 먼저 비교할 두 가지는?",
    a: [
      "Service의 selector와 Pod의 라벨",
      "Service의 port와 nodePort",
      "Pod의 이미지와 태그",
      "Ingress의 host와 path",
    ],
    why: "주소는 있는데 접속이 안 되면 그때 targetPort를 본다.",
  },
  {
    id: "22-09", at: "ingress는-규칙이고-컨트롤러가-실행한다",
    q: "Ingress를 만들었는데 아무 일도 없다. 먼저 확인할 것은?",
    a: [
      "Ingress 컨트롤러가 있는지",
      "etcd가 떠 있는지",
      "Service가 NodePort인지",
      "Pod가 hostNetwork인지",
    ],
    why: "Ingress는 규칙(기록)이고 실제로 일하는 것은 컨트롤러다.",
  },
  {
    id: "22-11", at: "ingress는-규칙이고-컨트롤러가-실행한다",
    q: "pathType `Prefix`로 `/api`를 적었다. 맞는 요청은?",
    a: [
      "`/api`와 `/api/users`",
      "`/api`만",
      "`/apiserver`까지 전부",
      "`/v1/api`",
    ],
    why: "Prefix는 `/`로 나눈 조각 단위로 비교한다. `/apiserver`는 맞지 않는다.",
  },
  {
    id: "22-18", at: "ingress에-https-붙이기",
    q: "Ingress의 TLS Secret은 어디에 있어야 하나?",
    a: [
      "Ingress와 같은 네임스페이스",
      "kube-system",
      "컨트롤러와 같은 네임스페이스",
      "어느 네임스페이스든 된다",
    ],
    why: "`spec.tls[].secretName`에 이름만 적기 때문이다.",
  },
  // ---- 23 ----
  {
    id: "23-01", at: "세-오브젝트의-역할",
    q: "Gateway API에서 host와 path 규칙을 적는 오브젝트는?",
    a: [
      "HTTPRoute",
      "Gateway",
      "GatewayClass",
      "ReferenceGrant",
    ],
    why: "Gateway는 입구(포트, 프로토콜), GatewayClass는 구현할 컨트롤러다.",
  },
  {
    id: "23-03", at: "세-오브젝트의-역할",
    q: "Gateway API 리소스를 쓰려면 먼저 있어야 하는 것은?",
    a: [
      "Gateway API의 CRD",
      "etcd 외부 클러스터",
      "metrics-server",
      "Helm",
    ],
    why: "기본 리소스가 아니다. 실제로 동작하려면 구현하는 컨트롤러도 있어야 한다.",
  },
  {
    id: "23-06", at: "예시-다른-네임스페이스-gateway에-route-붙이기",
    q: "shop의 HTTPRoute를 infra의 Gateway에 붙일 때 `parentRefs`에 꼭 적을 것은?",
    a: [
      "`namespace: infra`",
      "`kind: Service`",
      "`gatewayClassName`",
      "`allowedRoutes`",
    ],
    why: "빼면 Route 자신의 네임스페이스에서 Gateway를 찾는다. Gateway의 allowedRoutes도 허용해야 한다.",
  },
  {
    id: "23-07", at: "예시-다른-네임스페이스-gateway에-route-붙이기",
    q: "HTTPRoute와 백엔드 Service가 다른 네임스페이스일 때 추가로 필요한 것은?",
    a: [
      "ReferenceGrant",
      "NetworkPolicy",
      "ClusterRoleBinding",
      "ExternalName Service",
    ],
    why: "가리켜지는 쪽 네임스페이스에 만든다.",
  },
  {
    id: "23-09", at: "https-입구-만들기",
    q: "Gateway API에서 HTTPS 인증서를 적는 곳은?",
    a: [
      "Gateway listener의 `tls.certificateRefs`",
      "HTTPRoute의 `tls.secretName`",
      "GatewayClass의 `parametersRef`",
      "Service의 annotation",
    ],
    why: "그래서 앱팀은 인증서를 몰라도 된다.",
  },
  // ---- 24 ----
  {
    id: "24-02", at: "먼저-app-화면의-에러부터",
    q: "에러가 `Connection refused`다. 어디까지 간 것인가?",
    a: [
      "이름은 찾았는데 받는 쪽이 없다",
      "이름을 찾지 못했다",
      "접속은 됐는데 계정이 틀렸다",
      "DB에 데이터가 없다",
    ],
    why: "Service의 port, targetPort, Pod 목록을 본다.",
  },
  {
    id: "24-03", at: "먼저-app-화면의-에러부터",
    q: "에러가 `password authentication failed`로 바뀌었다. 판단은?",
    a: [
      "DB까지 도착했다. 계정 값을 맞추면 된다",
      "잘못 고쳤으니 되돌린다",
      "Service 이름이 틀렸다",
      "CNI가 고장 났다",
    ],
    why: "에러가 바뀐 것은 한 칸 나아간 것이다.",
  },
  {
    id: "24-05", at: "env를-고칠-때-deployment-소속인지부터",
    q: "Deployment에 속한 Pod를 직접 고쳤더니 값이 돌아온다. 이유는?",
    a: [
      "ReplicaSet이 자기 템플릿대로 다시 만들어서",
      "etcd가 예전 스냅샷을 불러와서",
      "kubelet이 설정을 캐시해서",
      "ConfigMap이 읽기 전용이라서",
    ],
    why: "Deployment의 템플릿을 고쳐야 한다.",
  },
  {
    id: "24-08", at: "환경변수는-누가-넣나",
    q: "컨테이너의 환경변수는 언제 들어가나?",
    a: [
      "컨테이너가 시작할 때 한 번",
      "ConfigMap이 바뀔 때마다",
      "앱이 읽을 때마다",
      "1분마다",
    ],
    why: "바꾸려면 Pod를 새로 띄운다.",
  },
  // ---- 25 ----
  {
    id: "25-01", at: "안쪽파드부터-바깥이름으로-한-칸씩-넓힌다",
    q: "앱에 접속이 안 될 때 안쪽부터 확인하는 순서는?",
    a: [
      "Pod → Pod IP → EndpointSlice → ClusterIP → 이름",
      "이름 → Pod → ClusterIP → Pod IP → EndpointSlice",
      "ClusterIP → EndpointSlice → 이름 → Pod IP → Pod",
      "EndpointSlice → 이름 → Pod → ClusterIP → Pod IP",
    ],
    why: "한 번에 한 층씩 더해서 끊긴 곳을 찾는다.",
  },
  {
    id: "25-07", at: "service는-selector로-파드를-찾고-찾은-결과가-endpointslice다",
    q: "`kubectl get endpointslices`에서 ENDPOINTS가 `<unset>`이다. 뜻은?",
    a: [
      "selector에 맞고 IP를 가진 Pod가 없다",
      "kube-proxy가 규칙을 못 썼다",
      "targetPort가 틀렸다",
      "아직 DNS에 등록되지 않았다",
    ],
    why: "Service의 selector와 Pod 라벨을 비교한다.",
  },
  {
    id: "25-10", at: "파드는-kube-dns-service에-묻고-coredns가-corefile대로-답한다",
    q: "default의 Pod에서 prod 네임스페이스의 Service hostnames를 부르는 짧은 이름은?",
    a: [
      "`hostnames.prod`",
      "`hostnames`",
      "`prod.hostnames`",
      "`hostnames-prod`",
    ],
    why: "전체 이름은 `hostnames.prod.svc.cluster.local`이다. 이름만 쓰면 자기 네임스페이스에서 찾는다.",
  },
  {
    id: "25-15", at: "파드는-kube-dns-service에-묻고-coredns가-corefile대로-답한다",
    q: "CoreDNS 설정(Corefile)은 어디에 있나?",
    a: [
      "kube-system의 ConfigMap `coredns`",
      "노드의 `/etc/coredns/Corefile`",
      "kube-system의 Secret `kube-dns`",
      "`/etc/kubernetes/manifests/coredns.yaml`",
    ],
    why: "고치면 reload 플러그인이 잠시 뒤 자동으로 반영한다.",
  },
  {
    id: "25-20", at: "cni가-없으면-파드에-ip가-없고-고장-나면-노드-사이가-끊긴다",
    q: "같은 노드의 Pod끼리는 되는데 다른 노드의 Pod와만 안 된다. 의심할 것은?",
    a: [
      "CNI 에이전트나 노드 사이 방화벽",
      "CoreDNS의 캐시",
      "Service의 selector",
      "앱의 readinessProbe",
    ],
    why: "Flannel VXLAN은 UDP 8472를 쓴다.",
  },
  {
    id: "25-21", at: "파드는-kube-dns-service에-묻고-coredns가-corefile대로-답한다",
    q: "Pod를 DNS 이름으로 하나씩 찾으려면 필요한 Service는?",
    a: [
      "headless Service(`clusterIP: None`)",
      "NodePort Service",
      "LoadBalancer Service",
      "ExternalName Service",
    ],
    why: "StatefulSet의 `db-0.db...` 같은 이름이 이렇게 풀린다.",
  },
  // ---- 26 ----
  {
    id: "26-03", at: "probe가-실패하면-describe--exec--수정",
    q: "readinessProbe가 실패하면?",
    a: [
      "Service의 대상에서 빠지고 컨테이너는 그대로 둔다",
      "컨테이너를 재시작하고 Service의 대상에는 그대로 둔다",
      "Pod를 삭제한다",
      "노드를 NotReady로 바꾼다",
    ],
    why: "재시작시키는 것은 livenessProbe다.",
  },
  {
    id: "26-04", at: "probe가-실패하면-describe--exec--수정",
    q: "livenessProbe가 연속으로 실패하면?",
    a: [
      "kubelet이 컨테이너를 재시작한다",
      "Service의 대상에서만 빠진다",
      "스케줄러가 다른 노드로 옮긴다",
      "Deployment가 롤백된다",
    ],
    why: "기본으로 3번 연속 실패하면 재시작한다.",
  },
  {
    id: "26-05", at: "늦게-뜨는-앱에는-startupprobe",
    q: "켜지는 데 오래 걸리는 앱이 재시작을 반복한다. 알맞은 해결은?",
    a: [
      "startupProbe를 더한다",
      "readinessProbe를 지운다",
      "replicas를 늘린다",
      "containerPort를 바꾼다",
    ],
    why: "성공할 때까지 liveness와 readiness가 시작하지 않는다.",
  },
  {
    id: "26-09", at: "job과-cronjob-필드는-jobtemplatespec-바로-아래",
    q: "Job의 Pod에 쓸 수 있는 restartPolicy는?",
    a: [
      "Never 또는 OnFailure",
      "Always 또는 Never",
      "Always만",
      "아무거나",
    ],
    why: "기본값 Always는 Job에서 쓸 수 없다.",
  },
  {
    id: "26-12", at: "job과-cronjob-필드는-jobtemplatespec-바로-아래",
    q: "CronJob을 기다리지 않고 바로 한 번 돌려 보는 명령은?",
    a: [
      "`kubectl create job try-now --from=cronjob/cleanup`",
      "`kubectl run try-now --cronjob=cleanup`",
      "`kubectl rollout restart cronjob/cleanup`",
      "`kubectl trigger cronjob/cleanup`",
    ],
    why: "만들어진 Job은 끝난 뒤 직접 지운다.",
  },
  {
    id: "26-16", at: "toleration은-허용-nodeselector는-지정",
    q: "toleration만 넣었더니 Pod가 다른 노드에 떴다. 이유는?",
    a: [
      "toleration은 가도 된다는 허락일 뿐이라서",
      "toleration의 effect가 틀리면 무작위로 가서",
      "taint가 자동으로 지워져서",
      "스케줄러가 toleration을 읽지 못해서",
    ],
    why: "꼭 그 노드에 두려면 nodeSelector나 nodeAffinity를 더한다.",
  },
  {
    id: "26-19", at: "configmap을-파드에-넣는-세-가지-방법",
    q: "ConfigMap을 바꾸면 떠 있는 Pod는?",
    a: [
      "볼륨 파일은 잠시 뒤 바뀌고 환경변수는 안 바뀐다",
      "환경변수는 바로 바뀌고 볼륨 파일은 안 바뀐다",
      "둘 다 바로 바뀐다",
      "Pod가 자동으로 재시작한다",
    ],
    why: "subPath로 붙인 파일은 안 바뀐다. 환경변수는 Pod를 새로 띄워야 한다.",
  },
  // ---- 27 ----
  {
    id: "27-01", at: "requests는-예약-limits는-상한",
    q: "스케줄러가 노드에 자리가 있는지 볼 때 쓰는 값은?",
    a: [
      "requests의 합",
      "limits의 합",
      "실제 사용량",
      "Pod의 개수만",
    ],
    why: "노드가 한가해 보여도 requests가 꽉 차 있으면 Pending이다.",
  },
  {
    id: "27-02", at: "requests는-예약-limits는-상한",
    q: "컨테이너가 CPU limits를 넘으려 하면?",
    a: [
      "느려진다(throttling)",
      "OOMKilled로 죽는다",
      "다른 노드로 옮겨진다",
      "Pod가 삭제된다",
    ],
    why: "CPU는 죽이지 않고 속도를 제한한다.",
  },
  {
    id: "27-03", at: "requests는-예약-limits는-상한",
    q: "컨테이너가 메모리 limits를 넘으면?",
    a: [
      "OOMKilled로 죽는다",
      "느려지기만 한다",
      "limits가 자동으로 늘어난다",
      "노드가 NotReady가 된다",
    ],
    why: "메모리는 나눠 쓸 수 없어서 죽인다.",
  },
  {
    id: "27-09", at: "hpa는-사용량-비율로-replicas를-정한다",
    q: "HPA의 CPU 사용률은 무엇에 대한 비율인가?",
    a: [
      "requests",
      "limits",
      "노드의 전체 CPU",
      "네임스페이스의 quota",
    ],
    why: "requests가 없으면 계산하지 못한다.",
  },
  {
    id: "27-13", at: "targets가-unknown이면-두-가지를-본다",
    q: "HPA의 TARGETS가 계속 `<unknown>`이다. 볼 두 가지는?",
    a: [
      "metrics-server와 Pod의 `requests.cpu`",
      "CoreDNS와 Service의 selector",
      "kube-proxy와 `limits.cpu`",
      "etcd와 HPA의 이름",
    ],
    why: "컨테이너가 여러 개면 모든 컨테이너에 requests가 있어야 한다. 만든 직후 잠깐은 정상이다.",
  },
  // ---- 28 ----
  {
    id: "28-01", at: "사용량이-나오기까지",
    q: "`kubectl top`이 동작하려면 있어야 하는 것은?",
    a: [
      "metrics-server",
      "Prometheus",
      "kube-state-metrics",
      "HPA",
    ],
    why: "kubeadm 클러스터에는 기본으로 들어 있지 않다.",
  },
  {
    id: "28-02", at: "kubectl-top-쓰는-법",
    q: "전체에서 CPU를 가장 많이 쓰는 Pod를 찾는 명령은?",
    a: [
      "`kubectl top pod -A --sort-by=cpu`",
      "`kubectl get pod -A --sort-by=cpu`",
      "`kubectl top node --sort-by=cpu`",
      "`kubectl describe pod -A | grep cpu`",
    ],
    why: "큰 값이 위로 온다.",
  },
  {
    id: "28-05", at: "kubectl-top-쓰는-법",
    q: "Pending의 원인을 찾을 때 볼 값은?",
    a: [
      "`kubectl describe node`의 Allocated resources",
      "`kubectl top node`의 CPU%",
      "`kubectl top pod`의 MEMORY",
      "`kubectl get node`의 AGE",
    ],
    why: "스케줄러는 지금 사용량이 아니라 requests 합으로 판단한다.",
  },
  // ---- 29 ----
  {
    id: "29-01", at: "전체-순서",
    q: "빈 서버에서 클러스터를 만드는 순서로 맞는 것은?",
    a: [
      "노드 준비 → `kubeadm init` → kubeconfig 복사 → CNI → join",
      "`kubeadm init` → 노드 준비 → join → CNI → kubeconfig 복사",
      "CNI → `kubeadm init` → join → 노드 준비 → kubeconfig 복사",
      "노드 준비 → join → `kubeadm init` → kubeconfig 복사 → CNI",
    ],
    why: "containerd와 CNI 설치는 kubeadm이 해 주지 않는다.",
  },
  {
    id: "29-02", at: "전체-순서",
    q: "`kubeadm init` 직후 노드가 NotReady다. 판단은?",
    a: [
      "CNI를 아직 안 깔아서 정상이다",
      "init이 실패한 것이라 reset한다",
      "워커가 없어서 그렇다",
      "kubeconfig가 틀려서 그렇다",
    ],
    why: "CoreDNS가 Pending인 것도 정상이다. CNI를 설치하면 바뀐다.",
  },
  {
    id: "29-06", at: "kubeadm-init",
    q: "Pod IP 대역을 정하는 init 플래그는?",
    a: [
      "`--pod-network-cidr`",
      "`--service-cidr`",
      "`--apiserver-advertise-address`",
      "`--control-plane-endpoint`",
    ],
    why: "CNI 매니페스트의 대역과 맞춘다.",
  },
  {
    id: "29-08", at: "워커-붙이기",
    q: "join 명령을 통째로 다시 출력하는 방법은?",
    a: [
      "`kubeadm token create --print-join-command`",
      "`kubeadm join --print`",
      "`kubectl get token --join`",
      "`kubeadm init --print-join`",
    ],
    why: "토큰은 24시간 뒤 만료돼서 새로 만들 때가 많다.",
  },
  {
    id: "29-14", at: "ha-컨트롤-플레인을-여러-대로",
    q: "etcd 멤버가 3대면 몇 대까지 잃어도 쓰기가 되나?",
    a: [
      "1대",
      "0대",
      "2대",
      "3대",
    ],
    why: "과반수(2대)가 살아 있어야 한다. 5대면 2대까지다.",
  },
  // ---- 30 ----
  {
    id: "30-01", at: "crd--cr--오퍼레이터",
    q: "새 리소스 종류를 apiserver에 등록하는 것은?",
    a: [
      "CRD",
      "CR",
      "오퍼레이터",
      "APIService",
    ],
    why: "CR은 그 종류로 만든 물건이다. APIService는 확장 API 서버를 연결할 때 쓴다.",
  },
  {
    id: "30-02", at: "crd--cr--오퍼레이터",
    q: "CRD와 CR만 있고 오퍼레이터가 없으면?",
    a: [
      "기록만 되고 아무 일도 안 일어난다",
      "CR을 만들 때 에러가 난다",
      "kubelet이 대신 처리한다",
      "잠시 뒤 CR이 삭제된다",
    ],
    why: "Ingress만 있고 컨트롤러가 없는 것과 같다.",
  },
  {
    id: "30-04", at: "있는-crd-찾고-읽기",
    q: "CR의 `apiVersion`에 쓰는 값은?",
    a: [
      "`<그룹>/<버전>`",
      "`<복수형>.<그룹>`",
      "`apiextensions.k8s.io/v1`",
      "`<kind>/<버전>`",
    ],
    why: "`apiextensions.k8s.io/v1`은 CRD 자체의 apiVersion이다.",
  },
  {
    id: "30-09", at: "설치-직후-cr이-거부될-때",
    q: "`no matches for kind`가 나온다. 뜻은?",
    a: [
      "CRD가 없거나 apiVersion이 틀렸다",
      "권한이 없다",
      "필드의 타입이 틀렸다",
      "같은 이름의 CR이 이미 있다",
    ],
    why: "방금 등록했다면 Established가 될 때까지 기다린다.",
  },
  // ---- 31 ----
  {
    id: "31-01", at: "nodeaffinity-쓰는-법",
    q: "`required...`로 시작하는 nodeAffinity 조건이 안 맞으면?",
    a: [
      "Pending으로 남는다",
      "다른 노드에라도 뜬다",
      "가장 비슷한 노드에 뜬다",
      "만들 때 에러가 난다",
    ],
    why: "`preferred...`면 안 맞아도 다른 노드로 간다.",
  },
  {
    id: "31-07", at: "무엇을-써야-하나",
    q: "특정 앱 전용 노드를 만들려면?",
    a: [
      "taint와 toleration, nodeAffinity를 함께 쓴다",
      "노드에 taint만 붙이고 Pod는 그대로 둔다",
      "앱 Pod에 nodeAffinity만 쓴다",
      "노드를 cordon한다",
    ],
    why: "taint는 남을 막고, affinity는 내 Pod가 다른 데로 가지 않게 한다.",
  },
  {
    id: "31-09", at: "pod끼리-붙이기--떼어-놓기--고르게",
    q: "노드마다 하나씩만 두려고 podAntiAffinity를 쓸 때 `topologyKey`는?",
    a: [
      "`kubernetes.io/hostname`",
      "`topology.kubernetes.io/zone`",
      "`kubernetes.io/os`",
      "`node-role.kubernetes.io/control-plane`",
    ],
    why: "노드 하나를 한 구역으로 본다. zone을 쓰면 존마다 하나가 된다.",
  },
  {
    id: "31-12", at: "priorityclass는-자리가-없을-때의-순서",
    q: "자리가 없을 때 낮은 우선순위 Pod를 내보내고 들어가게 하는 것은?",
    a: [
      "PriorityClass",
      "PodDisruptionBudget",
      "ResourceQuota",
      "LimitRange",
    ],
    why: "이것을 preemption이라고 한다. Pod에는 `priorityClassName`으로 적는다.",
  },
  {
    id: "31-14", at: "pending-메시지로-원인-찾기",
    q: "Events의 `Insufficient cpu`는 무엇이 모자란 것인가?",
    a: [
      "requests를 더 받을 수 있는 여유",
      "지금 쓰지 않고 놀고 있는 CPU",
      "limits의 합",
      "노드의 개수",
    ],
    why: "실제 사용량이 낮아도 예약이 꽉 차면 나온다.",
  },
  // ---- 32 ----
  {
    id: "32-01", at: "yaml의-data와-stringdata",
    q: "Secret의 값은 어떤 상태로 들어 있나?",
    a: [
      "base64로 인코딩돼 있다",
      "비밀번호로 암호화돼 있다",
      "해시로 바뀌어 있다",
      "압축돼 있다",
    ],
    why: "누구나 되돌릴 수 있다. 암호화가 아니다.",
  },
  {
    id: "32-04", at: "yaml의-data와-stringdata",
    q: "`echo admin | base64`로 만든 값을 넣었더니 인증이 안 된다. 이유는?",
    a: [
      "줄바꿈까지 인코딩돼서",
      "base64가 대문자로 바꿔서",
      "Secret은 영어를 못 써서",
      "`-w 0`이 없어서",
    ],
    why: "`echo -n`을 쓴다.",
  },
  {
    id: "32-06", at: "파드에-넣기",
    q: "Secret의 모든 키를 환경변수로 넣는 항목은?",
    a: [
      "`envFrom`의 `secretRef`",
      "`envFrom`의 `secretKeyRef`",
      "`env`의 `secretRef`",
      "`env`의 `configMapRef`",
    ],
    why: "키 하나만 넣을 때 env의 `valueFrom.secretKeyRef`를 쓴다.",
  },
  {
    id: "32-10", at: "안-뜰-때",
    q: "환경변수로 부른 Secret이 없으면 Pod의 상태는?",
    a: [
      "CreateContainerConfigError",
      "ImagePullBackOff",
      "CrashLoopBackOff",
      "Completed",
    ],
    why: "볼륨으로 부른 Secret이 없으면 ContainerCreating에 멈추고 FailedMount가 나온다.",
  },
  {
    id: "32-11", at: "파드에-넣기",
    q: "Secret을 바꾼 뒤 환경변수에 반영하려면?",
    a: [
      "Pod를 다시 만든다",
      "1~2분 기다린다",
      "kubelet을 재시작한다",
      "Secret에 라벨을 붙인다",
    ],
    why: "`kubectl rollout restart deployment <이름>`을 쓴다. 볼륨 파일은 잠시 뒤 바뀐다.",
  },
  // ---- 33 ----
  {
    id: "33-01", at: "이름만-봐도-누가-만들었는지-안다",
    q: "Pod 이름이 `db-0`, `db-1`이다. 만든 것은 보통?",
    a: [
      "StatefulSet",
      "Deployment",
      "DaemonSet",
      "Job",
    ],
    why: "Deployment면 `web-6d4cf56db6-x7k2p`처럼 임의의 글자가 붙는다.",
  },
  {
    id: "33-05", at: "statefulset-번호가-신분증이다",
    q: "StatefulSet의 `serviceName`에 적는 것은?",
    a: [
      "headless Service의 이름",
      "NodePort Service의 이름",
      "StatefulSet 자신의 라벨",
      "PVC의 이름",
    ],
    why: "그래야 Pod마다 DNS 이름이 생긴다.",
  },
  {
    id: "33-06", at: "statefulset-번호가-신분증이다",
    q: "Pod마다 PVC를 하나씩 만드는 필드는?",
    a: [
      "`volumeClaimTemplates`",
      "`persistentVolumeClaim`",
      "`volumeMounts`",
      "`storageClassName`",
    ],
    why: "PVC 이름은 `data-db-0`처럼 템플릿이름-Pod이름이 된다.",
  },
  {
    id: "33-08", at: "줄이거나-지워도-pvc는-남는다",
    q: "StatefulSet을 줄이거나 지우면 PVC는 기본으로?",
    a: [
      "남는다",
      "같이 지워진다",
      "다른 Pod로 옮겨진다",
      "읽기 전용이 된다",
    ],
    why: "다시 늘리면 옛 데이터가 그대로 붙는다. 필요 없으면 직접 지운다.",
  },
  {
    id: "33-10", at: "daemonset-노드마다-하나씩",
    q: "DaemonSet에 없는 필드는?",
    a: [
      "`replicas`",
      "`selector`",
      "`template`",
      "`updateStrategy`",
    ],
    why: "노드마다 하나씩이라 개수를 적지 않는다.",
  },
];
