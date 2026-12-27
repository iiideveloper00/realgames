/** 長度。Math.hypot 每叫一次就配置一小塊記憶體，一秒叫幾萬次會逼出回收停頓 */
export const hyp = (a: number, b: number) => Math.sqrt(a * a + b * b)
export const hyp3 = (a: number, b: number, c: number) => Math.sqrt(a * a + b * b + c * c)
