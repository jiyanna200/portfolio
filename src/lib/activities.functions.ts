// Server functions for the PM-VIKAS activity calendar.
// Reads are public (RLS allows anon SELECT).
// Writes are gated by a server-side ADMIN_PASSWORD env secret.

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const activityInput = z.object({
  password: z.string(),
  id: z.string().uuid().optional(),
  activity_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional().nullable(),
  category: z.string().max(80).optional().nullable(),
});

const deleteInput = z.object({
  password: z.string(),
  id: z.string().uuid(),
});

const verifyInput = z.object({ password: z.string() });

function checkPassword(password: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) throw new Error("ADMIN_PASSWORD is not configured.");
  if (password !== expected) throw new Error("Invalid password");
}

export const verifyAdminPassword = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => verifyInput.parse(data))
  .handler(async ({ data }) => {
    checkPassword(data.password);
    return { ok: true as const };
  });

export const upsertActivity = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => activityInput.parse(data))
  .handler(async ({ data }) => {
    checkPassword(data.password);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const payload = {
      activity_date: data.activity_date,
      title: data.title,
      description: data.description ?? null,
      category: data.category ?? null,
    };
    if (data.id) {
      const { data: row, error } = await supabaseAdmin
        .from("activities")
        .update(payload)
        .eq("id", data.id)
        .select()
        .single();
      if (error) throw new Error(error.message);
      return { ok: true as const, row };
    }
    const { data: row, error } = await supabaseAdmin
      .from("activities")
      .insert(payload)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return { ok: true as const, row };
  });

export const deleteActivity = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => deleteInput.parse(data))
  .handler(async ({ data }) => {
    checkPassword(data.password);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("activities").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });
