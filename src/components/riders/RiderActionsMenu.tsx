import { useState } from 'react';
import type { Rider, RiderStatus } from '../../types/rider';
import { useRiderStatusMutation } from '../../hooks/useRiders';
import { Modal } from '../ui/Modal';

interface Props {
  rider: Rider;
}

type ActionType = 'suspend' | 'reactivate';

const getTargetStatus = (action: ActionType): RiderStatus => {
  switch (action) {
    case 'reactivate':
      return 'active';
    case 'suspend':
    default:
      return 'suspended';
  }
};

export const RiderActionsMenu = ({ rider }: Props) => {
  const [openAction, setOpenAction] = useState<ActionType | null>(null);
  const { mutateAsync, isPending } = useRiderStatusMutation();

  const handleAction = async () => {
    if (!openAction) return;
    const status = getTargetStatus(openAction);
    await mutateAsync({ id: rider.id, status });
    setOpenAction(null);
  };

  const availableAction: ActionType = rider.status === 'active' ? 'suspend' : 'reactivate';

  const labelForAction: Record<ActionType, string> = {
    suspend: 'Suspend rider',
    reactivate: 'Reactivate rider'
  };

  const descriptionForAction: Record<ActionType, string> = {
    suspend: 'The rider will not be able to request trips until reactivated.',
    reactivate: 'The rider will be allowed to request trips again.'
  };

  return (
    <>
      <button
        type="button"
        className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100 hover:bg-slate-800"
        onClick={() => setOpenAction(availableAction)}
      >
        {labelForAction[availableAction]}
      </button>

      {openAction && (
        <Modal
          isOpen={true}
          isSubmitting={isPending}
          title={labelForAction[openAction]}
          description={`Rider: ${rider.name} (${rider.id})`}
          confirmLabel={labelForAction[openAction]}
          onCancel={() => setOpenAction(null)}
          onConfirm={handleAction}
        >
          <p>{descriptionForAction[openAction]}</p>
        </Modal>
      )}
    </>
  );
};

