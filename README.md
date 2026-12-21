# CKA 오답노트

KodeKloud CKA 실습을 하면서 몰랐던 개념과 직접 푼 실습 문제를 정리한 노트다. 노트는 HTML로 되어 있고, 빌드 없이 브라우저로 바로 연다.

## 쿠버네티스 아키텍처

![쿠버네티스 클러스터 아키텍처: 모든 구성요소가 kube-apiserver를 거치고, etcd에는 kube-apiserver만 접근한다](assets/architecture.svg)

번호는 `kubectl create deployment`를 쳤을 때의 처리 순서다. 설명과 요청 경로 그림은 `notes/01-architecture.html`에 있다.

CNI와 kube-proxy가 노드 안에서 하는 일:

![노드 네트워크: kube-proxy는 커널에 Service 규칙을, CNI 에이전트는 라우팅을 써 두고, 요청은 그 커널 규칙을 따라 다른 노드의 Pod로 간다](assets/node-network.svg)

## 보는 법

저장소를 받은 뒤 `index.html`을 브라우저로 연다. macOS라면:

```bash
git clone https://github.com/HJC96/cka-study.git
cd cka-study
open index.html
```

처음이면 01 아키텍처부터, 시험 직전이면 `index.html`의 체크리스트부터 본다.

## 노트 목록

배점은 2025-02-18부터 적용된 [CKA 출제 범위](https://training.linuxfoundation.org/certified-kubernetes-administrator-cka-program-changes/) 기준이다.

| 시험 영역 | 배점 | 노트 |
|---|---|---|
| 클러스터 아키텍처 · 설치 · 구성 | 25% | 01 아키텍처, 02 업그레이드, 03 drain·taint, 04 인증서, 05 etcd, 06 CSR, 07 kubeconfig, 08 RBAC, 09 Helm, 10 Kustomize, 13 CRI·CNI, 29 kubeadm 설치·HA, 30 CRD·오퍼레이터 |
| 워크로드 · 스케줄링 | 15% | 11 롤링 업데이트, 12 사이드카·로그, 26 파드 스펙, 27 requests·limits와 HPA, 31 node affinity, 32 Secret |
| 서비스 · 네트워킹 | 20% | 14 파드 네트워크, 15 CNI·NetworkPolicy, 22 Service·Ingress, 23 Gateway API |
| 스토리지 | 10% | 21 PV·PVC·StorageClass |
| 트러블슈팅 | 30% | 16 컨트롤 플레인, 17 kubelet, 18 Pod Pending, 19 kube-proxy, 24 2 tier 앱, 25 네트워킹, 28 kubectl top·metrics-server |
| 시험장 | | 20 시험 환경·자주 한 실수 |

## 저장소 구조

```
cka-study/
├── index.html          노트 목록, 시험 직전 체크리스트, 다시 볼 것, 업데이트 기록
├── notes/              주제별 노트 32개 (01 ~ 32)
└── assets/
    ├── style.css       공통 스타일 (다크 모드 포함)
    ├── app.js          코드 복사, 정답 가리기, 목차 위치 표시
    ├── architecture.svg  클러스터 아키텍처 그림
    ├── node-network.svg  CNI와 kube-proxy가 노드에서 하는 일
    └── traffic.svg     요청이 Pod까지 가는 길
```

새 실습 문제를 추가하는 법과 템플릿은 `index.html`의 "실습 문제 추가하는 법"에 있다.
