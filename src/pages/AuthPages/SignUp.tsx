import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import SignUpForm from "../../components/auth/SignUpForm";

export default function SignUp() {
  return (
    <>
      <PageMeta
        title="Sign Up - Minimal Admin"
        description="Sign Up page for Minimal Admin"
      />
      <AuthLayout>
        <SignUpForm />
      </AuthLayout>
    </>
  );
}
