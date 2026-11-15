import { BeerLogForm } from '@/components/forms/beerlog-form';
import { auth } from '@/lib/server/auth';
import {
  dateFormat,
  dateRegex,
  logFormNewForUser,
  logFormToday,
  redirectUriParam,
  Roles,
} from '@/lib/constants';
import { prisma } from '@/lib/server/prisma';
import { User } from '@prisma/client';
import { redirect } from 'next/navigation';
import { format } from 'date-fns';
import { getLocale } from 'next-intl/server';
import { parseDecreaseDelaySeconds } from '@/lib/shared/decrease-confirmation';

interface Props {
  params: Promise<{ slug?: string[] }>;
}

export default async function Page({ params }: Props) {
  const { slug = [] } = await params;
  const selector = slug[0] ?? logFormToday;

  const locale = await getLocale();

  const session = await auth();
  if (!session) {
    return redirect(
      `/${locale}/login?${redirectUriParam}=${encodeURIComponent(`/${locale}/log/${selector}`)}`,
    );
  }

  let id = 0;
  let date: string | undefined;

  if (dateRegex.test(selector)) {
    date = selector;
  } else if (selector === logFormToday) {
    date = format(new Date(), dateFormat);
  } else if (selector === logFormNewForUser) {
    // do nothing, keep id=0
  } else if (Number.isNaN(Number(selector))) {
    return redirect('/');
  } else {
    id = Number(selector);
  }

  const userId = +session.user.id;
  const beerlog = await prisma.beerLog.findFirst({
    select: { id: true, userId: true, quantity: true, date: true },
    where: date ? { date, userId } : { id },
  });

  // Read here rather than in the dialog: a NEXT_PUBLIC_ variable would be
  // baked in at build time and could not be changed per deployment.
  const decreaseDelaySeconds = parseDecreaseDelaySeconds(
    process.env.DECREASE_CONFIRM_DELAY_SECONDS,
  );

  if (beerlog) {
    return (
      <BeerLogForm {...beerlog} lockDate={id > 0} decreaseDelaySeconds={decreaseDelaySeconds} />
    );
  }

  let users: User[] | undefined = undefined;
  if (session.user.role !== Roles.User && selector === logFormNewForUser) {
    users = await prisma.user.findMany({ orderBy: [{ firstName: 'desc' }, { lastName: 'desc' }] });
  }

  return (
    <BeerLogForm
      date={date}
      users={users}
      userId={userId}
      decreaseDelaySeconds={decreaseDelaySeconds}
    />
  );
}
