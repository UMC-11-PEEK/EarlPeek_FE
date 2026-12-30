import { Link } from 'react-router-dom';
import { LoginForm } from '@/features/auth/login-form';

export function LoginPage() {
  return (
    <main>
      <nav aria-label="페이지 이동">
        <Link to="/login">로그인</Link> | <Link to="/profile">프로필</Link>
      </nav>
      <h1>로그인 페이지</h1>
      <LoginForm />
    </main>
  );
}
