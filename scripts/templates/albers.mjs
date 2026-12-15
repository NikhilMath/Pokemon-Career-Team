// The Albers USA projection us-atlas draws its maps in (d3's geoAlbersUsa
// at scale 1300, centered in 975x610), without the packages: the lower 48
// on one conic equal-area projection, with Alaska and Hawaii on their own,
// moved under the Southwest. albersUsa(longitude, latitude) gives [x, y] in
// that 975x610 map. Used to pin real places on a state's outline.

const RAD = Math.PI / 180;
const K = 1300, TX = 487.5, TY = 305;

// A conic equal-area projection: `rotate` is the longitude turned to the
// middle, `center` the spot (after rotating) that lands on (tx, ty).
const conic = ({ parallels: [p0, p1], rotate, center: [cl, cp], k, tx, ty }) => {
  const s0 = Math.sin(p0 * RAD);
  const n = (s0 + Math.sin(p1 * RAD)) / 2;
  const c = 1 + s0 * (2 * n - s0);
  const r0 = Math.sqrt(c) / n;
  const raw = (lon, lat) => {
    const r = Math.sqrt(c - 2 * n * Math.sin(lat * RAD)) / n;
    const a = lon * RAD * n;
    return [r * Math.sin(a), r0 - r * Math.cos(a)];
  };
  const [cx, cy] = raw(cl, cp);
  return (lon, lat) => {
    let l = lon + rotate;
    if (l > 180) l -= 360;
    if (l < -180) l += 360;
    const [x, y] = raw(l, lat);
    return [tx + k * (x - cx), ty - k * (y - cy)];
  };
};

const lower48 = conic({ parallels: [29.5, 45.5], rotate: 96, center: [-0.6, 38.7], k: K, tx: TX, ty: TY });
const alaska = conic({ parallels: [55, 65], rotate: 154, center: [-2, 58.5], k: K * 0.35, tx: TX - 0.307 * K, ty: TY + 0.201 * K });
const hawaii = conic({ parallels: [8, 18], rotate: 157, center: [-3, 19.9], k: K, tx: TX - 0.205 * K, ty: TY + 0.212 * K });

export const albersUsa = (lon, lat, state) => (state === 'Alaska' ? alaska : state === 'Hawaii' ? hawaii : lower48)(lon, lat);
