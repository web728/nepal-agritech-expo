import 'server-only';
import { createHmac,timingSafeEqual } from 'node:crypto';
function secret(){const s=process.env.BROCHURE_SIGNING_SECRET;if(!s||s.length<32)throw Error('Missing brochure signing secret');return s;}
export function signDownload(id:string){const payload=`${id}.${Math.floor(Date.now()/1000)+900}`;return `${payload}.${createHmac('sha256',secret()).update(payload).digest('hex')}`;}
export function verifyDownload(token:string){const [id,expires,sig,...rest]=token.split('.');if(rest.length||!id||!/^\d+$/.test(expires||'')||Number(expires)<Date.now()/1000||!(/^[a-f0-9]{64}$/.test(sig||'')))return null;const expected=createHmac('sha256',secret()).update(`${id}.${expires}`).digest();return timingSafeEqual(expected,Buffer.from(sig,'hex'))?id:null;}
