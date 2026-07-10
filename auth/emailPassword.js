import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://ysqxzohwckwavlakyneo.supabase.co",
  "sb_publishable_2nGcyYYYIOexccBSBI-xrQ_qiNcXxAw",
);

export async function signUpNewUSer(fullName, email, password) {
  if (!fullName.trim() || !email.trim() || !password.trim()) {
    return { message: "Input Fields cannot be Empty" };
  }

  if (password.trim().length < 8) {
    return { message: "Password cannot be less than 8" };
  }

  if (!email.trim().includes("@")) {
    return { message: "Enter a valid Email Address" + " " + email + "." };
  }

  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password,
    options: {
      data: {
        fullName: fullName,
      },
    },
  });

  return { data, error };
}

export async function signIn(email, password) {
  if (!email.trim() || !password.trim()) {
    return { message: "Input Fields cannot be Empty" };
  }

  if (!email.trim().includes("@")) {
    return { message: "Enter a valid Email Address" };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  });

  return { data, error };
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();

  return { error };
}

export async function verify() {
  await supabase.auth.refreshSession();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    return { message: error.message };
  }
  if (!user) {
    return { message: "Try logging in again" };
  }
  if (user && user.email_confirmed_at) {
    return { success: "success" };
  } else {
    return {
      message: "You haven't verify your email yet please check your email",
    };
  }
}
