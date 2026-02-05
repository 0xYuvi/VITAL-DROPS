import type { Metadata } from "next";
import { use } from "react";

interface LoginLayoutProps {
  params: Promise<{
    stakeholder: string;
  }>;
}

export async function generateMetadata({
  params,
}: LoginLayoutProps): Promise<Metadata> {
  const { stakeholder } = await params;
  const title =
    stakeholder.charAt(0).toUpperCase() +
    stakeholder.slice(1) +
    " Login - Vital Drops";

  return {
    title,
    description: `Login to your ${stakeholder} account on Vital Drops`,
  };
}

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
