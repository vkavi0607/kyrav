-- Ensure pg_net extension is enabled
CREATE EXTENSION IF NOT EXISTS pg_net WITH SCHEMA extensions;

-- Create the trigger function to call our edge function
-- Replace <YOUR_PROJECT_REF> with your actual Supabase project reference
-- Replace <YOUR_ANON_KEY> with your actual Supabase Anon Key

CREATE OR REPLACE FUNCTION public.webhook_notify_whatsapp()
RETURNS TRIGGER AS $$
DECLARE
  url TEXT := 'https://aubjoslemkoevtveahjy.supabase.co/functions/v1/whatsapp-notify';
  anon_key TEXT := 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF1Ympvc2xlbWtvZXZ0dmVhaGp5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM5MjEwOTksImV4cCI6MjA5OTQ5NzA5OX0.ybbIAxYyv6oxHy6cCwWMbXgE2DP2BnGRR5t435EFwiQ';
  payload JSONB;
  request_id BIGINT;
BEGIN
  -- Construct the payload
  payload := jsonb_build_object(
    'type', TG_OP,
    'table', TG_TABLE_NAME,
    'schema', TG_TABLE_SCHEMA,
    'record', row_to_json(NEW)
  );

  -- Perform asynchronous HTTP POST via pg_net
  SELECT
    net.http_post(
      url := url,
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'Authorization', 'Bearer ' || anon_key
      ),
      body := payload
    ) INTO request_id;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop existing triggers if any to avoid duplicates
DROP TRIGGER IF EXISTS tr_notify_whatsapp_contacts ON public.contact_messages;
DROP TRIGGER IF EXISTS tr_notify_whatsapp_projects ON public.project_inquiries;

-- Create trigger for contact_messages
CREATE TRIGGER tr_notify_whatsapp_contacts
AFTER INSERT ON public.contact_messages
FOR EACH ROW
EXECUTE FUNCTION public.webhook_notify_whatsapp();

-- Create trigger for project_inquiries
CREATE TRIGGER tr_notify_whatsapp_projects
AFTER INSERT ON public.project_inquiries
FOR EACH ROW
EXECUTE FUNCTION public.webhook_notify_whatsapp();
