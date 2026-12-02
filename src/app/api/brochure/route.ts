import { NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { verifyDownload } from '@/lib/leads/download';
export const runtime='nodejs';export const dynamic='force-dynamic';
export async function GET(req:Request){try{const id=verifyDownload(new URL(req.url).searchParams.get('token')||'');if(!id)return new NextResponse('Please complete the brochure form first.',{status:403});const file=await readFile(join(process.cwd(),'private','nepal-agritech-2027-brochure.pdf'));return new NextResponse(new Uint8Array(file),{headers:{'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="Nepal-Agritech-2027-Brochure.pdf"','Cache-Control':'private, no-store','X-Robots-Tag':'noindex','Referrer-Policy':'no-referrer'}});}catch{return new NextResponse('Brochure unavailable. Contact the organisers.',{status:503});}}
