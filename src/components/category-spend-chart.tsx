'use client';

import * as React from 'react';
import { Pie, PieChart, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import type { ShoppingItem } from '@/types';
import { CATEGORIES } from '@/lib/constants';

interface CategorySpendChartProps {
  items: ShoppingItem[];
}

const chartConfig = {
  amount: {
    label: 'Amount',
  },
  ...CATEGORIES.reduce((acc, category) => {
    acc[category as keyof typeof acc] = { label: category };
    return acc;
  }, {} as any),
};

export function CategorySpendChart({ items }: CategorySpendChartProps) {
  const chartData = React.useMemo(() => {
    const categoryTotals = CATEGORIES.reduce((acc, category) => {
      acc[category] = 0;
      return acc;
    }, {} as Record<string, number>);

    items.forEach(item => {
      if (item.completed && item.price && item.price > 0) {
        // Ensure category exists before adding
        if (categoryTotals.hasOwnProperty(item.category)) {
          categoryTotals[item.category] += item.price;
        }
      }
    });

    const data = CATEGORIES.map((category, index) => ({
      name: category,
      amount: categoryTotals[category] || 0,
      fill: `hsl(var(--chart-${(index % 5) + 1}))`,
    })).filter(d => d.amount > 0);

    return data;
  }, [items]);

  const totalSpend = React.useMemo(() => {
      return chartData.reduce((acc, curr) => acc + curr.amount, 0);
  }, [chartData]);

  if (chartData.length === 0) {
    return (
        <div className="flex h-48 w-full flex-col items-center justify-center text-center">
            <p className="text-sm font-medium text-muted-foreground">No hay productos completados con precio.</p>
            <p className="text-xs text-muted-foreground">Completa productos para ver el gráfico.</p>
        </div>
    );
  }

  return (
    <ChartContainer config={chartConfig} className="mx-auto aspect-square min-h-[300px]">
      <PieChart>
        <Tooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel indicator="dot" formatter={(value, name) => `${name}: $${Number(value).toFixed(2)}`} />}
        />
        <Pie
          data={chartData}
          dataKey="amount"
          nameKey="name"
          innerRadius={60}
          strokeWidth={5}
        />
        <ChartLegend
            content={<ChartLegendContent 
                nameKey="name" 
                className="text-sm"
                formatter={(value, entry) => {
                    const item = chartData.find(d => d.name === value);
                    const percentage = totalSpend > 0 && item ? (item.amount / totalSpend) * 100 : 0;
                    return (
                        <div className="flex justify-between w-full">
                           <span className="font-medium">{value} ({percentage.toFixed(1)}%)</span>
                           <span className="text-muted-foreground">${item?.amount.toFixed(2)}</span>
                        </div>
                    )
                }}
            />}
            verticalAlign="bottom"
            wrapperStyle={{paddingBottom: '2rem'}}
        />
      </PieChart>
    </ChartContainer>
  );
}
