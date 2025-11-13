import './App.scss'
import React, { useState } from 'react'
import Chart from './Chart'

type DataItem = {
	indicator: string
	thisDayOfWeek: number
	week: number[]
	inner?: boolean
}

const data: DataItem[] = [
 {
		indicator: 'Выручка, руб',
		thisDayOfWeek: 4805121,
		week: [420000, 460000, 470000, 480000, 490000, 480521, 500521]
	},
	{
		indicator: 'Наличные',
		thisDayOfWeek: 300000,
		week: [280000, 290000, 295000, 300000, 300000, 300000, 300000],
		inner: true
	},
	{
		indicator: 'Безналичный расчет',
		thisDayOfWeek: 100000,
		week: [90000, 95000, 100000, 100000, 100000, 100000, 100000],
		inner: true,
	},
	{
		indicator: 'Кредитные карты',
		thisDayOfWeek: 100521,
		week: [95000, 98000, 100000, 100500, 100520, 100521, 100521],
		inner: true,
	},
	{
		indicator: 'Средний чек, руб',
		thisDayOfWeek: 900,
		week: [800, 850, 880, 900, 1000, 900, 1300]
	},
	{
		indicator: 'Средний гость, руб',
		thisDayOfWeek: 800,
		week: [700, 750, 800, 800, 900, 800, 1200]
	},
 {
		indicator: 'Удаления из чека (после оплаты), руб',
		thisDayOfWeek: 900,
		week: [1200, 1150, 1100, 1050, 1000, 1100, 1000]
	},
	{
		indicator: 'Удаления из чека (до оплаты), руб',
		thisDayOfWeek: 900,
		week: [1400, 1350, 1300, 1300, 1300, 1300, 1300]
	},
	{
		indicator: 'Количество чеков',
		thisDayOfWeek: 34,
		week: [30, 32, 34, 35, 35, 36, 34]
	},
	{
		indicator: 'Количество гостей',
		thisDayOfWeek: 32,
		week: [30, 32, 34, 35, 35, 36, 34]
	}
]

function App() {
  const [openRowIndex, setOpenRowIndex] = useState<number | null>(null)

  const toggleRow = (index: number) => {
    setOpenRowIndex(openRowIndex === index ? null : index)
  }

	return (
		<>
			<table className="Table">
				<thead>
					<tr className="Table__row">
						<th className="Table__cell">Показатель</th>
						<th className="Table__cell">Текущий день </th>
						<th className="Table__cell">Вчера</th>
						<th className="Table__cell">Этот день недели</th>
					</tr>
				</thead>

				<tbody>
					{data.map((item, index) => {
						const currentDayValue = item.week.at(-1) as number
						const yesterdayValue = item.week.at(-2) as number

						const differencePercent = calcDifference(currentDayValue, yesterdayValue)

						const yesterdayCellClass = getStatusClass( currentDayValue, yesterdayValue )
						const thisDayOfWeekCellClass = getStatusClass( currentDayValue, item.thisDayOfWeek )

						const badgeClass = getStatusClass(currentDayValue, yesterdayValue, 'text')

						return (
							<React.Fragment key={index}>
								<tr
									className={`Table__row ${openRowIndex === index ? 'is-selected' : ''}`}
									onClick={() => toggleRow(index)}
								>
									<th className={`Table__cell ${item.inner ? '-inner' : ''}`}>
										{item.indicator}
									</th>
									<td className="Table__cell bg-info">
										{currentDayValue.toLocaleString()}
									</td>
									<td className={`Table__cell ${yesterdayCellClass}`}>
										<span>{yesterdayValue.toLocaleString()}</span>
										<span className={`Badge ${badgeClass}`}>
											{differencePercent}%
										</span>
									</td>
									<td className={`Table__cell ${thisDayOfWeekCellClass}`}>
										{item.thisDayOfWeek.toLocaleString()}
									</td>
								</tr>

								{openRowIndex === index && (
									<tr className="Table__row -chart">
										<td className="Table__cell" colSpan={4}>
											<Chart data={item.week} />
										</td>
									</tr>
								)}
							</React.Fragment>
						)
					})}
				</tbody>
			</table>
		</>
	)
}

export default App

function calcDifference(current: number, previous: number) {
	return Math.round(((current - previous) / previous) * 100)
}

function getStatusClass(
	current:number,
	previous:number,
	type: 'bg' | 'text' = 'bg'
):string {
	const isHigher = current > previous
	const isLower = current < previous

	if (isHigher) return type + '-success'
	if (isLower) return type + '-danger'
	return ''
}
