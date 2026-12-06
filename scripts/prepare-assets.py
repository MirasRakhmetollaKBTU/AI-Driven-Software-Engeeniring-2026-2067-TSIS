"""Check the selected TTF cmap and copy only those faces and their OFL notices."""
from pathlib import Path
from shutil import copyfile
import hashlib
import struct

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'docs' / 'fonts'
DEST = ROOT / 'public' / 'assets' / 'fonts'
FACES = (
    ('EXO 2', 'Exo2-VariableFont_wght.ttf', 'exo2'),
    ('IBM_Plex_Sans', 'IBMPlexSans-VariableFont_wdth,wght.ttf', 'plex-sans'),
    ('IBM_Plex_Mono', 'IBMPlexMono-Regular.ttf', 'plex-mono'),
)
KAZAKH = 'ӘәҒғҚқҢңӨөҰұҮүҺһІі'


def glyphs(data):
    def u16(pos):
        return struct.unpack_from('>H', data, pos)[0]

    def u32(pos):
        return struct.unpack_from('>I', data, pos)[0]

    for record in range(12, 12 + 16 * u16(4), 16):
        if data[record:record + 4] == b'cmap':
            cmap = u32(record + 8)
            break
    else:
        raise ValueError('Missing cmap')

    found = set()
    for record in range(cmap + 4, cmap + 4 + 8 * u16(cmap + 2), 8):
        if u16(record) not in (0, 3):
            continue
        table = cmap + u32(record + 4)
        kind = u16(table)
        if kind == 12:
            for group in range(table + 16, table + 16 + 12 * u32(table + 12), 12):
                start, end, first = struct.unpack_from('>III', data, group)
                found.update(c for c in map(ord, KAZAKH) if start <= c <= end and first + c - start)
        if kind == 4:
            count = u16(table + 6) // 2
            for index in range(count):
                seg = table + 14 + 2 * index
                end, start = u16(seg), u16(seg + 2 * count + 2)
                delta = u16(seg + 4 * count + 2)
                offset_pos = seg + 6 * count + 2
                offset = u16(offset_pos)
                for code in map(ord, KAZAKH):
                    if start <= code <= end:
                        mapped = u16(offset_pos + offset + 2 * (code - start)) if offset else code
                        if (not offset or mapped) and ((mapped + delta) & 0xffff):
                            found.add(code)
    return ''.join(c for c in KAZAKH if ord(c) not in found)


def version(data):
    for record in range(12, 12 + 16 * struct.unpack_from('>H', data, 4)[0], 16):
        if data[record:record + 4] == b'head':
            head = struct.unpack_from('>I', data, record + 8)[0]
            return struct.unpack_from('>I', data, head + 4)[0] / 65536
    raise ValueError('Missing head table')


if __name__ == '__main__':
    DEST.mkdir(parents=True, exist_ok=True)
    for folder, filename, slug in FACES:
        binary = SOURCE / folder / filename
        license_file = binary.with_name('OFL.txt')
        data = binary.read_bytes()
        notice = license_file.read_text(encoding='utf-8-sig')
        if 'SIL OPEN FONT LICENSE' not in notice or 'Version 1.1' not in notice:
            raise ValueError(f'Unexpected license notice for {filename}')
        missing = glyphs(data)
        copyfile(binary, DEST / f'{slug}.ttf')
        copyfile(license_file, DEST / f'{slug}-OFL.txt')
        print(f'{filename} | head revision {version(data):.4f} | {len(data)} bytes | SHA-256 {hashlib.sha256(data).hexdigest()}')
        print(f"  missing codepoints: {', '.join(f'U+{ord(c):04X}' for c in missing) or 'none (18/18)'}")
