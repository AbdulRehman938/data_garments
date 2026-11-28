import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are required');
}
const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  try {
    const { data: catData, error: catErr } = await supabase.from('categories').select('*').limit(1);
    console.log("Categories sample row:", catData?.[0] || catErr);
    
    const { data: prodData, error: prodErr } = await supabase.from('products').select('*').limit(1);
    console.log("Products sample row:", prodData?.[0] || prodErr);
  } catch (e) {
    console.error(e);
  }
}

test();
