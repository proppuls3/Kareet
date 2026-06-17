-- Final Database Normalization for 10/10 Architecture
-- Creates the required relational tables for multi-tenant SaaS scaling.

CREATE TABLE IF NOT EXISTS public.tenants (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    company_name TEXT NOT NULL,
    domain TEXT UNIQUE,
    subscription_tier TEXT DEFAULT 'free',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.business_fact_sheets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
    niche TEXT NOT NULL,
    money_model TEXT NOT NULL,
    goal TEXT NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
    slug TEXT NOT NULL,
    title TEXT NOT NULL,
    lexical_state JSONB NOT NULL, -- Raw state for the Editor
    static_html_cache TEXT NOT NULL, -- For Edge Serving and AEO
    published BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(tenant_id, slug)
);

CREATE TABLE IF NOT EXISTS public.telemetry_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    article_id UUID NOT NULL REFERENCES public.articles(id) ON DELETE CASCADE,
    component_id TEXT NOT NULL,
    event_type TEXT NOT NULL, -- 'view', 'click', 'bounce'
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on all tables
ALTER TABLE public.tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_fact_sheets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.telemetry_events ENABLE ROW LEVEL SECURITY;

-- Base RLS Policy: Users can only see/edit their own tenant data
CREATE POLICY "Tenant Isolation" ON public.tenants FOR ALL USING (auth.uid() = id);
CREATE POLICY "Fact Sheet Isolation" ON public.business_fact_sheets FOR ALL USING (auth.uid() = tenant_id);
CREATE POLICY "Article Isolation" ON public.articles FOR ALL USING (auth.uid() = tenant_id);

-- Telemetry is write-only from the edge (using a service key or anon key with specific limits)
CREATE POLICY "Insert Telemetry" ON public.telemetry_events FOR INSERT WITH CHECK (true);
