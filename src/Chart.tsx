import { useMemo, useCallback } from 'react'
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts'

type ChartProps = {
 data: number[]
}

const Chart = ({ data }: ChartProps) => {

  const chartData = useMemo(() => {
    return data.map((value, index) => {
      return {
        date: getFormattedDate(index),
        value: value
      }
    })
  }, [data])

	const formatTooltip = useCallback((value: number, name: string) => {
		if (name === 'value') return [value.toLocaleString(), null]
		return [value, name]
	}, [])

	return (
		<LineChart style={{ width: '100%', aspectRatio: 2.5, maxWidth: 800 }} responsive data={chartData}>
			<CartesianGrid  strokeDasharray="3 3" />
			<Line dataKey="value" strokeWidth={2} stroke="var(--color-success)" />
			<Tooltip animationEasing='linear' animationDuration={50} formatter={formatTooltip} />
			<XAxis dataKey="date" />
			<YAxis />
		</LineChart>
	)
}
export default Chart

function getFormattedDate(index: number) {
	const date = new Date()
	date.setDate(date.getDate() - (6 - index))

	const formatted = date.toLocaleDateString('ru-RU', {
		day: '2-digit',
		month: '2-digit',
		year: '2-digit',
	})

	return formatted
}
