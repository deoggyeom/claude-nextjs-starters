---
description: '브랜치 생성, 전환, 삭제 등 브랜치 관리 작업을 수행합니다'
allowed-tools:
  [
    'Bash(git branch --show-current)',
    'Bash(git branch --list:*)',
    'Bash(git branch -vv)',
    'Bash(git switch -c:*)',
    'Bash(git status:*)',
    'Bash(git stash list:*)',
    'Bash(git log:*)',
    'Bash(git fetch:*)',
  ]
---

# Claude 명령어: Branch

브랜치 생성, 전환, 삭제 등 Git 브랜치 관리를 위한 종합 도구입니다.

## 사용법

```
/git:branch [브랜치명]           # 새 브랜치 생성 및 전환
/git:branch                    # 대화형 브랜치 관리 메뉴
```

## 주요 기능

### 1. 브랜치 생성 및 전환
- 새 브랜치 생성과 동시에 전환
- 브랜치명 규칙 자동 검증
- 프리픽스 자동 제안 (feat/, fix/, hotfix/, docs/, chore/)

### 2. 안전한 브랜치 전환
- 전환 전 uncommitted 변경사항 자동 감지
- 변경사항이 있으면 처리 방법을 사용자에게 확인
- 원격 브랜치 추적 설정

### 3. 브랜치 관리
- 현재 브랜치 상태 및 목록 확인
- 로컬/원격 브랜치 동기화
- 안전한 브랜치 삭제 (병합 여부 확인)

## 프로세스

### 브랜치 생성 플로우
1. 현재 Git 상태 확인
2. 브랜치명 검증 및 규칙 적용
3. 분기 기준 결정: 로컬 `main`과 `origin/main`이 다르면 어느 쪽에서 분기할지 사용자에게 묻기
4. `git switch -c <브랜치명> --no-track <기준>`으로 생성 및 전환 (stash 없이 변경사항을 그대로 가져감. `--no-track`은 `origin/main`이 upstream이 되는 것을 막음)
5. 변경사항 충돌로 전환이 거부되면 처리 방법을 사용자에게 묻기 (`--discard-changes`는 사용하지 않음)

### 브랜치 전환 플로우
1. 현재 작업 상태 확인
2. 변경사항이 있으면 커밋, stash, 중단 중에서 사용자에게 묻기
3. stash를 선택하면 `git stash push -u -m "<이전 브랜치명>"` 실행 후 복원 방법 알리기: 이전 브랜치로 돌아온 뒤 `git stash list`에서 확인한 항목을 `git stash pop stash@{n}`으로 복원
4. 대상 브랜치로 전환
5. 원격 추적 브랜치 설정

### 브랜치 삭제 플로우
1. 병합 상태 확인
2. 원격 브랜치 존재 여부 확인
3. `git branch -d`로 삭제
4. 병합되지 않아 거부되면 사라질 커밋을 보여 주고, 사용자 확인을 받은 경우에만 `git branch -D` 사용

## 브랜치 네이밍 규칙

### 권장 프리픽스
```
feat/       - 새로운 기능 개발
fix/        - 버그 수정
hotfix/     - 긴급 수정
docs/       - 문서화 작업
chore/      - 빌드, 설정 등 유지보수
refactor/   - 코드 리팩토링
test/       - 테스트 코드 작업
```

### 네이밍 패턴
```
✅ 좋은 예시:
feat/user-authentication
fix/login-validation-error
hotfix/security-patch
docs/api-documentation

❌ 피해야 할 예시:
feat-user-auth             # 슬래시 누락
FEAT/USER-AUTH             # 대문자 사용
feat/user auth             # 공백 사용
temp                       # 불명확한 이름
```

## 대화형 메뉴 옵션

브랜치명 없이 실행 시 표시되는 메뉴:

```
1. 📝 새 브랜치 생성
2. 🔄 브랜치 전환
3. 📋 브랜치 목록 보기
4. 🗑️  브랜치 삭제
5. 🔄 원격 브랜치 동기화
6. 📊 브랜치 상태 확인
```

## 안전 기능

### 작업 보호
- 사용자 확인 없이 stash, 변경 폐기, 강제 삭제를 하지 않음
- Stash 메시지에 이전 브랜치명 포함

### 충돌 방지
- 원격 브랜치와의 동기화 상태 확인
- 병합되지 않은 브랜치 삭제 시 경고
- 현재 브랜치에서의 미완료 작업 감지

### 복구 지원
- 실수로 삭제한 브랜치 복구 안내
- Stash 목록 및 복구 방법 제시
- 브랜치 히스토리 추적

## 사용 예시

### 새 기능 브랜치 생성
```
/git:branch feat/user-profile
```

### 버그 수정 브랜치 생성
```
/git:branch fix/authentication-error
```

### 대화형 모드 실행
```
/git:branch
```

## 통합 기능

### 다른 Git 커맨드와의 연계
- `/git:commit`과 연동한 커밋 워크플로우
- `/git:merge`와 연동한 병합 워크플로우
- `/git:pr`과 연동한 PR 생성 워크플로우

### GitHub CLI 통합
- 원격 브랜치 자동 설정
- Issue 번호 기반 브랜치 생성
- PR 생성 시 브랜치 정보 자동 연결

## 고급 옵션

### 브랜치 생성 옵션
- `--from-issue` : GitHub Issue에서 브랜치 생성 (GitHub CLI `gh` 필요)
- `--track` : 원격 브랜치 추적 설정

### 정리 옵션
- `--cleanup` : 병합된 브랜치 일괄 삭제 (목록을 먼저 보여 주고 확인)
- `--prune` : 원격에서 삭제된 브랜치 정리
- `--dry-run` : 삭제 예상 결과 미리보기

## 문제 해결

### 자주 발생하는 문제
1. **브랜치 전환 실패** → uncommitted 변경사항 처리
2. **브랜치 삭제 거부** → 병합 상태 확인 필요
3. **원격 브랜치 추적 오류** → fetch 후 재시도
4. **브랜치명 규칙 위반** → 자동 제안 받아 수정

### 복구 방법
- 잘못 삭제한 브랜치: `git reflog`로 복구
- 손실된 변경사항: `git stash list`에서 복구
- 꼬인 브랜치 상태: `git status`와 `git reflog`로 먼저 확인하고, 되돌리기 전에 사용자 확인

이 커맨드는 Git 브랜치 관리의 모든 측면을 안전하고 효율적으로 처리합니다.