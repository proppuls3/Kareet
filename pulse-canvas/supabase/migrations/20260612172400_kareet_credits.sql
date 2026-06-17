-- Create kareet_credits table
CREATE TABLE IF NOT EXISTS public.kareet_credits (
  user_id UUID NOT NULL PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  balance INTEGER NOT NULL DEFAULT 50, -- Free tier 50 credits
  last_reset_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.kareet_credits ENABLE ROW LEVEL SECURITY;

-- Allow users to read their own credits
CREATE POLICY "Users can view own credits"
  ON public.kareet_credits
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Allow system/service role to update credits
CREATE POLICY "Service role can update credits"
  ON public.kareet_credits
  FOR UPDATE
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user_credits()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.kareet_credits (user_id, balance)
  VALUES (new.id, 50)
  ON CONFLICT (user_id) DO NOTHING;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new users to get their initial 50 credits
DROP TRIGGER IF EXISTS on_auth_user_created_credits ON auth.users;
CREATE TRIGGER on_auth_user_created_credits
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user_credits();

-- Secure RPC function to decrement credits safely (prevents negative balance)
-- Called via supabase.rpc('decrement_kareet_credits', { user_uuid: user.id, amount: 1 })
CREATE OR REPLACE FUNCTION public.decrement_kareet_credits(user_uuid UUID, amount INTEGER DEFAULT 1)
RETURNS INTEGER AS $$
DECLARE
  current_balance INTEGER;
BEGIN
  UPDATE public.kareet_credits
  SET balance = balance - amount, updated_at = now()
  WHERE user_id = user_uuid AND balance >= amount
  RETURNING balance INTO current_balance;
  
  -- If update fails (no row, or insufficient balance), it returns null.
  RETURN current_balance;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
