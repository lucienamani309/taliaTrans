import { useMemo, useState } from 'react';
import { StatCard } from '../../components/dashboard/StatCard';
import { Modal } from '../../components/ui/Modal';
import { useDrivers } from '../../hooks/useDrivers';
import { useAuthStore } from '../../store/authStore';
import { ROLE } from '../../types/auth';
import { useCreditTokens, useDeductTokens, useTokenStats, useTokenTransactions } from '../../hooks/useTokens';
import type { TokenPaymentMethod } from '../../types/tokens';

type Action = 'credit' | 'deduct';

const TokensPage = () => {
  const { user } = useAuthStore();
  const isAdmin = user?.role === ROLE.ADMIN;

  const { data: drivers, isLoading: driversLoading } = useDrivers();
  const { data: stats, isLoading: statsLoading } = useTokenStats();
  const { data: txs, isLoading: txLoading } = useTokenTransactions();

  const creditMutation = useCreditTokens();
  const deductMutation = useDeductTokens();

  const [action, setAction] = useState<Action | null>(null);
  const [driverId, setDriverId] = useState('');
  const [amount, setAmount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<Exclude<TokenPaymentMethod, 'adjustment'>>('mobile_money');

  const selectedDriver = useMemo(() => drivers?.find((d) => d.id === driverId) ?? null, [drivers, driverId]);

  const resetForm = () => {
    setAction(null);
    setDriverId('');
    setAmount(0);
    setPaymentMethod('mobile_money');
  };

  const onConfirm = async () => {
    if (!driverId || amount <= 0) return;

    if (action === 'credit') {
      await creditMutation.mutateAsync({ driverId, amount, paymentMethod });
    }
    if (action === 'deduct') {
      await deductMutation.mutateAsync({ driverId, amount });
    }
    resetForm();
  };

  const isSubmitting = creditMutation.isPending || deductMutation.isPending;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-50">Tokens</h1>
          <p className="text-sm text-slate-400">Credit/deduct tokens and audit token activity.</p>
        </div>
        {!isAdmin && (
          <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
            Only Admin users can credit or deduct tokens.
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Total tokens sold"
          value={statsLoading || !stats ? '—' : stats.totalTokensSold.toLocaleString()}
          helper="All-time credits"
        />
        <StatCard
          label="Tokens used today"
          value={statsLoading || !stats ? '—' : stats.tokensUsedToday.toLocaleString()}
          helper="Deducted today"
        />
        <StatCard
          label="Active drivers with tokens"
          value={statsLoading || !stats ? '—' : stats.activeDriversWithTokens.toLocaleString()}
          helper="Active status & balance > 0"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-100">Token balance per driver</h2>
              <p className="text-xs text-slate-400">Balances are updated immediately after actions.</p>
            </div>
          </div>

          <div className="mt-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/40">
            <table className="min-w-full divide-y divide-slate-800 text-sm">
              <thead className="bg-slate-950/70">
                <tr>
                  <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Driver
                  </th>
                  <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    City
                  </th>
                  <th className="px-3 py-2 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Balance
                  </th>
                  <th className="px-3 py-2 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {driversLoading || !drivers ? (
                  <tr>
                    <td colSpan={4} className="px-3 py-5 text-center text-xs text-slate-500">
                      Loading drivers...
                    </td>
                  </tr>
                ) : (
                  drivers.map((d) => (
                    <tr key={d.id} className="hover:bg-slate-900/60">
                      <td className="px-3 py-2 align-top text-xs text-slate-100">
                        <div className="font-medium">{d.name}</div>
                        <div className="text-[11px] text-slate-500">{d.id}</div>
                      </td>
                      <td className="px-3 py-2 align-top text-xs text-slate-300">{d.city}</td>
                      <td className="px-3 py-2 align-top text-right text-xs font-semibold text-slate-100">
                        {d.tokensBalance.toLocaleString()}
                      </td>
                      <td className="px-3 py-2 align-top text-right text-xs">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            disabled={!isAdmin}
                            onClick={() => {
                              setDriverId(d.id);
                              setAction('credit');
                            }}
                            className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-100 hover:bg-slate-800 disabled:opacity-50"
                          >
                            Credit
                          </button>
                          <button
                            type="button"
                            disabled={!isAdmin}
                            onClick={() => {
                              setDriverId(d.id);
                              setAction('deduct');
                            }}
                            className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-100 hover:bg-slate-800 disabled:opacity-50"
                          >
                            Deduct
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <h2 className="text-sm font-semibold text-slate-100">Token transaction history</h2>
          <p className="text-xs text-slate-400">All credit and deduction events.</p>

          <div className="mt-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/40">
            <table className="min-w-full divide-y divide-slate-800 text-sm">
              <thead className="bg-slate-950/70">
                <tr>
                  <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Driver
                  </th>
                  <th className="px-3 py-2 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Token amount
                  </th>
                  <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Type
                  </th>
                  <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Payment method
                  </th>
                  <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {txLoading || !txs ? (
                  <tr>
                    <td colSpan={5} className="px-3 py-5 text-center text-xs text-slate-500">
                      Loading transactions...
                    </td>
                  </tr>
                ) : txs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-3 py-5 text-center text-xs text-slate-500">
                      No transactions yet.
                    </td>
                  </tr>
                ) : (
                  txs.slice(0, 20).map((t) => (
                    <tr key={t.id} className="hover:bg-slate-900/60">
                      <td className="px-3 py-2 align-top text-xs text-slate-100">
                        <div className="font-medium">{t.driverName}</div>
                        <div className="text-[11px] text-slate-500">{t.driverId}</div>
                      </td>
                      <td className="px-3 py-2 align-top text-right text-xs font-semibold text-slate-100">
                        {t.type === 'credit' ? '+' : '-'}
                        {t.amount.toLocaleString()}
                      </td>
                      <td className="px-3 py-2 align-top text-xs text-slate-300">{t.type}</td>
                      <td className="px-3 py-2 align-top text-xs text-slate-300">
                        {t.paymentMethod === 'mobile_money'
                          ? 'Mobile money'
                          : t.paymentMethod === 'card'
                            ? 'Card'
                            : t.paymentMethod === 'cash'
                              ? 'Cash'
                              : 'Adjustment'}
                      </td>
                      <td className="px-3 py-2 align-top text-xs text-slate-300">{new Date(t.date).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[11px] text-slate-500">Showing latest 20 transactions.</p>
        </div>
      </div>

      <Modal
        isOpen={action !== null}
        title={action === 'credit' ? 'Credit tokens' : 'Deduct tokens'}
        description={selectedDriver ? `${selectedDriver.name} (${selectedDriver.id})` : 'Select a driver'}
        confirmLabel={action === 'credit' ? 'Credit' : 'Deduct'}
        isSubmitting={isSubmitting}
        onCancel={resetForm}
        onConfirm={onConfirm}
      >
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="text-[11px] text-slate-500">Driver</div>
            <select
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              value={driverId}
              onChange={(e) => setDriverId(e.target.value)}
              disabled={isSubmitting}
            >
              <option value="">Select driver</option>
              {(drivers ?? []).map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.id})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <div className="text-[11px] text-slate-500">Amount</div>
            <input
              type="number"
              min={1}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              value={amount || ''}
              onChange={(e) => setAmount(Number(e.target.value))}
              disabled={isSubmitting}
            />
          </div>

          {action === 'credit' && (
            <div className="space-y-1">
              <div className="text-[11px] text-slate-500">Payment method</div>
              <select
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs text-slate-100 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as typeof paymentMethod)}
                disabled={isSubmitting}
              >
                <option value="mobile_money">Mobile money</option>
                <option value="cash">Cash</option>
                <option value="card">Card</option>
              </select>
            </div>
          )}

          {(creditMutation.error || deductMutation.error) && (
            <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
              {(creditMutation.error ?? deductMutation.error) instanceof Error
                ? ((creditMutation.error ?? deductMutation.error) as Error).message
                : 'Action failed'}
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default TokensPage;

