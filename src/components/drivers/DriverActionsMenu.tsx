import { useState } from 'react';
import type { Driver, DriverStatus } from '../../types/driver';
import { useDriverStatusMutation } from '../../hooks/useDrivers';
import { Modal } from '../ui/Modal';

interface Props {
  driver: Driver;
}

type ActionType = 'approve' | 'reject' | 'suspend' | 'reactivate';

const getTargetStatus = (action: ActionType): DriverStatus => {
  switch (action) {
    case 'approve':
      return 'active';
    case 'reactivate':
      return 'active';
    case 'suspend':
      return 'suspended';
    case 'reject':
      return 'suspended';
  }
};

export const DriverActionsMenu = ({ driver }: Props) => {
  const [openAction, setOpenAction] = useState<ActionType | null>(null);
  const { mutateAsync, isPending } = useDriverStatusMutation();

  const handleAction = async () => {
    if (!openAction) return;
    const status = getTargetStatus(openAction);
    await mutateAsync({ id: driver.id, status });
    setOpenAction(null);
  };

  const actionsForStatus: ActionType[] =
    driver.status === 'pending'
      ? ['approve', 'reject']
      : driver.status === 'active'
        ? ['suspend']
        : ['reactivate'];

  const labelForAction: Record<ActionType, string> = {
    approve: 'Approve driver',
    reject: 'Reject driver',
    suspend: 'Suspend driver',
    reactivate: 'Reactivate driver'
  };

  const descriptionForAction: Record<ActionType, string> = {
    approve: 'The driver will be able to receive trips immediately.',
    reject: 'The driver account will be rejected and cannot receive trips.',
    suspend: 'The driver will be temporarily blocked from receiving trips.',
    reactivate: 'The driver will be allowed to receive trips again.'
  };

  return (
    <>
      <div className="relative inline-flex">
        <button
          type="button"
          className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100 hover:bg-slate-800"
          onClick={() => {
            // simple toggle, actions show as inline list below
            const first = actionsForStatus[0];
            setOpenAction(first);
          }}
        >
          Manage
        </button>
      </div>

      {openAction && (
        <Modal
          isOpen={true}
          isSubmitting={isPending}
          title={labelForAction[openAction]}
          description={`Driver: ${driver.name} (${driver.id})`}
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

