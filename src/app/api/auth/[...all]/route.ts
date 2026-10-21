import { toNextJsHandler } from "better-auth/next-js";

import { auth } from "@/lib/auth";

// Coexists with the current /api/auth/login, /register, and /logout routes.
// Better Auth handles only the remaining /api/auth/* endpoints for now.
export const { GET, POST, PATCH, PUT, DELETE } = toNextJsHandler(auth);
