import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card"

const stats = [
  { label: "Total Resumes", value: "0" },
  { label: "Analyses", value: "0" },
  { label: "Status", value: "Active" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">
          Welcome to TailorCV
        </h2>
        <p className="text-sm text-muted-foreground">
          Your AI-powered resume workspace is ready to grow.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-border/70">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold text-foreground">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
