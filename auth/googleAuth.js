import * as WebBrowser from "expo-web-browser";
import * as AuthSession from "expo-auth-session";
import { createClient } from "@supabase/supabase-js";

WebBrowser.maybeCompleteAuthSession();

const supabase = createClient(
  "https://ysqxzohwckwavlakyneo.supabase.co",
  "sb_publishable_2nGcyYYYIOexccBSBI-xrQ_qiNcXxAw",
);

export async function signInWithGoogle() {
  const redirectUri = AuthSession.makeRedirectUri({
    scheme: "flash",
    path: "home",
    useProxy: true,
  });

  console.log("Redirect URI:", redirectUri);
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: redirectUri,
      skipBrowserRedirect: true,
    },
  });

  if (error) {
    console.log(error);
    return;
  }

  const result = await WebBrowser.openAuthSessionAsync(data.url, redirectUri);

  if (result.type === "success") {
    const url = new URL(result.url);

    const access_token = url.hash
      .substring(1)
      .split("&")
      .find((x) => x.startsWith("access_token"))
      ?.split("=")[1];

    const refresh_token = url.hash
      .substring(1)
      .split("&")
      .find((x) => x.startsWith("refresh_token"))
      ?.split("=")[1];

    await supabase.auth.setSession({
      access_token,
      refresh_token,
    });

    return { success: true };
  }
}
