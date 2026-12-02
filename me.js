import {json,isAdmin} from '../_utils.js';
export async function onRequestGet({request,env}) { return json({ok:await isAdmin(request,env)}); }
