export type Point = [x: number, y: number]

type Leg = { from: Point, to: Point, direction: Point, length: number }

const toLegs = (points: Point[]): Leg[] => points.slice(1).map((to, index) => {
  const from = points[index]!
  const length = Math.abs(to[0] - from[0]) + Math.abs(to[1] - from[1])
  return { from, to, length, direction: [(to[0] - from[0]) / length, (to[1] - from[1]) / length] }
})

// SVG path along horizontal and vertical legs with rounded elbows. `offset`
// shifts it sideways (positive: to the right of travel), which keeps highlight
// and shade parallel to the pipe through every bend.
export const pipePath = (points: Point[], radius: number, offset = 0) => {
  const legs = toLegs(points)
  const shift = (point: Point, ...directions: Point[]): Point => [
    point[0] + directions.reduce((sum, [, dy]) => sum - dy * offset, 0),
    point[1] + directions.reduce((sum, [dx]) => sum + dx * offset, 0)
  ]

  const start = shift(points[0]!, legs[0]!.direction)
  let path = `M${start[0]} ${start[1]}`

  legs.forEach((leg, index) => {
    const next = legs[index + 1]
    if (!next) {
      const end = shift(leg.to, leg.direction)
      path += `L${end[0]} ${end[1]}`
      return
    }
    const clockwise = leg.direction[0] * next.direction[1] - leg.direction[1] * next.direction[0] > 0
    const r = clockwise ? radius - offset : radius + offset
    const corner = shift(leg.to, leg.direction, next.direction)
    path += `L${corner[0] - leg.direction[0] * r} ${corner[1] - leg.direction[1] * r}`
    path += `A${r} ${r} 0 0 ${clockwise ? 1 : 0} ${corner[0] + next.direction[0] * r} ${corner[1] + next.direction[1] * r}`
  })

  return path
}

const legIndexOf = (legs: Leg[], [x, y]: Point) => legs.findIndex(({ from, to }) =>
  x >= Math.min(from[0], to[0]) && x <= Math.max(from[0], to[0])
  && y >= Math.min(from[1], to[1]) && y <= Math.max(from[1], to[1]))

// The rest of the route after a point on it.
export const routeAfter = (points: Point[], point: Point): Point[] =>
  [point, ...points.slice(legIndexOf(toLegs(points), point) + 1)]

// How far along the rounded route a point sits, from 0 to 1.
export const shareOfRoute = (points: Point[], point: Point, radius: number) => {
  const legs = toLegs(points)
  const cutPerElbow = 2 * radius - (Math.PI * radius) / 2
  const total = legs.reduce((sum, leg) => sum + leg.length, 0) - (legs.length - 1) * cutPerElbow
  const index = legIndexOf(legs, point)
  const before = legs.slice(0, index).reduce((sum, leg) => sum + leg.length, 0) - index * cutPerElbow
  const { from } = legs[index]!
  return (before + Math.abs(point[0] - from[0]) + Math.abs(point[1] - from[1])) / total
}

export const isVerticalAt = (points: Point[], point: Point) => {
  const legs = toLegs(points)
  return legs[legIndexOf(legs, point)]!.direction[0] === 0
}
