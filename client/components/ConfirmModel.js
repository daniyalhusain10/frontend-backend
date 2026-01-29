export const ConfirmModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl scale-in-center">
        <h3 className="text-xl font-black text-slate-800 mb-2 text-center">Reset Password?</h3>
        <p className="text-slate-500 text-sm text-center mb-6 font-medium">
          Are you sure you want to forget your password? We will send a verification code.
        </p>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl bg-slate-100 text-slate-600 font-bold text-xs uppercase tracking-widest hover:bg-slate-200 transition-all">
            Cancel
          </button>
          <button onClick={onConfirm} className="flex-1 py-3 rounded-xl bg-orange-500 text-white font-bold text-xs uppercase tracking-widest hover:bg-orange-600 shadow-lg shadow-orange-200 transition-all">
            Yes, Confirm
          </button>
        </div>
      </div>
    </div>
  );
};