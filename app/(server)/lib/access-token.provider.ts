'use server';

import { createClient } from '@/utils/supabase/server';

export async function getAccessToken(): Promise<string> {
  const supabase = await createClient();

  return (await supabase.auth.getSession()).data.session?.access_token ?? '';
}
