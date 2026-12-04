import * as React from 'react';

import { Flex } from '@atoms';
import { useRespondToReviewMutation } from '@generated';
import { Btn, Notice, TextAreaField } from '../../ui';
import { useI18n } from '@/shared/i18n';
import { apiErrorMessage } from '@/shared/lib/api-errors';

/**
 * The business owner's public reply to one review. Used on "Mi negocio"
 * (ReviewRepliesCard) and on the public profile under each review when the
 * viewer owns the business (`review.canRespond`). The API enforces
 * ownership; blank text removes the reply.
 */
export default function ReviewReplyForm({
  reviewId,
  current,
  onSaved,
}: {
  reviewId: number;
  current?: string | null;
  onSaved?: () => void;
}) {
  const { t } = useI18n();
  const [respond, { loading }] = useRespondToReviewMutation();
  const [text, setText] = React.useState(current ?? '');
  const [msg, setMsg] = React.useState<{ tone: 'error' | 'success'; text: string } | null>(null);

  React.useEffect(() => setText(current ?? ''), [current]);

  const save = async (value: string) => {
    setMsg(null);
    try {
      await respond({ variables: { data: { reviewId, text: value } } });
      setText(value);
      setMsg(value ? { tone: 'success', text: t('business.replySaved') } : null);
      onSaved?.();
    } catch (e: unknown) {
      setMsg({ tone: 'error', text: apiErrorMessage(e, t) });
    }
  };

  return (
    <>
      <TextAreaField
        label=""
        placeholder={t('business.replyPlaceholder')}
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={1000}
        style={{ minHeight: '60px' }}
      />
      {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}
      <Flex gap="8px">
        <Btn onClick={() => save(text.trim())} disabled={loading || !text.trim()}>
          {current ? t('business.replyUpdate') : t('business.replySave')}
        </Btn>
        {current && (
          <Btn variant="secondary" onClick={() => save('')} disabled={loading}>
            {t('business.replyRemove')}
          </Btn>
        )}
      </Flex>
    </>
  );
}
