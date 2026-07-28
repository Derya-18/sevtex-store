import { requireUser } from '@/lib/auth';
import SiteHeader from '@/app/components/SiteHeader';
import AccountNav from './AccountNav';
import styles from './Account.module.css';

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser('/account');

  return (
    <>
      <SiteHeader
        variant="solid"
        links={[
          { label: 'Men', href: '/products?cat=Menswear' },
          { label: 'Women', href: '/products?cat=Womenswear' },
          { label: 'Shoes', href: '/products?cat=Footwear' },
          { label: 'Sale', href: '/products?sale=true' },
        ]}
      />
      <div className={styles.wrap}>
        <AccountNav firstName={user.firstName} />
        <div className={styles.content}>{children}</div>
      </div>
    </>
  );
}
