import { AuthForm } from "@/components/auth/auth-form";
import Link from "next/link";
import { Metadata } from "next";

interface SignupPageProps {
  params: {
    stakeholder: string;
  };
}

export async function generateMetadata({
  params,
}: SignupPageProps): Promise<Metadata> {
  const stakeholder = params.stakeholder as "donor" | "recipient" | "hospital";
  const title =
    stakeholder.charAt(0).toUpperCase() +
    stakeholder.slice(1) +
    " Sign Up - Vital Drops";

  return {
    title,
    description: `Create a new ${stakeholder} account on Vital Drops`,
  };
}

export default function SignupPage({ params }: SignupPageProps) {
  const stakeholder = params.stakeholder as "donor" | "recipient" | "hospital";

  if (!["donor", "recipient", "hospital"].includes(stakeholder)) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-800 mb-4">
            Invalid Stakeholder
          </h1>
          <p className="text-gray-600 mb-4">
            Please select a valid stakeholder type.
          </p>
          <Link href="/" className="text-red-700 hover:underline">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/" className="inline-block">
              <h1 className="text-3xl font-bold text-red-800">Vital Drops</h1>
            </Link>
          </div>
          <AuthForm type="signup" stakeholder={stakeholder} />
        </div>
      </div>
    </div>
  );
}
