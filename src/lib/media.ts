// Finds client files in Assets/media by slot number, e.g. "T-01-gary-vee.mp4".
const files = import.meta.glob<string>(
  '/Assets/media/*.{mp4,webm,jpg,jpeg,png,webp,avif,svg}',
  { eager: true, query: '?url', import: 'default' },
);
const subs = import.meta.glob<string>('/Assets/media/*.{srt,vtt}', {
  eager: true, query: '?raw', import: 'default',
});

const pick = (src: Record<string, string>, id: string, ext: RegExp) => {
  const hit = Object.entries(src).find(([path]) => {
    const name = path.split('/').pop()!.toLowerCase();
    const key = id.toLowerCase();
    return ext.test(name) && (name.startsWith(key + '-') || name.startsWith(key + '.'));
  });
  return hit?.[1];
};

export function findMedia(id: string) {
  const sub = pick(subs, id, /\.(srt|vtt)$/);
  return {
    video: pick(files, id, /\.(mp4|webm)$/),
    image: pick(files, id, /\.(jpe?g|png|webp|avif|svg)$/),
    captions: sub && 'data:text/vtt;charset=utf-8,' + encodeURIComponent(toVtt(sub)),
  };
}

const toVtt = (text: string) => {
  const t = text.replace(/^\uFEFF/, '').replace(/\r/g, '');
  return t.startsWith('WEBVTT')
    ? t
    : 'WEBVTT\n\n' + t.replace(/(\d\d:\d\d:\d\d),(\d{3})/g, '$1.$2');
};
