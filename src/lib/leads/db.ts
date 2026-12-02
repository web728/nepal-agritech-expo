import 'server-only';
import { MongoClient } from 'mongodb';
import type { Lead } from './schema';
export type Channel = 'sheet'|'admin'|'info';
export type Job = {state:'pending'|'working'|'sent';attempts:number;nextAt:Date;leaseUntil?:Date;lease?:string;sentAt?:Date;lastError?:string};
export type RecordDoc = Lead & {_id:string;createdAt:Date;fingerprint:string;status:'new';delivery:Record<Channel,Job>};
const cache=globalThis as typeof globalThis & {agLeadClient?:Promise<MongoClient>};
export async function collection(){if(!process.env.MONGODB_URI)throw Error('Missing database configuration'); if(!cache.agLeadClient){const client=new MongoClient(process.env.MONGODB_URI,{maxPoolSize:10,serverSelectionTimeoutMS:5000,connectTimeoutMS:5000});cache.agLeadClient=client.connect().catch(e=>{delete cache.agLeadClient;void client.close();throw e;});}return (await cache.agLeadClient).db(process.env.MONGODB_DB||'nepal_agritech').collection<RecordDoc>('website_leads');}
