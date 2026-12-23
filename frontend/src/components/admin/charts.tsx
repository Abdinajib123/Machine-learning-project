"use client"

import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis, YAxis } from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const ink = "#1a3a66"

const trendConfig = {
  predictions: { label: "Predictions", color: ink },
} satisfies ChartConfig

export function TrendChart({
  title,
  description,
  data,
}: {
  title: string
  description: string
  data: { month: string; predictions: number }[]
}) {
  return (
    <Card className="h-full rounded-2xl shadow-none">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={trendConfig} className="aspect-auto h-52 w-full">
          <LineChart data={data} margin={{ left: 4, right: 8, top: 12, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="oklch(0.92 0.01 250)" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis allowDecimals={false} width={28} tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              type="monotone"
              dataKey="predictions"
              stroke="var(--color-predictions)"
              strokeWidth={2.5}
              dot={{ r: 4, fill: "var(--color-predictions)", strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

const sliceColors = ["#1a3a66", "#2f5f9e", "#5b87c4", "#8eb0dc", "#b9cce8", "#d6e6ff", "#0d2244"]

export function ShareChart({
  title,
  description,
  data,
}: {
  title: string
  description: string
  data: { name: string; value: number }[]
}) {
  const config = Object.fromEntries(
    data.map((item) => [item.name, { label: item.name }]),
  ) satisfies ChartConfig

  const palette = data.length <= 3 ? ["#8eb4e8", "#3d6cb5", "#1a3a66"] : sliceColors

  return (
    <Card className="h-full rounded-2xl shadow-none">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="mx-auto aspect-auto h-52 w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={84} strokeWidth={3} stroke="var(--card)">
              {data.map((item, index) => (
                <Cell key={item.name} fill={palette[index % palette.length]} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

const barConfig = {
  value: { label: "Share", color: ink },
} satisfies ChartConfig

export function CategoryBars({
  title,
  description,
  data,
}: {
  title: string
  description: string
  data: { name: string; value: number }[]
}) {
  return (
    <Card className="relative z-0 rounded-2xl shadow-none">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={barConfig} className="aspect-auto h-56 w-full min-h-56">
          <BarChart data={data} margin={{ left: 4, right: 8, top: 8 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="name" tickLine={false} axisLine={false} interval={0} />
            <YAxis allowDecimals={false} width={28} tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="value" fill="var(--color-value)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
