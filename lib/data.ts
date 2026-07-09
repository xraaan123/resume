import { supabase } from "./supabase";
import type { Resume } from "./types";

export async function getResume(): Promise<Resume> {
  const [profileRes, experienceRes, educationRes, skillsRes, projectsRes] =
    await Promise.all([
      supabase.from("profile").select("*").eq("id", 1).maybeSingle(),
      supabase
        .from("experience")
        .select("*")
        .eq("visible", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("education")
        .select("*")
        .eq("visible", true)
        .order("sort_order", { ascending: true }),
      supabase.from("skills").select("*").order("sort_order", { ascending: true }),
      supabase
        .from("projects")
        .select("*")
        .eq("visible", true)
        .order("sort_order", { ascending: true }),
    ]);

  return {
    profile: profileRes.data,
    experience: experienceRes.data ?? [],
    education: educationRes.data ?? [],
    skills: skillsRes.data ?? [],
    projects: projectsRes.data ?? [],
  };
}
