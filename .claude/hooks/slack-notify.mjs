// Claude Code 훅: 권한 요청과 작업 완료를 슬랙 Incoming Webhook으로 알립니다.
// SLACK_WEBHOOK_URL이 없으면 아무것도 하지 않습니다.
import { basename } from "node:path"
import { text } from "node:stream/consumers"

const url = process.env.SLACK_WEBHOOK_URL

// 슬랙에서 링크나 멘션으로 해석되는 문자를 바꿉니다.
const escape = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

// 명령어 원문과 파일 내용에는 비밀 값이 있을 수 있어 보내지 않습니다.
function describe({ tool_name: tool, tool_input: input = {} }) {
  if (tool === "AskUserQuestion") return "질문에 답변이 필요합니다"
  if (tool === "ExitPlanMode") return "계획 승인이 필요합니다"
  const detail =
    input.description ?? (input.file_path ? basename(input.file_path) : "")
  return detail ? `${tool}: ${detail}` : String(tool)
}

function buildMessage(event) {
  const project = basename(process.env.CLAUDE_PROJECT_DIR ?? event.cwd ?? "")

  if (event.hook_event_name === "PermissionRequest") {
    return `🔐 *권한 요청* [${escape(project)}]\n${escape(describe(event))}`
  }
  if (event.hook_event_name === "Stop") {
    const running = event.background_tasks?.length ?? 0
    const note = running ? `\n백그라운드 작업 ${running}개가 남아 있습니다` : ""
    return `✅ *작업 완료* [${escape(project)}]${note}`
  }
  return null
}

if (url) {
  try {
    const message = buildMessage(JSON.parse(await text(process.stdin)))
    if (message) {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: message }),
        signal: AbortSignal.timeout(10_000),
      })
      if (!response.ok) console.error(`슬랙 알림 실패: HTTP ${response.status}`)
    }
  } catch (error) {
    // 오류 메시지에 웹훅 URL이 섞일 수 있어 종류만 남깁니다.
    console.error(`슬랙 알림 실패: ${error.name}`)
  }
}
