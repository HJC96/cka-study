# CKA 오답노트

CKA를 공부하면서 몰랐다가 알게 된 것을 내 말로 정리한 노트다. 노트는 HTML로 되어 있고, 빌드 없이 브라우저로 바로 연다.

**[학습 지도 열기 → hjc96.github.io/cka-study](https://hjc96.github.io/cka-study/)**

처음이면 이 링크부터. 볼 순서가 나오고, 지도의 상자를 누르면 해당 노트로 간다.

**[퀴즈 풀기 → hjc96.github.io/cka-study/quiz.html](https://hjc96.github.io/cka-study/quiz.html)**

노트 내용으로 만든 4지선다 483문제. 틀린 문제만 모아 다시 풀 수 있다. 푼 기록은 그 브라우저에만 저장된다.

## 쿠버네티스 아키텍처

노트 33개가 다루는 내용을 한 장에 모은 지도다. 파란 숫자가 노트 번호다.

![CKA 노트 전체 지도: 구성요소마다 관련 노트 번호를 적었다](assets/map.svg)

### 영역별 그림

제목을 누르면 펼쳐진다.

<details>
<summary><b>구성요소와 처리 순서</b></summary>

번호는 `kubectl create deployment`를 쳤을 때의 처리 순서다.

![구성요소와 처리 순서](assets/architecture.svg)

설명: `notes/01-architecture.html`

</details>

<details>
<summary><b>요청이 Pod까지 가는 길</b></summary>

![요청이 Pod까지 가는 길](assets/traffic.svg)

설명: `notes/01-architecture.html`

</details>

<details>
<summary><b>노드 네트워크: CNI와 kube-proxy</b></summary>

kube-proxy는 커널에 Service 규칙을, CNI 에이전트는 라우팅을 써 두고, 패킷은 커널이 옮긴다.

![노드 네트워크: CNI와 kube-proxy](assets/node-network.svg)

설명: `notes/01-architecture.html`

</details>

<details>
<summary><b>인증 · 권한</b></summary>

사람, Pod, kubelet이 같은 문을 지난다. 401이면 ①, 403이면 ②를 본다.

![인증 · 권한](assets/access.svg)

설명: `notes/08-rbac.html`

</details>

<details>
<summary><b>kubeconfig · Helm · Kustomize · CRD</b></summary>

apiserver에 보낼 접속 정보와 YAML을 다루는 도구들.

![kubeconfig · Helm · Kustomize · CRD](assets/tools.svg)

설명: `notes/09-helm.html`

</details>

<details>
<summary><b>배포 · 스케줄링</b></summary>

Deployment를 만든 뒤 Pod가 노드에 자리 잡을 때까지. HPA는 replicas만 고치고, Pod를 만드는 건 늘 ReplicaSet이다.

![배포 · 스케줄링](assets/workload.svg)

설명: `notes/11-rollout.html`

</details>

<details>
<summary><b>Pod 안쪽</b></summary>

설정이 들어가는 길, 컨테이너끼리 나눠 쓰는 것, 로그가 나오는 길.

![Pod 안쪽](assets/pod.svg)

설명: `notes/26-pod-config.html`

</details>

<details>
<summary><b>스토리지</b></summary>

왼쪽 위에서 시작해 화살표를 따라가면 데이터가 실제로 있는 곳이 나온다.

![스토리지](assets/storage.svg)

설명: `notes/21-storage.html`

</details>

<details>
<summary><b>IP 대역 · CNI · DNS · 앱 연결</b></summary>

Pod의 IP가 어디서 오고, 이름이 어떻게 IP가 되는지.

![IP 대역 · CNI · DNS · 앱 연결](assets/network.svg)

설명: `notes/14-pod-network.html`

</details>

<details>
<summary><b>Ingress · Gateway API · NetworkPolicy</b></summary>

오브젝트가 서로 가리키는 순서로 그렸다. 실제 패킷은 많은 컨트롤러가 Service의 Pod 목록만 읽고 Pod IP로 바로 보낸다.

![Ingress · Gateway API · NetworkPolicy](assets/entry.svg)

설명: `notes/22-service-ingress.html`

</details>

<details>
<summary><b>설치 · HA · 업그레이드 · etcd 백업</b></summary>

클러스터를 만들고, 올리고, 되살리는 순서.

![설치 · HA · 업그레이드 · etcd 백업](assets/lifecycle.svg)

설명: `notes/29-kubeadm-install.html`

</details>

<details>
<summary><b>노드 안 설정 파일 · 인증서</b></summary>

고칠 파일이 어디 있는지 찾는 지도.

![노드 안 설정 파일 · 인증서](assets/files.svg)

설명: `notes/17-kubelet.html`

</details>

<details>
<summary><b>장애 찾는 순서</b></summary>

위에서부터 확인하고, 처음으로 "아니오"가 나온 줄에서 멈춘다.

![장애 찾는 순서](assets/troubleshoot.svg)

설명: `notes/25-network-debug.html`

</details>

## 보는 법

웹에서는 위의 학습 지도 링크로 연다. 내려받아 보려면 저장소를 받은 뒤 `index.html`을 브라우저로 연다. macOS라면:

```bash
git clone https://github.com/HJC96/cka-study.git
cd cka-study
open index.html
```

처음이면 첫 화면의 "처음이면 여기부터"를 누르고, 시험 직전이면 `index.html`의 체크리스트부터 본다.

## 노트 목록

배점은 2025-02-18부터 적용된 [CKA 출제 범위](https://training.linuxfoundation.org/certified-kubernetes-administrator-cka-program-changes/) 기준이다.

| 시험 영역 | 배점 | 노트 |
|---|---|---|
| 클러스터 아키텍처 · 설치 · 구성 | 25% | 01 아키텍처, 02 업그레이드, 03 drain·taint, 04 인증서, 05 etcd, 06 CSR, 07 kubeconfig, 08 RBAC, 09 Helm, 10 Kustomize, 13 CRI·CNI, 29 kubeadm 설치·HA, 30 CRD·오퍼레이터 |
| 워크로드 · 스케줄링 | 15% | 11 롤링 업데이트, 12 사이드카·로그, 26 파드 스펙, 27 requests·limits와 HPA, 31 node affinity, 32 Secret, 33 StatefulSet·DaemonSet |
| 서비스 · 네트워킹 | 20% | 14 파드 네트워크, 15 CNI·NetworkPolicy, 22 Service·Ingress, 23 Gateway API |
| 스토리지 | 10% | 21 PV·PVC·StorageClass |
| 트러블슈팅 | 30% | 16 컨트롤 플레인, 17 kubelet, 18 Pod Pending, 19 kube-proxy, 24 2 tier 앱, 25 네트워킹, 28 kubectl top·metrics-server |
| 시험장 | | 20 시험 환경·자주 한 실수 |

## 저장소 구조

```
cka-study/
├── index.html          학습 지도, 노트 목록, 시험 직전 체크리스트, 다시 볼 것, 업데이트 기록
├── quiz.html           4지선다 퀴즈
├── notes/              주제별 노트 33개 (01 ~ 33)
└── assets/
    ├── style.css       공통 스타일 (다크 모드 포함)
    ├── app.js          코드 복사, 정답 가리기, 목차 위치 표시, 학습 순서와 지도
    ├── quiz-data.js    퀴즈 문제와 해설
    ├── quiz.js         문제 고르기, 채점, 기록 저장
    ├── map.svg         전체 지도
    └── *.svg           영역별 그림 13장
```

새로 배운 것을 추가하는 법과 템플릿은 `index.html`의 "배운 것 추가하는 법"에 있다. 퀴즈 문제는 `assets/quiz-data.js`에 더한다.

## 출처와 저작권

- 설명은 직접 쓴 것이고, 예제의 이름·IP·도메인과 "몰랐던 것"의 상황은 설명하려고 만든 것이다.
- 실제 시험 문제, 유료 강의·모의시험의 문제와 해설은 싣지 않는다. 그런 내용이 남아 있으면 이슈로 알려 주면 지운다.
- 퀴즈 문제와 보기, 해설도 노트 내용으로 직접 만들었다. 실제 시험이나 모의시험의 문제가 아니다.
- 사실 확인에는 공식 문서와 공개 소스를 썼고, 확인한 곳은 각 노트에 링크했다.
- 일부 예제는 [Kubernetes 문서](https://kubernetes.io/docs/)에서 가져와 설명을 붙이거나 고쳤다(25의 `hostnames`, 27의 `php-apache`, 30의 `CronTab`). Kubernetes 문서는 [CC BY 4.0](https://github.com/kubernetes/website/blob/main/LICENSE)이고 저작권은 The Kubernetes Authors에게 있다.
- 25의 기본 Corefile은 [kubeadm 소스](https://github.com/kubernetes/kubernetes/blob/master/cmd/kubeadm/app/phases/addons/dns/manifests.go)(Apache License 2.0)의 값이다.
- Kubernetes, CKA는 The Linux Foundation의 상표다. 이 저장소는 The Linux Foundation, CNCF와 관련이 없는 개인 공부 노트다.
