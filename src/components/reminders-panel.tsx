'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogReminderForm } from '@/components/forms/log-reminder-form';
import { LogRemindersTable, type ReminderCampaign } from '@/components/log-reminders-table';

interface Props {
  campaigns: ReminderCampaign[];
}

/**
 * Holds the campaign the form is pointed at, so "Add people" in the table can
 * reuse the form above instead of a second copy of the candidate picker.
 */
export function RemindersPanel({ campaigns }: Props) {
  const router = useRouter();
  const [extending, setExtending] = useState<ReminderCampaign | null>(null);

  // The table keeps its own copy of the rows, so remount it whenever the
  // server sends different numbers rather than syncing props in an effect.
  const tableKey = campaigns.map((c) => `${c.id}:${c.total}:${c.done}:${c.active}`).join(',');

  return (
    <>
      <LogReminderForm
        // Remounts on every pick, so the form starts from that campaign's
        // values instead of syncing props into state in an effect.
        key={extending?.id ?? 'new'}
        initialDate={extending?.date}
        initialLabel={extending?.label}
        onSaved={() => router.refresh()}
      />

      <LogRemindersTable key={tableKey} campaigns={campaigns} onAddPeople={setExtending} />
    </>
  );
}
