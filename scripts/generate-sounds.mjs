import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(__dirname, '..', 'public', 'sounds');

function createToneWav(filename, freq = 880, duration = 2, sampleRate = 44100) {
  const numSamples = sampleRate * duration;
  const buffer = Buffer.alloc(44 + numSamples * 2);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * 2, 40);
  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const envelope = t < 0.05 ? t / 0.05 : t > duration - 0.1 ? (duration - t) / 0.1 : 1;
    const sample = Math.sin(2 * Math.PI * freq * t) * envelope * 0.3;
    buffer.writeInt16LE(Math.floor(sample * 32767), 44 + i * 2);
  }
  fs.writeFileSync(path.join(dir, filename), buffer);
}

if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

createToneWav('danger-alarm.mp3', 880, 2);
createToneWav('warning.mp3', 660, 2);
createToneWav('emergency.mp3', 990, 2);

console.log('Generated alarm sound files in public/sounds/');
