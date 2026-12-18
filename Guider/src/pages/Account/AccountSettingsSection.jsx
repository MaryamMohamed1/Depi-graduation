import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { AccountHeader } from './AccountHeader';

const PANEL = 'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const SELECT = 'py-2 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-secondary dark:focus:border-dark-secondary';

export function AccountSettingsSection({ onChangePassword }) {
  const [currency, setCurrency] = useState('USD');

  return (
    <section className="flex flex-col gap-gutter-lg">
      <AccountHeader title="Account Settings" />
      <div className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md`}>
        <div>
          <h2 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">Preferred Currency</h2>
          <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">Used for displaying trip prices and AI budget estimates.</p>
        </div>
        <select aria-label="Preferred currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className={SELECT}>
          <option value="USD">USD ($)</option>
          <option value="EGP">EGP</option>
        </select>
      </div>
      <div className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md`}>
        <div>
          <h2 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">Password &amp; Security</h2>
          <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">Reset your Guider account password securely by email.</p>
        </div>
        <Button variant="outline" size="md" onClick={onChangePassword}>Reset Password</Button>
      </div>
    </section>
  );
}

export default AccountSettingsSection;
