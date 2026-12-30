import "./gn-loader.css";

/**
 * GN loading screen. The same component ships on GN Academy, Club, Labs, Media and Ventures; only WORD differs.
 * The artwork comes from the GN master logo (public/brand/gn-club.svg), like the tab icon and the link preview.
 * The GN Club header and cover show the original logo instead. Motion and timing live in gn-loader.css. No client JavaScript.
 *
 * Mount it once in the root layout, outside {children}: client-side navigation then never replays it.
 */
const WORD = "M1460.4 1271.9Q1448.7 1271.9 1438.7 1266.5Q1428.7 1261.1 1421.4 1251.4Q1414 1241.7 1409.9 1228.5Q1405.8 1215.3 1405.8 1199.5Q1405.8 1183.7 1409.9 1170.5Q1414 1157.3 1421.4 1147.6Q1428.8 1137.9 1438.8 1132.5Q1448.7 1127.1 1460.5 1127.1Q1473.6 1127.1 1484.3 1133.5Q1494.9 1139.9 1502 1151.9L1487 1171.1Q1476.7 1154.7 1461.7 1154.7Q1452.2 1154.7 1444.9 1160.4Q1437.6 1166.1 1433.5 1176.2Q1429.4 1186.3 1429.4 1199.5Q1429.4 1212.7 1433.5 1222.8Q1437.6 1232.9 1444.9 1238.6Q1452.2 1244.3 1461.7 1244.3Q1476.7 1244.3 1487 1227.7L1502 1246.9Q1494.9 1259.1 1484.3 1265.5Q1473.6 1271.9 1460.4 1271.9M1594.3 1269.5L1520.4 1269.5L1520.4 1129.5L1543.7 1129.5L1543.7 1243.1L1594.3 1243.1L1594.3 1269.5M1654.9 1271.9Q1633.4 1271.9 1621.3 1255.3Q1609.2 1238.7 1609.2 1207.9L1609.2 1129.5L1632.5 1129.5L1632.5 1206.7Q1632.5 1226.7 1638.4 1235.5Q1644.4 1244.3 1655 1244.3Q1665.7 1244.3 1671.6 1235.5Q1677.5 1226.7 1677.5 1206.7L1677.5 1129.5L1700.5 1129.5L1700.5 1207.9Q1700.5 1238.7 1688.4 1255.3Q1676.3 1271.9 1654.9 1271.9M1779.7 1269.5L1727.6 1269.5L1727.6 1129.5L1776.8 1129.5Q1795.8 1129.5 1805.4 1139.5Q1815 1149.5 1815 1165.9Q1815 1176.5 1811.4 1184.3Q1807.9 1192.1 1801.7 1196.7Q1810.1 1200.5 1815 1209.3Q1820 1218.1 1820 1231.3Q1820 1249.3 1809.8 1259.4Q1799.6 1269.5 1779.7 1269.5M1750.7 1210.5L1750.7 1245.1L1778 1245.1Q1787 1245.1 1791.8 1241Q1796.5 1236.9 1796.5 1227.9Q1796.5 1210.5 1778 1210.5L1750.7 1210.5M1750.7 1153.9L1750.7 1186.9L1773.9 1186.9Q1791.5 1186.9 1791.5 1170.3Q1791.5 1153.9 1773.9 1153.9";
const LETTERS = "M205.2 589.4C205.2 801.1 371.4 974.3 584.2 974.3C715.2 974.3 791.4 928.1 880 837.1L880 919.6C880 988.8 871.6 1060.3 832.2 1119.5C778.7 1200 680.4 1230.9 587.7 1230.9C466.4 1230.9 375.9 1181.5 288.7 1102.3L232.3 1182.1C337.9 1277.8 442.5 1329 588 1329C679.3 1329 774.1 1308.3 848 1252.5C933.6 1187.9 981 1073 981 967L981 204L880 204L880 351.9C795.1 255.8 713.1 202.4 580 202.4C364.3 202.4 205.2 377.8 205.2 589.4ZM306.5 588.2C306.5 743.4 432.6 878.5 590 878.5C747.9 878.5 882.8 751 882.8 591.8C882.8 430.3 745.2 301.6 586.3 301.6C427.4 301.6 306.5 431.6 306.5 588.2ZM1043.8 204L1147.4 204L1147.4 355.6C1164 334.8 1180.8 312.7 1201.6 293.8C1264.5 236.5 1351.3 207.2 1435.6 207.2C1626 207.2 1776 352.7 1776 545.1L1776 1021L1673.7 1021L1673.7 560C1673.7 419.7 1568.3 305.8 1426.5 305.8C1271.2 305.8 1147.4 430 1147.4 585.5L1147.4 1021L1043.8 1021Z";
const FRAME = { x: 127.2, y: 127.2, width: 1771.4, height: 1282.6, rx: 90.2 } as const;
const STOPS = [[0, "#05BEE6"], [0.18, "#39E4E5"], [0.32, "#64E8BE"], [0.44, "#8BEA9A"], [0.56, "#AEEA79"], [0.68, "#CCEA5B"], [0.82, "#E6DC3E"], [1, "#FCD323"]] as const;

export function GnLoader() {
  const frame = (
    <rect {...FRAME} fill="none" stroke="url(#gn-loader-ink)" strokeWidth={62} pathLength={1} />
  );
  return (
    <div className="gn-loader" aria-hidden="true">
      <div className="gn-loader__logo">
        <svg className="gn-loader__glow gn-loader__glow--wide" viewBox="0 0 2025 1533">{frame}</svg>
        <svg className="gn-loader__glow" viewBox="0 0 2025 1533">{frame}</svg>
        <svg className="gn-loader__frame" viewBox="0 0 2025 1533">
          <defs>
            <linearGradient id="gn-loader-ink" gradientUnits="userSpaceOnUse" x1="96.2" y1="0" x2="1929.6" y2="0">
              {STOPS.map(([offset, color]) => <stop key={offset} offset={offset} stopColor={color} />)}
            </linearGradient>
          </defs>
          {frame}
        </svg>
        <svg className="gn-loader__letters" viewBox="0 0 2025 1533"><path fill="#CAF14A" fillRule="evenodd" d={LETTERS} /></svg>
        <svg className="gn-loader__word" viewBox="0 0 2025 1533"><path fill="#CAF14A" d={WORD} /></svg>
      </div>
    </div>
  );
}
