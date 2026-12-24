import type { Metadata } from "next"
import { Activity, CreditCard, ShoppingCart, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export const metadata: Metadata = {
  title: "대시보드",
}

// 아래 값은 모두 예시 데이터입니다. 실제 데이터 조회로 바꿔 주세요.
const stats = [
  { title: "총 매출", value: "₩12,450,000", note: "지난달 대비 +12%", icon: CreditCard },
  { title: "신규 사용자", value: "320", note: "지난달 대비 +8%", icon: Users },
  { title: "주문 수", value: "184", note: "지난달 대비 -3%", icon: ShoppingCart },
  { title: "활성 세션", value: "57", note: "최근 1시간 기준", icon: Activity },
]

const orders = [
  { id: "ORD-1004", customer: "김민준", status: "완료", amount: "₩89,000" },
  { id: "ORD-1003", customer: "이서연", status: "처리 중", amount: "₩142,000" },
  { id: "ORD-1002", customer: "박지후", status: "완료", amount: "₩36,500" },
  { id: "ORD-1001", customer: "최하은", status: "취소", amount: "₩58,000" },
] as const

const statusVariant = {
  완료: "default",
  "처리 중": "secondary",
  취소: "destructive",
} as const

export default function DashboardPage() {
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-semibold">개요</h1>
        <Badge variant="outline">예시 데이터</Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ title, value, note, icon: Icon }) => (
          <Card key={title}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardDescription>{title}</CardDescription>
              <Icon className="size-4 text-muted-foreground" aria-hidden />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold tabular-nums">{value}</p>
              <p className="text-xs text-muted-foreground">{note}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>최근 주문</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>주문 번호</TableHead>
                <TableHead>고객</TableHead>
                <TableHead>상태</TableHead>
                <TableHead className="text-right">금액</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[order.status]}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {order.amount}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
