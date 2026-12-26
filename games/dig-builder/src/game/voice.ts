/** 台詞與字幕。只有列在 HAVE 的才會出聲並顯示字幕；語音檔放 public/audio/v/<代號>.m4a，用到才載入 */
export const LINES: Record<string, [string, string]> = {
  m1: ['foreman', '開工！小心旁邊的水管。'],
  m2: ['foreman', '先填土，再推平。'],
  m3: ['signal', '鋼梁來了，慢慢吊。'],
  m4: ['foreman', '颱風來了，快補堤防！'],
  m6: ['foreman', '從上面開始挖！'],
  m7: ['foreman', '舉到線，就放開！'],
  m8: ['signal', '一片一片，慢慢來。'],
  m9: ['signal', '水下來了，快挖水溝！'],
  dig: ['foreman', '照著藍圖挖！'],
  level: ['foreman', '推平就好！'],
  pile: ['foreman', '先打樁，才站得穩！'],
  pour: ['foreman', '來，把它灌滿！'],
  lift: ['signal', '聽我指揮，慢慢放。'],
  done1: ['foreman', '漂亮，做得好！'],
  done2: ['girl', '哇，蓋好了！'],
  done3: ['signal', '全部到位，收工！'],
  full: ['foreman', '哇，好功夫！'],
  slide: ['foreman', '小心，要塌了！'],
  pipe: ['foreman', '水管破了，快關水！'],
  over: ['signal', '太重了，靠近一點！'],
  find: ['girl', '你看，挖到寶物了！'],
  crack: ['foreman', '太用力了，輕一點！'],
};
/** 使用者聽過小樣、同意之後才整批製作，做好再把代號加進來 */
export const HAVE = new Set<string>([]);
export const NAME: Record<string, string> = { foreman: '師傅', signal: '指揮手', girl: '小妹妹' };
