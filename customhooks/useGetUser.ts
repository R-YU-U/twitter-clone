import { supabase } from "@/lib/SupabaseClient";
import { useEffect, useState } from "react";
import { useUserSession } from "./useUserSession";

type Profile = {
  email: string;
  username: string;
  name: string;
  avatar_url: string;
};

export const useGetUser = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const { session, loading: gettingSession } = useUserSession();
  const [loading, setLoading] = useState(true);

  const userId = session ? session.user.id : null;

  useEffect(() => {
    const fetchProfile = async () => {
      if (!userId) {
        setProfile(null);
        setLoading(false);
        return;
      }

      setLoading(true);

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .maybeSingle();

      if (error) {
        console.error("Error fetching profile:", error);
        setProfile(null);
      } else {
        setProfile(data);
      }
      setLoading(false);
    };

    fetchProfile();
  }, [userId]);

  return { profile, session, loading, gettingSession };
};
