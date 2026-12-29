---
description: '브랜치를 안전하게 병합하고 충돌을 해결합니다'
allowed-tools:
  [
    'Bash(git merge:*)',
    'Bash(git status:*)',
    'Bash(git diff:*)',
    'Bash(git log:*)',
    'Bash(git branch --show-current)',
    'Bash(git branch --list:*)',
    'Bash(git branch -vv)',
    'Bash(git fetch:*)',
    'Bash(git add:*)',
    'Bash(git commit:*)',
    'Bash(npm run lint)',
    'Bash(npm run typecheck)',
    'Bash(npm run build)',
  ]
---

# Claude 명령어: Merge

브랜치를 안전하게 병합하고 충돌을 자동으로 해결하는 Git 병합 전문 도구입니다.

## 사용법

```
/git:merge [브랜치명]           # 지정된 브랜치를 현재 브랜치에 병합
/git:merge                    # 대화형 병합 메뉴
```

## 주요 기능

### 1. 안전한 병합 프로세스

- 병합 전 상태 점검 (uncommitted changes, conflicts)
- 병합 전 커밋 SHA를 복구 지점으로 기록
- 병합 충돌 자동 감지 및 단계별 해결 가이드

### 2. 다양한 병합 전략

- **Fast-forward**: 선형 히스토리 유지
- **No-fast-forward**: 병합 커밋 생성하여 브랜치 히스토리 보존
- **Squash**: 여러 커밋을 하나로 압축하여 병합

### 3. 지능적 충돌 해결

- 충돌 파일 자동 식별
- 충돌 내용 시각적 표시
- 단계별 해결 가이드 제공
- 해결 후 자동 검증

## 프로세스

### 병합 전 검사 단계

1. **현재 브랜치 상태 확인**
   - Uncommitted 변경사항 확인 (`git status --short`)
   - 작업 트리가 깨끗하지 않으면 병합을 멈추고 커밋할지 사용자에게 묻기 (자동 stash는 하지 않음)

2. **대상 브랜치 검증**
   - 브랜치 존재 여부 확인
   - 원격 브랜치 동기화 상태 점검
   - 브랜치 간 분기점 분석

3. **병합 가능성 사전 점검**
   - Potential conflicts 미리 감지
   - 병합 후 예상 결과 미리보기

### 병합 실행 단계

1. **복구 지점 기록**
   - 병합 전 커밋 SHA를 기록하고 사용자에게 알려 주기

2. **병합 전략 선택**
   - Fast-forward 가능 여부 확인
   - 프로젝트 정책에 따른 전략 결정

3. **병합 수행**
   - 선택된 전략으로 병합 실행
   - 실시간 진행 상황 모니터링

### 충돌 해결 단계

1. **충돌 파일 식별**
   - 충돌이 발생한 모든 파일 나열
   - 충돌 유형별 분류 (content, delete/modify 등)

2. **대화형 해결 프로세스**
   - 파일별 충돌 내용 표시
   - 해결 옵션 제시 (ours/theirs/manual)
   - 실시간 해결 상태 추적

3. **해결 검증**
   - 모든 충돌 해결 확인
   - `npm run lint`, `npm run typecheck`, `npm run build` 실행
   - 최종 커밋 생성 (`git add <파일>` 후 `git commit`)

## 병합 전략

### Fast-Forward 병합

```
Before:  A---B---C (main)
              \
               D---E (feature)

After:   A---B---C---D---E (main)
```

- 선형 히스토리 유지
- 브랜치 흔적 없음
- 간단한 변경사항에 적합

### No-Fast-Forward 병합

```
Before:  A---B---C (main)
              \
               D---E (feature)

After:   A---B---C-------F (main)
              \         /
               D---E----
```

- 병합 커밋으로 브랜치 히스토리 보존
- 기능 단위 추적 가능
- 협업 프로젝트에 권장

### Squash 병합

```
Before:  A---B---C (main)
              \
               D---E---F (feature)

After:   A---B---C---G (main)
                     (D+E+F를 압축한 단일 커밋)
```

- 여러 커밋을 하나로 통합
- 깔끔한 히스토리 유지
- 실험적 커밋 정리에 유용
- `git merge --squash`는 커밋을 만들지 않으므로 이어서 `git commit` 필요

## 대화형 메뉴

```
🔀 Git Merge 메뉴

1. 📥 브랜치 병합 (Fast-forward)
2. 🔗 브랜치 병합 (No-fast-forward)
3. 📦 브랜치 병합 (Squash)
4. 🔍 병합 가능성 사전 확인
5. ⚡ 진행 중인 병합 완료
6. ❌ 병합 중단 및 되돌리기
7. 📊 병합 히스토리 확인
```

## 충돌 해결 가이드

### 충돌 유형별 해결법

#### 1. 내용 충돌 (Content Conflict)

```
<<<<<<< HEAD
현재 브랜치의 내용
=======
병합할 브랜치의 내용
>>>>>>> feat/user-auth
```

**해결 옵션:**

- `ours`: 현재 브랜치 내용 유지
- `theirs`: 병합할 브랜치 내용 채택
- `manual`: 수동으로 편집

#### 2. 파일 삭제/수정 충돌

```
deleted by us:     src/component.js
modified by them:  src/component.js
```

**해결 옵션:**

- 파일 삭제 유지
- 수정된 내용 채택
- 새로운 버전으로 재작성

#### 3. 이름 변경 충돌

```
renamed:    src/old-name.js -> src/new-name1.js
renamed:    src/old-name.js -> src/new-name2.js
```

**해결 과정:**

1. 적절한 파일명 결정
2. 불필요한 복사본 제거
3. 코드 참조 업데이트

### 해결 지원

- 충돌 구간과 양쪽 원본 내용 비교
- 파일별 해결 체크리스트

## 병합 후 정리

1. **브랜치 정리**
   - 병합된 브랜치 삭제는 사용자 확인 후 `git branch -d`로만 수행
   - 원격 브랜치 삭제는 사용자가 요청할 때만 수행

2. **상태 확인**
   - 병합 결과 검증
   - 빌드 상태 확인

stash와 추적되지 않은 파일은 지우지 않습니다.

## 안전 기능

### 병합 취소 및 복구

```
/git:merge --abort    # 진행 중인 병합 중단
/git:merge --reset    # 병합 전 SHA로 되돌리기
```

`--abort`는 해결 중이던 내용이 사라지므로 사용자 확인 후, 상황에 맞는 명령을 실행합니다.

- 일반 병합: `git merge --abort`
- squash 병합: `git reset --merge` (병합 전 작업 트리가 깨끗했을 때)
- cherry-pick: `git cherry-pick --abort`

`--reset`은 되돌릴 SHA와 사라질 커밋·변경사항을 먼저 보여 주고, 사용자 확인을 받은 뒤에만 실행합니다.

### 안전 검사

- 중요 브랜치(main)에 병합할 때는 실행 전에 확인

## 고급 기능

### 부분 병합

```
/git:merge --pick [커밋SHA]    # 특정 커밋만 가져오기 (git cherry-pick)
/git:merge --range [시작]..[끝] # 커밋 범위 가져오기 (git cherry-pick)
```

`[시작]..[끝]`에는 시작 커밋이 포함되지 않습니다. 포함하려면 `[시작]^..[끝]`을 씁니다. 실행 전에 가져올 커밋 목록을 보여 줍니다.

### 병합 전략 옵션

```
-X ours          # 충돌 시 현재 브랜치 우선
-X theirs        # 충돌 시 병합할 브랜치 우선
-X patience      # 더 정확한 충돌 감지
-X ignore-space-change  # 공백 변경 무시
```

## 사용 예시

### 기본 병합

```
/git:merge feat/user-auth
```

### 병합 전략 지정

```
/git:merge --no-ff feat/user-auth    # No-fast-forward
/git:merge --squash feat/user-auth   # Squash merge
```

### 충돌 해결 모드

```
/git:merge --resolve    # 진행 중인 충돌 해결 계속
```

## 문제 해결

### 자주 발생하는 문제

1. **병합 충돌이 복잡할 때**
   - 파일별로 나눠서 해결
   - 해결이 어려우면 `--abort` 절차로 중단

2. **병합 후 빌드 실패**
   - 원인을 확인해 수정 후 다시 검증
   - 되돌려야 하면 `--reset` 절차를 따르기

3. **히스토리가 복잡할 때**
   - `git log --graph --oneline`으로 브랜치 관계 확인
