---
description: 'GitHub Pull Request를 생성하고 관리합니다'
allowed-tools:
  [
    'Bash(gh --version)',
    'Bash(gh auth status)',
    'Bash(gh pr view:*)',
    'Bash(gh pr list:*)',
    'Bash(gh pr diff:*)',
    'Bash(gh repo view:*)',
    'Bash(gh label list:*)',
    'Bash(git status:*)',
    'Bash(git log:*)',
    'Bash(git diff:*)',
    'Bash(git branch --show-current)',
    'Bash(git branch --list:*)',
    'Bash(git branch -vv)',
    'Bash(git fetch:*)',
  ]
---

# Claude 명령어: Pull Request

GitHub Pull Request를 자동으로 생성하고 관리하는 통합 도구입니다.

## 사용법

```
/git:pr                       # 현재 브랜치로 PR 생성 (대화형)
/git:pr "PR 제목"              # 제목 지정하여 PR 생성
/git:pr --draft               # Draft PR 생성
/git:pr --ready               # Draft PR을 Ready로 전환
/git:pr --to-draft            # 기존 PR을 Draft로 전환
```

## 주요 기능

### 1. 스마트 PR 생성
- 커밋 히스토리 기반 제목/설명 자동 생성
- 변경된 파일 분석으로 PR 유형 자동 분류
- 브랜치명에서 작업 유형 추출 (feat, fix, docs 등)

### 2. 메타데이터 설정
- 저장소에 있는 라벨만 할당
- 리뷰어는 사용자가 지정할 때만 추가
- 관련 Issue 연결

### 3. 템플릿 기반 PR 설명
- 체크리스트 자동 생성
- 변경사항 요약
- 테스트 계획 포함

## 프로세스

### PR 생성 전 점검
0. **GitHub CLI 확인 (가장 먼저)**
   - `gh --version`, `gh auth status` 실행
   - 실패하면 push하기 전에 멈추고 설치(https://cli.github.com) 또는 `gh auth login` 안내

1. **브랜치 상태 확인**
   - 현재 브랜치가 최신 상태인지 확인
   - 원격 브랜치 푸시 상태 점검
   - Uncommitted 변경사항 확인

2. **변경사항 분석**
   - 수정된 파일 목록 및 통계
   - 추가/삭제된 줄 수 계산
   - 변경 유형 분류 (feature/fix/docs/test)

3. **PR 요구사항 검증**
   - 브랜치명 규칙 준수 확인
   - 커밋 메시지 품질 검사
   - 필수 파일 변경 여부 확인

### 자동 PR 내용 생성
1. **제목 생성 규칙**
   ```
   브랜치 유형별 제목 패턴:
   feat/user-auth     → "✨ feat: 사용자 인증 기능 추가"
   fix/login-bug      → "🐛 fix: 로그인 버그 수정"
   docs/readme        → "📝 docs: README 문서 업데이트"
   ```

2. **설명 자동 생성**
   - 커밋 메시지 요약
   - 주요 변경사항 하이라이트
   - 영향도 분석

3. **체크리스트 생성**
   - 코드 리뷰 체크리스트
   - 테스트 관련 항목
   - 문서 업데이트 항목

### PR 메타데이터 설정
1. **라벨**
   - `gh label list`로 확인한 라벨 중 변경 내용에 맞는 것만 지정
   - 맞는 라벨이 없으면 생략

2. **리뷰어**
   - 사용자가 지정할 때만 추가

3. **연결 항목**
   - 관련 Issue 연결

### 안전 규칙
- push와 PR 생성은 실행 전에 확인
- push는 `git push -u origin <현재 브랜치>` 형식만 사용 (`HEAD:main` 금지)
- 강제 push(`--force`, `--force-with-lease`) 금지
- 병합, 닫기, 브랜치 정리, 일괄 업데이트는 대상 목록을 먼저 보여 주고 사용자 확인 후 실행

## PR 템플릿

### 기본 PR 템플릿
```markdown
## 📋 변경사항 요약

[자동 생성된 변경사항 요약]

## 🎯 목적 및 배경

[브랜치명과 커밋 메시지 기반 목적 설명]

## 🔧 주요 변경내용

- [변경사항 1]
- [변경사항 2]
- [변경사항 3]

## ✅ 체크리스트

### 코드 품질
- [ ] 코드가 프로젝트의 스타일 가이드를 따름
- [ ] Self-review 완료
- [ ] 적절한 주석 추가
- [ ] 불필요한 console.log/debug 코드 제거

### 검증 (실제로 실행해 통과한 항목만 체크)
- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm run build`

### 문서화
- [ ] 코드 변경에 따른 문서 업데이트
- [ ] README.md 업데이트 (필요시)
- [ ] API 문서 업데이트 (필요시)

## 🧪 테스트 방법

[테스트 시나리오 및 확인 방법]

## 📸 스크린샷 (UI 변경 시)

[필요시 Before/After 스크린샷]

## 🔗 관련 이슈

Closes #[issue-number]

## 📝 추가 노트

[리뷰어가 알아야 할 추가 정보]
```

### 특화된 템플릿

#### Feature PR 템플릿
- 기능 명세 및 요구사항
- 사용자 시나리오
- 성능 영향도 분석

#### Bugfix PR 템플릿
- 버그 재현 방법
- 근본 원인 분석
- 수정 방법 설명
- 회귀 방지 계획

#### Documentation PR 템플릿
- 문서 변경 범위
- 독자 대상
- 검토 포인트

## 대화형 PR 생성

### PR 생성 마법사
```
🚀 Pull Request 생성 마법사

1. 📊 변경사항 분석 중...
   ✅ 파일 15개 변경됨 (+234, -67)
   ✅ 브랜치: feat/user-authentication
   ✅ 기반 브랜치: main

2. 🏷️  PR 유형 자동 감지
   → ✨ Feature: 새로운 기능 추가

3. 📝 PR 제목 제안
   → "✨ feat: 사용자 인증 시스템 구현"

4. 🏷️  라벨 제안
   → 저장소에 있는 라벨 중에서 선택

PR을 생성하시겠습니까? (y/N)
```

### 고급 옵션 설정
```
⚙️ 고급 설정

📋 템플릿 선택:
  1. 기본 템플릿
  2. 기능 개발 템플릿
  3. 버그 수정 템플릿
  4. 문서 업데이트 템플릿

🎯 대상 브랜치: main ▼
👥 리뷰어: (지정 시)
🏷️  라벨: (저장소 라벨) ▼
📌 마일스톤: v2.1.0 ▼

⭐ 추가 옵션:
  [ ] Draft PR로 생성
  [ ] Auto-merge 활성화
  [ ] 브랜치 자동 삭제 설정
```

## 고급 기능

### PR 상태 관리
```
/git:pr --status          # PR 상태 확인
/git:pr --to-draft        # Draft로 전환 (gh pr ready --undo)
/git:pr --ready           # Ready for review로 전환 (gh pr ready)
/git:pr --merge           # PR 병합 (확인 후 실행)
/git:pr --close           # PR 닫기 (확인 후 실행)
```

### 배치 작업 (대상 목록 확인 후 실행)
```
/git:pr --sync-all        # 모든 PR 상태 동기화
/git:pr --cleanup         # 병합된 PR의 브랜치 정리
/git:pr --update-all      # 모든 PR을 최신 베이스로 업데이트
```

### 조회
```
/git:pr --conflicts       # 충돌 발생 PR 목록
/git:pr --reviews         # 리뷰 대기 중인 PR 목록
```

## 보안 및 권한

- 브랜치 보호 규칙 준수
- 리뷰 승인 요구사항 확인
- 변경 내용에 시크릿 정보가 없는지 확인

## 사용 예시

### 기본 PR 생성
```
/git:pr
# 대화형으로 PR 생성

/git:pr "사용자 인증 기능 구현"
# 제목 지정하여 PR 생성
```

### 특수 옵션 사용
```
/git:pr --draft --reviewer="@team-lead"
# Draft PR로 생성하고 특정 리뷰어 지정

/git:pr --template=bugfix --label="urgent"
# 버그 수정 템플릿 사용하고 urgent 라벨 추가
```

## 문제 해결

### 자주 발생하는 문제

0. **GitHub CLI 미설치** (`gh: command not found`)
   - push하기 전에 멈추고 설치 안내

1. **GitHub CLI 인증 오류**
   - `gh auth login` 실행 안내
   - 토큰 권한 확인

2. **브랜치 푸시 오류**
   - 원격 브랜치 생성
   - 권한 문제 해결

3. **PR 생성 실패**
   - 중복 PR 확인
   - 베이스 브랜치 확인

### 복구 방법
- 실패한 PR 재생성
- 메타데이터 수동 수정
- 템플릿 재적용

이 커맨드는 GitHub Pull Request 생성의 모든 과정을 자동화하면서도 팀의 워크플로우에 맞게 커스터마이징할 수 있습니다.