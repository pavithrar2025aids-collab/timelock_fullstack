
import { z } from "zod";

export const registerschema = z.object({
  name: z.string().min(3, "Name must contain 3 letters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password should be minimum of 8 characters"),
  age:z.number().min(18,"age must be above 18")
});
