import { toPixelArt } from "@shared/ui-toolkit/pixel-sprite";


const ISLAND_PALETTE = {
    k: "#1b2338",
    n: "#26315a",
    m: "#2c377a",
    s: "#333dad",
} as const;

const ISLAND_ROWS = [
    ".....n.....................................................................n........",
    "....nn.....n...............................................................nn...n...",
    "...nnn....nn..............................................................nnnn.nn...",
    "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..",
    ".mnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnm.",
    "..mnnnnnmmnnnnnnnnnnnnnmnnnnnnnnnnnnnnnnmmnnnnnnnnnnnnnnnnmnnnnnnnnnnnmnnnnnnnnnnm..",
    "...mnnkskknmnknnkmnnkkkkknknnnnknkksknnnkknkmnkknkkkkmmnkkmsnkksknkkkkkkkknmkkknm...",
    "....mknnksnknkkkknknkkknnkkkkkknkknsnnskkkkkknnnkkkkkkknkkkkknknkkkkkknnnkknmkkm....",
    ".....mkmkkkkkkkkkkkkkkkkkkkkkkskkskkkmkkkkkskkkkkkkkkkkmmkkmkkkmkmkkkkkkkkkkkkm.....",
    ".......mkmkkkkkkkkskskkkkkkkkkkkkkkkkkkkkmkmkkkmkkkkkkkkkkkkkkkkkskkkkkskmkmkm......",
    "........mkskkkkkkkkkkkkkkmkkkkkkkkkkkkkkkkskkkkkkkkkskkkkkmkkmkkkkkkkkkkkkkm........",
    "..........mkmkkkkksmkkkkkkkkkkkkkskkkkkkkkkkkkkkkkkkkksskkkkkkkskkkkkkkkkkm.........",
    "............mkkkkkkmkkkkkkkkkkkkkkkkkmkkkkkmkkkkkkkkkkkkkkkkkkkkkkkmkmkkm...........",
    "..............mkkkkkkkkkkmkkkkkkkkkkkkkksskkkkskkkkkkkkkkkkkkkkskkkkkkkm............",
    "................mkkkkkmkkkkkskkkkkkkkkkkskkkkkkkskkkkkkkkkkkkkkkkkkkkm..............",
    "...................mkkkkkkkkkmmkkkkkkkkkkskkkkkskkkkkkkkkkmkkkkkkskm................",
    ".....................mkkkkmsmkkkkkkkkkkkkskkkkskkkkkkkkkkkkkkkkkm...................",
    "........................mkkkkmkkkmskkkkkkmmkkkkkkkkkkkkkkkkkkkm.....................",
    "...........................mkkkkkkkkkkkkkkkkkkmkkkkkkkkkkkkm........................",
    "..............................mkkkkkkkkkkkkkskkkkkkkmkkkkm..........................",
    ".................................mkkmkkkkkkkkkkkkkkkkkm.............................",
    "....................................mkskkkkkkkskkkkm................................",
    ".......................................mkmkkkkkkm...................................",
    ".........................................mkkkm......................................",
    ".........................................m.m.m......................................",
    ".........................................m...m......................................",
    ".............................................m......................................",
    ".............................................m......................................",
];

const ISLAND_ART = toPixelArt(ISLAND_ROWS, ISLAND_PALETTE);

export { ISLAND_ART };
