-- Web MCP Leads Table
CREATE TABLE public.leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  article_id UUID REFERENCES public.articles(id) ON DELETE CASCADE,
  author_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  ai_agent_name TEXT DEFAULT 'Unknown AI',
  lead_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Leads Policies
CREATE POLICY "Authors can read own leads" ON public.leads
  FOR SELECT USING (auth.uid() = author_id);

CREATE POLICY "Admins can read all leads" ON public.leads
  FOR SELECT USING (
    (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin'::user_role
  );

-- System Policy for MCP Endpoint Insertion
-- We allow insertion directly if coming from the secure backend API
CREATE POLICY "System can insert leads" ON public.leads
  FOR INSERT WITH CHECK (TRUE);
