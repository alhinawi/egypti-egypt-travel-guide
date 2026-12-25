'use client';
import{placePhotoCardClasses,placePhotoHeroClasses}from'./place-photo-styles';
import{useGuide,t}from './guide-provider';
import{placePhotos,photoPath,photoSrcSet,photoMaxWidth}from '@/lib/photos';
export function PlacePhoto({id,card=false,sizes}:{id:string;card?:boolean;sizes?:string}){const{lang}=useGuide();const p=placePhotos[id];if(!p)return null;return <figure className={card?placePhotoCardClasses:placePhotoHeroClasses}><img src={photoPath(p,card?420:photoMaxWidth(p))} srcSet={photoSrcSet(p)} sizes={sizes||(card?'(max-width:600px) 90vw, (max-width:900px) 45vw, 370px':'(max-width:850px) 100vw, 800px')} alt={p.alt[lang]} loading={card?'lazy':'eager'} width={card?420:1400} height={card?280:930}/></figure>}
