import { redirect } from "next/navigation";

export default async function CompanyProfilePage({
  params,
}: {
  params: Promise<{ companySlug: string }>;
}) {
  const { companySlug } = await params;
  console.log('CompanyProfilePage rendered for slug:', companySlug);
  // Redirect to the overview tab, which is now the default view
  redirect(`/directory/${companySlug}/overview`);
}
