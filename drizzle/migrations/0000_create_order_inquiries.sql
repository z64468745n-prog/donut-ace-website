CREATE TABLE public.order_inquiries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 customer_name text NOT NULL CHECK (char_length(customer_name) BETWEEN 1 AND 100),
 phone text NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 30 AND phone ~ '^[+0-9() .-]+$'),
 donut text NOT NULL CHECK (donut IN ('Classic Glazed','Strawberry Sprinkle','Double Chocolate','Cookies & Cream','Raspberry Bliss','Cinnamon Sugar','Assorted Box')),
 quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 999),
 instructions text NOT NULL DEFAULT '' CHECK (char_length(instructions) <= 1000),
 status text NOT NULL DEFAULT 'pending' CHECK (status = 'pending')
);
GRANT INSERT ON public.order_inquiries TO anon, authenticated;
GRANT ALL ON public.order_inquiries TO service_role;
ALTER TABLE public.order_inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors may submit pending inquiries" ON public.order_inquiries FOR INSERT TO anon, authenticated WITH CHECK (status = 'pending');