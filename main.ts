// Letter Market — program penyerahan entry.
//
// Tugasnya cuma tiga langkah: salin game/ dan screenshots/ dari samping
// script ini ke direktori output, lalu minta pustaka dossier make.fun
// menulis dossier.json dari keduanya. Tidak ada jaringan di sini, hanya
// memindahkan berkas dan menulis satu dokumen JSON.
//
// Dijalankan sebagai `node main.ts` (Node 22, type stripping). Direktori
// output dibaca dari MAKEFUN_OUTPUT_DIR, atau '/output' bila tak diset.

import {
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

// ------------------------------------------------------------------ batas

// Batas yang dipakai buildDossier, sama dengan gate bounty ini.
const DOSSIER_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: GAME_PATH_MAX_BYTES,
};

const SHOT_NAME = /^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/;
const PNG_HEAD = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const JPEG_HEAD = [0xff, 0xd8, 0xff];

const utf8Len = (s: string): number => Buffer.byteLength(s, 'utf8');

const startsWithBytes = (buf: Uint8Array, head: readonly number[]): boolean =>
  head.every((b, i) => buf[i] === b);

// ------------------------------------------------------- pemeriksaan game/

// Menelusuri game/ sekali jalan dan mencatat setiap pelanggaran batas:
// entri terlalu banyak, byte terlalu banyak, path terlalu panjang,
// symlink atau berkas istimewa, dan index.html yang hilang atau gemuk.
function checkGameTree(root: string): string[] {
  const faults: string[] = [];
  if (!existsSync(root)) return ['game/ hilang: tidak ada direktori game/ di output'];
  if (!lstatSync(root).isDirectory()) return ['game/ bukan direktori'];

  let entries = 0;
  let total = 0;
  const walk = (dir: string, rel: string): void => {
    for (const item of readdirSync(dir, { withFileTypes: true })) {
      const path = rel === '' ? item.name : `${rel}/${item.name}`;
      entries += 1;
      if (entries > DOSSIER_CAPS.game_max_files!) {
        faults.push(`game/: ${entries} entri (berkas + direktori), melebihi batas ${DOSSIER_CAPS.game_max_files}`);
        return;
      }
      if (utf8Len(path) > GAME_PATH_MAX_BYTES) {
        faults.push(`game/${path}: panjang path ${utf8Len(path)} byte, melebihi batas ${GAME_PATH_MAX_BYTES}`);
      }
      const full = join(dir, item.name);
      if (item.isDirectory()) {
        walk(full, path);
      } else if (item.isFile()) {
        total += lstatSync(full).size;
        if (total > DOSSIER_CAPS.game_max_bytes!) {
          faults.push(`game/: total ${total} byte, melebihi batas ${DOSSIER_CAPS.game_max_bytes}`);
          return;
        }
      } else {
        faults.push(`game/${path}: symlink atau berkas istimewa (game/ hanya berisi berkas dan direktori biasa)`);
      }
    }
  };
  walk(root, '');

  const page = join(root, 'index.html');
  if (!existsSync(page)) {
    faults.push('game/index.html hilang: game harus punya index.html di root game/');
  } else if (!lstatSync(page).isFile()) {
    faults.push('game/index.html bukan berkas biasa');
  } else if (lstatSync(page).size > INDEX_HTML_MAX_BYTES) {
    faults.push(`game/index.html: ${lstatSync(page).size} byte, melebihi batas ${INDEX_HTML_MAX_BYTES}`);
  }
  return faults;
}

// ------------------------------------------------- pemeriksaan screenshots/

// Memeriksa screenshots/ dan mencatat setiap pelanggaran: direktori
// hilang atau kosong, berkas terlalu banyak, nama tak sesuai pola,
// berkas terlalu besar, atau isi yang bukan PNG maupun JPEG.
function checkShots(root: string): string[] {
  const faults: string[] = [];
  if (!existsSync(root)) return ['screenshots/ hilang: tidak ada direktori screenshots/ di output'];
  if (!lstatSync(root).isDirectory()) return ['screenshots/ bukan direktori'];

  const names = readdirSync(root, { withFileTypes: true })
    .filter((item) => item.isFile() && !item.name.startsWith('.'))
    .map((item) => item.name);
  if (names.length === 0) return ['screenshots/ kosong: tidak ada gambar di dalamnya'];

  const shotMax = Math.min(DOSSIER_CAPS.screenshots!.max, DOSSIER_MAX_IMAGES);
  if (names.length > shotMax) {
    faults.push(`screenshots/: ${names.length} berkas, melebihi batas ${shotMax}`);
  }
  for (const name of names) {
    const full = join(root, name);
    if (!SHOT_NAME.test(name)) {
      faults.push(`screenshots/${name}: nama tidak cocok pola (huruf/angka/._-, 1-128 karakter, tidak diawali . atau -)`);
    }
    const size = lstatSync(full).size;
    if (size > DOSSIER_CAPS.screenshots!.max_bytes) {
      faults.push(`screenshots/${name}: ${size} byte, melebihi batas ${DOSSIER_CAPS.screenshots!.max_bytes} (256 KiB)`);
      continue;
    }
    const head = new Uint8Array(readFileSync(full).subarray(0, 8));
    if (!startsWithBytes(head, PNG_HEAD) && !startsWithBytes(head, JPEG_HEAD)) {
      faults.push(`screenshots/${name}: bukan PNG (89 50 4E 47 0D 0A 1A 0A) maupun JPEG (FF D8 FF)`);
    }
  }
  return faults;
}

// ------------------------------------------------------------- laporan tolak

// Laporan penolakan ke stderr: pesan DossierError di atas, lalu semua
// pelanggaran yang ditemukan pemeriksa di atas, satu per baris.
function reportRejection(outDir: string, err: DossierError): void {
  const faults = [...checkGameTree(join(outDir, 'game')), ...checkShots(join(outDir, 'screenshots'))];
  const lines = [
    'DITOLAK: dossier tidak dapat dibuat.',
    `  alasan: ${err.message}`,
    ...(err.limit !== null ? [`  batas: ${err.limit}`] : []),
    ...(faults.length > 0
      ? ['  pelanggaran yang ditemukan:', ...faults.map((f) => `    - ${f}`)]
      : ['  (pemeriksa ulang tidak menemukan pelanggaran lain di game/ dan screenshots/)']),
  ];
  console.error(lines.join('\n'));
}

// -------------------------------------------------------------------- utama

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });

  const gameSrc = join(here, 'game');
  if (existsSync(gameSrc)) cpSync(gameSrc, join(outDir, 'game'), { recursive: true });

  const shotsSrc = join(here, 'screenshots');
  if (existsSync(shotsSrc)) {
    mkdirSync(join(outDir, 'screenshots'), { recursive: true });
    cpSync(shotsSrc, join(outDir, 'screenshots'), { recursive: true });
  }

  let dossier: Uint8Array;
  try {
    dossier = buildDossier(outDir, DOSSIER_CAPS);
  } catch (err) {
    if (err instanceof DossierError) {
      reportRejection(outDir, err);
      process.exit(1);
    }
    throw err;
  }

  const dossierPath = join(outDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  if (statSync(dossierPath).size > DOSSIER_MAX_BYTES) {
    console.error(`DITOLAK: dossier.json ${statSync(dossierPath).size} byte, melebihi batas ${DOSSIER_MAX_BYTES}`);
    process.exit(1);
  }
}

main();
