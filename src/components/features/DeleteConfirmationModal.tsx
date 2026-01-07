import { Button } from "@/components/ui/button";
import Modal from "@/components/ui/modal";
import { AlertTriangle } from "lucide-react";

interface DeleteConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    isLoading: boolean;
    title?: string;
    description?: string;
}

const DeleteConfirmationModal = ({
    isOpen,
    onClose,
    onConfirm,
    isLoading,
    title = "Hapus Transaksi",
    description = "Apakah Anda yakin ingin menghapus transaksi ini? Tindakan ini tidak dapat dibatalkan.",
}: DeleteConfirmationModalProps) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Konfirmasi Tindakan">
            <div className="flex flex-col items-center justify-center space-y-4 pt-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <div className="text-center">
                    <h3 className="text-lg font-medium text-slate-900">{title}</h3>
                    <p className="text-sm text-slate-500 mt-1 max-w-[280px] mx-auto">
                        {description}
                    </p>
                </div>
                <div className="flex w-full gap-3 pt-4">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        disabled={isLoading}
                        className="flex-1 !bg-white !text-black !border !border-slate-300 shadow-sm hover:!bg-slate-50"
                    >
                        Batal
                    </Button>
                    <Button
                        variant="destructive"
                        onClick={onConfirm}
                        isLoading={isLoading}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                    >
                        Hapus
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default DeleteConfirmationModal;
