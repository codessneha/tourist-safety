import { supabase } from '@/services/supabase';

export interface TestResult {
  success: boolean;
  error?: Error | unknown;
  data?: any;
}

export async function testSupabaseConnection(): Promise<TestResult> {
  try {
    console.log('Testing Supabase connection...');
    
    // Test 1: Check if we can reach Supabase
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .limit(1);

    if (error) {
      console.error('Supabase connection error:', error);
      return { 
        success: false, 
        error: new Error(error.message || 'Supabase query failed')
      };
    }

    console.log('✅ Supabase connection successful!');
    return { 
      success: true, 
      data 
    };
  } catch (error) {
    console.error('Unexpected error testing Supabase:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error : new Error('Unknown error occurred')
    };
  }
}
