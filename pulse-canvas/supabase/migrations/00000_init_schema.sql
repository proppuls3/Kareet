-- 1. Create custom types
CREATE TYPE project_tier AS ENUM ('solo', 'growth', 'agency', 'enterprise');
CREATE TYPE draft_status AS ENUM ('drafting', 'evaluating', 'rejected', 'approved');

-- 2. Create tables

-- Profiles (extends auth.users)
CREATE TABLE kareet_profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Credits Wallet
CREATE TABLE kareet_credits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES kareet_profiles(id) ON DELETE CASCADE UNIQUE NOT NULL,
  balance INTEGER DEFAULT 0 NOT NULL,
  tier project_tier DEFAULT 'solo' NOT NULL,
  stripe_customer_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects/Workspaces (Multi-tenant)
CREATE TABLE kareet_projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES kareet_profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  domain TEXT,
  brand_voice_context TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Drafts (Output of AI loops)
CREATE TABLE kareet_drafts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES kareet_projects(id) ON DELETE CASCADE NOT NULL,
  author_agent TEXT NOT NULL, -- e.g., 'Claude 3.5 Sonnet', 'Gemini 1.5 Pro'
  raw_voc_input TEXT,
  content TEXT NOT NULL,
  status draft_status DEFAULT 'drafting' NOT NULL,
  flesch_score NUMERIC,
  you_we_ratio NUMERIC,
  hurray_assertion BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Row Level Security (RLS) Policies

ALTER TABLE kareet_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE kareet_credits ENABLE ROW LEVEL SECURITY;
ALTER TABLE kareet_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE kareet_drafts ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read and update their own profile
CREATE POLICY "Users can view own profile" ON kareet_profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON kareet_profiles FOR UPDATE USING (auth.uid() = id);

-- Credits: Users can read their own credits (Server handles updates)
CREATE POLICY "Users can view own credits" ON kareet_credits FOR SELECT USING (auth.uid() = user_id);

-- Projects: Users can read/write their own projects
CREATE POLICY "Users can view own projects" ON kareet_projects FOR SELECT USING (auth.uid() = owner_id);
CREATE POLICY "Users can insert own projects" ON kareet_projects FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Users can update own projects" ON kareet_projects FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Users can delete own projects" ON kareet_projects FOR DELETE USING (auth.uid() = owner_id);

-- Drafts: Users can read/write drafts within their projects
CREATE POLICY "Users can view project drafts" ON kareet_drafts FOR SELECT USING (
  EXISTS (SELECT 1 FROM kareet_projects WHERE id = project_id AND owner_id = auth.uid())
);
CREATE POLICY "Users can insert project drafts" ON kareet_drafts FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM kareet_projects WHERE id = project_id AND owner_id = auth.uid())
);
CREATE POLICY "Users can update project drafts" ON kareet_drafts FOR UPDATE USING (
  EXISTS (SELECT 1 FROM kareet_projects WHERE id = project_id AND owner_id = auth.uid())
);
CREATE POLICY "Users can delete project drafts" ON kareet_drafts FOR DELETE USING (
  EXISTS (SELECT 1 FROM kareet_projects WHERE id = project_id AND owner_id = auth.uid())
);

-- 4. Triggers

-- Trigger to create a profile and credit wallet when a new user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.kareet_profiles (id, email, full_name, avatar_url)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  
  INSERT INTO public.kareet_credits (user_id, balance, tier)
  VALUES (new.id, 50, 'solo'); -- Give 50 free credits to start
  
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
