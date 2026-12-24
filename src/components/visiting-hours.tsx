'use client';
import {Clock,ExternalLink} from 'lucide-react';
import {useGuide,t} from './guide-provider';
import {visitingHours} from '@/lib/visiting-hours';
const focus=' tw:focus-visible:outline-[3px]! tw:focus-visible:outline-solid! tw:focus-visible:outline-[var(--ink)]! tw:focus-visible:outline-offset-[3px]!';
const cell='tw:min-w-0 tw:rounded-[10px] tw:border tw:border-solid tw:border-[var(--line)] tw:p-[15px] tw:[@media(max-width:600px)]:p-[12px]';
const label='tw:mb-[8px] tw:text-[12px] tw:leading-[1.8] tw:text-[var(--ink)]';
const value='tw:m-0 tw:text-[32px] tw:leading-[1.3] tw:text-[var(--ink)] tw:[font-family:Arial,sans-serif] tw:tabular-nums tw:[@media(max-width:600px)]:text-[27px]';
export function VisitingHours({placeId,sourceUrl}:{placeId:string;sourceUrl?:string}){
 const {lang}=useGuide();const hours=visitingHours[placeId];const links=hours?.sources?.length?hours.sources:(sourceUrl?[{url:sourceUrl,label:{ar:'مصدر المكان',en:'Place source'}}]:[]);
 return <section className="published-hours tw:my-[20px] tw:rounded-[16px] tw:border tw:border-solid tw:border-[var(--line)] tw:bg-[var(--paper)] tw:p-[24px] tw:text-[var(--ink)] tw:[@media(max-width:600px)]:p-[17px]" aria-label={t(lang,'المواعيد وإتاحة الدخول','Hours and access')}>
  <h3 className="tw:m-0! tw:flex tw:items-center tw:gap-[9px] tw:text-[20px]! tw:leading-[1.7]!"><Clock size={21} aria-hidden="true" className="tw:shrink-0"/>{t(lang,'المواعيد وإتاحة الدخول','Hours and access')}</h3>
  <p className="hours-current tw:mt-[12px]! tw:mb-[16px]! tw:text-[13px]! tw:leading-[2]!">{t(lang,'المواعيد وآخر دخول بتحددها الإدارة وبتتغير، خصوصًا في الإجازات ورمضان. اتأكد من الوضع الحالي قبل ما تروح.','Opening hours and last entry are set by the operator and change, especially around holidays and Ramadan. Check the current position before you go.')}</p>
  {links.length?<div className="hours-sources tw:flex tw:flex-wrap tw:gap-[10px]">{links.map(source=><a className={'tw:inline-flex tw:min-h-[46px] tw:items-center tw:gap-[9px] tw:rounded-[9px] tw:border tw:border-solid tw:border-[var(--line)] tw:bg-[var(--paper)] tw:px-[14px] tw:py-[10px] tw:text-[12px] tw:leading-[1.9] tw:text-[var(--ink)] tw:underline tw:underline-offset-4'+focus} key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label[lang]}<ExternalLink size={14} aria-hidden="true" className="tw:shrink-0"/></a>)}</div>:null}
 </section>;
}
