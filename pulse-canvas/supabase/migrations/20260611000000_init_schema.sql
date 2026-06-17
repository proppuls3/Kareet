-- Create custom types
CREATE TYPE user_tier AS ENUM ('free', 'lite', 'elite');
CREATE TYPE user_role AS ENUM ('client', 'admin');

-- 1. Profiles Table (Extends auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  tier user_tier DEFAULT 'free'::user_tier,
  role user_role DEFAULT 'client'::user_role,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profile Policies
CREATE POLICY "Users can read own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admins can read all profiles" ON public.profiles
  FOR SELECT USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'::user_role
  );

-- 2. Articles Table
CREATE TABLE public.articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  author_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  tiptap_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMPTZ, -- Native scheduling trigger
  category TEXT DEFAULT 'General',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

-- Article Policies
CREATE POLICY "Anyone can read published articles" ON public.articles
  FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Authors can CRUD own articles" ON public.articles
  FOR ALL USING (auth.uid() = author_id);

CREATE POLICY "Admins can manage all articles" ON public.articles
  FOR ALL USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'::user_role
  );

-- 3. Analytics Table
CREATE TABLE public.analytics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  article_id UUID REFERENCES public.articles(id) ON DELETE CASCADE,
  daily_hash TEXT, -- For Free/Lite GDPR tracking
  attribution_cookie TEXT, -- For Elite 30-day tracking
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;

-- Analytics Policies
CREATE POLICY "Authors can read own analytics" ON public.analytics
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.articles 
      WHERE articles.id = analytics.article_id 
      AND articles.author_id = auth.uid()
    )
  );

CREATE POLICY "System can insert analytics" ON public.analytics
  FOR INSERT WITH CHECK (TRUE); -- Usually handled securely via service_role key in proxy.ts
