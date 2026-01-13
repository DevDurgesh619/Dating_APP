import { auth } from "@/lib/auth";

export default auth.redirectCallback(async () => {
  return "/onboarding-1";
});
