import { z } from 'zod'

export const RsvpSchema = z.object({
  invite_id: z.string().uuid(),
  confirmed: z.boolean(),
  num_guests: z.number().int().min(1).default(1),
  dietary_notes: z.string().optional(),
  message: z.string().optional(),
})

export type RsvpFormData = z.infer<typeof RsvpSchema>
