import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { collection } from '@/lib/leads/db';
import { channels,deliver } from '@/lib/leads/delivery';
export const runtime='nodejs';export const maxDuration=60;export const dynamic='force-dynamic';
export async function POST(req:Request){const secret=process.env.LEAD_WORKER_SECRET||'';const actual=Buffer.from(req.headers.get('authorization')||''),expected=Buffer.from(`Bearer ${secret}`);if(secret.length<32||actual.length!==expected.length||!timingSafeEqual(actual,expected))return new NextResponse(null,{status:401});const c=await collection();const now=new Date();await Promise.all(channels.map(async ch=>{const p=`delivery.${ch}`;const docs=await c.find({[`${p}.nextAt`]:{$lte:now},$or:[{[`${p}.state`]:'pending'},{[`${p}.state`]:'working',[`${p}.leaseUntil`]:{$lte:now}}]},{projection:{_id:1}}).sort({createdAt:1}).limit(2).toArray();await Promise.allSettled(docs.map(d=>deliver(d._id,ch)));}));return NextResponse.json({ok:true},{headers:{'Cache-Control':'no-store'}});}
