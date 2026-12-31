// src/app/admin/(panel)/profile/page.jsx
import { ExperienceManager, ProfileForm } from "@/components/admin/profile-form";
import { requireAdmin } from "@/lib/auth";
import { getExperiences, getProfile } from "@/lib/queries";
import { uploadsOn } from "@/lib/uploads-on";
export default async function ProfilePage() {
  await requireAdmin();
  const [{ id, updatedAt, ...p }, jobs] = await Promise.all([getProfile(), getExperiences()]);
  return <><ProfileForm start={p} uploads={uploadsOn()} /><ExperienceManager jobs={jobs} /></>;
}
