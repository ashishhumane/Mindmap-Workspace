interface MindMapPreviewProps {
  title: string;
  color: string;
  lightColor: string;
}

export default function MindMapPreview({
  title,
  color,
  lightColor,
}: MindMapPreviewProps) {
  const nodes = [
    { x: 75, y: 38 },
    { x: 75, y: 90 },
    { x: 105, y: 143 },
    { x: 285, y: 38 },
    { x: 285, y: 90 },
    { x: 255, y: 143 },
  ];

  const displayTitle = title.length > 20 ? title.slice(0, 18) + "…" : title;

  return (
    <div
      className="h-[180px] w-full overflow-hidden rounded-xl"
      style={{
        backgroundColor: `${lightColor}55`,
      }}
    >
      <svg
        viewBox="0 0 360 180"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Connecting branches */}
        {nodes.map((node, index) => (
          <line
            key={`line-${index}`}
            x1="180"
            y1="90"
            x2={node.x}
            y2={node.y}
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.9"
          />
        ))}

        {/* Outer concept nodes */}
        {nodes.map((node, index) => (
          <g key={`node-${index}`}>
            <rect
              x={node.x - 29}
              y={node.y - 10}
              width="58"
              height="20"
              rx="6"
              fill={lightColor}
              stroke={color}
              strokeWidth="1.5"
            />

            {/* Small concept label lines */}
            <line
              x1={node.x - 17}
              y1={node.y}
              x2={node.x + 17}
              y2={node.y}
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.75"
            />
          </g>
        ))}

        {/* Central topic node */}
        <rect
          x="125"
          y="65"
          width="110"
          height="50"
          rx="22"
          fill={lightColor}
          stroke={color}
          strokeWidth="2"
        />

        {/* Central topic text */}
        <text
          x="180"
          y="85"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#172554"
        >
          {displayTitle.length > 14
            ? displayTitle.slice(0, 13) + "…"
            : displayTitle}
        </text>

        {displayTitle.length > 14 && (
          <text
            x="180"
            y="100"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#172554"
          >
            {displayTitle.slice(13)}
          </text>
        )}
      </svg>
    </div>
  );
}
