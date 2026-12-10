import LoginForm from '@/components/LoginForm';
import SEO from '@/components/SEO';

export default function LoginPage() {
  return (
    <>
      <SEO
        title="Log In"
        description="Sign in to your Kapda Kraft account to view orders and manage your profile."
      />
      <LoginForm />
    </>
  );
}
