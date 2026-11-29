import { Pie, PieChart, Sector, Tooltip, Text } from 'recharts';

// Cores do gráfico
const COLORS = [
    '#C084A6', // Feminino
    '#527A9E', // Masculino
    '#A58BBD', // Casal
    '#D6A66B', // Gestante
    '#668C7A', // Profissional
];


// Formato personalizado das fatias
const renderShape = (props) => {
    const { index, isActive } = props;

    const fill = COLORS[index % COLORS.length];

    if (!isActive) {
        return <Sector {...props} fill={fill} />;
    }

    const {
        cx,
        cy,
        midAngle,
        innerRadius,
        outerRadius,
        startAngle,
        endAngle,
        payload,
        percent,
        value,
    } = props;

    const RADIAN = Math.PI / 180;

    const sin = Math.sin(-RADIAN * (midAngle ?? 1));
    const cos = Math.cos(-RADIAN * (midAngle ?? 1));

    const sx = (cx ?? 0) + ((outerRadius ?? 0) + 10) * cos;
    const sy = (cy ?? 0) + ((outerRadius ?? 0) + 10) * sin;

    const mx = (cx ?? 0) + ((outerRadius ?? 0) + 30) * cos;
    const my = (cy ?? 0) + ((outerRadius ?? 0) + 30) * sin;

    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;

    const textAnchor = cos >= 0 ? 'start' : 'end';

    return (
        <g>
            <text
                x={cx}
                y={cy}
                dy={8}
                textAnchor="middle"
                fill={fill}
            >
                {payload.name}
            </text>

            <Sector
                {...props}
                fill={fill}
            />

            <Sector
                cx={cx}
                cy={cy}
                startAngle={startAngle}
                endAngle={endAngle}
                innerRadius={(outerRadius ?? 0) + 6}
                outerRadius={(outerRadius ?? 0) + 10}
                fill={fill}
            />

            <path
                d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`}
                stroke={fill}
                fill="none"
            />

            <circle cx={ex} cy={ey} r={2} fill={fill} />

            <Text
                x={ex + (cos >= 0 ? 1 : -1) * 12}
                y={ey}
                textAnchor={textAnchor}
                fill={fill}
            >
                {`QTD ${value}`}
            </Text>

            <Text
                x={ex + (cos >= 0 ? 1 : -1) * 12}
                y={ey}
                dy={18}
                textAnchor={textAnchor}
            >
                {`(${((percent ?? 1) * 100).toFixed(2)}%)`}
            </Text>
        </g>
    );
};


const emptyComponent = () => null;

const chartStyle = {
    width: '50%',
    minWidth:"250px",
    maxWidth: '500px',
    maxHeight: '30vh',
    aspectRatio: 1,
};

const margin = {
    top: 35,
    right: 35,
    bottom: 35,
    left: 35,
};

export default function CustomActiveShapePieChart({
    isAnimationActive = true,
    defaultIndex,
    data
}) {
    return (
        <PieChart
            style={chartStyle}
            responsive
            margin={margin}
        >
            <Pie
                shape={renderShape}
                data={data}
                cx="50%"
                cy="50%"
                innerRadius="60%"
                outerRadius="80%"
                dataKey="value"
                isAnimationActive={isAnimationActive}
            />

            <Tooltip
                content={emptyComponent}
                defaultIndex={defaultIndex}
            />

        </PieChart>
    );
}
