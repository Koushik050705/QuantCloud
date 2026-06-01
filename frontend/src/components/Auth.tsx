import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '../supabaseClient';

const AuthPanel = () => (
  <div style={{ maxWidth: 420, margin: '2rem auto', background: 'rgba(24,28,60,0.85)', borderRadius: '1rem', padding: '2rem', boxShadow: '0 2px 16px #0002' }}>
    <Auth
      supabaseClient={supabase}
      appearance={{ theme: ThemeSupa }}
      providers={['google']}
      theme="dark"
    />
  </div>
);

export default AuthPanel;
