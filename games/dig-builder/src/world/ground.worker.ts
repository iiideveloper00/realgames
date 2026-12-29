import { initialGround } from './initial';
void initialGround().then(data=>{
  const buffers=[...Object.values(data.a), data.hard, data.st].map(a=>a.buffer);
  self.postMessage(data, {transfer:[...buffers,data.outer.B]});
});
