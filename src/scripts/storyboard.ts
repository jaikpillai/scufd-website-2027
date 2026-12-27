// Mux makes a storyboard for every video: one picture holding a grid of small frames, plus a WebVTT
// list saying which frame covers which seconds. The seek bar uses it for its preview stills.
export interface Frame { to: number; x: number; y: number; w: number; h: number }
export interface Board { src: string; frames: Frame[]; width: number; height: number; duration: number }

const boards = new Map<string, Promise<Board | null>>();
const secs = (t: string) => t.split(':').reduce((a, n) => a * 60 + Number(n), 0);
const CUE = /[\d:.]+ --> ([\d:.]+)\s+(\S+?)#xywh=(\d+),(\d+),(\d+),(\d+)/g;

/** Read once per video, then shared. Null if Mux has no storyboard for it (yet). */
export function storyboard(id: string): Promise<Board | null> {
  let board = boards.get(id);
  if (!board) {
    board = fetch(`https://image.mux.com/${id}/storyboard.vtt?format=webp`)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`Storyboard ${r.status}`))))
      .then((text) => {
        const frames: Frame[] = [];
        let src = '';
        for (const [, to, url, x, y, w, h] of text.matchAll(CUE)) {
          src = url;
          frames.push({ to: secs(to), x: +x, y: +y, w: +w, h: +h });
        }
        if (!frames.length) return null;
        new Image().src = src; // start loading the picture now, so the first still is ready
        return {
          src, frames,
          width: Math.max(...frames.map((f) => f.x + f.w)),
          height: Math.max(...frames.map((f) => f.y + f.h)),
          duration: frames[frames.length - 1].to,
        };
      })
      .catch(() => { boards.delete(id); return null; }); // try again next time
    boards.set(id, board);
  }
  return board;
}
