import z from "zod";

export const createEndpointSchema = z.object({
  name: z.string().trim().min(2).max(100),

  url: z.url().refine((url) => {
    const protocol = new URL(url).protocol;
    return protocol === "http:" || protocol === "https:";
  }, "URL must use HTTP or HTTPS"),

  eventTypes: z
    .array(z.string().trim().min(1, "Event type cannot be empty"))
    .min(1, "At least one event type is required"),
});

export type CreateEndpointInput = z.infer<typeof createEndpointSchema>;
