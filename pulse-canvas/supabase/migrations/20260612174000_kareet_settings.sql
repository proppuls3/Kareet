-- Create kareet_settings table for Hybrid Auth (BYOK)
CREATE TABLE IF NOT EXISTS public.kareet_settings (
  user_id UUID NOT NULL PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  anthropic_api_key TEXT,
  xai_api_key TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.kareet_settings ENABLE ROW LEVEL SECURITY;

-- Allow users to read and update their own API keys
CREATE POLICY "Users can manage own settings"
  ON public.kareet_settings
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Allow system/service role full access
CREATE POLICY "Service role can manage all settings"
  ON public.kareet_settings
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Function to handle new user signup settings
CREATE OR REPLACE FUNCTION public.handle_new_user_settings()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.kareet_settings (user_id)
  VALUES (new.id)
  ON CONFLICT (user_id) DO NOTHING;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new users to get an empty settings row
DROP TRIGGER IF EXISTS on_auth_user_created_settings ON auth.users;
CREATE TRIGGER on_auth_user_created_settings
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user_settings();
