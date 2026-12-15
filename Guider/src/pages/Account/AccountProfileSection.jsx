import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { AccountHeader } from './AccountHeader';

const PANEL = 'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const LABEL = 'font-label text-label-md text-on-surface dark:text-dark-on-surface';
const INPUT = 'w-full py-2.5 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary';

export function AccountProfileSection({ initial, onSave }) {
  const [form, setForm] = useState(initial);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <section className="flex flex-col gap-gutter-lg">
      <AccountHeader title="My Profile" subtitle="View and update your personal information." />
      <form onSubmit={submit} className={`${PANEL} p-gutter-md lg:p-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-md max-w-3xl`}>
        <div className="flex flex-col gap-1 md:col-span-2">
          <label htmlFor="pf-name" className={LABEL}>Full Name</label>
          <input id="pf-name" type="text" value={form.name} onChange={set('name')} className={INPUT} required />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="pf-email" className={LABEL}>Email Address</label>
          <input id="pf-email" type="email" value={form.email} onChange={set('email')} className={INPUT} required />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="pf-phone" className={LABEL}>Phone Number</label>
          <input id="pf-phone" type="tel" value={form.phone} onChange={set('phone')} className={INPUT} />
        </div>
        <div className="flex flex-col gap-1 md:col-span-2">
          <label htmlFor="pf-city" className={LABEL}>City</label>
          <input id="pf-city" type="text" value={form.city} onChange={set('city')} className={INPUT} />
        </div>
        <div className="md:col-span-2 pt-gutter-sm">
          <Button type="submit" size="lg">Save Changes</Button>
        </div>
      </form>
    </section>
  );
}

export default AccountProfileSection;
