// 부정 검사 — 측정용 문장 전부를 번역해 두 방향으로 본다.
//   ① 부정이 없는 문장에서 아니다·못하다·금지 같은 부정 글로스가 나오는가 ("안는다 → 아니다")
//   ② 부정이 있는 문장에서 부정 글로스가 하나도 안 나오는가 ("안 먹었어요 → 먹다")
// 둘 다 뜻이 뒤집힌다. 표현률로는 절대 안 잡힌다.
//     node --experimental-strip-types --import ./scripts/ts-register.mjs scripts/check_negation.mjs
import { readFileSync, readdirSync } from 'node:fs'
const { DictSignAgent } = await import('../src/agents/dictSignAgent.ts')
const J=f=>JSON.parse(readFileSync('public/data/'+f,'utf8'))
const align=J('align.json'),order=J('order.json'),tg=J('timegloss.json')
globalThis.fetch=async u=>({ok:true,json:async()=>String(u).includes('order')?order:String(u).includes('timegloss')?tg:align})
const a=new DictSignAgent('align.json')
const NEG=/^(아니다|못하다|금지|하지마|없다|안되다)/
const HAS=/(자제|삼가|안 |안$|않|못|말[고아라]|마[세십]|금지|아니|없|불가|안되|안돼|하지 ?마)/
const sents=[]
for (const f of readdirSync('scripts/audit_sets').filter(x=>x.endsWith('.json'))) { const j=JSON.parse(readFileSync('scripts/audit_sets/'+f,'utf8')); const arr=Array.isArray(j)?j:(j.sentences??Object.values(j).flat()); for (const s of arr) if (typeof s==='string') sents.push([f,s]) }
const NEGTXT=/((?:^|[\s,])안 |않|못 |못하|말고|마세요|마십시오|금지|아니|없)/
// 재난문자 피드도 본다 — 앱에서는 학습 모델이 먼저지만, 모델이 없을 때 이 사전이 받는다
for (const it of JSON.parse(readFileSync('public/data/feed.json','utf8'))) if (it.text) sents.push(['feed', it.text])
let n=0
for (const [f,s] of sents) {
  const {gloss}=await a.convert(s); const neg=gloss.some(g=>NEG.test(g))
  if (neg && !HAS.test(s)) { n++; console.log('  ✗ 없는 부정',f,'|',s,'→',gloss.join(' ')) }
  if (!neg && NEGTXT.test(s.replace(/[가-힣]+지 않도록[^.]{0,6}(주의|유의|조심)/g,''))) { n++; console.log('  ✗ 잃은 부정',f,'|',s,'→',gloss.join(' ')) }
}
console.log(`[부정] ${sents.length}문장 중 의심 ${n}건`, n?'':'✓')
if (n) process.exit(1)
