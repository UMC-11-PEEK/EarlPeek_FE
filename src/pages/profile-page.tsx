import { Link } from 'react-router-dom';
import { ProfileCard } from '@/features/profile/profile-card';

export function ProfilePage() {
  return (
    <main>
      <nav aria-label="페이지 이동">
        <Link to="/login">로그인</Link> | <Link to="/profile">프로필</Link>
      </nav>
      <h1>프로필 페이지</h1>
      <ProfileCard />
    </main>
  );
}
