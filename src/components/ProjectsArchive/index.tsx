import { cn } from '@/utilities/ui'
import React from 'react'
import type { Project } from '@/payload-types'
import { Media } from '@/components/Media'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export type ProjectCard = Pick<Project, 'id' | 'title' | 'slug' | 'meta' | 'featured'>
type Props = {
  projects: ProjectCard[]
}

export const ProjectCard = ({ project }: { project: ProjectCard }) => {
  const { slug, meta, title } = project || {}
  const { description, image: metaImage } = meta || {}

  return (
    <Link
      href={`/projects/${slug}`}
      className="group relative flex aspect-6/7 h-full w-full rounded-lg overflow-hidden border border-border border-dashed hover:border-solid hover:cursor-pointer transition-all ease-out duration-300"
    >
      <ArrowUpRight className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 stroke-border transition-all ease-out duration-300 -translate-y-5 group-hover:translate-y-0" />
      <div className="absolute aspect-3/4 w-full h-full inset-0 z-0 opacity-0 transition-all duration-300 ease-out group-hover:opacity-7 dark:group-hover:opacity-15 ">
        <SvgLines />
      </div>

      <div className="relative z-1 flex h-full w-full flex-col items-center justify-center gap-6 p-4 text-base transition-all duration-300 ease-out group-hover:gap-2  group-hover:-translate-y-15">
        <h3 className="w-full font-display text-3xl lg:text-4xl font-bold uppercase">{title}</h3>
        <p className="text-sm">{description}</p>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-2 aspect-square translate-y-full overflow-hidden transition-transform duration-300 ease-out group-hover:translate-y-1/3">
        {!metaImage && (
          <div className="flex h-full items-center justify-center bg-background dark:text-(--text-inverse)">
            No image
          </div>
        )}
        {metaImage && typeof metaImage !== 'string' && (
          <Media
            resource={metaImage}
            fill
            size="33vw"
            imgClassName="object-cover transition-transform duration-500 ease-in-out group-hover:scale-103 -rotate-4 group-hover:rotate-5 drop-shadow-lg drop-shadow-black/50 dark:drop-shadow-black/70 dark:drop-shadow-xl"
          />
        )}
      </div>
    </Link>
  )
}

export const ProjectsArchive: React.FC<Props> = (props: Props) => {
  const { projects } = props

  return (
    <div className={cn('container')}>
      <div>
        <ul className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-12 gap-y-4 gap-x-4">
          {projects?.map((result, index) => {
            if (typeof result === 'object' && result !== null) {
              return (
                <li className="col-span-4" key={index}>
                  <ProjectCard project={result} />
                </li>
              )
            }

            return null
          })}
        </ul>
      </div>
    </div>
  )
}

function SvgLines() {
  return (
    <svg
      id="Layer_1"
      xmlns="http://www.w3.org/2000/svg"
      version="1.1"
      viewBox="0 0 2000 2000"
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full fill-(--text-base)"
    >
      <polygon points="0 732.6 0 742.5 1257.5 2000 1267.4 2000 0 732.6" />
      <polygon points="0 760.9 0 770.8 1229.2 2000 1239.1 2000 0 760.9" />
      <polygon points="0 704.4 0 714.3 1285.7 2000 1295.6 2000 0 704.4" />
      <polygon points="0 619.7 0 629.6 1370.4 2000 1380.3 2000 0 619.7" />
      <polygon points="0 676.1 0 686 1314 2000 1323.9 2000 0 676.1" />
      <polygon points="0 789.1 0 799 1201 2000 1210.9 2000 0 789.1" />
      <polygon points="0 591.4 0 601.3 1398.7 2000 1408.6 2000 0 591.4" />
      <polygon points="0 647.9 0 657.8 1342.2 2000 1352.1 2000 0 647.9" />
      <polygon points="0 902 0 911.9 1088.1 2000 1098 2000 0 902" />
      <polygon points="0 817.3 0 827.2 1172.8 2000 1182.7 2000 0 817.3" />
      <polygon points="0 930.3 0 940.2 1059.8 2000 1069.7 2000 0 930.3" />
      <polygon points="0 958.5 0 968.4 1031.6 2000 1041.5 2000 0 958.5" />
      <polygon points="0 1015 0 1024.9 975.1 2000 985 2000 0 1015" />
      <polygon points="0 986.8 0 996.7 1003.3 2000 1013.2 2000 0 986.8" />
      <polygon points="0 563.2 0 573.1 1426.9 2000 1436.8 2000 0 563.2" />
      <polygon points="0 845.6 0 855.5 1144.5 2000 1154.4 2000 0 845.6" />
      <polygon points="0 873.8 0 883.7 1116.3 2000 1126.2 2000 0 873.8" />
      <polygon points="0 309 0 318.9 1681.1 2000 1691 2000 0 309" />
      <polygon points="0 196.1 0 206 1794 2000 1803.9 2000 0 196.1" />
      <polygon points="0 535 0 544.9 1455.1 2000 1465 2000 0 535" />
      <polygon points="0 224.3 0 234.2 1765.8 2000 1775.7 2000 0 224.3" />
      <polygon points="0 252.6 0 262.5 1737.5 2000 1747.4 2000 0 252.6" />
      <polygon points="0 167.9 0 177.8 1822.2 2000 1832.1 2000 0 167.9" />
      <polygon points="0 54.9 0 64.8 1935.2 2000 1945.1 2000 0 54.9" />
      <polygon points="0 139.6 0 149.5 1850.5 2000 1860.4 2000 0 139.6" />
      <polygon points="0 111.4 0 121.3 1878.7 2000 1888.6 2000 0 111.4" />
      <polygon points="0 1043.2 0 1053.1 946.9 2000 956.8 2000 0 1043.2" />
      <polygon points="0 422 0 431.9 1568.1 2000 1578 2000 0 422" />
      <polygon points="0 280.8 0 290.7 1709.3 2000 1719.2 2000 0 280.8" />
      <polygon points="0 478.5 0 488.4 1511.6 2000 1521.5 2000 0 478.5" />
      <polygon points="0 506.7 0 516.6 1483.4 2000 1493.3 2000 0 506.7" />
      <polygon points="0 450.2 0 460.1 1539.9 2000 1549.8 2000 0 450.2" />
      <polygon points="0 337.3 0 347.2 1652.8 2000 1662.7 2000 0 337.3" />
      <polygon points="0 393.8 0 403.7 1596.3 2000 1606.2 2000 0 393.8" />
      <polygon points="0 365.5 0 375.4 1624.6 2000 1634.5 2000 0 365.5" />
      <polygon points="0 83.1 0 93 1907 2000 1916.9 2000 0 83.1" />
      <polygon points="0 1720.9 0 1730.8 269.2 2000 279.1 2000 0 1720.9" />
      <polygon points="0 1749.2 0 1759.1 240.9 2000 250.8 2000 0 1749.2" />
      <polygon points="0 1805.7 0 1815.6 184.4 2000 194.3 2000 0 1805.7" />
      <polygon points="0 1777.4 0 1787.3 212.7 2000 222.6 2000 0 1777.4" />
      <polygon points="0 1692.7 0 1702.6 297.4 2000 307.3 2000 0 1692.7" />
      <polygon points="0 1608 0 1617.9 382.1 2000 392 2000 0 1608" />
      <polygon points="0 1636.2 0 1646.1 353.9 2000 363.8 2000 0 1636.2" />
      <polygon points="0 1664.5 0 1674.4 325.6 2000 335.5 2000 0 1664.5" />
      <polygon points="0 1975.1 0 1985 15 2000 24.9 2000 0 1975.1" />
      <polygon points="1.6 0 0 0 0 8.3 1991.7 2000 2000 2000 2000 1998.4 1.6 0" />
      <polygon points="0 1833.9 0 1843.8 156.2 2000 166.1 2000 0 1833.9" />
      <polygon points="2000 3.4 2000 0 1996.6 0 2000 3.4" />
      <polygon points="0 1946.8 0 1956.7 43.3 2000 53.2 2000 0 1946.8" />
      <polygon points="0 1071.5 0 1081.4 918.6 2000 928.5 2000 0 1071.5" />
      <polygon points="0 1862.1 0 1872 128 2000 137.9 2000 0 1862.1" />
      <polygon points="0 1890.4 0 1900.3 99.7 2000 109.6 2000 0 1890.4" />
      <polygon points="0 1918.6 0 1928.5 71.5 2000 81.4 2000 0 1918.6" />
      <polygon points="0 1579.8 0 1589.7 410.3 2000 420.2 2000 0 1579.8" />
      <polygon points="0 1240.9 0 1250.8 749.2 2000 759.1 2000 0 1240.9" />
      <polygon points="0 1184.4 0 1194.3 805.7 2000 815.6 2000 0 1184.4" />
      <polygon points="0 1212.7 0 1222.6 777.4 2000 787.3 2000 0 1212.7" />
      <polygon points="0 1551.5 0 1561.4 438.6 2000 448.5 2000 0 1551.5" />
      <polygon points="0 1156.2 0 1166.1 833.9 2000 843.8 2000 0 1156.2" />
      <polygon points="0 1099.7 0 1109.6 890.4 2000 900.3 2000 0 1099.7" />
      <polygon points="0 1297.4 0 1307.3 692.7 2000 702.6 2000 0 1297.4" />
      <polygon points="0 1127.9 0 1137.8 862.2 2000 872.1 2000 0 1127.9" />
      <polygon points="0 1269.1 0 1279 721 2000 730.9 2000 0 1269.1" />
      <polygon points="0 1466.8 0 1476.7 523.3 2000 533.2 2000 0 1466.8" />
      <polygon points="0 1495 0 1504.9 495.1 2000 505 2000 0 1495" />
      <polygon points="0 1438.6 0 1448.5 551.5 2000 561.4 2000 0 1438.6" />
      <polygon points="0 1523.3 0 1533.2 466.8 2000 476.7 2000 0 1523.3" />
      <polygon points="0 1325.6 0 1335.5 664.5 2000 674.4 2000 0 1325.6" />
      <polygon points="0 1410.3 0 1420.2 579.8 2000 589.7 2000 0 1410.3" />
      <polygon points="0 1353.9 0 1363.8 636.2 2000 646.1 2000 0 1353.9" />
      <polygon points="0 1382.1 0 1392 608 2000 617.9 2000 0 1382.1" />
      <polygon points="142.8 0 132.9 0 2000 1867.1 2000 1857.2 142.8 0" />
      <polygon points="1328.7 0 1318.9 0 2000 681.1 2000 671.3 1328.7 0" />
      <polygon points="1498.2 0 1488.3 0 2000 511.7 2000 501.8 1498.2 0" />
      <polygon points="1357 0 1347.1 0 2000 652.9 2000 643 1357 0" />
      <polygon points="1272.3 0 1262.4 0 2000 737.6 2000 727.7 1272.3 0" />
      <polygon points="1300.5 0 1290.6 0 2000 709.4 2000 699.5 1300.5 0" />
      <polygon points="1469.9 0 1460 0 2000 540 2000 530.1 1469.9 0" />
      <polygon points="0 26.7 0 36.6 1963.4 2000 1973.3 2000 0 26.7" />
      <polygon points="1413.5 0 1403.6 0 2000 596.4 2000 586.5 1413.5 0" />
      <polygon points="1385.2 0 1375.3 0 2000 624.7 2000 614.8 1385.2 0" />
      <polygon points="1131.1 0 1121.2 0 2000 878.8 2000 868.9 1131.1 0" />
      <polygon points="1074.6 0 1064.7 0 2000 935.3 2000 925.4 1074.6 0" />
      <polygon points="1102.8 0 1092.9 0 2000 907.1 2000 897.2 1102.8 0" />
      <polygon points="1046.4 0 1036.5 0 2000 963.5 2000 953.6 1046.4 0" />
      <polygon points="1187.6 0 1177.7 0 2000 822.3 2000 812.4 1187.6 0" />
      <polygon points="1215.8 0 1205.9 0 2000 794.1 2000 784.2 1215.8 0" />
      <polygon points="1244 0 1234.1 0 2000 765.9 2000 756 1244 0" />
      <polygon points="1159.3 0 1149.4 0 2000 850.6 2000 840.7 1159.3 0" />
      <polygon points="1950 0 1940.1 0 2000 59.9 2000 50 1950 0" />
      <polygon points="1865.3 0 1855.4 0 2000 144.6 2000 134.7 1865.3 0" />
      <polygon points="1837 0 1827.1 0 2000 172.9 2000 163 1837 0" />
      <polygon points="1893.5 0 1883.6 0 2000 116.4 2000 106.5 1893.5 0" />
      <polygon points="1808.8 0 1798.9 0 2000 201.1 2000 191.2 1808.8 0" />
      <polygon points="1526.4 0 1516.5 0 2000 483.5 2000 473.6 1526.4 0" />
      <polygon points="1978.2 0 1968.3 0 2000 31.7 2000 21.8 1978.2 0" />
      <polygon points="1780.6 0 1770.7 0 2000 229.3 2000 219.4 1780.6 0" />
      <polygon points="1018.1 0 1008.2 0 2000 991.8 2000 981.9 1018.1 0" />
      <polygon points="1921.7 0 1911.8 0 2000 88.2 2000 78.3 1921.7 0" />
      <polygon points="1639.4 0 1629.5 0 2000 370.5 2000 360.6 1639.4 0" />
      <polygon points="1582.9 0 1573 0 2000 427 2000 417.1 1582.9 0" />
      <polygon points="1611.1 0 1601.2 0 2000 398.8 2000 388.9 1611.1 0" />
      <polygon points="1752.3 0 1742.4 0 2000 257.6 2000 247.7 1752.3 0" />
      <polygon points="1554.7 0 1544.8 0 2000 455.2 2000 445.3 1554.7 0" />
      <polygon points="1667.6 0 1657.7 0 2000 342.3 2000 332.4 1667.6 0" />
      <polygon points="1724.1 0 1714.2 0 2000 285.8 2000 275.9 1724.1 0" />
      <polygon points="1695.8 0 1685.9 0 2000 314.1 2000 304.2 1695.8 0" />
      <polygon points="1441.7 0 1431.8 0 2000 568.2 2000 558.3 1441.7 0" />
      <polygon points="368.7 0 358.8 0 2000 1641.2 2000 1631.3 368.7 0" />
      <polygon points="340.4 0 330.5 0 2000 1669.5 2000 1659.6 340.4 0" />
      <polygon points="396.9 0 387 0 2000 1613 2000 1603.1 396.9 0" />
      <polygon points="312.2 0 302.3 0 2000 1697.7 2000 1687.8 312.2 0" />
      <polygon points="283.9 0 274 0 2000 1726 2000 1716.1 283.9 0" />
      <polygon points="425.1 0 415.2 0 2000 1584.8 2000 1574.9 425.1 0" />
      <polygon points="481.6 0 471.7 0 2000 1528.3 2000 1518.4 481.6 0" />
      <polygon points="453.4 0 443.5 0 2000 1556.5 2000 1546.6 453.4 0" />
      <polygon points="114.5 0 104.6 0 2000 1895.4 2000 1885.5 114.5 0" />
      <polygon points="86.3 0 76.4 0 2000 1923.6 2000 1913.7 86.3 0" />
      <polygon points="255.7 0 245.8 0 2000 1754.2 2000 1744.3 255.7 0" />
      <polygon points="989.9 0 980 0 2000 1020 2000 1010.1 989.9 0" />
      <polygon points="509.9 0 500 0 2000 1500 2000 1490.1 509.9 0" />
      <polygon points="58 0 48.1 0 2000 1951.9 2000 1942 58 0" />
      <polygon points="227.5 0 217.6 0 2000 1782.4 2000 1772.5 227.5 0" />
      <polygon points="171 0 161.1 0 2000 1838.9 2000 1829 171 0" />
      <polygon points="199.2 0 189.3 0 2000 1810.7 2000 1800.8 199.2 0" />
      <polygon points="29.8 0 19.9 0 2000 1980.1 2000 1970.2 29.8 0" />
      <polygon points="848.7 0 838.8 0 2000 1161.2 2000 1151.3 848.7 0" />
      <polygon points="820.5 0 810.6 0 2000 1189.4 2000 1179.5 820.5 0" />
      <polygon points="792.2 0 782.3 0 2000 1217.7 2000 1207.8 792.2 0" />
      <polygon points="876.9 0 867 0 2000 1133 2000 1123.1 876.9 0" />
      <polygon points="933.4 0 923.5 0 2000 1076.5 2000 1066.6 933.4 0" />
      <polygon points="961.7 0 951.8 0 2000 1048.2 2000 1038.3 961.7 0" />
      <polygon points="764 0 754.1 0 2000 1245.9 2000 1236 764 0" />
      <polygon points="905.2 0 895.3 0 2000 1104.7 2000 1094.8 905.2 0" />
      <polygon points="651 0 641.1 0 2000 1358.9 2000 1349 651 0" />
      <polygon points="735.8 0 725.9 0 2000 1274.1 2000 1264.2 735.8 0" />
      <polygon points="566.3 0 556.4 0 2000 1443.6 2000 1433.7 566.3 0" />
      <polygon points="622.8 0 612.9 0 2000 1387.1 2000 1377.2 622.8 0" />
      <polygon points="594.6 0 584.7 0 2000 1415.3 2000 1405.4 594.6 0" />
      <polygon points="538.1 0 528.2 0 2000 1471.8 2000 1461.9 538.1 0" />
      <polygon points="707.5 0 697.6 0 2000 1302.4 2000 1292.5 707.5 0" />
      <polygon points="679.3 0 669.4 0 2000 1330.6 2000 1320.7 679.3 0" />
    </svg>
  )
}
