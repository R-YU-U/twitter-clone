import { supabase } from "@/lib/SupabaseClient";

export const signUpUser = async (email: string, password: string) => {
  try {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) {
      return { error: error.message };
    }
  } catch (error) {
    console.error("Error signing up user:", error);
    return { error: "Error signing up user" };
  }
};

export const signInUser = async (email: string, password: string) => {
    try {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        if (error) {
            return { error: error.message };
        }
    } catch (error) {
        console.error("Error signing in user:", error);
        return { error: "Error signing in user" };
    }
}