import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/client-BZOvTDJQ.js
function createSupabaseClient() {
	return createClient("https://xvfhpebtqnkjuwwfpeur.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2ZmhwZWJ0cW5ranV3d2ZwZXVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIwNTM4NjcsImV4cCI6MjA5NzYyOTg2N30.LZfLqseaLU4OqY1hx3aS3JT-5tE_Se0Fg3HOyAI_ETs", { auth: {
		storage: typeof window !== "undefined" ? localStorage : void 0,
		persistSession: true,
		autoRefreshToken: true
	} });
}
var _supabase;
var supabase = new Proxy({}, { get(_, prop, receiver) {
	if (!_supabase) _supabase = createSupabaseClient();
	return Reflect.get(_supabase, prop, receiver);
} });
//#endregion
export { supabase as t };
