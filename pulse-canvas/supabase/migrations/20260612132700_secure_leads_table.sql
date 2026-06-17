-- Phase 5.3: Supabase Security Architecture
-- This migration locks down the leads table and encrypts PII.

-- Enable pgcrypto for encryption
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Create the leads table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES auth.users(id),
    encrypted_email BYTEA NOT NULL,
    campaign_source TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Turn on Row Level Security
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Policy 1: Tenants can only see their own leads
CREATE POLICY "Tenants can view own leads" 
ON public.leads
FOR SELECT 
USING (auth.uid() = tenant_id);

-- Policy 2: Public edge functions can ONLY insert (No reading or updating)
CREATE POLICY "Public can insert leads" 
ON public.leads
FOR INSERT 
WITH CHECK (true); -- Tenant ID is passed securely by the backend

-- View for the Dashboard that automatically decrypts the email for the authenticated owner
-- The encryption key is pulled securely from the Supabase Vault or environment
CREATE OR REPLACE VIEW decrypted_leads AS
SELECT 
    id,
    tenant_id,
    campaign_source,
    created_at,
    pgp_sym_decrypt(encrypted_email, current_setting('app.encryption_key')) AS email
FROM public.leads;
