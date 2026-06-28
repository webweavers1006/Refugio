import { checkPageAccess } from "@/features/auth/lib/auth-guard";
import { AccessDenied } from "@/components/shared/AccessDenied";
import { GeographyPageContainer } from "@/features/geography/components/GeographyPageContainer";
import { GEOGRAPHY_CONFIG } from "@/features/geography/config/geography.constants";

export const metadata = {
  title: `${GEOGRAPHY_CONFIG.TITLE} | Admin Starter`,
};

export default async function StatesPage({ searchParams }) {
  const { authorized, session } = await checkPageAccess(GEOGRAPHY_CONFIG.PERMISSIONS.VIEW);

  if (!authorized) {
    return <AccessDenied />;
  }

  return <GeographyPageContainer session={session} searchParams={searchParams} />;
}
