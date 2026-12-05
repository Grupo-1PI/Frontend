import { useEffect } from "react";

function Modal({ children, onClose }) {
  useEffect(() => {
    const aoTeclar = (e) => { if (e.key === "Escape") onClose?.(); };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Detalhes"
        className="bg-white w-full max-w-md max-h-[90vh] rounded-xl p-6 relative shadow-lg overflow-y-auto"
      >

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="sticky top-0 float-right -mt-2 -mr-2 text-gray-500 bg-white rounded-full w-7 h-7 flex items-center justify-center hover:bg-gray-100"
        >
          ✕
        </button>

        {children}
      </div>
    </div>
  );
}

export default Modal;
