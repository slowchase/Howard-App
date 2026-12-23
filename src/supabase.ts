import {createClient} from '@supabase/supabase-js';
const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
export const configured = !!url && /^https:\/\//.test(url) && !!key && (key.startsWith('sb_publishable_') || key.startsWith('eyJ'));
export const supabase = configured ? createClient(url!,key!,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}) : null;
export type Inventory = {id:string;name:string};
export type Location = {id:string;code:string;space_id:string;parent_location_id:string|null};
export async function inventories():Promise<Inventory[]> {const {data,error}=await supabase!.from('inventories').select('id,name').order('name');if(error)throw error;return data??[];}
export async function locations(id:string):Promise<Location[]> {const {data,error}=await supabase!.from('locations').select('id,code,space_id,parent_location_id').eq('inventory_id',id).is('archived_at',null).order('code').limit(1000);if(error)throw error;return data??[];}
