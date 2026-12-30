import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{auditPage}from'../scripts/number-audit.mjs';
// A page joins this gate by carrying a numberAudit date. Every number in its
// history and see items must then be declared in numberSources with the
// publishers that carry it, and each declared number needs two independent
// publisher families or a written reason. Run scripts/number-audit.mjs <page>.
test('every audited page declares its numbers with two publishers',()=>{
  const audited=Object.entries(articles as Record<string,any>).filter(([,a])=>a&&typeof a==='object'&&typeof a.numberAudit==='string');
  assert.ok(audited.length>0,'no page declares a number audit yet');
  const problems:string[]=[];
  for(const [id,article] of audited)problems.push(...auditPage(id,article).problems);
  assert.deepEqual(problems,[],'number audit failures:\n'+problems.join('\n'));
});

test('a numberSources entry written as [{urls, reason}] is read as declared', async () => {
  const { auditPage } = await import('../scripts/number-audit.mjs');
  const reason = 'The figure comes from the peer-reviewed paper, which is the only publisher that states it at this precision.';
  const art = {
    history: {
      items: [
        {
          text: { en: 'The face changes at 49 metres.', ar: 'الوش بيتغير عند 49 متر.' },
          numberSources: { '49 metres': [{ urls: ['https://en.wikipedia.org/wiki/Bent_Pyramid'], reason }] },
        },
      ],
    },
  };
  const r = auditPage('probe', art as any, [] as any);
  assert.deepEqual(r.problems, []);
});
