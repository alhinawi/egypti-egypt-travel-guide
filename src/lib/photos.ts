import added from './place-photos.json';
import{destinations,type Bilingual}from './data';
export interface PlacePhoto{maxWidth?:number;heroSuitable?:boolean;file:string;mobile?:{file:string};alt:Bilingual;source:string;author:string;license:string;licenseUrl:string;changes:string;path?:string;contextual?:boolean;}
import capped from './photo-max-widths.json';
const cappedWidths=capped as Record<string,number>;
export const placePhotos:Record<string,PlacePhoto>={...added};
for(const[id,destination]of Object.entries({'giza-pyramids':'cairo',qaitbay:'alexandria',karnak:'luxor','blue-lagoon':'dahab'})){const d=destinations.find(d=>d.id===destination)!;placePhotos[id]={file:d.photo,path:'/photos/'+d.photo,alt:d.photoAlt,source:d.photoSource,author:d.credit,license:d.license,licenseUrl:d.licenseUrl,changes:'resized, WebP; card crop'}}
export const photoMaxWidth=(p:PlacePhoto)=>p.maxWidth??cappedWidths[p.file]??1400;
export const photoSrcSet=(p:PlacePhoto,widths:number[]=[420,780,1400])=>widths.filter(w=>w<=photoMaxWidth(p)).map(w=>photoPath(p,w)+' '+w+'w').join(', ');
export const photoMobilePath=(p:PlacePhoto,width:number)=>'/photos/places/'+p.mobile!.file+'-'+width+'.webp';
export const photoMobileSrcSet=(p:PlacePhoto,widths:number[]=[420,780,1400])=>p.mobile?widths.filter(w=>w<=photoMaxWidth(p)).map(w=>photoMobilePath(p,w)+' '+w+'w').join(', '):'';
export const photoPath=(p:PlacePhoto,requested:number)=>{const cap=photoMaxWidth(p),width=requested>cap&&cap>=780?cap:requested;return p.path? p.path+(width===1400?'':width===780?'-780':'-card-420')+'.webp':'/photos/places/'+p.file+'-'+width+'.webp'};

import gallery from './gallery-photos.json';
export const galleryPhotos:Record<string,PlacePhoto>=gallery;
export const imageCredits={...placePhotos,...galleryPhotos};
