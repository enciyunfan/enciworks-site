import type { GuideCopy } from "./types";

/* The numbers come from tools/hexie_tables.py, which works them out from the geometry alone. */
export const hexagonCount: Record<string, GuideCopy> = {
  en: {
    title: "How many hexagons for a quilt? Papers and fabric by size",
    description: "How many EPP hexagons a baby, throw, twin, queen or king quilt takes in four hexie sizes, how much fabric to buy, and a quick way to check any chart.",
    h1: "How many hexagons do you need for a quilt?",
    lead: "A 50 × 60 inch throw takes 1,224 hexagons with 1-inch sides, and a 90 × 95 inch queen takes 3,416. Hexagons for English paper piecing are measured along one side, not across, so a 1-inch hexie is about 1¾ inches from flat edge to flat edge.",
    blocks: [
      { h: "Hexagons by quilt size", table: { head: ["Quilt, inches", "¾ in", "1 in", "1¼ in", "1½ in"], rows: [
        ["Pillow, 16 × 16", "195", "110", "72", "56"],
        ["Baby, 36 × 45", "1,188", "675", "440", "306"],
        ["Throw, 50 × 60", "2,115", "1,224", "783", "552"],
        ["Twin, 66 × 90", "4,130", "2,385", "1,548", "1,080"],
        ["Queen, 90 × 95", "5,994", "3,416", "2,205", "1,558"],
        ["King, 108 × 108", "8,148", "4,599", "2,958", "2,107"],
      ] }, after: [
        "These counts are whole hexagons, set in straight columns with their points to the left and right. Once all four edges are trimmed straight, the quilt is at least the size shown. A quilt with its zigzag edge left on needs slightly fewer.",
        "There is no single standard for quilt sizes. Measure your bed or an existing quilt if the size matters.",
      ] },
      { h: "Work it out for any size", p: ["`W` and `H` are the width and height of the finished quilt and `s` is the side of the hexagon, all in the same unit. Round both results up, then multiply them."],
        code: "columns = 1 + (W − s) ÷ (1.5 × s)\nrows    = H ÷ (1.732 × s) + 0.5",
        after: ["For the throw with 1-inch hexies: 33.7 becomes 34 columns and 35.1 becomes 36 rows. 34 × 36 = 1,224."] },
      { h: "Check any chart in ten seconds", p: [
        "Divide the area of the quilt by the area of one hexagon, which is 2.598 × side × side. No chart can go below that number, because the hexagons would not cover the quilt.",
        "For a 60 × 80 inch quilt with 1-inch hexies that is 4,800 ÷ 2.598, or 1,848. The real count is a few percent higher because of the edges. If a chart is far above or below that, it uses another size or measures the hexagon across.",
      ] },
      { h: "How many hexagons from a yard of fabric", table: { stack: true, head: ["Hexagon side", "With ¼ in to fold over", "With ⅜ in to fold over"], rows: [
        ["¾ in", "380 per yard, strips 1⅞ in", "272 per yard, strips 2⅛ in"],
        ["1 in", "256 per yard, strips 2¼ in", "196 per yard, strips 2½ in"],
        ["1¼ in", "169 per yard, strips 2¾ in", "144 per yard, strips 3 in"],
        ["1½ in", "121 per yard, strips 3⅛ in", "100 per yard, strips 3⅜ in"],
      ] }, after: ["This is for fabric with 42 inches of usable width, cut into strips across the width, with the hexagons side by side in each strip. It includes nothing extra for matching prints, cutting mistakes or shrinking."] },
      { h: "An example: a flower garden throw", p: ["Take the 50 × 60 inch throw with 1-inch hexies and ¼ inch to fold over. Each flower has one center and six petals, with a single row of path hexagons between the flowers."],
        table: { stack: true, head: ["Part", "Hexagons", "Strips of 2¼ in", "Fabric to buy"], rows: [
          ["Centers", "102", "7", "½ yard"],
          ["Petals", "612", "39", "2½ yards"],
          ["Path", "510", "32", "2 yards"],
          ["Together", "1,224", "78", "5 yards"],
        ] }, after: ["That is if all petals are cut from one fabric. Every extra fabric is rounded up on its own, so a scrappy quilt needs more in total. Backing, batting and binding are not included."] },
      { h: "You need fewer papers than hexagons", p: [
        "A paper can come out once all six sides of its hexagon are sewn, and then it can be used again. If you use each paper twice, the throw needs 612 papers instead of 1,224.",
        "How far you can go depends on how soon you join the flowers. If you never have more than six loose flowers waiting, the throw has about 200 papers in use at a time.",
        "On one sheet of Letter or A4 paper there is room for 21 hexagons with 1-inch sides. Print at 100 percent and measure one side before you print the rest.",
      ] },
      { h: "Doing this on an iPhone or iPad", p: ["PaperHex works out hexagons, papers and fabric for your own size and layout, prints the papers and keeps track of the flowers you have sewn. It is coming to the App Store: https://enciworks.top/paperhex/"] },
    ],
    sources: [
      { label: "Missouri Star Quilt Company: Quilt sizes chart", url: "https://www.missouriquiltco.com/blogs/missouri-star-blog/quilt-sizes-chart-every-standard-size-from-crib-to-king" },
      { label: "Debby Kratovil: Cutting hexagons for English paper piecing, on measuring the side and 2½ inch strips for 1-inch hexies", url: "https://debbykratovilquilts.blogspot.com/2019/08/cutting-hexagons-for-english-paper.html" },
    ],
  },
};
