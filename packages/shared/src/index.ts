import { z } from "zod";

export const PositionSchema = z.object({
  runnerId: z.string().min(1),
  raceId: z.string().min(1),
  lat: z.number().min(-90).max(90),
  lon: z.number().min(-180).max(180),
  timestamp: z.number().int().positive(), // millisecondes depuis 1970
  accuracy: z.number().nonnegative().optional(),
});

export type Position = z.infer<typeof PositionSchema>;