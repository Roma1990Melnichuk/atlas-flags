const $ = (id) => document.getElementById(id);
const paths = {
  plus: "M12 5v14M5 12h14",
  prev: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  undo: "M9 5L3 11l6 6M3 11h11a6 6 0 016 6v2",
  redo: "M15 5l6 6-6 6M21 11H10a6 6 0 00-6 6v2",
  random:
    "M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q3 0 5-4M14 9q2-3 4-3h3m-3-3 3 3-3 3",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  trash: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
  pen: "M4 16L16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4",
  check: "M4 12l5 5L20 6",
  copy: "M9 9h12v12H9zM5 15H3V3h12v2",
};
function icon(k) {
  return (
    '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[k] +
    '"/></svg>'
  );
}
function button(parent, title, html, fn, id) {
  const b = document.createElement("button");
  b.type = "button";
  b.title = title;
  b.setAttribute("aria-label", title);
  b.innerHTML = html;
  b.onclick = fn;
  if (id) b.id = id;
  $(parent).append(b);
  return b;
}
function repeat(n, f) {
  return Array.from({ length: n }, (_, i) => f(i)).join("");
}
function star(n, r = 21) {
  return (
    '<polygon points="' +
    repeat(n * 2, (i) => {
      let a = (i * Math.PI) / n,
        s = i % 2 ? r : 48;
      return s * Math.sin(a) + "," + -s * Math.cos(a) + " ";
    }) +
    '"/>'
  );
}
const motifs = [
  ["Звезда", star(5)],
  [
    "Солнце",
    star(16, 31) +
      '<circle r="26" fill="none" stroke="white" stroke-width="3"/>',
  ],
  ["Месяц", '<path d="M23 -39A45 45 0 1 0 23 39A40 40 0 0 1 23 -39"/>'],
  ["Ромб", '<path d="M0 -47L37 0 0 47 -37 0Z"/>'],
  ["Крест", '<path d="M-14 -44H14V-14H44V14H14V44H-14V14H-44V-14H-14Z"/>'],
  ["Круг", '<circle r="40"/>'],
  [
    "Горы",
    '<path fill-rule="evenodd" d="M-50 34L-10 -38 11 -1 23 -20 51 34ZM-26 3L-10 -24 6 3 -5 -3 -12 4 -18 -3Z"/>',
  ],
  [
    "Ель",
    '<path d="M0 -49L-28 -10H-16L-36 11H-20L-42 33H-7V46H7V33H42L20 11H36L16 -10H28Z"/>',
  ],
  [
    "Волны",
    '<path stroke="currentColor" stroke-width="10" fill="none" d="' +
      repeat(
        3,
        (i) => "M-46 " + (i * 22 - 22) + "q12 -13 23 0t23 0 23 0 23 0",
      ) +
      '"/>',
  ],
  [
    "Корона",
    '<path d="M-46 -28L-20 -6 0 -39 20 -6 46 -28 35 20H-35ZM-35 26H35V36H-35Z"/>',
  ],
  [
    "Компас",
    star(4, 13) +
      star(8, 10).replace("<polygon", '<polygon transform="scale(.6)"'),
  ],
  [
    "Сердце",
    '<path d="M0 43L-39 4C-62 -25 -19 -56 0 -25C19 -56 62 -25 39 4Z"/>',
  ],
];
const path = (d, c = "currentColor") =>
  '<path fill="' + c + '" d="' + d + '"/>';
const mirror = (s) => s + '<g transform="scale(-1 1)">' + s + "</g>";
const dot = (x, y, r, c = "currentColor") =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
const petals = (n, d, c) =>
  repeat(
    n,
    (i) =>
      '<g transform="rotate(' + (360 * i) / n + ')">' + path(d, c) + "</g>",
  );
const light = "ACCENT",
  ink = "#172339";
const eyes = mirror(dot(16, 3, 4, ink)),
  nose = path("M-8 21Q0 17 8 21L0 30Z", ink);
const face = path("M-34 2Q0 7 0 29Q0 7 34 2L0 39Z", light) + eyes + nose;
const antler = mirror(
  path(
    "M8 -8L16 -23 13 -46 21 -30 32 -36 32 -50 38 -38 48 -44 40 -31 26 -24 17 -8Z",
  ),
);
const muzzle =
  path("M-20 27Q-20 13 0 13T20 27Q18 41 0 41T-20 27", light) + nose;
motifs.push(
  [
    "Лиса",
    path("M-43 -44L-12 -22H12L43 -44 34 -5 47 7 0 44 -47 7 -34 -5Z") +
      mirror(path("M21 -18L36 -32 30 -9Z", light)) +
      face,
    "#ec612d",
  ],
  [
    "Медведь",
    mirror(dot(28, -24, 16) + dot(28, -24, 9, light)) +
      path("M-38 10Q-38 -34 0 -34T38 10Q38 41 0 41T-38 10") +
      muzzle +
      eyes,
    "#975537",
  ],
  [
    "Олень",
    antler +
      mirror(path("M8 -6Q34 -19 44 -12Q37 4 14 4Z")) +
      path("M-24 0Q0 -32 24 0L10 38 0 45 -10 38Z") +
      mirror(dot(13, 7, 3, ink)) +
      path("M-8 30H8L0 40Z", ink),
    "#ac6032",
  ],
  [
    "Тигр",
    mirror(dot(29, -26, 13)) +
      path("M-39 6Q-39 -37 0 -37T39 6L20 37 0 44 -20 37Z") +
      mirror(
        path(
          "M39 -6L22 -1 39 5ZM36 11L20 14 30 20ZM22 -32L12 -11 10 -36Z",
          ink,
        ),
      ) +
      path("M-6 -37H6L0 -12Z", ink) +
      muzzle +
      eyes,
    "#f49319",
  ],
  [
    "Сова",
    path("M-44 -39L0 -23 44 -39 38 16 0 45 -38 16Z") +
      mirror(
        dot(18, 0, 17, light) +
          dot(18, 0, 12, "#fdb526") +
          dot(18, 0, 8, ink) +
          dot(15, -3, 3, light),
      ) +
      path("M-7 16H7L0 29Z", "#ffa624"),
    "#624aa6",
  ],
  [
    "Бык",
    mirror(
      path("M12 -18Q39 -11 47 -42Q55 -5 23 0Z") +
        path("M18 0L47 -8 35 6 16 10Z"),
    ) +
      path("M-26 -13Q0 -29 26 -13L18 37H-18Z") +
      dot(0, 29, 17, light) +
      mirror(dot(7, 28, 3, ink)) +
      eyes,
    "#a33140",
  ],
  [
    "Лев",
    star(12, 40) +
      dot(0, 0, 32, light) +
      mirror(dot(21, -16, 10, light)) +
      path("M-25 -9L-9 -4 0 13 9 -4 25 -9 12 23 0 30 -12 23Z") +
      eyes +
      path("M-7 12H7L0 20Z", ink),
    "#bf5116",
    "#ffce46",
  ],
  [
    "Заяц",
    mirror(
      path("M4 -7Q3 -56 21 -48Q33 -44 16 -6Z") +
        path("M10 -12Q13 -42 19 -41L14 -11Z", light),
    ) +
      dot(0, 15, 29) +
      mirror(dot(12, 11, 4, ink)) +
      nose,
    "#9983d0",
  ],
  [
    "Кот",
    path("M-38 -40L-12 -22H12L38 -40 37 12Q33 40 0 40T-37 12Z") +
      mirror(
        path(
          "M7 6Q14 -6 27 2Q21 14 7 6ZM12 20L47 13 47 17ZM12 25L47 27 46 31Z",
          light,
        ) + dot(17, 4, 3, ink),
      ) +
      path("M-6 15H6L0 22Z", light),
    "#26395e",
    "#f6d357",
  ],
  [
    "Орёл",
    path(
      "M-48 38L-30 10Q-22 -42 17 -34L44 -18 25 0 4 40 -8 29 -21 44 -23 31Z",
    ) +
      path("M-5 -9L31 -13Q52 -11 44 14Q37 4 12 8Z", "#ffb419") +
      path("M-13 -26L26 -18 0 -12Z", light) +
      dot(6, -18, 4, ink),
    "#315192",
  ],
  [
    "Панда",
    mirror(dot(29, -26, 15)) +
      dot(0, 4, 38) +
      dot(0, 4, 34, light) +
      mirror(dot(17, 4, 11) + dot(15, 2, 4, light)) +
      nose,
    "#18253b",
  ],
  [
    "Дракон",
    path(
      "M-48 -42L-8 -29 -16 -46 20 -22 27 -3 48 7 44 24 9 18 31 34 -2 31 -32 46 -20 16 -47 24 -29 -2 -47 -10 -23 -15Z",
    ) +
      path("M-16 -19L14 -10 5 0ZM15 18L23 19 18 27Z", light) +
      dot(35, 10, 3, ink),
    "#058678",
    "#ffe36b",
  ],
  [
    "Клён",
    path(
      "M0 -48L9 -30 19 -36 15 -9 28 -21 32 -14 47 -17 42 0 48 5 22 22 26 31 3 28 3 46H-3V28L-26 31 -22 22 -48 5 -42 0 -47 -17 -32 -14 -28 -21 -15 -9 -19 -36 -9 -30Z",
    ),
    "#df4337",
  ],
  [
    "Лотос",
    mirror(
      path("M0 33Q-41 35 -49 1Q-16 0 0 33M0 30Q-39 2 -30 -25Q-3 -10 0 30"),
    ) +
      path("M0 28Q-33 -5 0 -45Q33 -5 0 28Z", light) +
      path("M0 22Q-24 -6 0 -37Q24 -6 0 22Z"),
    "#dc4582",
  ],
  [
    "Подсолнух",
    petals(14, "M0 0Q-16 -30 0 -49Q16 -30 0 0") +
      dot(0, 0, 23, light) +
      dot(0, 0, 14),
    "#ffb300",
    "#67371e",
  ],
  [
    "Клевер",
    petals(4, "M0 2C-43 -25 -18 -52 0 -36C18 -52 43 -25 0 2") +
      dot(0, 0, 6, light),
    "#0c9d57",
  ],
  [
    "Колос",
    path("M-3 -20H3V48H-3Z") +
      repeat(
        3,
        (i) =>
          '<g transform="translate(0 ' +
          (i * 18 - 6) +
          ')">' +
          mirror(path("M0 5Q-25 3 -25 -21Q-1 -16 0 5")) +
          "</g>",
      ) +
      path("M0 -12Q-19 -30 0 -49Q19 -30 0 -12"),
    "#d59315",
  ],
  [
    "Лист",
    path("M-36 37Q-57 -27 39 -44Q49 42 -27 39L-40 49 -46 43Z") +
      path("M-34 36L29 -32 -3 8 20 8 -8 13Z", light),
    "#148360",
  ],
  [
    "Тюльпан",
    path("M-31 -40L-13 -25 0 -46 13 -25 31 -40Q36 9 0 9T-31 -40"),
    "#e5446b",
  ],
  [
    "Пальма",
    path("M-12 46Q4 5 0 -20Q15 6 4 46Z") +
      mirror(
        path(
          "M0 -15Q20 -34 47 -4Q22 -11 3 -11Q36 -9 32 19Q20 0 0 -11Q7 -36 36 -39Q23 -52 0 -28Z",
        ),
      ),
    "#127963",
  ],
  [
    "Цветок",
    petals(5, "M0 0C-51 -23 -9 -57 0 -39C9 -57 51 -23 0 0") +
      dot(0, 0, 12, light),
    "#9555c7",
    "#ffda4e",
  ],
  [
    "Дуб",
    path("M-7 20H7L15 45H-15Z") +
      dot(0, -17, 27) +
      mirror(dot(22, 0, 23)) +
      path("M-3 27L-4 9 -22 -8 -4 2 0 -22 4 2 22 -8 4 9 3 27Z", light),
    "#186740",
  ],
  [
    "Кактус",
    path(
      "M-10 45V16Q-41 16 -41 -8V-20A8 8 0 0 1 -25 -20V-6Q-25 1 -10 1V-36A10 10 0 0 1 10 -36V15Q25 15 25 7V-7A8 8 0 0 1 41 -7V8Q41 30 10 30V45Z",
    ),
    "#198b71",
  ],
  [
    "Венок",
    mirror(
      path("M9 46Q-43 27 -30 -18Q-32 25 12 41Z") +
        repeat(
          5,
          (i) =>
            '<g transform="rotate(' +
            (-56 + i * 24) +
            ')">' +
            path(
              "M-32 4Q-48 2 -45 -18Q-31 -9 -32 4M-31 6Q-31 -9 -18 -13Q-18 2 -31 6",
            ) +
            "</g>",
        ),
    ),
    "#b88119",
  ],
);

motifs[30][1] += path(
  "M-3 9H3V35Q9 15 35 12Q34 42 0 46Q-34 42 -35 12Q-9 15 -3 35Z",
  light,
);
motifs[30][3] = "#21835c";
const fixedColor = /#(?:[a-f0-9]{6})|white/g;
function art(e) {
  return motifs[e.type][1]
    .replace(fixedColor, (c) => e["tint" + c] || c)
    .replaceAll(light, e.accent || motifs[e.type][3] || "#fff3d4");
}

const shapes = [
  "M0 0H600V400H0Z",
  "M100 0H500V400H100Z",
  "M0 0H600L468 200 600 400H0Z",
  "M0 0L600 200 0 400Z",
  "M0 0H440L600 200 440 400H0Z",
];
const palette = [
  "#244FC2",
  "#FFF9EA",
  "#EB503C",
  "#F7B627",
  "#137C68",
  "#182F58",
  "#78CAEF",
  "#8549B7",
  "#FFFFFF",
  "#191E32",
];
function item(type, color, x = 300, y = 200, size = 180) {
  return { type, color, x, y, size };
}
function design(colors, items = [], direction = 0, shape = 0) {
  return {
    colors: [...colors, ...palette.filter((c) => !colors.includes(c))].slice(
      0,
      4,
    ),
    count: colors.length,
    shape,
    direction,
    items,
  };
}
const initial = () => ({
  ...design(
    ["#254EC5", "#FFFAED", "#EF503A", "#128461"],
    [item(16, "#202C60", 300, 200, 228)],
  ),
  count: 3,
});
const examples = [
  [
    "Вердания",
    "Лиора",
    design(
      ["#087764", "#FFF7E6", "#087764"],
      [item(27, "#087764", 300, 200, 133)],
    ),
  ],
  [
    "Аурелия",
    "Солис",
    design(["#172F60", "#172F60"], [item(1, "#FFCA48", 300, 200, 254)]),
  ],
  [
    "Кораллия",
    "Риф",
    design(
      ["#EF624E", "#FFF7EB", "#EF624E"],
      [item(12, "#EF624E", 300, 200, 193)],
      1,
    ),
  ],
  [
    "Нордвик",
    "Фьорд",
    design(
      ["#66BFEB", "#FFFFFF", "#1949A2"],
      [item(14, "#1949A2", 300, 199, 180)],
    ),
  ],
  [
    "Лунария",
    "Селена",
    design(
      ["#743FB2", "#542C91"],
      [item(2, "#FFFFFF", 300, 200, 224), item(0, "#FFFFFF", 366, 200, 85)],
    ),
  ],
].map(([country, capital, data], i) => ({
  country,
  capital,
  data,
  id: "demo" + i,
}));
let data = initial(),
  editing = null,
  selected = -1,
  past = [],
  future = [],
  countries = [],
  serial = 0,
  timer;
const key = "atlas.flags.v1",
  clone = structuredClone;
// Remove only exact built-in examples from previous versions.
const legacy = clone(examples);
legacy[0].data.items = [item(7, "#087764", 300, 200, 129)];
legacy[2].data.items = [item(5, "#EF624E", 300, 200, 166)];
legacy[3].data.items = [item(6, "#1949A2", 300, 199, 176)];
try {
  let stored = JSON.parse(localStorage.getItem(key)) || [];
  countries = stored.filter(
    (c) =>
      ![...examples, ...legacy].some(
        (example) => JSON.stringify(example) === JSON.stringify(c),
      ),
  );
  if (stored.length !== countries.length) persist();
} catch {}
function toast(t) {
  clearTimeout(timer);
  $("toast").hidden = false;
  $("toast").textContent = t;
  timer = setTimeout(() => ($("toast").hidden = true), 3200);
}
function persist() {
  try {
    localStorage.setItem(key, JSON.stringify(countries));
    return true;
  } catch {
    toast(
      "Память браузера недоступна. Изменения останутся до закрытия страницы.",
    );
    return false;
  }
}
const patterns = [
  "Горизонтальные полосы",
  "Вертикальные полосы",
  "Диагональные полосы",
  "Шеврон",
  "Волны",
  "Лучи из центра",
  "Шахматная клетка",
  "Прямой крест",
  "Скандинавский крест",
  "Косой крест",
  "Треугольники",
  "Ромбы",
];
function movable(k) {
  return [5, 7, 8, 9].includes(k);
}
function center(d) {
  let k = d.direction,
    p = d.params || {};
  let x = p["cx" + k] ?? (k === 8 ? 220 : 300),
    y = p["cy" + k] ?? 200;
  let left = d.shape === 1 ? 100 : 0;
  x = Math.max(left, Math.min(600 - left, x));
  y = Math.max(0, Math.min(400, y));
  if (d.shape === 2) x = Math.min(x, 468 + Math.abs(200 - y) * 0.66);
  if (d.shape === 3) x = Math.min(x, 3 * Math.min(y, 400 - y));
  if (d.shape === 4) x = Math.min(x, 600 - Math.abs(200 - y) * 0.8);
  return [x, y];
}
function bands(d) {
  return d.direction === 4 ? d.params?.bands || d.count * 2 : d.count;
}
function stripeKey(d) {
  return "stripes" + d.direction + "x" + bands(d);
}
function proportions(d) {
  return d.params?.[stripeKey(d)] || Array(bands(d)).fill(1 / bands(d));
}
function stripeControls(box) {
  let data = current();
  let group = document.createElement("div");
  group.id = "proportions";
  box.append(group);
  let head = document.createElement("div");
  head.className = "row";
  head.id = "stripeHead";
  head.innerHTML = "<strong>Ширина полос</strong>";
  group.append(head);
  let key = stripeKey(data),
    n = bands(data);
  button("stripeHead", "Сделать полосы равными", "Поровну", () =>
    change(() => {
      if (data.params) delete data.params[key];
    }),
  );
  let list = document.createElement("div");
  list.className = "stripeList";
  group.append(list);
  let min = 0.02;
  function refresh() {
    proportions(data).forEach((value, i) => {
      let row = list.children[i];
      row.children[1].value = value * 100;
      row.lastChild.textContent = +(value * 100).toFixed(1) + "%";
    });
  }
  for (let i = 0; i < n; i++) {
    let row = document.createElement("label");
    row.innerHTML =
      "<span>Полоса " +
      (i + 1) +
      '</span><input aria-label="Ширина полосы ' +
      (i + 1) +
      '" type="range" min="2" max="' +
      (100 - 2 * (n - 1)) +
      '" step="0.1"><output></output>';
    let slider = row.children[1],
      before = null;
    slider.oninput = () => {
      if (!before) {
        record();
        before = proportions(data);
      }
      let v = +slider.value / 100,
        free = 1 - v - min * (n - 1),
        base = 1 - before[i] - min * (n - 1);
      data.params ??= {};
      data.params[key] = before.map((old, j) =>
        j === i
          ? v
          : min + free * (base > 1e-8 ? (old - min) / base : 1 / (n - 1)),
      );
      refresh();
      paint();
    };
    slider.onchange = () => (before = null);
    list.append(row);
  }
  refresh();
}

function settings(d) {
  const k = d.direction;
  if (k === 4)
    return [
      ["bands", "Полосы", 2, 16, d.count * 2],
      ["waves", "Волны", 1, 10, 2],
      [
        "amplitude",
        "Высота волн",
        0,
        160,
        Math.round(
          1.5 * Math.min(46, 320 / bands(d), 165 / (d.params?.waves || 2)),
        ),
      ],
    ];
  if (k === 5) return [["rays", "Лучи", 4, 64, d.count === 3 ? 18 : 16]];
  if (k === 6 || k === 10)
    return [
      ["cols" + k, "Столбцы", 1, 16, k === 6 ? 6 : 3],
      ["rows" + k, "Ряды", 1, 12, k === 6 ? 4 : 2],
    ];
  if (k >= 7 && k <= 9) return [["width" + k, "Толщина креста", 3, 45, 22]];
  return [];
}
function controls() {
  let data = current();
  let box = $("settings"),
    defs = settings(data),
    k = data.direction;
  box.replaceChildren();
  box.hidden = !defs.length && k > 4;
  let total = document.createElement("b");
  function summary() {
    if (k === 6 || k === 10) {
      let [cols, rows] = defs.map(([key, , , , v]) => data.params?.[key] ?? v);
      total.textContent =
        (k === 6 ? "Клеток — " : "Треугольников — ") +
        cols * rows * (k === 10 ? 4 : 1);
    }
  }
  for (let [key, label, min, max, base] of defs) {
    let row = document.createElement("label");
    row.innerHTML =
      "<span>" +
      label +
      '</span><input type="range" min="' +
      min +
      '" max="' +
      max +
      '" id="' +
      key +
      '" aria-label="' +
      label +
      '"><output></output>';
    let slider = row.children[1],
      moving = false;
    slider.value = data.params?.[key] ?? base;
    function display() {
      row.lastChild.textContent =
        slider.value + (key.startsWith("width") ? "%" : "");
      summary();
    }
    slider.oninput = () => {
      if (!moving) record();
      moving = true;
      data.params ??= {};
      if (k === 4 && key !== "amplitude")
        data.params.amplitude = +$("amplitude").value;
      data.params[key] = +slider.value;
      if (key === "bands") {
        $("proportions").remove();
        stripeControls(box);
      }
      display();
      paint();
    };
    slider.onchange = () => (moving = false);
    display();
    box.append(row);
  }
  if (total.textContent) box.append(total);
  if (k <= 4) stripeControls(box);
}
function layoutKey(d) {
  return d.direction + "-" + d.count;
}
function background(d) {
  const opts = d.params || {},
    n = d.count,
    k = d.direction,
    colors = d.fills?.[layoutKey(d)] || {};
  let parts = [];
  function add(path, index = parts.length) {
    let i = parts.length,
      c =
        colors[i] || (d.cut && index % n === 0 ? "none" : d.colors[index % n]);
    parts.push(
      '<path data-part="' +
        i +
        '" fill="' +
        c +
        '" stroke="' +
        c +
        '" stroke-width="1" stroke-linejoin="round" d="' +
        path +
        '"/>',
    );
  }
  const poly = (points, c) => add("M" + points.join("L") + "Z", c);
  const rect = (x, y, w, h, c) =>
    add("M" + x + " " + y + "h" + w + "v" + h + "h-" + w + "Z", c);
  if (k <= 4) {
    let rows = bands(d),
      widths = proportions(d),
      start = 0;
    for (let i = 0; i < rows; i++) {
      let span = d.shape === 1 ? 400 : 600,
        offset = (600 - span) / 2,
        x = span * start,
        y = 400 * start,
        w = widths[i];
      start += w;
      if (k === 0) rect(0, y, 600, 400 * w);
      if (k === 1) rect(offset + x, 0, span * w, 400);
      if (k === 2)
        poly([
          [offset + 2 * x - span, 400],
          [offset + 2 * x, 0],
          [offset + 2 * x + 2 * span * w, 0],
          [offset + 2 * x - span + 2 * span * w, 400],
        ]);
      if (k === 3) {
        let bottom = y + 400 * w,
          h = Math.min(45, y * 0.94, (400 - y) * 0.94),
          b = Math.min(45, bottom * 0.94, (400 - bottom) * 0.94);
        poly([
          [0, y - h],
          [300, y + h],
          [600, y - h],
          [600, bottom - b],
          [300, bottom + b],
          [0, bottom - b],
        ]);
      }
      if (k === 4) {
        let waves = opts.waves || 2,
          step = 300 / waves,
          amp =
            opts.amplitude == null
              ? Math.min(46, 320 / rows, step * 0.55)
              : opts.amplitude / 1.5;
        let curve = (sign) =>
          repeat(2 * waves, (j) => {
            let a = (j % 2 ? amp : -amp) * sign;
            return (
              "c" +
              [
                (sign * step) / 3,
                a,
                (sign * 2 * step) / 3,
                a,
                sign * step,
                0,
              ].join(" ")
            );
          });
        add(
          (i ? "M0 " + y + curve(1) : "M0 -100H600") +
            (i === rows - 1 ? "V500H0" : "V" + (y + 400 * w) + curve(-1)) +
            "Z",
        );
      }
    }
  } else if (k === 5) {
    const count = opts.rays || (n === 3 ? 18 : 16);
    const [cx, cy] = center(d),
      p = (i) => [
        cx + 1100 * Math.cos((2 * Math.PI * i) / count),
        cy + 1100 * Math.sin((2 * Math.PI * i) / count),
      ];
    for (let i = 0; i < count; i++) poly([[cx, cy], p(i), p(i + 1)]);
  } else if (k === 6) {
    let cols = opts.cols6 || 6,
      rows = opts.rows6 || 4,
      w = 600 / cols,
      h = 400 / rows;
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) rect(x * w, y * h, w, h, x + y);
  } else if (k <= 9) {
    let [cx, cy] = center(d),
      r = (opts["width" + k] || 22) * 2,
      t = (r * 32) / 44;
    const xs = [-100, cx - r, cx + r, 700],
      ys = [-100, cy - r, cy + r, 500];
    function point(i, j) {
      if (k !== 9) return [xs[i], ys[j]];
      let a = [-600, -t, t, 600][i],
        b = [-600, -t, t, 600][j];
      return [cx + 1.5 * (a - b), cy + a + b];
    }
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 3; i++) {
        let color = d.cut
          ? i === 1 && j === 1
            ? n - 1
            : i === 1
              ? 1
              : j === 1 && n === 4
                ? 2
                : j === 1
                  ? 1
                  : 0
          : i === 1 && j === 1
            ? n === 4
              ? 3
              : 1
            : i === 1 || j === 1
              ? 1
              : n > 2 && i !== j
                ? 2
                : 0;
        poly(
          [point(i, j), point(i + 1, j), point(i + 1, j + 1), point(i, j + 1)],
          color,
        );
      }
  } else if (k === 10) {
    let cols = opts.cols10 || 3,
      rows = opts.rows10 || 2,
      w = 600 / cols,
      h = 400 / rows;
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        let x = i * w,
          y = j * h,
          corners = [
            [x, y],
            [x + w, y],
            [x + w, y + h],
            [x, y + h],
          ];
        for (let a = 0; a < 4; a++)
          poly(
            [corners[a], corners[(a + 1) % 4], [x + w / 2, y + h / 2]],
            a + i + j,
          );
      }
  } else {
    for (let j = 0; j <= 4; j++)
      for (let i = j % 2; i <= 6; i += 2) {
        let x = i * 100,
          y = j * 100;
        poly(
          [
            [x, y - 100],
            [x + 100, y],
            [x, y + 100],
            [x - 100, y],
          ],
          j + 2 * Math.floor(i / 2),
        );
      }
  }
  return parts.join("");
}
function frame(e, i) {
  const w = e.w ?? e.size,
    h = e.h ?? e.size;
  return (
    '<g data-item="' +
    i +
    '" transform="translate(' +
    e.x +
    " " +
    e.y +
    ") rotate(" +
    (e.angle || 0) +
    ')"><rect x="' +
    -w / 2 +
    '" y="' +
    -h / 2 +
    '" width="' +
    w +
    '" height="' +
    h +
    '" stroke="#5974ff" fill="none" stroke-dasharray="6 4" stroke-width="2" pointer-events="none"/>' +
    [-1, 1]
      .flatMap((x) =>
        [-1, 1].map(
          (y) =>
            '<circle data-resize="' +
            x +
            "," +
            y +
            '" cx="' +
            (x * w) / 2 +
            '" cy="' +
            (y * h) / 2 +
            '" r="9" stroke="#354fe5" stroke-width="3" fill="white"/>',
        ),
      )
      .join("") +
    "</g>"
  );
}
function svg(d, active = false) {
  let id = "flag" + serial++,
    stripes = stackPaint(d);
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
    (d.shape === 1 ? "100 0 400 400" : "0 0 600 400") +
    '"><defs><clipPath id="' +
    id +
    '"><path d="' +
    shapes[d.shape] +
    '"/></clipPath></defs><g clip-path="url(#' +
    id +
    ')">' +
    stripes +
    d.items
      .map(
        (e, i) =>
          '<g data-item="' +
          i +
          '" transform="translate(' +
          e.x +
          " " +
          e.y +
          ") rotate(" +
          (e.angle || 0) +
          ") scale(" +
          ((e.flip ? -1 : 1) * (e.w ?? e.size)) / 100 +
          " " +
          (e.h ?? e.size) / 100 +
          ')" color="' +
          e.color +
          '" fill="currentColor">' +
          (active ? '<circle r="46" fill="transparent"/>' : "") +
          '<g class="art">' +
          art(e) +
          "</g></g>",
      )
      .join("") +
    "</g>" +
    (active && d.items[selected] ? frame(d.items[selected], selected) : "") +
    "</svg>"
  );
}
function rail() {
  $("total").textContent = countries.length;
  $("rail").replaceChildren();
  countries.forEach((c) => {
    let b = button(
      "rail",
      c.country + " — " + c.capital,
      svg(c.data) + "<div><b></b><span></span></div>",
      () => load(c),
    );
    b.className = "card" + (editing === c.id ? " on" : "");
    b.querySelector("b").textContent = c.country;
    b.querySelector("span").textContent = c.capital;
  });
  $("collection").hidden = !countries.length;
  requestAnimationFrame(nav);
}
function nav() {
  let r = $("rail");
  $("prev").disabled = r.scrollLeft < 2;
  $("next").disabled = r.scrollLeft + r.clientWidth >= r.scrollWidth - 2;
}
for (const [id, title, k] of [
  ["prev", "Предыдущая страна", -1],
  ["next", "Следующая страна", 1],
])
  button(
    "nav",
    title,
    icon(id),
    () =>
      $("rail").scrollBy({
        left: k * ($("rail").firstElementChild.offsetWidth + 14),
        behavior: "smooth",
      }),
    id,
  );
$("rail").onscroll = nav;
window.onresize = nav;
function load(c) {
  brushMode(false);
  editing = c?.id ?? null;
  data = layered(c ? clone(c.data) : initial());
  selected = -1;
  past = [];
  future = [];
  $("country").value = c?.country || "";
  $("capital").value = c?.capital || "";
  $("save").innerHTML = c
    ? icon("check") + "Сохранить изменения"
    : icon("plus") + "Добавить страну";
  $("delete").hidden = !c;
  rail();
  render();
}
$("new").insertAdjacentHTML("afterbegin", icon("plus"));
$("new").onclick = () => {
  load();
  toast("Новый флаг готов к редактированию");
};
$("editor").onsubmit = (e) => {
  e.preventDefault();
  let c = {
    country: $("country").value.trim(),
    capital: $("capital").value.trim(),
    data: clone(data),
    id: editing || String(Date.now()),
  };
  countries = [c, ...countries.filter((x) => x.id !== editing)];
  let msg = editing ? "Изменения сохранены" : "Страна добавлена в коллекцию";
  load(c);
  $("rail").scrollLeft = 0;
  if (persist()) toast(msg);
  window.scrollTo({ top: 0, behavior: "smooth" });
};
$("delete").innerHTML = icon("trash");
$("delete").title = "Удалить страну";
$("delete").onclick = () => {
  if (!confirm("Удалить страну из коллекции?")) return;
  countries = countries.filter((c) => c.id !== editing);
  persist();
  load();
};
function record() {
  past.push(clone(data));
  if (past.length > 80) past.shift();
  future = [];
}
function change(fn) {
  record();
  fn();
  render();
}
function historyStep(src, dest) {
  if (!src.length) return;
  dest.push(data);
  data = src.pop();
  selected = -1;
  render();
}
function tool(id, title, fn) {
  button("tools", title, icon(id), fn, id);
}
tool("undo", "Отменить", () => historyStep(past, future));
tool("redo", "Повторить", () => historyStep(future, past));
$("tools").insertAdjacentHTML("beforeend", '<span class="divider"></span>');
const rand = (n) => Math.floor(Math.random() * n);
tool("random", "Случайный флаг", () =>
  change(() => {
    let p = palette.slice(),
      colors = Array.from(
        { length: rand(3) + 2 },
        () => p.splice(rand(p.length), 1)[0],
      );
    data = layered(
      design(
        colors,
        [item(rand(motifs.length), p[rand(p.length)])],
        rand(patterns.length),
        rand(5),
      ),
    );
    selected = -1;
  }),
);
tool("download", "Скачать флаг в PNG", () => {
  let img = new Image(),
    src = URL.createObjectURL(new Blob([svg(data)], { type: "image/svg+xml" }));
  img.onload = () => {
    let canvas = document.createElement("canvas");
    canvas.width = data.shape === 1 ? 1200 : 1800;
    canvas.height = 1200;
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(src);
    let a = document.createElement("a");
    a.href = canvas.toDataURL();
    a.download = ($("country").value.trim() || "Флаг") + ".png";
    a.click();
  };
  img.src = src;
});
function options(key, labels, draw, offset = 0) {
  labels.forEach((t, i) =>
    button(key, t, draw(i, t), () => {
      let target = key === "shape" ? data : current();
      if (target[key] !== i + offset)
        change(() => {
          target[key] = i + offset;
          selected = -1;
          if (key === "shape") data.items.forEach(bound);
        });
    }),
  );
}
options(
  "shape",
  ["Прямоугольник", "Квадрат", "Ласточкин хвост", "Треугольник", "Вымпел"],
  (i) =>
    '<svg viewBox="-20 -20 640 440"><path d="' +
    shapes[i] +
    '" fill="currentColor" fill-opacity=".09" stroke="currentColor" stroke-width="32" stroke-linejoin="round"/></svg>',
);
options("count", ["Двуколор", "Триколор", "Четыре цвета"], (_, t) => t, 2);
options("direction", patterns, (i) =>
  svg(
    design(
      ["#384460", "#d6ddee", "#8593ad"].slice(0, i === 6 || i === 11 ? 2 : 3),
      [],
      i,
    ),
  ),
);
/*
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const symbols = [
  [
    "Звери и птицы",
    "Птица",
    '<path d="M16 7h.01"/><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"/><path d="m20 7 2 .5-2 .5"/><path d="M10 18v3"/><path d="M14 17.75V21"/><path d="M7 18a6 6 0 0 0 3.84-10.61"/>',
  ],
  [
    "Звери и птицы",
    "Скворечник",
    '<path d="M12 18v4"/><path d="m17 18 1.956-11.468"/><path d="m3 8 7.82-5.615a2 2 0 0 1 2.36 0L21 8"/><path d="M4 18h16"/><path d="M7 18 5.044 6.532"/><circle cx="12" cy="10" r="2"/>',
  ],
  [
    "Звери и птицы",
    "Кошка",
    '<path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z"/><path d="M8 14v.5"/><path d="M16 14v.5"/><path d="M11.25 16.25h1.5L12 17l-.75-.75Z"/>',
  ],
  [
    "Звери и птицы",
    "Собака",
    '<path d="M11.25 16.25h1.5L12 17z"/><path d="M16 14v.5"/><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309"/><path d="M8 14v.5"/><path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"/>',
  ],
  [
    "Звери и птицы",
    "Кролик",
    '<path d="M13 16a3 3 0 0 1 2.24 5"/><path d="M18 12h.01"/><path d="M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3"/><path d="M20 8.54V4a2 2 0 1 0-4 0v3"/><path d="M7.612 12.524a3 3 0 1 0-1.6 4.3"/>',
  ],
  [
    "Звери и птицы",
    "Крыса",
    '<path d="M13 22H4a2 2 0 0 1 0-4h12"/><path d="M13.236 18a3 3 0 0 0-2.2-5"/><path d="M16 9h.01"/><path d="M16.82 3.94a3 3 0 1 1 3.237 4.868l1.815 2.587a1.5 1.5 0 0 1-1.5 2.1l-2.872-.453a3 3 0 0 0-3.5 3"/><path d="M17 4.988a3 3 0 1 0-5.2 2.052A7 7 0 0 0 4 14.015 4 4 0 0 0 8 18"/>',
  ],
  [
    "Звери и птицы",
    "Белка",
    '<path d="M15.236 22a3 3 0 0 0-2.2-5"/><path d="M16 20a3 3 0 0 1 3-3h1a2 2 0 0 0 2-2v-2a4 4 0 0 0-4-4V4"/><path d="M18 13h.01"/><path d="M18 6a4 4 0 0 0-4 4 7 7 0 0 0-7 7c0-5 4-5 4-10.5a4.5 4.5 0 1 0-9 0 2.5 2.5 0 0 0 5 0C7 10 3 11 3 17c0 2.8 2.2 5 5 5h10"/>',
  ],
  [
    "Звери и птицы",
    "Черепаха",
    '<path d="m12 10 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a8 8 0 1 0-16 0v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3l2-4h4Z"/><path d="M4.82 7.9 8 10"/><path d="M15.18 7.9 12 10"/><path d="M16.93 10H20a2 2 0 0 1 0 4H2"/>',
  ],
  [
    "Звери и птицы",
    "Рыба",
    '<path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M18 12v.5"/><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"/><path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"/><path d="M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"/><path d="m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"/>',
  ],
  ["Звери и птицы", "Рыбка", '<path d="M2 16s9-15 20-4C11 23 2 8 2 8"/>'],
  [
    "Звери и птицы",
    "Креветка",
    '<path d="M11 12h.01"/><path d="M13 22c.5-.5 1.12-1 2.5-1-1.38 0-2-.5-2.5-1"/><path d="M14 2a3.28 3.28 0 0 1-3.227 1.798l-6.17-.561A2.387 2.387 0 1 0 4.387 8H15.5a1 1 0 0 1 0 13 1 1 0 0 0 0-5H12a7 7 0 0 1-7-7V8"/><path d="M14 8a8.5 8.5 0 0 1 0 8"/><path d="M16 16c2 0 4.5-4 4-6"/>',
  ],
  [
    "Звери и птицы",
    "Улитка",
    '<path d="M2 13a6 6 0 1 0 12 0 4 4 0 1 0-8 0 2 2 0 0 0 4 0"/><circle cx="10" cy="13" r="8"/><path d="M2 21h12c4.4 0 8-3.6 8-8V7a2 2 0 1 0-4 0v6"/><path d="M18 3 19.1 5.2"/><path d="M22 3 20.9 5.2"/>',
  ],
  [
    "Звери и птицы",
    "Жук",
    '<path d="M12 20v-9"/><path d="M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z"/><path d="M14.12 3.88 16 2"/><path d="M21 21a4 4 0 0 0-3.81-4"/><path d="M21 5a4 4 0 0 1-3.55 3.97"/><path d="M22 13h-4"/><path d="M3 21a4 4 0 0 1 3.81-4"/><path d="M3 5a4 4 0 0 0 3.55 3.97"/><path d="M6 13H2"/><path d="m8 2 1.88 1.88"/><path d="M9 7.13V6a3 3 0 1 1 6 0v1.13"/>',
  ],
  [
    "Звери и птицы",
    "Червяк",
    '<path d="m19 12-1.5 3"/><path d="M19.63 18.81 22 20"/><path d="M6.47 8.23a1.68 1.68 0 0 1 2.44 1.93l-.64 2.08a6.76 6.76 0 0 0 10.16 7.67l.42-.27a1 1 0 1 0-2.73-4.21l-.42.27a1.76 1.76 0 0 1-2.63-1.99l.64-2.08A6.66 6.66 0 0 0 3.94 3.9l-.7.4a1 1 0 1 0 2.55 4.34z"/>',
  ],
  [
    "Звери и птицы",
    "Лапа",
    '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
  ],
  [
    "Звери и птицы",
    "Кость",
    '<path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/>',
  ],
  [
    "Звери и птицы",
    "Перо",
    '<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',
  ],
  [
    "Звери и птицы",
    "Яйцо",
    '<path d="M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12"/>',
  ],
  [
    "Звери и птицы",
    "Ракушка",
    '<path d="M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44"/>',
  ],
  [
    "Звери и птицы",
    "Бумажная птица",
    '<path d="M12 12V4a1 1 0 0 1 1-1h6.297a1 1 0 0 1 .651 1.759l-4.696 4.025"/><path d="m12 21-7.414-7.414A2 2 0 0 1 4 12.172V6.415a1.002 1.002 0 0 1 1.707-.707L20 20.009"/><path d="m12.214 3.381 8.414 14.966a1 1 0 0 1-.167 1.199l-1.168 1.163a1 1 0 0 1-.706.291H6.351a1 1 0 0 1-.625-.219L3.25 18.8a1 1 0 0 1 .631-1.781l4.165.027"/>',
  ],
  [
    "Звери и птицы",
    "Следы",
    '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/>',
  ],
  [
    "Гербы и оружие",
    "Щит",
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  ],
  [
    "Гербы и оружие",
    "Щит с галочкой",
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  ],
  [
    "Гербы и оружие",
    "Разделённый щит",
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 22V2"/>',
  ],
  [
    "Гербы и оружие",
    "Щит с крестом",
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M9 12h6"/><path d="M12 9v6"/>',
  ],
  [
    "Гербы и оружие",
    "Щит с воином",
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M6.376 18.91a6 6 0 0 1 11.249.003"/><circle cx="12" cy="11" r="4"/>',
  ],
  [
    "Гербы и оружие",
    "Защитный знак",
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m4.243 5.21 14.39 12.472"/>',
  ],
  [
    "Гербы и оружие",
    "Царская корона",
    '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
  ],
  [
    "Гербы и оружие",
    "Меч",
    '<path d="m11 19-6-6"/><path d="m5 21-2-2"/><path d="m8 16-4 4"/><path d="M9.5 17.5 21 6V3h-3L6.5 14.5"/>',
  ],
  [
    "Гербы и оружие",
    "Скрещённые мечи",
    '<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" x2="19" y1="19" y2="13"/><line x1="16" x2="20" y1="16" y2="20"/><line x1="19" x2="21" y1="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" x2="9" y1="14" y2="18"/><line x1="7" x2="4" y1="17" y2="20"/><line x1="3" x2="5" y1="19" y2="21"/>',
  ],
  [
    "Гербы и оружие",
    "Топор",
    '<path d="m14 12-8.381 8.38a1 1 0 0 1-3.001-3L11 9"/><path d="M15 15.5a.5.5 0 0 0 .5.5A6.5 6.5 0 0 0 22 9.5a.5.5 0 0 0-.5-.5h-1.672a2 2 0 0 1-1.414-.586l-5.062-5.062a1.205 1.205 0 0 0-1.704 0L9.352 5.648a1.205 1.205 0 0 0 0 1.704l5.062 5.062A2 2 0 0 1 15 13.828z"/>',
  ],
  [
    "Гербы и оружие",
    "Лук и стрела",
    '<path d="M17 3h4v4"/><path d="M18.575 11.082a13 13 0 0 1 1.048 9.027 1.17 1.17 0 0 1-1.914.597L14 17"/><path d="M7 10 3.29 6.29a1.17 1.17 0 0 1 .6-1.91 13 13 0 0 1 9.03 1.05"/><path d="M7 14a1.7 1.7 0 0 0-1.207.5l-2.646 2.646A.5.5 0 0 0 3.5 18H5a1 1 0 0 1 1 1v1.5a.5.5 0 0 0 .854.354L9.5 18.207A1.7 1.7 0 0 0 10 17v-2a1 1 0 0 0-1-1z"/><path d="M9.707 14.293 21 3"/>',
  ],
  [
    "Гербы и оружие",
    "Прицел",
    '<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>',
  ],
  [
    "Гербы и оружие",
    "Мишень",
    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  ],
  [
    "Гербы и оружие",
    "Замок",
    '<path d="M10 5V3"/><path d="M14 5V3"/><path d="M15 21v-3a3 3 0 0 0-6 0v3"/><path d="M18 3v8"/><path d="M18 5H6"/><path d="M22 11H2"/><path d="M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9"/><path d="M6 3v8"/>',
  ],
  [
    "Гербы и оружие",
    "Шахматный король",
    '<path d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="m6.7 18-1-1C4.35 15.682 3 14.09 3 12a5 5 0 0 1 4.95-5c1.584 0 2.7.455 4.05 1.818C13.35 7.455 14.466 7 16.05 7A5 5 0 0 1 21 12c0 2.082-1.359 3.673-2.7 5l-1 1"/><path d="M10 4h4"/><path d="M12 2v6.818"/>',
  ],
  [
    "Гербы и оружие",
    "Шахматная королева",
    '<path d="M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="m12.474 5.943 1.567 5.34a1 1 0 0 0 1.75.328l2.616-3.402"/><path d="m20 9-3 9"/><path d="m5.594 8.209 2.615 3.403a1 1 0 0 0 1.75-.329l1.567-5.34"/><path d="M7 18 4 9"/><circle cx="12" cy="4" r="2"/><circle cx="20" cy="7" r="2"/><circle cx="4" cy="7" r="2"/>',
  ],
  [
    "Гербы и оружие",
    "Шахматный конь",
    '<path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456"/><path d="m15 5 1.425-1.425"/><path d="m17 8 1.53-1.53"/><path d="M9.713 12.185 7 18"/>',
  ],
  [
    "Гербы и оружие",
    "Ладья",
    '<path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M10 2v2"/><path d="M14 2v2"/><path d="m17 18-1-9"/><path d="M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2"/><path d="M6 4h12"/><path d="m7 18 1-9"/>',
  ],
  [
    "Гербы и оружие",
    "Слон",
    '<path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M15 18c1.5-.615 3-2.461 3-4.923C18 8.769 14.5 4.462 12 2 9.5 4.462 6 8.77 6 13.077 6 15.539 7.5 17.385 9 18"/><path d="m16 7-2.5 2.5"/><path d="M9 2h6"/>',
  ],
  [
    "Гербы и оружие",
    "Пешка",
    '<path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="m14.5 10 1.5 8"/><path d="M7 10h10"/><path d="m8 18 1.5-8"/><circle cx="12" cy="6" r="4"/>',
  ],
  [
    "Гербы и оружие",
    "Флаг",
    '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
  ],
  [
    "Гербы и оружие",
    "Знамя",
    '<path d="M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5"/>',
  ],
  [
    "Гербы и оружие",
    "Вымпел",
    '<path d="M18 22V2.8a.8.8 0 0 0-1.17-.71L5.45 7.78a.8.8 0 0 0 0 1.44L18 15.5"/>',
  ],
  [
    "Гербы и оружие",
    "Череп",
    '<path d="m12.5 17-.5-1-.5 1h1z"/><path d="M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="12" r="1"/>',
  ],
  [
    "Гербы и оружие",
    "Бомба",
    '<circle cx="11" cy="13" r="9"/><path d="M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95"/><path d="m22 2-1.5 1.5"/>',
  ],
  [
    "Гербы и оружие",
    "Кубок",
    '<path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"/><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"/><path d="M18 9h1.5a1 1 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6 9H4.5a1 1 0 0 1 0-5H6"/>',
  ],
  [
    "Гербы и оружие",
    "Орден",
    '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
  ],
  [
    "Гербы и оружие",
    "Медаль",
    '<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><path d="M11 12 5.12 2.2"/><path d="m13 12 5.88-9.8"/><path d="M8 7h8"/><circle cx="12" cy="17" r="5"/><path d="M12 18v-2h-.5"/>',
  ],
  [
    "Гербы и оружие",
    "Лента",
    '<path d="M12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1-.998 2.002-2.01 3.22"/><path d="m12 18 2.57-3.5"/><path d="M6.243 9.016a7 7 0 0 1 11.507-.009"/><path d="M9.35 14.53 12 11.22"/><path d="M9.35 14.53C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.22-1.778 5.235-3.43 7.5l3.557 4.527a1 1 0 0 1-.203 1.43l-1.894 1.36a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.39.213l-1.865-1.353a1 1 0 0 1-.203-1.422z"/>',
  ],
  [
    "Гербы и оружие",
    "Драгоценный камень",
    '<path d="M10.5 3 8 9l4 13 4-13-2.5-6"/><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"/><path d="M2 9h20"/>',
  ],
  [
    "Гербы и оружие",
    "Ключ",
    '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
  ],
  [
    "Гербы и оружие",
    "Свиток",
    '<path d="M15 12h-5"/><path d="M15 8h-5"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/>',
  ],
  [
    "Гербы и оружие",
    "Печать",
    '<path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13"/><path d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z"/><path d="M5 22h14"/>',
  ],
  [
    "Гербы и оружие",
    "Весы",
    '<path d="M12 3v18"/><path d="m19 8 3 8a5 5 0 0 1-6 0zV7"/><path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"/><path d="m5 8 3 8a5 5 0 0 1-6 0zV7"/><path d="M7 21h10"/>',
  ],
  [
    "Гербы и оружие",
    "Храм",
    '<path d="M10 18v-7"/><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
  ],
  [
    "Гербы и оружие",
    "Молот судьи",
    '<path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381"/><path d="m16 16 6-6"/><path d="m21.5 10.5-8-8"/><path d="m8 8 6-6"/><path d="m8.5 7.5 8 8"/>',
  ],
  [
    "Небо и космос",
    "Солнце с лучами",
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  ],
  [
    "Небо и космос",
    "Солнышко",
    '<circle cx="12" cy="12" r="4"/><path d="M12 3v1"/><path d="M12 20v1"/><path d="M3 12h1"/><path d="M20 12h1"/><path d="m18.364 5.636-.707.707"/><path d="m6.343 17.657-.707.707"/><path d="m5.636 5.636.707.707"/><path d="m17.657 17.657.707.707"/>',
  ],
  [
    "Небо и космос",
    "Малое солнце",
    '<circle cx="12" cy="12" r="4"/><path d="M12 4h.01"/><path d="M20 12h.01"/><path d="M12 20h.01"/><path d="M4 12h.01"/><path d="M17.657 6.343h.01"/><path d="M17.657 17.657h.01"/><path d="M6.343 17.657h.01"/><path d="M6.343 6.343h.01"/>',
  ],
  [
    "Небо и космос",
    "Луна",
    '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
  ],
  [
    "Небо и космос",
    "Месяц и звезда",
    '<path d="M18 5h4"/><path d="M20 3v4"/><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
  ],
  [
    "Небо и космос",
    "День и ночь",
    '<path d="M12 2v2"/><path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715"/><path d="M16 12a4 4 0 0 0-4-4"/><path d="m19 5-1.256 1.256"/><path d="M20 12h2"/>',
  ],
  [
    "Небо и космос",
    "Затмение",
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a7 7 0 1 0 10 10"/>',
  ],
  [
    "Небо и космос",
    "Орбита",
    '<path d="M20.341 6.484A10 10 0 0 1 10.266 21.85"/><path d="M3.659 17.516A10 10 0 0 1 13.74 2.152"/><circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/>',
  ],
  [
    "Небо и космос",
    "Земля",
    '<path d="M21.54 15H17a2 2 0 0 0-2 2v4.54"/><path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"/><path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"/><circle cx="12" cy="12" r="10"/>',
  ],
  [
    "Небо и космос",
    "Глобус",
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  ],
  [
    "Небо и космос",
    "Телескоп",
    '<path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"/><path d="m13.56 11.747 4.332-.924"/><path d="m16 21-3.105-6.21"/><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"/><path d="m6.158 8.633 1.114 4.456"/><path d="m8 21 3.105-6.21"/><circle cx="12" cy="13" r="2"/>',
  ],
  [
    "Небо и космос",
    "Спутник",
    '<path d="m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5"/><path d="M16.5 7.5 19 5"/><path d="m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5"/><path d="M9 21a6 6 0 0 0-6-6"/><path d="M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z"/>',
  ],
  [
    "Небо и космос",
    "Ракета",
    '<path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"/><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"/>',
  ],
  [
    "Небо и космос",
    "Искры",
    '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
  ],
  [
    "Небо и космос",
    "Сияние",
    '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/>',
  ],
  [
    "Небо и космос",
    "Звезда контур",
    '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  ],
  [
    "Небо и космос",
    "Половина звезды",
    '<path d="M12 18.338a2.1 2.1 0 0 0-.987.244L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679A.53.53 0 0 1 12 2"/>',
  ],
  [
    "Небо и космос",
    "Восход",
    '<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
  ],
  [
    "Небо и космос",
    "Закат",
    '<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
  ],
  [
    "Небо и космос",
    "Радуга",
    '<path d="M22 17a10 10 0 0 0-20 0"/><path d="M6 17a6 6 0 0 1 12 0"/><path d="M10 17a2 2 0 0 1 4 0"/>',
  ],
  [
    "Небо и космос",
    "Облако",
    '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  ],
  [
    "Небо и космос",
    "Ночное небо",
    '<path d="M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"/><path d="M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"/>',
  ],
  [
    "Небо и космос",
    "Солнце и облако",
    '<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
  ],
  [
    "Небо и космос",
    "Гроза",
    '<path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/>',
  ],
  [
    "Небо и космос",
    "Дождь",
    '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>',
  ],
  [
    "Небо и космос",
    "Снегопад",
    '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M8 15h.01"/><path d="M8 19h.01"/><path d="M12 17h.01"/><path d="M12 21h.01"/><path d="M16 15h.01"/><path d="M16 19h.01"/>',
  ],
  [
    "Небо и космос",
    "Град",
    '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v2"/><path d="M8 14v2"/><path d="M16 20h.01"/><path d="M8 20h.01"/><path d="M12 16v2"/><path d="M12 22h.01"/>',
  ],
  [
    "Небо и космос",
    "Снежинка",
    '<path d="m10 20-1.25-2.5L6 18"/><path d="M10 4 8.75 6.5 6 6"/><path d="m14 20 1.25-2.5L18 18"/><path d="m14 4 1.25 2.5L18 6"/><path d="m17 21-3-6h-4"/><path d="m17 3-3 6 1.5 3"/><path d="M2 12h6.5L10 9"/><path d="m20 10-1.5 2 1.5 2"/><path d="M22 12h-6.5L14 15"/><path d="m4 10 1.5 2L4 14"/><path d="m7 21 3-6-1.5-3"/><path d="m7 3 3 6h4"/>',
  ],
  [
    "Небо и космос",
    "Молния",
    '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  ],
  [
    "Небо и космос",
    "Ветер",
    '<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>',
  ],
  [
    "Небо и космос",
    "Смерч",
    '<path d="M21 4H3"/><path d="M18 8H6"/><path d="M19 12H9"/><path d="M16 16h-6"/><path d="M11 20H9"/>',
  ],
  [
    "Небо и космос",
    "Туман",
    '<path d="m5.2 6.2 1.4 1.4"/><path d="M2 13h2"/><path d="M20 13h2"/><path d="m17.4 7.6 1.4-1.4"/><path d="M22 17H2"/><path d="M22 21H2"/><path d="M16 13a4 4 0 0 0-8 0"/><path d="M12 5V2.5"/>',
  ],
  [
    "Небо и космос",
    "Облачный туман",
    '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 17H7"/><path d="M17 21H9"/>',
  ],
  [
    "Небо и космос",
    "Морось",
    '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M8 19v1"/><path d="M8 14v1"/><path d="M16 19v1"/><path d="M16 14v1"/><path d="M12 21v1"/><path d="M12 16v1"/>',
  ],
  [
    "Небо и космос",
    "Зонт",
    '<path d="M12 13v7a2 2 0 0 0 4 0"/><path d="M12 2v2"/><path d="M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z"/>',
  ],
  ["Природа", "Гора", '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>'],
  [
    "Природа",
    "Снежные горы",
    '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/><path d="M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"/>',
  ],
  [
    "Природа",
    "Лес",
    '<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',
  ],
  [
    "Природа",
    "Сосна",
    '<path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"/><path d="M12 22v-3"/>',
  ],
  [
    "Природа",
    "Лиственное дерево",
    '<path d="M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z"/><path d="M12 19v3"/>',
  ],
  [
    "Природа",
    "Пальма",
    '<path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"/><path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"/><path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"/><path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"/>',
  ],
  [
    "Природа",
    "Листок",
    '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  ],
  [
    "Природа",
    "Зелень",
    '<path d="M2 22c1.25-.987 2.27-1.975 3.9-2.2a5.56 5.56 0 0 1 3.8 1.5 4 4 0 0 0 6.187-2.353 3.5 3.5 0 0 0 3.69-5.116A3.5 3.5 0 0 0 20.95 8 3.5 3.5 0 1 0 16 3.05a3.5 3.5 0 0 0-5.831 1.373 3.5 3.5 0 0 0-5.116 3.69 4 4 0 0 0-2.348 6.155C3.499 15.42 4.409 16.712 4.2 18.1 3.926 19.743 3.014 20.732 2 22"/><path d="M2 22 17 7"/>',
  ],
  [
    "Природа",
    "Росток",
    '<path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3"/><path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4"/><path d="M5 21h14"/>',
  ],
  [
    "Природа",
    "Цветок с листьями",
    '<circle cx="12" cy="12" r="3"/><path d="M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5"/><path d="M12 7.5V9"/><path d="M7.5 12H9"/><path d="M16.5 12H15"/><path d="M12 16.5V15"/><path d="m8 8 1.88 1.88"/><path d="M14.12 9.88 16 8"/><path d="m8 16 1.88-1.88"/><path d="M14.12 14.12 16 16"/>',
  ],
  [
    "Природа",
    "Бутон",
    '<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12"/><path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"/><path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"/>',
  ],
  [
    "Природа",
    "Четырёхлистник",
    '<path d="M16.17 7.83 2 22"/><path d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12"/><path d="m7.83 7.83 8.34 8.34"/>',
  ],
  [
    "Природа",
    "Пшеница",
    '<path d="M2 22 16 8"/><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z"/><path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"/><path d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"/><path d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z"/>',
  ],
  [
    "Природа",
    "Виноград",
    '<path d="M22 5V2l-5.89 5.89"/><circle cx="16.6" cy="15.89" r="3"/><circle cx="8.11" cy="7.4" r="3"/><circle cx="12.35" cy="11.65" r="3"/><circle cx="13.91" cy="5.85" r="3"/><circle cx="18.15" cy="10.09" r="3"/><circle cx="6.56" cy="13.2" r="3"/><circle cx="10.8" cy="17.44" r="3"/><circle cx="5" cy="19" r="3"/>',
  ],
  [
    "Природа",
    "Веточка",
    '<path d="M16 8q6 0 6-6-6 0-6 6"/><path d="M17.41 3.59a10 10 0 1 0 3 3"/><path d="M2 2a26.6 26.6 0 0 1 10 20c.9-6.82 1.5-9.5 4-14"/>',
  ],
  [
    "Природа",
    "Роза",
    '<path d="M17 10h-1a4 4 0 1 1 4-4v.534"/><path d="M17 6h1a4 4 0 0 1 1.42 7.74l-2.29.87a6 6 0 0 1-5.339-10.68l2.069-1.31"/><path d="M4.5 17c2.8-.5 4.4 0 5.5.8s1.8 2.2 2.3 3.7c-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2"/><path d="M9.77 12C4 15 2 22 2 22"/><circle cx="17" cy="8" r="2"/>',
  ],
  [
    "Природа",
    "Огонь",
    '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>',
  ],
  [
    "Природа",
    "Костёр",
    '<path d="M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2Z"/><path d="m5 22 14-4"/><path d="m5 18 14 4"/>',
  ],
  [
    "Природа",
    "Капля",
    '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  ],
  [
    "Природа",
    "Капли",
    '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
  ],
  [
    "Природа",
    "Волны моря",
    '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
  ],
  [
    "Природа",
    "Бассейн",
    '<path d="M19 5a2 2 0 0 0-2 2v11"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M7 13h10"/><path d="M7 9h10"/><path d="M9 5a2 2 0 0 0-2 2v11"/>',
  ],
  [
    "Природа",
    "Ограда",
    '<path d="M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"/><path d="M6 8h4"/><path d="M6 18h4"/><path d="m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"/><path d="M14 8h4"/><path d="M14 18h4"/><path d="m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"/>',
  ],
  [
    "Природа",
    "Кирка",
    '<path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999"/><path d="M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024"/><path d="M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069"/><path d="M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z"/>',
  ],
  [
    "Природа",
    "Палатка",
    '<path d="M3.5 21 14 3"/><path d="M20.5 21 10 3"/><path d="M15.5 21 12 15l-3.5 6"/><path d="M2 21h20"/>',
  ],
  [
    "Природа",
    "Лагерь",
    '<circle cx="4" cy="4" r="2"/><path d="m14 5 3-3 3 3"/><path d="m14 10 3-3 3 3"/><path d="M17 14V2"/><path d="M17 14H7l-5 8h20Z"/><path d="M8 14v8"/><path d="m9 14 5 8"/>',
  ],
  [
    "Природа",
    "Лопата",
    '<path d="M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z"/><path d="M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z"/><path d="m9 15 7.879-7.878"/>',
  ],
  [
    "Природа",
    "Снежная звезда",
    '<path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/>',
  ],
  [
    "Море и путешествия",
    "Якорь",
    '<path d="M12 6v16"/><path d="m19 13 2-1a9 9 0 0 1-18 0l2 1"/><path d="M9 11h6"/><circle cx="12" cy="4" r="2"/>',
  ],
  [
    "Море и путешествия",
    "Корабль на волнах",
    '<path d="M12 10.189V14"/><path d="M12 2v3"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76"/><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
  ],
  [
    "Море и путешествия",
    "Штурвал",
    '<circle cx="12" cy="12" r="8"/><path d="M12 2v7.5"/><path d="m19 5-5.23 5.23"/><path d="M22 12h-7.5"/><path d="m19 19-5.23-5.23"/><path d="M12 14.5V22"/><path d="M10.23 13.77 5 19"/><path d="M9.5 12H2"/><path d="M10.23 10.23 5 5"/><circle cx="12" cy="12" r="2.5"/>',
  ],
  [
    "Море и путешествия",
    "Парусник",
    '<path d="M10 2v15"/><path d="M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"/><path d="M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"/>',
  ],
  [
    "Море и путешествия",
    "Спасательный круг",
    '<circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/>',
  ],
  [
    "Море и путешествия",
    "Компас",
    '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',
  ],
  [
    "Море и путешествия",
    "Карта",
    '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  ],
  [
    "Море и путешествия",
    "Метка",
    '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  ],
  [
    "Море и путешествия",
    "Стрелка компаса",
    '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  ],
  [
    "Море и путешествия",
    "Курс",
    '<polygon points="12 2 19 21 12 17 5 21 12 2"/>',
  ],
  [
    "Море и путешествия",
    "Указатель",
    '<path d="M12 13v8"/><path d="M12 3v3"/><path d="M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z"/>',
  ],
  [
    "Море и путешествия",
    "Рюкзак",
    '<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 10h8"/><path d="M8 18h8"/><path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
  ],
  [
    "Море и путешествия",
    "Бинокль",
    '<path d="M10 10h4"/><path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"/><path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"/><path d="M 22 16 L 2 16"/><path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"/><path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"/>',
  ],
  [
    "Море и путешествия",
    "Чемодан",
    '<path d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2"/><path d="M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14"/><path d="M10 20h4"/><circle cx="16" cy="20" r="2"/><circle cx="8" cy="20" r="2"/>',
  ],
  [
    "Море и путешествия",
    "Самолёт",
    '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  ],
  [
    "Море и путешествия",
    "Взлёт",
    '<path d="M2 22h20"/><path d="M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z"/>',
  ],
  [
    "Море и путешествия",
    "Вертолёт",
    '<path d="M11 17v4"/><path d="M14 3v8a2 2 0 0 0 2 2h5.865"/><path d="M17 17v4"/><path d="M18 17a4 4 0 0 0 4-4 8 6 0 0 0-8-6 6 5 0 0 0-6 5v3a2 2 0 0 0 2 2z"/><path d="M2 10v5"/><path d="M6 3h16"/><path d="M7 21h14"/><path d="M8 13H2"/>',
  ],
  [
    "Море и путешествия",
    "Поезд",
    '<path d="M8 3.1V7a4 4 0 0 0 8 0V3.1"/><path d="m9 15-1-1"/><path d="m15 15 1-1"/><path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"/><path d="m8 19-2 3"/><path d="m16 19 2 3"/>',
  ],
  [
    "Море и путешествия",
    "Рельсы",
    '<path d="M2 17 17 2"/><path d="m2 14 8 8"/><path d="m5 11 8 8"/><path d="m8 8 8 8"/><path d="m11 5 8 8"/><path d="m14 2 8 8"/><path d="M7 22 22 7"/>',
  ],
  [
    "Море и путешествия",
    "Трамвай",
    '<rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m18 22-2-3"/><path d="M8 15h.01"/><path d="M16 15h.01"/>',
  ],
  [
    "Море и путешествия",
    "Автобус",
    '<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
  ],
  [
    "Море и путешествия",
    "Автомобиль",
    '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  ],
  [
    "Море и путешествия",
    "Машина",
    '<path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"/><path d="M7 14h.01"/><path d="M17 14h.01"/><rect width="18" height="8" x="3" y="10" rx="2"/><path d="M5 18v2"/><path d="M19 18v2"/>',
  ],
  [
    "Море и путешествия",
    "Грузовик",
    '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  ],
  [
    "Море и путешествия",
    "Трактор",
    '<path d="m10 11 11 .9a1 1 0 0 1 .8 1.1l-.665 4.158a1 1 0 0 1-.988.842H20"/><path d="M16 18h-5"/><path d="M18 5a1 1 0 0 0-1 1v5.573"/><path d="M3 4h8.129a1 1 0 0 1 .99.863L13 11.246"/><path d="M4 11V4"/><path d="M7 15h.01"/><path d="M8 10.1V4"/><circle cx="18" cy="18" r="2"/><circle cx="7" cy="15" r="5"/>',
  ],
  [
    "Море и путешествия",
    "Велосипед",
    '<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
  ],
  [
    "Море и путешествия",
    "Мотоцикл",
    '<path d="m18 14-1-3"/><path d="m3 9 6 2a2 2 0 0 1 2-2h2a2 2 0 0 1 1.99 1.81"/><path d="M8 17h3a1 1 0 0 0 1-1 6 6 0 0 1 6-6 1 1 0 0 0 1-1v-.75A5 5 0 0 0 17 5"/><circle cx="19" cy="17" r="3"/><circle cx="5" cy="17" r="3"/>',
  ],
  [
    "Море и путешествия",
    "Канатная дорога",
    '<path d="M10 3h.01"/><path d="M14 2h.01"/><path d="m2 9 20-5"/><path d="M12 12V6.5"/><rect width="16" height="10" x="4" y="12" rx="3"/><path d="M9 12v5"/><path d="M15 12v5"/><path d="M4 17h16"/>',
  ],
  [
    "Море и путешествия",
    "Дом на колёсах",
    '<path d="M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2"/><path d="M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2"/><path d="M22 17v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9"/><circle cx="8" cy="19" r="2"/>',
  ],
  [
    "Море и путешествия",
    "Фургон",
    '<path d="M13 6v5a1 1 0 0 0 1 1h6.102a1 1 0 0 1 .712.298l.898.91a1 1 0 0 1 .288.702V17a1 1 0 0 1-1 1h-3"/><path d="M5 18H3a1 1 0 0 1-1-1V8a2 2 0 0 1 2-2h12c1.1 0 2.1.8 2.4 1.8l1.176 4.2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  ],
  [
    "Море и путешествия",
    "Маршрут",
    '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  ],
  [
    "Море и путешествия",
    "Дорожный столб",
    '<path d="M12 13v8"/><path d="M12 3v3"/><path d="M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"/>',
  ],
  [
    "Города",
    "Дом",
    '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  ],
  [
    "Города",
    "Родина",
    '<path d="M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  ],
  [
    "Города",
    "Церковь",
    '<path d="M10 9h4"/><path d="M12 7v5"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9"/><path d="M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14"/>',
  ],
  [
    "Города",
    "Здание",
    '<path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M12 6h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/><path d="M8 6h.01"/><path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><rect x="4" y="2" width="16" height="20" rx="2"/>',
  ],
  [
    "Города",
    "Город",
    '<path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',
  ],
  [
    "Города",
    "Склад",
    '<path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"/><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"/><path d="M6 13h12"/><path d="M6 17h12"/>',
  ],
  [
    "Города",
    "Фабрика",
    '<path d="M12 16h.01"/><path d="M16 16h.01"/><path d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"/><path d="M8 16h.01"/>',
  ],
  [
    "Города",
    "Больница",
    '<path d="M12 7v4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M14 9h-4"/><path d="M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"/><path d="M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16"/>',
  ],
  [
    "Города",
    "Школа",
    '<path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M18 4.933V21"/><path d="m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6"/><path d="m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11"/><path d="M6 4.933V21"/><circle cx="12" cy="9" r="2"/>',
  ],
  [
    "Города",
    "Университет",
    '<path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M18 12h.01"/><path d="M18 16h.01"/><path d="M22 7a1 1 0 0 0-1-1h-2a2 2 0 0 1-1.143-.359L13.143 2.36a2 2 0 0 0-2.286-.001L6.143 5.64A2 2 0 0 1 5 6H3a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2z"/><path d="M6 12h.01"/><path d="M6 16h.01"/><circle cx="12" cy="10" r="2"/>',
  ],
  [
    "Города",
    "Отель",
    '<path d="M10 22v-6.57"/><path d="M12 11h.01"/><path d="M12 7h.01"/><path d="M14 15.43V22"/><path d="M15 16a5 5 0 0 0-6 0"/><path d="M16 11h.01"/><path d="M16 7h.01"/><path d="M8 11h.01"/><path d="M8 7h.01"/><rect x="4" y="2" width="16" height="20" rx="2"/>',
  ],
  [
    "Города",
    "Магазин",
    '<path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"/><path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"/><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"/>',
  ],
  [
    "Города",
    "Библиотека",
    '<rect width="8" height="18" x="3" y="3" rx="1"/><path d="M7 3v18"/><path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"/>',
  ],
  [
    "Города",
    "Банкнота",
    '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  ],
  [
    "Города",
    "Монеты",
    '<path d="M13.744 17.736a6 6 0 1 1-7.48-7.48"/><path d="M15 6h1v4"/><path d="m6.134 14.768.866-.5 2 3.464"/><circle cx="16" cy="8" r="6"/>',
  ],
  [
    "Города",
    "Сейф",
    '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/><path d="m7.9 7.9 2.7 2.7"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/><path d="m13.4 10.6 2.7-2.7"/><circle cx="7.5" cy="16.5" r=".5" fill="currentColor"/><path d="m7.9 16.1 2.7-2.7"/><circle cx="16.5" cy="16.5" r=".5" fill="currentColor"/><path d="m13.4 13.4 2.7 2.7"/><circle cx="12" cy="12" r="2"/>',
  ],
  [
    "Города",
    "Врата",
    '<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',
  ],
  [
    "Города",
    "Башня",
    '<path d="M18.2 12.27 20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73Z"/><path d="M8 13v9"/><path d="M16 22v-9"/><path d="m9 6 1 7"/><path d="m15 6-1 7"/><path d="M12 6V2"/><path d="M13 2h-2"/>',
  ],
  [
    "Города",
    "Колесо обозрения",
    '<circle cx="12" cy="12" r="2"/><path d="M12 2v4"/><path d="m6.8 15-3.5 2"/><path d="m20.7 7-3.5 2"/><path d="M6.8 9 3.3 7"/><path d="m20.7 17-3.5-2"/><path d="m9 22 3-8 3 8"/><path d="M8 22h8"/><path d="M18 18.7a9 9 0 1 0-12 0"/>',
  ],
  [
    "Города",
    "Аттракцион",
    '<path d="M6 19V5"/><path d="M10 19V6.8"/><path d="M14 19v-7.8"/><path d="M18 5v4"/><path d="M18 19v-6"/><path d="M22 19V9"/><path d="M2 19V9a4 4 0 0 1 4-4c2 0 4 1.33 6 4s4 4 6 4a4 4 0 1 0-3-6.65"/>',
  ],
  [
    "Города",
    "Стройка",
    '<rect x="2" y="6" width="20" height="8" rx="1"/><path d="M17 14v7"/><path d="M7 14v7"/><path d="M17 3v3"/><path d="M7 3v3"/><path d="M10 14 2.3 6.3"/><path d="m14 6 7.7 7.7"/><path d="m8 6 8 8"/>',
  ],
  [
    "Города",
    "Стена",
    '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 9v6"/><path d="M16 15v6"/><path d="M16 3v6"/><path d="M3 15h18"/><path d="M3 9h18"/><path d="M8 15v6"/><path d="M8 3v6"/>',
  ],
  [
    "Города",
    "Столб",
    '<path d="M12 2v20"/><path d="M2 5h20"/><path d="M3 3v2"/><path d="M7 3v2"/><path d="M17 3v2"/><path d="M21 3v2"/><path d="m19 5-7 7-7-7"/>',
  ],
  [
    "Города",
    "Конус",
    '<path d="M16.05 10.966a5 2.5 0 0 1-8.1 0"/><path d="m16.923 14.049 4.48 2.04a1 1 0 0 1 .001 1.831l-8.574 3.9a2 2 0 0 1-1.66 0l-8.574-3.91a1 1 0 0 1 0-1.83l4.484-2.04"/><path d="M16.949 14.14a5 2.5 0 1 1-9.9 0L10.063 3.5a2 2 0 0 1 3.874 0z"/><path d="M9.194 6.57a5 2.5 0 0 0 5.61 0"/>',
  ],
  [
    "Города",
    "Уличный фонарь",
    '<path d="M12 12v6"/><path d="M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"/><path d="M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"/>',
  ],
  [
    "Города",
    "Дом с крестом",
    '<path d="M12.35 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v2.35"/><path d="M14.8 12.4A1 1 0 0 0 14 12h-4a1 1 0 0 0-1 1v8"/><path d="M15 18h6"/><path d="M18 15v6"/>',
  ],
  [
    "Города",
    "Энергия дома",
    '<path d="M10 12V8.964"/><path d="M14 12V8.964"/><path d="M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z"/><path d="M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2"/>',
  ],
  [
    "Еда и урожай",
    "Яблоко",
    '<path d="M12 6.528V3a1 1 0 0 1 1-1h0"/><path d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21"/>',
  ],
  [
    "Еда и урожай",
    "Вишня",
    '<path d="M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z"/><path d="M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z"/><path d="M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12"/><path d="M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7Z"/>',
  ],
  [
    "Еда и урожай",
    "Банан",
    '<path d="M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5"/><path d="M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11Z"/>',
  ],
  [
    "Еда и урожай",
    "Лимон",
    '<path d="M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z"/><path d="M19.65 15.66A8 8 0 0 1 8.35 4.34"/><path d="m14 10-5.5 5.5"/><path d="M14 17.85V10H6.15"/>',
  ],
  [
    "Еда и урожай",
    "Морковь",
    '<path d="M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7zM8.64 14l-2.05-2.04M15.34 15l-2.46-2.46"/><path d="M22 9s-1.33-2-3.5-2C16.86 7 15 9 15 9s1.33 2 3.5 2S22 9 22 9z"/><path d="M15 2s-2 1.33-2 3.5S15 9 15 9s2-1.84 2-3.5C17 3.33 15 2 15 2z"/>',
  ],
  [
    "Еда и урожай",
    "Боб",
    '<path d="M10.165 6.598C9.954 7.478 9.64 8.36 9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402Z"/><path d="M5.341 10.62a4 4 0 1 0 5.279-5.28"/>',
  ],
  [
    "Еда и урожай",
    "Орех",
    '<path d="M12 4V2"/><path d="M5 10v4a7.004 7.004 0 0 0 5.277 6.787c.412.104.802.292 1.102.592L12 22l.621-.621c.3-.3.69-.488 1.102-.592A7.003 7.003 0 0 0 19 14v-4"/><path d="M12 4C8 4 4.5 6 4 8c-.243.97-.919 1.952-2 3 1.31-.082 1.972-.29 3-1 .54.92.982 1.356 2 2 1.452-.647 1.954-1.098 2.5-2 .595.995 1.151 1.427 2.5 2 1.31-.621 1.862-1.058 2.5-2 .629.977 1.162 1.423 2.5 2 1.209-.548 1.68-.967 2-2 1.032.916 1.683 1.157 3 1-1.297-1.036-1.758-2.03-2-3-.5-2-4-4-8-4Z"/>',
  ],
  [
    "Еда и урожай",
    "Круассан",
    '<path d="M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97 11 11 0 0 1 .132-6.487"/><path d="M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352 11 11 0 0 0-6.486.132"/><path d="M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42"/><path d="M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14"/><path d="M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676"/>',
  ],
  [
    "Еда и урожай",
    "Сэндвич",
    '<path d="m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777"/><path d="M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25"/><path d="M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9"/><path d="m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2"/><rect width="20" height="4" x="2" y="11" rx="1"/>',
  ],
  [
    "Еда и урожай",
    "Пицца",
    '<path d="m12 14-1 1"/><path d="m13.75 18.25-1.25 1.42"/><path d="M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12"/><path d="M18.8 9.3a1 1 0 0 0 2.1 7.7"/><path d="M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z"/>',
  ],
  [
    "Еда и урожай",
    "Бургер",
    '<path d="M12 16H4a2 2 0 1 1 0-4h16a2 2 0 1 1 0 4h-4.25"/><path d="M5 12a2 2 0 0 1-2-2 9 7 0 0 1 18 0 2 2 0 0 1-2 2"/><path d="M5 16a2 2 0 0 0-2 2 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 2 2 0 0 0-2-2q0 0 0 0"/><path d="m6.67 12 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2"/>',
  ],
  [
    "Еда и урожай",
    "Куриная ножка",
    '<path d="M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23"/><path d="m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59"/>',
  ],
  [
    "Еда и урожай",
    "Мясо",
    '<path d="M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3"/><path d="m18.5 6 2.19 4.5a6.48 6.48 0 0 1-2.29 7.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5"/><circle cx="12.5" cy="8.5" r="2.5"/>',
  ],
  [
    "Еда и урожай",
    "Ветчина",
    '<path d="M13.144 21.144A7.274 10.445 45 1 0 2.856 10.856"/><path d="M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288"/><path d="M16.565 10.435 18.6 8.4a2.501 2.501 0 1 0 1.65-4.65 2.5 2.5 0 1 0-4.66 1.66l-2.024 2.025"/><path d="m8.5 16.5-1-1"/>',
  ],
  [
    "Еда и урожай",
    "Яичница",
    '<circle cx="11.5" cy="12.5" r="3.5"/><path d="M3 8c0-3.5 2.5-6 6.5-6 5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8Z"/>',
  ],
  [
    "Еда и урожай",
    "Котелок",
    '<path d="M2 12h20"/><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="m4 8 16-4"/><path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"/>',
  ],
  [
    "Еда и урожай",
    "Суп",
    '<path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 21h10"/><path d="M19.5 12 22 6"/><path d="M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"/><path d="M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62"/><path d="M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62"/>',
  ],
  [
    "Еда и урожай",
    "Салат",
    '<path d="M7 21h10"/><path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1"/><path d="m13 12 4-4"/><path d="M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2"/>',
  ],
  [
    "Еда и урожай",
    "Молоко",
    '<path d="M8 2h8"/><path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2"/><path d="M7 15a6.472 6.472 0 0 1 5 0 6.47 6.47 0 0 0 5 0"/>',
  ],
  [
    "Еда и урожай",
    "Кофе",
    '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
  ],
  [
    "Еда и урожай",
    "Напиток",
    '<path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8"/><path d="M5 8h14"/><path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0"/><path d="m12 8 1-6h2"/>',
  ],
  [
    "Еда и урожай",
    "Коктейль",
    '<path d="M8 22h8"/><path d="M12 11v11"/><path d="m19 3-7 8-7-8Z"/>',
  ],
  [
    "Еда и урожай",
    "Бокал",
    '<path d="M8 22h8"/><path d="M7 10h10"/><path d="M12 15v7"/><path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z"/>',
  ],
  [
    "Еда и урожай",
    "Кружка",
    '<path d="M17 11h1a3 3 0 0 1 0 6h-1"/><path d="M9 12v6"/><path d="M13 12v6"/><path d="M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5Z"/><path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"/>',
  ],
  [
    "Еда и урожай",
    "Торт",
    '<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/>',
  ],
  [
    "Еда и урожай",
    "Кусок торта",
    '<path d="M16 13H3"/><path d="M16 17H3"/><path d="m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6"/><circle cx="9" cy="7" r="2"/>',
  ],
  [
    "Еда и урожай",
    "Конфета",
    '<path d="M10 7v10.9"/><path d="M14 6.1V17"/><path d="M16 7V3a1 1 0 0 1 1.707-.707 2.5 2.5 0 0 0 2.152.717 1 1 0 0 1 1.131 1.131 2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4"/><path d="M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07 5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07"/><path d="M8 17v4a1 1 0 0 1-1.707.707 2.5 2.5 0 0 0-2.152-.717 1 1 0 0 1-1.131-1.131 2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4"/>',
  ],
  [
    "Еда и урожай",
    "Печенье",
    '<path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/>',
  ],
  [
    "Еда и урожай",
    "Пончик",
    '<path d="M20.5 10a2.5 2.5 0 0 1-2.4-3H18a2.95 2.95 0 0 1-2.6-4.4 10 10 0 1 0 6.3 7.1c-.3.2-.8.3-1.2.3"/><circle cx="12" cy="12" r="3"/>',
  ],
  [
    "Еда и урожай",
    "Мороженое",
    '<path d="m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11"/><path d="M17 7A5 5 0 0 0 7 7"/><path d="M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4"/>',
  ],
  [
    "Еда и урожай",
    "Десерт",
    '<path d="M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6m-4 4h8m-4-3v3M5.14 11a3.5 3.5 0 1 1 6.71 0"/><path d="M12.14 11a3.5 3.5 0 1 1 6.71 0"/><path d="M15.5 6.5a3.5 3.5 0 1 0-7 0"/>',
  ],
  [
    "Еда и урожай",
    "Сладости",
    '<path d="M10.162 3.167A10 10 0 0 0 2 13a2 2 0 0 0 4 0v-1a2 2 0 0 1 4 0v4a2 2 0 0 0 4 0v-4a2 2 0 0 1 4 0v1a2 2 0 0 0 4-.006 10 10 0 0 0-8.161-9.826"/><path d="M20.804 14.869a9 9 0 0 1-17.608 0"/><circle cx="12" cy="4" r="2"/>',
  ],
  [
    "Еда и урожай",
    "Леденец",
    '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 11a2 2 0 0 0 4 0 4 4 0 0 0-8 0 6 6 0 0 0 12 0"/>',
  ],
  [
    "Еда и урожай",
    "Попкорн",
    '<path d="M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4"/><path d="M10 22 9 8"/><path d="m14 22 1-14"/><path d="M20 8c.5 0 .9.4.8 1l-2.6 12c-.1.5-.7 1-1.2 1H7c-.6 0-1.1-.4-1.2-1L3.2 9c-.1-.6.3-1 .8-1Z"/>',
  ],
  [
    "Еда и урожай",
    "Приборы",
    '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  ],
  [
    "Еда и урожай",
    "Поварской колпак",
    '<path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z"/><path d="M6 17h12"/>',
  ],
  [
    "Музыка и искусство",
    "Ноты",
    '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  ],
  [
    "Музыка и искусство",
    "Нота",
    '<circle cx="8" cy="18" r="4"/><path d="M12 18V2l7 4"/>',
  ],
  [
    "Музыка и искусство",
    "Мелодия",
    '<path d="M9 18V5l12-2v13"/><path d="m9 9 12-2"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  ],
  [
    "Музыка и искусство",
    "Гитара",
    '<path d="m11.9 12.1 4.514-4.514"/><path d="M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z"/><path d="m6 16 2 2"/><path d="M8.23 9.85A3 3 0 0 1 11 8a5 5 0 0 1 5 5 3 3 0 0 1-1.85 2.77l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4 6 6 0 0 1-6-6 4 4 0 0 1 4-4 2 2 0 0 0 1.85-1.23z"/>',
  ],
  [
    "Музыка и искусство",
    "Барабан",
    '<path d="m2 2 8 8"/><path d="m22 2-8 8"/><ellipse cx="12" cy="9" rx="10" ry="5"/><path d="M7 13.4v7.9"/><path d="M12 14v8"/><path d="M17 13.4v7.9"/><path d="M2 9v8a10 5 0 0 0 20 0V9"/>',
  ],
  [
    "Музыка и искусство",
    "Пианино",
    '<path d="M18.5 8c-1.4 0-2.6-.8-3.2-2A6.87 6.87 0 0 0 2 9v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8.5C22 9.6 20.4 8 18.5 8"/><path d="M2 14h20"/><path d="M6 14v4"/><path d="M10 14v4"/><path d="M14 14v4"/><path d="M18 14v4"/>',
  ],
  [
    "Музыка и искусство",
    "Микрофон",
    '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
  ],
  [
    "Музыка и искусство",
    "Наушники",
    '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  ],
  [
    "Музыка и искусство",
    "Кассета",
    '<rect width="20" height="16" x="2" y="4" rx="2"/><circle cx="8" cy="10" r="2"/><path d="M8 12h8"/><circle cx="16" cy="10" r="2"/><path d="m6 20 .7-2.9A1.4 1.4 0 0 1 8.1 16h7.8a1.4 1.4 0 0 1 1.4 1l.7 3"/>',
  ],
  [
    "Музыка и искусство",
    "Пластинка",
    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/>',
  ],
  [
    "Музыка и искусство",
    "Радио",
    '<path d="M16.247 7.761a6 6 0 0 1 0 8.478"/><path d="M19.075 4.933a10 10 0 0 1 0 14.134"/><path d="M4.925 19.067a10 10 0 0 1 0-14.134"/><path d="M7.753 16.239a6 6 0 0 1 0-8.478"/><circle cx="12" cy="12" r="2"/>',
  ],
  [
    "Музыка и искусство",
    "Магнитофон",
    '<path d="M4 9V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M8 8v1"/><path d="M12 8v1"/><path d="M16 8v1"/><rect width="20" height="12" x="2" y="9" rx="2"/><circle cx="8" cy="15" r="2"/><circle cx="16" cy="15" r="2"/>',
  ],
  [
    "Музыка и искусство",
    "Рупор",
    '<path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"/><path d="M8 6v8"/>',
  ],
  [
    "Музыка и искусство",
    "Колокол",
    '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  ],
  [
    "Музыка и искусство",
    "Звон",
    '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M22 8c0-2.3-.8-4.3-2-6"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/>',
  ],
  [
    "Музыка и искусство",
    "Театр",
    '<path d="M2 10s3-3 3-8"/><path d="M22 10s-3-3-3-8"/><path d="M10 2c0 4.4-3.6 8-8 8"/><path d="M14 2c0 4.4 3.6 8 8 8"/><path d="M2 10s2 2 2 5"/><path d="M22 10s-2 2-2 5"/><path d="M8 15h8"/><path d="M2 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1"/><path d="M14 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1"/>',
  ],
  [
    "Музыка и искусство",
    "Маски",
    '<path d="M10 11h.01"/><path d="M14 6h.01"/><path d="M18 6h.01"/><path d="M6.5 13.1h.01"/><path d="M22 5c0 9-4 12-6 12s-6-3-6-12c0-2 2-3 6-3s6 1 6 3"/><path d="M17.4 9.9c-.8.8-2 .8-2.8 0"/><path d="M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7"/><path d="M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4"/>',
  ],
  [
    "Музыка и искусство",
    "Кино",
    '<path d="m12.296 3.464 3.02 3.956"/><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m6.18 5.276 3.1 3.899"/>',
  ],
  [
    "Музыка и искусство",
    "Плёнка",
    '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>',
  ],
  [
    "Музыка и искусство",
    "Фотоаппарат",
    '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
  ],
  [
    "Музыка и искусство",
    "Видеокамера",
    '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  ],
  [
    "Музыка и искусство",
    "Палитра",
    '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
  ],
  [
    "Музыка и искусство",
    "Кисть",
    '<path d="m14.622 17.897-10.68-2.913"/><path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z"/><path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"/>',
  ],
  [
    "Музыка и искусство",
    "Перо художника",
    '<path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"/><path d="m2.3 2.3 7.286 7.286"/><circle cx="11" cy="11" r="2"/>',
  ],
  [
    "Музыка и искусство",
    "Карандаш",
    '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  ],
  [
    "Музыка и искусство",
    "Кисточка",
    '<path d="m11 10 3 3"/><path d="M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z"/><path d="M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031"/>',
  ],
  [
    "Музыка и искусство",
    "Баллончик",
    '<path d="M3 3h.01"/><path d="M7 5h.01"/><path d="M11 7h.01"/><path d="M3 7h.01"/><path d="M7 9h.01"/><path d="M3 11h.01"/><rect width="4" height="4" x="15" y="5"/><path d="m19 9 2 2v10c0 .6-.4 1-1 1h-6c-.6 0-1-.4-1-1V11l2-2"/><path d="m13 14 8-2"/><path d="m13 19 8-2"/>',
  ],
  [
    "Музыка и искусство",
    "Книга",
    '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  ],
  [
    "Музыка и искусство",
    "Том",
    '<path d="M10 2v8l3-3 3 3V2"/><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
  ],
  [
    "Музыка и искусство",
    "Блокнот",
    '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',
  ],
  [
    "Музыка и искусство",
    "Книги",
    '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
  ],
  [
    "Музыка и искусство",
    "Учёная шапочка",
    '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  ],
  [
    "Музыка и искусство",
    "Пергамент",
    '<path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/>',
  ],
  [
    "Музыка и искусство",
    "Подпись",
    '<path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284"/><path d="M3 21h18"/>',
  ],
  [
    "Наука и техника",
    "Атом",
    '<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/>',
  ],
  [
    "Наука и техника",
    "ДНК",
    '<path d="m10 16 1.5 1.5"/><path d="m14 8-1.5-1.5"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="m16.5 10.5 1 1"/><path d="m17 6-2.891-2.891"/><path d="M2 15c6.667-6 13.333 0 20-6"/><path d="m20 9 .891.891"/><path d="M3.109 14.109 4 15"/><path d="m6.5 12.5 1 1"/><path d="m7 18 2.891 2.891"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/>',
  ],
  [
    "Наука и техника",
    "Микроскоп",
    '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
  ],
  [
    "Наука и техника",
    "Колба",
    '<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"/><path d="M6.453 15h11.094"/><path d="M8.5 2h7"/>',
  ],
  [
    "Наука и техника",
    "Круглая колба",
    '<path d="M10 2v6.292a7 7 0 1 0 4 0V2"/><path d="M5 15h14"/><path d="M8.5 2h7"/>',
  ],
  [
    "Наука и техника",
    "Пробирка",
    '<path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5c-1.4 0-2.5-1.1-2.5-2.5V2"/><path d="M8.5 2h7"/><path d="M14.5 16h-5"/>',
  ],
  [
    "Наука и техника",
    "Магнит",
    '<path d="m12 15 4 4"/><path d="M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z"/><path d="m5 8 4 4"/>',
  ],
  [
    "Наука и техника",
    "Радиация",
    '<path d="M12 12h.01"/><path d="M14 15.4641a4 4 0 0 1-4 0L7.52786 19.74597 A 1 1 0 0 0 7.99303 21.16211 10 10 0 0 0 16.00697 21.16211 1 1 0 0 0 16.47214 19.74597z"/><path d="M16 12a4 4 0 0 0-2-3.464l2.472-4.282a1 1 0 0 1 1.46-.305 10 10 0 0 1 4.006 6.94A1 1 0 0 1 21 12z"/><path d="M8 12a4 4 0 0 1 2-3.464L7.528 4.254a1 1 0 0 0-1.46-.305 10 10 0 0 0-4.006 6.94A1 1 0 0 0 3 12z"/>',
  ],
  [
    "Наука и техника",
    "Биологическая опасность",
    '<circle cx="12" cy="11.9" r="2"/><path d="M6.7 3.4c-.9 2.5 0 5.2 2.2 6.7C6.5 9 3.7 9.6 2 11.6"/><path d="m8.9 10.1 1.4.8"/><path d="M17.3 3.4c.9 2.5 0 5.2-2.2 6.7 2.4-1.2 5.2-.6 6.9 1.5"/><path d="m15.1 10.1-1.4.8"/><path d="M16.7 20.8c-2.6-.4-4.6-2.6-4.7-5.3-.2 2.6-2.1 4.8-4.7 5.2"/><path d="M12 13.9v1.6"/><path d="M13.5 5.4c-1-.2-2-.2-3 0"/><path d="M17 16.4c.7-.7 1.2-1.6 1.5-2.5"/><path d="M5.5 13.9c.3.9.8 1.8 1.5 2.5"/>',
  ],
  [
    "Наука и техника",
    "Мозг",
    '<path d="M12 18V5"/><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"/><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"/><path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.464"/><path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.464"/><path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"/>',
  ],
  [
    "Наука и техника",
    "Плата",
    '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M11 9h4a2 2 0 0 0 2-2V3"/><circle cx="9" cy="9" r="2"/><path d="M7 21v-4a2 2 0 0 1 2-2h4"/><circle cx="15" cy="15" r="2"/>',
  ],
  [
    "Наука и техника",
    "Процессор",
    '<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
  ],
  [
    "Наука и техника",
    "Робот",
    '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  ],
  [
    "Наука и техника",
    "Робот с сообщением",
    '<path d="M12 6V2H8"/><path d="M15 11v2"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M20 16a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/><path d="M9 11v2"/>',
  ],
  [
    "Наука и техника",
    "Шестерня",
    '<path d="M11 10.27 7 3.34"/><path d="m11 13.73-4 6.93"/><path d="M12 22v-2"/><path d="M12 2v2"/><path d="M14 12h8"/><path d="m17 20.66-1-1.73"/><path d="m17 3.34-1 1.73"/><path d="M2 12h2"/><path d="m20.66 17-1.73-1"/><path d="m20.66 7-1.73 1"/><path d="m3.34 17 1.73-1"/><path d="m3.34 7 1.73 1"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="8"/>',
  ],
  [
    "Наука и техника",
    "Механизм",
    '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/>',
  ],
  [
    "Наука и техника",
    "Лампочка",
    '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  ],
  [
    "Наука и техника",
    "Батарея",
    '<path d="m11 7-3 5h4l-3 5"/><path d="M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935"/><path d="M22 14v-4"/><path d="M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936"/>',
  ],
  [
    "Наука и техника",
    "Вилка",
    '<path d="M12 22v-5"/><path d="M15 8V2"/><path d="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z"/><path d="M9 8V2"/>',
  ],
  [
    "Наука и техника",
    "Питание",
    '<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>',
  ],
  [
    "Наука и техника",
    "Вентилятор",
    '<path d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"/><path d="M12 12v.01"/>',
  ],
  [
    "Наука и техника",
    "Антенна",
    '<path d="M4 10a7.31 7.31 0 0 0 10 10Z"/><path d="m9 15 3-3"/><path d="M17 13a6 6 0 0 0-6-6"/><path d="M21 13A10 10 0 0 0 11 3"/>',
  ],
  [
    "Наука и техника",
    "Связь",
    '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
  ],
  [
    "Наука и техника",
    "Монитор",
    '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  ],
  [
    "Наука и техника",
    "Ноутбук",
    '<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
  ],
  [
    "Наука и техника",
    "Телефон",
    '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  ],
  [
    "Наука и техника",
    "Диск",
    '<path d="M10 16h.01"/><path d="M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M21.946 12.013H2.054"/><path d="M6 16h.01"/>',
  ],
  [
    "Наука и техника",
    "База данных",
    '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
  ],
  [
    "Наука и техника",
    "Код",
    '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
  ],
  [
    "Наука и техника",
    "Двоичный код",
    '<rect x="14" y="14" width="4" height="6" rx="2"/><rect x="6" y="4" width="4" height="6" rx="2"/><path d="M6 20h4"/><path d="M14 10h4"/><path d="M6 14h2v6"/><path d="M14 4h2v6"/>',
  ],
  [
    "Наука и техника",
    "Бесконечность",
    '<path d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"/>',
  ],
  [
    "Наука и техника",
    "Число пи",
    '<line x1="9" x2="9" y1="4" y2="20"/><path d="M4 7c0-1.7 1.3-3 3-3h13"/><path d="M18 20c-1.7 0-3-1.3-3-3V4"/>',
  ],
  [
    "Наука и техника",
    "Омега",
    '<path d="M3 20h4.5a.5.5 0 0 0 .5-.5v-.282a.52.52 0 0 0-.247-.437 8 8 0 1 1 8.494-.001.52.52 0 0 0-.247.438v.282a.5.5 0 0 0 .5.5H21"/>',
  ],
  [
    "Наука и техника",
    "Сигма",
    '<path d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2"/>',
  ],
  [
    "Наука и техника",
    "Циркуль",
    '<path d="m12.99 6.74 1.93 3.44"/><path d="M19.136 12a10 10 0 0 1-14.271 0"/><path d="m21 21-2.16-3.84"/><path d="m3 21 8.02-14.26"/><circle cx="12" cy="5" r="2"/>',
  ],
  [
    "Наука и техника",
    "Линейка",
    '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
  ],
  [
    "Наука и техника",
    "Молоток",
    '<path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/>',
  ],
  [
    "Наука и техника",
    "Гаечный ключ",
    '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>',
  ],
  [
    "Наука и техника",
    "Дрель",
    '<path d="M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z"/><path d="M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8"/><path d="M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3"/><path d="M18 6h4"/><path d="m5 10-2 8"/><path d="m7 18 2-8"/>',
  ],
  [
    "Наука и техника",
    "Наковальня",
    '<path d="M7 10H6a4 4 0 0 1-4-4 1 1 0 0 1 1-1h4"/><path d="M7 5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1 7 7 0 0 1-7 7H8a1 1 0 0 1-1-1z"/><path d="M9 12v5"/><path d="M15 12v5"/><path d="M5 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3 1 1 0 0 1-1 1H6a1 1 0 0 1-1-1"/>',
  ],
  [
    "Наука и техника",
    "Гайка",
    '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><circle cx="12" cy="12" r="4"/>',
  ],
  [
    "Спорт и игры",
    "Геймпад",
    '<line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/>',
  ],
  [
    "Спорт и игры",
    "Джойстик",
    '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
  ],
  [
    "Спорт и игры",
    "Игровая ручка",
    '<path d="M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2Z"/><path d="M6 15v-2"/><path d="M12 15V9"/><circle cx="12" cy="6" r="3"/>',
  ],
  [
    "Спорт и игры",
    "Кубик один",
    '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M12 12h.01"/>',
  ],
  [
    "Спорт и игры",
    "Кубик два",
    '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M15 9h.01"/><path d="M9 15h.01"/>',
  ],
  [
    "Спорт и игры",
    "Кубик три",
    '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M16 8h.01"/><path d="M12 12h.01"/><path d="M8 16h.01"/>',
  ],
  [
    "Спорт и игры",
    "Кубик четыре",
    '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M16 8h.01"/><path d="M8 8h.01"/><path d="M8 16h.01"/><path d="M16 16h.01"/>',
  ],
  [
    "Спорт и игры",
    "Кубик пять",
    '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M16 8h.01"/><path d="M8 8h.01"/><path d="M8 16h.01"/><path d="M16 16h.01"/><path d="M12 12h.01"/>',
  ],
  [
    "Спорт и игры",
    "Кубик шесть",
    '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M16 8h.01"/><path d="M16 12h.01"/><path d="M16 16h.01"/><path d="M8 8h.01"/><path d="M8 12h.01"/><path d="M8 16h.01"/>',
  ],
  [
    "Спорт и игры",
    "Игральные кости",
    '<rect width="12" height="12" x="2" y="10" rx="2" ry="2"/><path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"/><path d="M6 18h.01"/><path d="M10 14h.01"/><path d="M15 6h.01"/><path d="M18 9h.01"/>',
  ],
  [
    "Спорт и игры",
    "Трефы",
    '<path d="M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z"/><path d="M12 17.66L12 22"/>',
  ],
  [
    "Спорт и игры",
    "Пики",
    '<path d="M12 18v4"/><path d="M2 14.499a5.5 5.5 0 0 0 9.591 3.675.6.6 0 0 1 .818.001A5.5 5.5 0 0 0 22 14.5c0-2.29-1.5-4-3-5.5l-5.492-5.312a2 2 0 0 0-3-.02L5 8.999c-1.5 1.5-3 3.2-3 5.5"/>',
  ],
  [
    "Спорт и игры",
    "Бубны",
    '<path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z"/>',
  ],
  [
    "Спорт и игры",
    "Червы",
    '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',
  ],
  [
    "Спорт и игры",
    "Пазл",
    '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>',
  ],
  [
    "Спорт и игры",
    "Гантель",
    '<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',
  ],
  [
    "Спорт и игры",
    "Мяч",
    '<path d="M11.1 7.1a16.55 16.55 0 0 1 10.9 4"/><path d="M12 12a12.6 12.6 0 0 1-8.7 5"/><path d="M16.8 13.6a16.55 16.55 0 0 1-9 7.5"/><path d="M20.7 17a12.8 12.8 0 0 0-8.7-5 13.3 13.3 0 0 1 0-10"/><path d="M6.3 3.8a16.55 16.55 0 0 0 1.9 11.5"/><circle cx="12" cy="12" r="10"/>',
  ],
  [
    "Спорт и игры",
    "Ворота",
    '<path d="M12 13V2l8 4-8 4"/><path d="M20.561 10.222a9 9 0 1 1-12.55-5.29"/><path d="M8.002 9.997a5 5 0 1 0 8.9 2.02"/>',
  ],
  [
    "Спорт и игры",
    "Сила",
    '<path d="M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1"/><path d="M15 14a5 5 0 0 0-7.584 2"/><path d="M9.964 6.825C8.019 7.977 9.5 13 8 15"/>',
  ],
  [
    "Спорт и игры",
    "Спортсмен",
    '<circle cx="12" cy="5" r="1"/><path d="m9 20 3-6 3 6"/><path d="m6 8 6 2 6-2"/><path d="M12 10v4"/>',
  ],
  [
    "Спорт и игры",
    "Секундомер",
    '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
  ],
  [
    "Спорт и игры",
    "Байдарка",
    '<path d="M18 17a1 1 0 0 0-1 1v1a2 2 0 1 0 2-2z"/><path d="M20.97 3.61a.45.45 0 0 0-.58-.58C10.2 6.6 6.6 10.2 3.03 20.39a.45.45 0 0 0 .58.58C13.8 17.4 17.4 13.8 20.97 3.61"/><path d="m6.707 6.707 10.586 10.586"/><path d="M7 5a2 2 0 1 0-2 2h1a1 1 0 0 0 1-1z"/>',
  ],
  [
    "Спорт и игры",
    "Рыбалка",
    '<path d="m17.586 11.414-5.93 5.93a1 1 0 0 1-8-8l3.137-3.137a.707.707 0 0 1 1.207.5V10"/><path d="M20.414 8.586 22 7"/><circle cx="19" cy="10" r="2"/>',
  ],
  [
    "Спорт и игры",
    "Билет",
    '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
  ],
  [
    "Спорт и игры",
    "Волшебная палочка",
    '<path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/><path d="m14 7 3 3"/><path d="M5 6v4"/><path d="M19 14v4"/><path d="M10 2v2"/><path d="M7 8H3"/><path d="M21 16h-4"/><path d="M11 3H9"/>',
  ],
  [
    "Спорт и игры",
    "Шпион",
    '<path d="M14 18a2 2 0 0 0-4 0"/><path d="m19 11-2.11-6.657a2 2 0 0 0-2.752-1.148l-1.276.61A2 2 0 0 1 12 4H8.5a2 2 0 0 0-1.925 1.456L5 11"/><path d="M2 11h20"/><circle cx="17" cy="18" r="3"/><circle cx="7" cy="18" r="3"/>',
  ],
  ["Знаки и фигуры", "Круг контур", '<circle cx="12" cy="12" r="10"/>'],
  [
    "Знаки и фигуры",
    "Квадрат",
    '<rect width="18" height="18" x="3" y="3" rx="2"/>',
  ],
  [
    "Знаки и фигуры",
    "Треугольник",
    '<path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>',
  ],
  [
    "Знаки и фигуры",
    "Пятиугольник",
    '<path d="M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z"/>',
  ],
  [
    "Знаки и фигуры",
    "Шестиугольник",
    '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',
  ],
  [
    "Знаки и фигуры",
    "Восьмиугольник",
    '<path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"/>',
  ],
  [
    "Знаки и фигуры",
    "Прямоугольник",
    '<rect width="20" height="12" x="2" y="6" rx="2"/>',
  ],
  [
    "Знаки и фигуры",
    "Фигуры",
    '<path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z"/><rect x="3" y="14" width="7" height="7" rx="1"/><circle cx="17.5" cy="17.5" r="3.5"/>',
  ],
  [
    "Знаки и фигуры",
    "Куб",
    '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  ],
  [
    "Знаки и фигуры",
    "Кубики",
    '<path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"/><path d="m7 16.5-4.74-2.85"/><path d="m7 16.5 5-3"/><path d="M7 16.5v5.17"/><path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"/><path d="m17 16.5-5-3"/><path d="m17 16.5 4.74-2.85"/><path d="M17 16.5v5.17"/><path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"/><path d="M12 8 7.26 5.15"/><path d="m12 8 4.74-2.85"/><path d="M12 13.5V8"/>',
  ],
  [
    "Знаки и фигуры",
    "Пирамида",
    '<path d="M2.5 16.88a1 1 0 0 1-.32-1.43l9-13.02a1 1 0 0 1 1.64 0l9 13.01a1 1 0 0 1-.32 1.44l-8.51 4.86a2 2 0 0 1-1.98 0Z"/><path d="M12 2v20"/>',
  ],
  [
    "Знаки и фигуры",
    "Конус",
    '<path d="m20.9 18.55-8-15.98a1 1 0 0 0-1.8 0l-8 15.98"/><ellipse cx="12" cy="19" rx="9" ry="3"/>',
  ],
  [
    "Знаки и фигуры",
    "Цилиндр",
    '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/>',
  ],
  [
    "Знаки и фигуры",
    "Тор",
    '<ellipse cx="12" cy="11" rx="3" ry="2"/><ellipse cx="12" cy="12.5" rx="10" ry="8.5"/>',
  ],
  [
    "Знаки и фигуры",
    "Четыре ромба",
    '<path d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"/><path d="M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z"/><path d="M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z"/><path d="M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"/>',
  ],
  [
    "Знаки и фигуры",
    "Диафрагма",
    '<circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94"/><path d="M9.69 8h11.48"/><path d="m7.38 12 5.74-9.94"/><path d="M9.69 16 3.95 6.06"/><path d="M14.31 16H2.83"/><path d="m16.62 12-5.74 9.94"/>',
  ],
  [
    "Знаки и фигуры",
    "Петли",
    '<path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/>',
  ],
  [
    "Знаки и фигуры",
    "Узлы",
    '<path d="m10.586 5.414-5.172 5.172"/><path d="m18.586 13.414-5.172 5.172"/><path d="M6 12h12"/><circle cx="12" cy="20" r="2"/><circle cx="12" cy="4" r="2"/><circle cx="20" cy="12" r="2"/><circle cx="4" cy="12" r="2"/>',
  ],
  [
    "Знаки и фигуры",
    "Сеть",
    '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  ],
  [
    "Знаки и фигуры",
    "Развилка",
    '<circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"/><path d="M12 12v3"/>',
  ],
  [
    "Знаки и фигуры",
    "Три точки",
    '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
  ],
  [
    "Знаки и фигуры",
    "Крест контур",
    '<path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z"/>',
  ],
  ["Знаки и фигуры", "Плюс", '<path d="M5 12h14"/><path d="M12 5v14"/>'],
  [
    "Знаки и фигуры",
    "Косой крест",
    '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  ],
  [
    "Знаки и фигуры",
    "Равенство",
    '<line x1="5" x2="19" y1="9" y2="9"/><line x1="5" x2="19" y1="15" y2="15"/>',
  ],
  [
    "Знаки и фигуры",
    "Решётка",
    '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
  ],
  [
    "Знаки и фигуры",
    "Собака знак",
    '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
  ],
  [
    "Знаки и фигуры",
    "Проценты",
    '<line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  ],
  [
    "Знаки и фигуры",
    "Амперсанд",
    '<path d="M16 12h3"/><path d="M17.5 12a8 8 0 0 1-8 8A4.5 4.5 0 0 1 5 15.5c0-6 8-4 8-8.5a3 3 0 1 0-6 0c0 3 2.5 8.5 12 13"/>',
  ],
  [
    "Знаки и фигуры",
    "Авторское право",
    '<circle cx="12" cy="12" r="10"/><path d="M14.83 14.83a4 4 0 1 1 0-5.66"/>',
  ],
  [
    "Знаки и фигуры",
    "Переработка",
    '<path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/>',
  ],
  [
    "Знаки и фигуры",
    "Цикл",
    '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  ],
  [
    "Знаки и фигуры",
    "Внимание",
    '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  ],
  [
    "Знаки и фигуры",
    "Запрет",
    '<circle cx="12" cy="12" r="10"/><path d="M4.929 4.929 19.07 19.071"/>',
  ],
  ["Знаки и фигуры", "Галочка", '<path d="M20 6 9 17l-5-5"/>'],
  ["Знаки и фигуры", "Уголок", '<path d="m18 15-6-6-6 6"/>'],
  [
    "Знаки и фигуры",
    "Стрела вверх",
    '<path d="M9 19a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-6a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-7.086-7.086a1 1 0 0 0-1.414 0l-7.086 7.086a.707.707 0 0 0 .5 1.207H8a1 1 0 0 1 1 1z"/>',
  ],
  [
    "Знаки и фигуры",
    "Четыре стрелы",
    '<path d="M12 2v20"/><path d="m15 19-3 3-3-3"/><path d="m19 9 3 3-3 3"/><path d="M2 12h20"/><path d="m5 9-3 3 3 3"/><path d="m9 5 3-3 3 3"/>',
  ],
  [
    "Знаки и фигуры",
    "Диагональ",
    '<path d="M11 19H5v-6"/><path d="M13 5h6v6"/><path d="M19 5 5 19"/>',
  ],
  [
    "Знаки и фигуры",
    "Двойная стрелка",
    '<path d="m17 11-5-5-5 5"/><path d="m17 18-5-5-5 5"/>',
  ],
  [
    "Знаки и фигуры",
    "Зубчатый круг",
    '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/>',
  ],
  [
    "Знаки и фигуры",
    "Знак отличия",
    '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
  ],
  [
    "Люди и вещи",
    "Человек",
    '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  ],
  [
    "Люди и вещи",
    "Люди",
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
  ],
  [
    "Люди и вещи",
    "Младенец",
    '<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/>',
  ],
  [
    "Люди и вещи",
    "Портрет",
    '<path d="M16 2v2"/><path d="M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/><path d="M8 2v2"/><circle cx="12" cy="11" r="3"/><rect x="3" y="4" width="18" height="18" rx="2"/>',
  ],
  [
    "Люди и вещи",
    "Ладонь",
    '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  ],
  [
    "Люди и вещи",
    "Рукопожатие",
    '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  ],
  [
    "Люди и вещи",
    "Добро",
    '<path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95"/><path d="m2 15 6 6"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91"/>',
  ],
  [
    "Люди и вещи",
    "Рок",
    '<path d="M18 12.5V10a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4"/><path d="M14 11V9a2 2 0 1 0-4 0v2"/><path d="M10 10.5V5a2 2 0 1 0-4 0v9"/><path d="m7 15-1.76-1.76a2 2 0 0 0-2.83 2.82l3.6 3.6C7.5 21.14 9.2 22 12 22h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v5"/>',
  ],
  [
    "Люди и вещи",
    "Одобрение",
    '<path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/><path d="M7 10v12"/>',
  ],
  [
    "Люди и вещи",
    "Отпечаток",
    '<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
  ],
  [
    "Люди и вещи",
    "Глаз",
    '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  ],
  [
    "Люди и вещи",
    "Ухо",
    '<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>',
  ],
  [
    "Люди и вещи",
    "Очки",
    '<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2"/><path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2"/>',
  ],
  [
    "Люди и вещи",
    "Улыбка",
    '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
  ],
  [
    "Люди и вещи",
    "Смех",
    '<circle cx="12" cy="12" r="10"/><path d="M18 13a6 6 0 0 1-6 5 6 6 0 0 1-6-5h12Z"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
  ],
  [
    "Люди и вещи",
    "Грусть",
    '<circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
  ],
  [
    "Люди и вещи",
    "Злость",
    '<circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><path d="M7.5 8 10 9"/><path d="m14 9 2.5-1"/><path d="M9 10h.01"/><path d="M15 10h.01"/>',
  ],
  [
    "Люди и вещи",
    "Призрак",
    '<path d="M9 10h.01"/><path d="M15 10h.01"/><path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/>',
  ],
  [
    "Люди и вещи",
    "Пульс",
    '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  ],
  [
    "Люди и вещи",
    "Ритм",
    '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  ],
  [
    "Люди и вещи",
    "Шприц",
    '<path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/><path d="m14 4 6 6"/>',
  ],
  [
    "Люди и вещи",
    "Капсула",
    '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
  ],
  [
    "Люди и вещи",
    "Стетоскоп",
    '<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
  ],
  [
    "Люди и вещи",
    "Рубашка",
    '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  ],
  [
    "Люди и вещи",
    "Часы",
    '<path d="M12 10v2.2l1.6 1"/><path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05"/><path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05"/><circle cx="12" cy="12" r="6"/>',
  ],
  [
    "Люди и вещи",
    "Циферблат",
    '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  ],
  [
    "Люди и вещи",
    "Песочные часы",
    '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
  ],
  [
    "Люди и вещи",
    "Будильник",
    '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M6.38 18.7 4 21"/><path d="M17.64 18.67 20 21"/>',
  ],
  [
    "Люди и вещи",
    "Замок с ключом",
    '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  ],
  [
    "Люди и вещи",
    "Ножницы",
    '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
  ],
  [
    "Люди и вещи",
    "Нож",
    '<path d="M3 2v1c0 1 2 1 2 2S3 6 3 7s2 1 2 2-2 1-2 2 2 1 2 2"/><path d="M18 6h.01"/><path d="M6 18h.01"/><path d="M20.83 8.83a4 4 0 0 0-5.66-5.66l-12 12a4 4 0 1 0 5.66 5.66Z"/><path d="M18 11.66V22a4 4 0 0 0 4-4V6"/>',
  ],
  [
    "Люди и вещи",
    "Подарок",
    '<path d="M12 7v14"/><path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"/><rect x="3" y="7" width="18" height="4" rx="1"/>',
  ],
  [
    "Люди и вещи",
    "Шарик",
    '<path d="M12 16v1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v1"/><path d="M12 6a2 2 0 0 1 2 2"/><path d="M18 8c0 4-3.5 8-6 8s-6-4-6-8a6 6 0 0 1 12 0"/>',
  ],
  [
    "Люди и вещи",
    "Письмо",
    '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
  ],
  [
    "Люди и вещи",
    "Бумажный самолёт",
    '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  ],
  [
    "Люди и вещи",
    "Цепь",
    '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  ],
  [
    "Люди и вещи",
    "Скрепка",
    '<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',
  ],
  [
    "Люди и вещи",
    "Портфель",
    '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  ],
  [
    "Люди и вещи",
    "Сумка",
    '<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>',
  ],
  [
    "Люди и вещи",
    "Кресло",
    '<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M5 18v2"/><path d="M19 18v2"/>',
  ],
  [
    "Люди и вещи",
    "Лампа",
    '<path d="M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"/><path d="m14.207 4.793-3.414 3.414"/><path d="M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"/>',
  ],
];
const groups = motifs.map(
  (_, i) => ["Символы", "Животные", "Растения"][Math.floor(i / 12)],
);
function emblem(group, name, body, color = "#22375f", accent = "#ffd25d") {
  groups.push(group);
  motifs.push([name, body, color, accent]);
}
const shields = [
  "M-39 -41H39V0Q39 31 0 48Q-39 31 -39 0Z",
  "M0 -48Q16 -34 40 -34L34 11Q29 36 0 48Q-29 36 -34 11L-40 -34Q-16 -34 0 -48",
  "M-38 -44H38V36L0 48 -38 36Z",
  "M0 -46A42 46 0 1 1 0 46A42 46 0 1 1 0 -46",
  "M0 -49L44 0 0 49 -44 0Z",
];
const shieldNames = [
  "Французский",
  "Рыцарский",
  "Знамённый",
  "Овальный",
  "Ромбовидный",
];
for (let [i, d] of shields.entries()) {
  let marks = [
    ["", ""],
    ["со звездой", star(5)],
    [
      "со львом",
      motifs[18][1]
        .replaceAll(light, "currentColor")
        .replaceAll(ink, "currentColor")
        .replace("polygon", 'polygon fill="ACCENT"'),
    ],
    ["с крестом", motifs[4][1]],
    ["с короной", motifs[9][1]],
    ["с солнцем", star(12, 33)],
  ];
  for (let [label, mark] of marks) {
    let body =
      path(d) +
      '<g transform="scale(.86)">' +
      path(d, light) +
      '</g><g transform="scale(.76)">' +
      path(d) +
      "</g>";
    if (label === "со львом")
      mark =
        star(12, 39) +
        dot(0, 0, 31, "currentColor") +
        path("M-25 -9L-9 -4 0 13 9 -4 25 -9 12 23 0 30 -12 23Z", light) +
        mirror(dot(16, 3, 4, light));
    emblem(
      "Щиты",
      shieldNames[i] + " щит " + label,
      body +
        '<g transform="scale(' +
        (i === 4 ? 0.42 : 0.51) +
        ')" fill="ACCENT">' +
        mark +
        "</g>",
      ["#b93144", "#244888", "#117762", "#653492", "#192c49"][i],
    );
  }
}
for (let n of [3, 4, 5, 6, 7, 8, 9, 10, 12, 16, 20, 24]) {
  emblem("Звёзды", "Звезда, лучей — " + n, star(n, 18), "#d89218");
  emblem(
    "Звёзды",
    "Звезда с сердцевиной, лучей — " + n,
    star(n, 31) + dot(0, 0, 18, light),
    "#1e488c",
  );
  emblem(
    "Звёзды",
    "Сияние, лучей — " + n,
    petals(n, "M-6 -19L0 -49 6 -19Z") + dot(0, 0, 16, light),
    "#c14425",
  );
}
for (let n of [4, 5, 6, 7, 8, 10, 12, 16]) {
  emblem(
    "Орнаменты",
    "Розетка, лепестков — " + n,
    petals(n, "M0 0Q-25 -34 0 -49Q25 -34 0 0") +
      petals(n, "M0 0Q-10 -25 0 -36Q10 -25 0 0", light) +
      dot(0, 0, 9),
    "#bc3964",
  );
  emblem(
    "Орнаменты",
    "Круг из звёзд — " + n,
    repeat(
      n,
      (i) =>
        '<g transform="rotate(' +
        (360 * i) / n +
        ") translate(0 -35) scale(" +
        Math.min(0.33, 1.95 / n) +
        ')">' +
        star(5) +
        "</g>",
    ),
    "#d79917",
  );
  emblem(
    "Орнаменты",
    "Вертушка, лепестков — " + n,
    petals(n, "M0 -8Q-21 -23 0 -49Q-6 -28 0 -8") + dot(0, 0, 9, light),
    "#087963",
  );
  emblem(
    "Орнаменты",
    "Плетение, петель — " + n,
    repeat(
      n,
      (i) =>
        '<ellipse transform="rotate(' +
        (360 * i) / n +
        ')" cx="0" cy="-21" rx="13" ry="25" stroke="currentColor" stroke-width="5" fill="none"/>',
    ) + dot(0, 0, 8, light),
    "#703e98",
  );
}
for (let [category, title, markup] of symbols)
  emblem(
    category,
    title,
    '<g transform="translate(-48 -48) scale(4)" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round">' +
      markup +
      "</g>",
  );
for (let c of "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789") {
  let group = /[А-ЯЁ]/.test(c)
    ? "Кириллица"
    : /[A-Z]/.test(c)
      ? "Латиница"
      : "Цифры";
  emblem(
    group,
    (group === "Цифры" ? "Цифра " : "Буква ") + c,
    '<text x="0" y="31" font-family="Georgia,serif" font-size="90" font-weight="bold" text-anchor="middle">' +
      c +
      "</text>",
  );
}
const catalog = $("catalog"),
  query = $("searchSymbols"),
  allGroups = [...new Set(groups)];
catalog.add(new Option("Все разделы · " + motifs.length, ""));
for (let g of allGroups)
  catalog.add(new Option(g + " · " + groups.filter((x) => x === g).length, g));
catalog.value = "Животные";
function normalize(s) {
  return s.trim().toLowerCase().replaceAll("ё", "е");
}
function gallery() {
  let grid = $("elements"),
    term = normalize(query.value);
  grid.replaceChildren();
  let matches = 0;
  motifs.forEach(([t, m, c = "#37425b"], i) => {
    let g = groups[i];
    if (catalog.value && g !== catalog.value) return;
    if (term && !normalize(t + " " + g).includes(term)) return;
    matches++;
    let b = button(
      "elements",
      t,
      '<svg viewBox="-52 -52 104 104" color="' +
        c +
        '" fill="currentColor">' +
        art({ type: i }) +
        "</svg>",
      () =>
        change(() => {
          brushMode(false);
          let n = data.items.length % 5;
          let e = item(
            i,
            c,
            [300, 158, 442, 168, 432][n],
            [200, 168, 168, 274, 274][n],
            i < 12 ? 130 : 166,
          );
          bound(e);
          selected = data.items.push(e) - 1;
        }),
    );
    b.dataset.symbol = i;
  });
  $("symbolCount").textContent = matches + " из " + motifs.length;
  $("noMatches").hidden = !!matches;
  grid.scrollTop = 0;
}
query.oninput = () => {
  catalog.value = "";
  gallery();
};
catalog.onchange = () => {
  query.value = "";
  gallery();
};
gallery();
Object.assign(paths, {
  turn: "M20 10a8 8 0 1 0 0 5M20 4v6h-6",
  flip: "M12 2v20M8 6L2 18h6ZM16 6l6 12h-6Z",
  front: "M12 20V4m-7 7 7-7 7 7",
  back: "M12 4v16m-7-7 7 7 7-7",
});
function layers(e) {
  let box = $("layers");
  box.replaceChildren();
  box.hidden = !data.items.length;
  if (box.hidden) return;
  let sel = document.createElement("select");
  sel.setAttribute("aria-label", "Выбор слоя");
  sel.add(new Option("Выбрать слой", "-1"));
  data.items.forEach((v, i) =>
    sel.add(new Option(i + 1 + ". " + motifs[v.type][0], i)),
  );
  sel.value = selected;
  sel.onchange = () => {
    brushMode(false);
    selected = +sel.value;
    adjust();
    paint();
  };
  box.append(sel);
  if (!e) return;
  button("layers", "Повернуть на 15°", icon("turn"), () =>
    change(() => (e.angle = ((e.angle || 0) + 15) % 360)),
  );
  button("layers", "Отразить по горизонтали", icon("flip"), () =>
    change(() => (e.flip = !e.flip)),
  );
  for (let [step, t, id] of [
    [-1, "На слой ниже", "back"],
    [1, "На слой выше", "front"],
  ]) {
    button("layers", t, icon(id), () =>
      change(() => {
        data.items.splice(selected, 1);
        selected += step;
        data.items.splice(selected, 0, e);
      }),
    ).disabled = !data.items[selected + step];
  }
}
let positioning = false;
function positionMode(on) {
  positioning = on;
  $("moveOrigin").classList.toggle("on", on);
  $("moveOrigin").textContent = on ? "Готово" : "Двигать центр";
  $("moveOrigin").setAttribute("aria-pressed", on);
  $("preview").classList.toggle("positioning", on);
}
$("moveOrigin").onclick = () => {
  if (!positioning) {
    brushMode(false);
    selected = -1;
    adjust();
  }
  positionMode(!positioning);
  paint();
};
$("homeOrigin").onclick = () =>
  change(() => {
    let data = current();
    if (data.params) {
      delete data.params["cx" + data.direction];
      delete data.params["cy" + data.direction];
    }
  });
function paint() {
  let thumb = $("patternRow" + data.active)?.querySelector("svg");
  if (thumb) thumb.outerHTML = previewPattern(current());
  $("positionTools").hidden = !movable(current().direction);
  $("resetFills").disabled = !current().fills?.[layoutKey(current())];
  $("preview").innerHTML = svg(data, true);
  if (positioning) {
    let [x, y] = center({ ...current(), shape: data.shape });
    $("preview").firstChild.insertAdjacentHTML(
      "beforeend",
      '<g transform="translate(' +
        x +
        " " +
        y +
        ')" stroke="#354fe5" stroke-width="3"><circle r="23" fill="white"/><path d="M-16 0H16M0 -16V16M-10 -6L-16 0 -10 6M10 -6L16 0 10 6M-6 -10L0 -16 6 -10M-6 10L0 16 6 10" fill="none"/></g>',
    );
  }
  $("undo").disabled = !past.length;
  $("redo").disabled = !future.length;
}
function swatch(parent, obj, k, label) {
  let box = document.createElement("div");
  box.className = "swatch";
  box.title = label;
  box.innerHTML =
    icon("pen") + '<input type="color" aria-label="' + label + '">';
  let input = box.lastChild;
  input.value = obj[k];
  let started = false;
  function update() {
    box.style.background = input.value;
    let [r, g, b] = input.value
      .slice(1)
      .match(/../g)
      .map((x) => parseInt(x, 16));
    box.style.color = r * 0.3 + g * 0.59 + b * 0.11 > 155 ? "#222b42" : "white";
  }
  input.oninput = () => {
    if (!started) record();
    started = true;
    obj[k] = input.value;
    update();
    paint();
  };
  input.onchange = () => {
    if (obj[k].toLowerCase() !== input.value) input.oninput();
    started = false;
  };
  update();
  $(parent).append(box);
}
function removeSelectedItem() {
  if (!data.items[selected] || drag) return;
  change(() => {
    data.items.splice(selected, 1);
    selected = -1;
  });
}
let copiedItem = null;
let pasteOffset = 0;

function duplicateItem(source, step = 1) {
  change(() => {
    brushMode(false);
    const copy = clone(source);
    copy.x += (source.x > 300 ? -1 : 1) * 32 * step;
    copy.y += (source.y > 200 ? -1 : 1) * 22 * step;
    bound(copy);
    selected = data.items.push(copy) - 1;
  });
}

document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.isComposing || event.altKey || event.shiftKey ||
      event.target.isContentEditable || event.target.closest("input, textarea, select") ||
      drag || stroke) return;
  const item = data.items[selected];
  if (event.ctrlKey || event.metaKey) {
    // Physical keys also work with the Russian keyboard layout.
    const code = event.code || "Key" + event.key.toUpperCase();
    if (code === "KeyC" && item && !window.getSelection()?.toString()) {
      event.preventDefault();
      if (event.repeat) return;
      copiedItem = clone(item);
      pasteOffset = 0;
      toast("Элемент скопирован");
    } else if (code === "KeyV" && copiedItem) {
      event.preventDefault();
      if (!event.repeat) duplicateItem(copiedItem, (pasteOffset++ % 8) + 1);
    } else if (code === "KeyD" && item) {
      event.preventDefault();
      if (!event.repeat) duplicateItem(item);
    }
    return;
  }
  if (!item || event.repeat || !["Delete", "Backspace"].includes(event.key)) return;
  event.preventDefault();
  removeSelectedItem();
});
function adjust() {
  let a = $("adjust"),
    e = data.items[selected];
  a.replaceChildren();
  a.hidden = !e;
  $("hint").hidden = !!e;
  layers(e);
  let sizes = $("sizes");
  sizes.hidden = !e;
  sizes.replaceChildren();
  let t = $("tints");
  t.replaceChildren();
  t.hidden = !e;
  if (!e) return;
  let title = document.createElement("b");
  title.textContent = "Цвета элемента «" + motifs[e.type][0] + "»";
  t.append(title);
  swatch("tints", e, "color", "Цвет элемента");
  if (motifs[e.type][1].includes(light)) {
    e.accent ??= motifs[e.type][3] || "#fff3d4";
    swatch("tints", e, "accent", "Цвет деталей");
  }
  let i = 0;
  for (let c of new Set(motifs[e.type][1].match(fixedColor) || [])) {
    let key = "tint" + c;
    e[key] ??= c === "white" ? "#ffffff" : c;
    swatch("tints", e, key, "Дополнительный цвет " + ++i);
  }
  for (let [key, name] of [
    ["w", "Ширина"],
    ["h", "Высота"],
  ]) {
    let label = document.createElement("label");
    label.innerHTML =
      name +
      '<input id="size' +
      key +
      '" type="range" min="10" max="1800" value="' +
      (e[key] ?? e.size) +
      '">';
    sizes.append(label);
    let input = label.lastChild,
      started = false;
    input.oninput = () => {
      if (!started) record();
      started = true;
      e[key] = +input.value;
      paint();
    };
    input.onchange = () => (started = false);
  }
  button(
    "sizes",
    "Растянуть на весь флаг",
    "На весь флаг",
    () =>
      change(() => {
        let box = preview
          .querySelector('[data-item="' + selected + '"] .art')
          .getBBox();
        let width = data.shape === 1 ? 400 : 600;
        e.angle = 0;
        e.w = (100 * width) / box.width;
        e.h = 40000 / box.height;
        e.x = 300 - (((box.x + box.width / 2) * e.w) / 100) * (e.flip ? -1 : 1);
        e.y = 200 - ((box.y + box.height / 2) * e.h) / 100;
      }),
    "fitFlag",
  );
  button("adjust", "Вернуть исходный размер", "Сбросить размер", () =>
    change(() => {
      delete e.w;
      delete e.h;
    }),
  );
  button("adjust", "Дублировать (Ctrl+D / ⌘D)", icon("copy"), () => duplicateItem(e))
    .setAttribute("aria-keyshortcuts", "Control+D Meta+D");
  button("adjust", "Убрать элемент (Delete)", icon("trash"), removeSelectedItem)
    .setAttribute("aria-keyshortcuts", "Delete Backspace");
}
function layered(d) {
  if (d.stack) return d;
  let { shape, items, ...pattern } = d;
  return { shape, items, stack: [pattern], active: 0 };
}
function current() {
  return data.stack[data.active];
}
function setActive(i) {
  brushMode(false);
  selected = -1;
  data.active = i;
  render();
}
function stackPaint(d) {
  if (!d.stack) return background(d);
  return d.stack
    .map((layer, i) => {
      if (layer.hidden) return "";
      let paths = background({ ...layer, shape: d.shape });
      return (
        '<g data-pattern="' +
        i +
        '" opacity="' +
        (layer.opacity ?? 100) / 100 +
        '" pointer-events="' +
        (i === d.active ? "auto" : "none") +
        '">' +
        paths +
        "</g>"
      );
    })
    .join("");
}
paths.visible =
  "M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0";
paths.invisible = "M3 3l18 18M2 12q4-6 7-6m5 0q5 1 8 6l-3 4M5 8l-3 4q6 9 14 5";
$("plusPattern").onclick = () =>
  change(() => {
    brushMode(false);
    selected = -1;
    data.stack.push({
      direction: 7,
      colors: ["#173058", "#FFFFFF", "#F9BE32", "#DA414E"],
      count: 2,
      cut: true,
    });
    data.active = data.stack.length - 1;
  });
function previewPattern(p) {
  return svg({ ...p, shape: 0, items: [] });
}
function stackUI() {
  let list = $("patterns"),
    layer = current(),
    idx = data.active;
  list.replaceChildren();
  for (let i = data.stack.length - 1; i >= 0; i--) {
    let p = data.stack[i],
      name = patterns[p.direction];
    let row = document.createElement("div");
    row.className = "patternRow" + (i === idx ? " active" : "");
    row.id = "patternRow" + i;
    list.append(row);
    let pick = button(
      row.id,
      "Выбрать слой " + (i + 1) + " — " + name,
      previewPattern(p) + "<span>" + (i + 1) + ". " + name + "</span>",
      () => setActive(i),
    );
    pick.className = "pickPattern";
    pick.setAttribute("aria-pressed", i === idx);
    if (p.hidden) pick.style.opacity = ".45";
    button(
      row.id,
      p.hidden ? "Показать узор" : "Скрыть узор",
      icon(p.hidden ? "invisible" : "visible"),
      () => change(() => (p.hidden = !p.hidden)),
    );
  }
  let bar = $("patternBar");
  bar.replaceChildren();
  let state = document.createElement("span");
  state.textContent = layer.hidden ? "Слой скрыт" : "Слой " + (idx + 1);
  bar.append(state);
  for (let [step, t, id] of [
    [-1, "Опустить узор", "back"],
    [1, "Поднять узор", "front"],
  ]) {
    button(
      "patternBar",
      t,
      icon(id),
      () =>
        change(() => {
          data.stack.splice(idx, 1);
          data.active += step;
          data.stack.splice(data.active, 0, layer);
        }),
      id + "Pattern",
    ).disabled = !data.stack[idx + step];
  }
  button(
    "patternBar",
    "Дублировать узор",
    icon("copy"),
    () =>
      change(() => {
        data.stack.splice(idx + 1, 0, clone(layer));
        data.active++;
      }),
    "duplicatePattern",
  );
  button(
    "patternBar",
    "Удалить узор",
    icon("trash"),
    () =>
      change(() => {
        data.stack.splice(idx, 1);
        data.active = Math.min(idx, data.stack.length - 1);
      }),
    "deletePattern",
  ).disabled = data.stack.length === 1;
  let slider = $("opacity"),
    moving = false;
  slider.value = layer.opacity ?? 100;
  $("opacityText").textContent = slider.value + "%";
  slider.oninput = () => {
    if (!moving) record();
    moving = true;
    layer.opacity = +slider.value;
    $("opacityText").textContent = slider.value + "%";
    paint();
  };
  slider.onchange = () => (moving = false);
  $("cut").checked = !!layer.cut;
  $("cut").onchange = () => change(() => (layer.cut = $("cut").checked));
  $("stackOptions").hidden = false;
}

function render() {
  positionMode(false);
  stackUI();
  controls();
  for (let k of ["shape", "count", "direction"])
    Array.from($(k).children).forEach((b, i) => {
      let on =
        (k === "shape" ? data : current())[k] === i + (k === "count" ? 2 : 0);
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on);
    });
  $("colors").replaceChildren();
  for (let i = 0; i < current().count; i++) {
    if (i === 0 && current().cut)
      button("colors", "Вернуть цвет фона", "Фон", () =>
        change(() => (current().cut = false)),
      ).className = "transparentColor";
    else swatch("colors", current().colors, i, "Основной цвет " + (i + 1));
  }
  adjust();
  paint();
}
function bound(e) {
  let s = data.shape,
    max = [600, 500, 468, 580, 600][s];
  e.x = Math.min(max - 5, Math.max(s === 1 ? 105 : 5, e.x));
  let dy = s === 3 ? e.x / 3 : s === 4 ? Math.max(0, (e.x - 440) * 1.25) : 0;
  e.y = Math.min(395 - dy, Math.max(5 + dy, e.y));
}
let drag = null,
  preview = $("preview");
const picker = $("partPicker"),
  brushColor = $("ink");
let brushing = false,
  stroke = null;
function brushMode(on) {
  positionMode(false);
  brushing = on;
  preview.classList.toggle("brushing", on);
  $("brush").classList.toggle("on", on);
  $("brush").setAttribute("aria-pressed", on);
  $("brushTip").textContent = on
    ? "Проведите по участкам флага. Нажмите «Кисть» ещё раз, чтобы выйти."
    : "Нажмите на участок флага или символ, чтобы изменить цвет.";
  if (on) {
    selected = -1;
    adjust();
    paint();
  }
}
$("brush").onclick = () => brushMode(!brushing);
brushColor.parentElement.style.background = brushColor.value;
brushColor.oninput = () => {
  brushColor.parentElement.style.background = brushColor.value;
  brushMode(true);
};
$("resetFills").onclick = () =>
  change(() => delete current().fills[layoutKey(current())]);
function fillPart(part, color) {
  let data = current();
  data.fills ??= {};
  let map = (data.fills[layoutKey(data)] ??= {});
  map[part] = color;
  paint();
}
function dab(ev) {
  let p = document
    .elementFromPoint(ev.clientX, ev.clientY)
    ?.closest("[data-part]");
  if (
    !p ||
    !preview.contains(p) ||
    p.getAttribute("fill").toLowerCase() === brushColor.value
  )
    return;
  if (!stroke.started) {
    record();
    stroke.started = true;
  }
  fillPart(p.dataset.part, brushColor.value);
}
function placeOrigin(ev) {
  let pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(drag.matrix);
  let k = current().direction;
  current().params ??= {};
  current().params["cx" + k] = Math.round(pt.x);
  current().params["cy" + k] = Math.round(pt.y);
  let [x, y] = center({ ...current(), shape: data.shape });
  current().params["cx" + k] = x;
  current().params["cy" + k] = y;
  paint();
}
preview.onpointerdown = (ev) => {
  if (positioning) {
    let svg = preview.firstChild;
    if (!ev.target.closest("svg")) return;
    record();
    drag = {
      origin: true,
      id: ev.pointerId,
      matrix: svg.getScreenCTM().inverse(),
    };
    preview.setPointerCapture(ev.pointerId);
    placeOrigin(ev);
    return;
  }
  if (brushing) {
    if (ev.target.closest("[data-part]")) {
      stroke = { id: ev.pointerId };
      preview.setPointerCapture(ev.pointerId);
      dab(ev);
    }
    return;
  }
  let g = ev.target.closest("[data-item]");
  if (!g) return;
  selected = +g.dataset.item;
  let e = data.items[selected],
    matrix = g.ownerSVGElement.getScreenCTM().inverse();
  drag = {
    matrix,
    start: new DOMPoint(ev.clientX, ev.clientY).matrixTransform(matrix),
    x: e.x,
    y: e.y,
    id: ev.pointerId,
  };
  if (ev.target.dataset.resize) {
    drag.handle = ev.target.dataset.resize.split(",").map(Number);
    drag.w = e.w ?? e.size;
    drag.h = e.h ?? e.size;
  }
  preview.setPointerCapture(ev.pointerId);
  adjust();
  paint();
};
preview.onpointermove = (ev) => {
  if (stroke?.id === ev.pointerId) {
    dab(ev);
    return;
  }
  if (!drag || drag.id !== ev.pointerId) return;
  if (drag.origin) {
    placeOrigin(ev);
    return;
  }
  let pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(drag.matrix),
    e = data.items[selected];
  if (!drag.moved) record();
  drag.moved = true;
  if (drag.handle) {
    let [sx, sy] = drag.handle,
      a = ((e.angle || 0) * Math.PI) / 180,
      c = Math.cos(a),
      s = Math.sin(a);
    let dx = pt.x - drag.start.x,
      dy = pt.y - drag.start.y;
    let clamp = (v) => Math.min(1800, Math.max(10, v));
    e.w = clamp(drag.w + sx * (dx * c + dy * s));
    e.h = clamp(drag.h + sy * (dy * c - dx * s));
    e.x = drag.x + ((e.w - drag.w) * sx * c - (e.h - drag.h) * sy * s) / 2;
    e.y = drag.y + ((e.w - drag.w) * sx * s + (e.h - drag.h) * sy * c) / 2;
    bound(e);
    $("sizew").value = e.w;
    $("sizeh").value = e.h;
    paint();
    return;
  }
  e.x = drag.x + pt.x - drag.start.x;
  e.y = drag.y + pt.y - drag.start.y;
  bound(e);
  paint();
};
preview.onlostpointercapture = () => {
  drag = null;
  stroke = null;
};
preview.onclick = (ev) => {
  if (brushing || positioning) return;
  let p = ev.target.closest("[data-part]");
  if (!p) return;
  let part = p.dataset.part,
    started = false;
  picker.value = p.getAttribute("fill");
  picker.style.left = ev.clientX + "px";
  picker.style.top = ev.clientY + "px";
  picker.oninput = () => {
    if (!started) record();
    started = true;
    fillPart(part, picker.value);
  };
  selected = -1;
  adjust();
  paint();
  picker.click();
};
load();
