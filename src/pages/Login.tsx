import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield } from "lucide-react";

function getOAuthUrl() {
  const kimiAuthUrl = import.meta.env.VITE_KIMI_AUTH_URL;
  const appID = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${kimiAuthUrl}/api/oauth/authorize`);
  url.searchParams.set("client_id", appID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "profile");
  url.searchParams.set("state", state);

  return url.toString();
}

export default function Login() {
  return (
    <div className="min-h-screen bg-[#1A2744] flex items-center justify-center px-5">
      <Card className="w-full max-w-sm bg-[#243352] border-white/10">
        <CardHeader className="text-center pb-2">
          <div className="w-12 h-12 rounded-full bg-[#D4B896]/10 flex items-center justify-center mx-auto mb-4">
            <Shield size={24} className="text-[#D4B896]" />
          </div>
          <CardTitle className="font-display text-2xl text-white">Admin Login</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-white/50 text-sm font-body text-center mb-6">
            Sign in to access the admin dashboard
          </p>
          <Button
            className="w-full bg-[#D4B896] text-[#1A2744] hover:bg-[#E8D4B8] font-body font-semibold"
            size="lg"
            onClick={() => {
              window.location.href = getOAuthUrl();
            }}
          >
            Sign in with Kimi
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
