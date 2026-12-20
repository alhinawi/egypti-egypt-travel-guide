/** Numbers made of more than one part (dates, ranges, thousands, decimals, times) must read left to right even inside Arabic copy, where the bidi algorithm can lay them out the other way round. Isolate each token as LTR at render time; the stored content keeps its plain text. */
const MULTI_PART_NUMBER = /\d+(?:[.,:\/\-\u2010\u2013\u2014]\d+)+/g;
export function ltrNumbers(text:string|undefined|null):string{
  if(!text)return text??'';
  return text.replace(MULTI_PART_NUMBER,m=>'\u2066'+m+'\u2069');
}
