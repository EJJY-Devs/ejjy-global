import { useState, useCallback } from 'react';
export const useViewDeliveryInvoiceModal = () => {
    const [state, setState] = useState({
        isOpen: false,
        selectedDeliveryInvoiceId: null,
    });
    const openModal = useCallback((id) => {
        setState({
            isOpen: true,
            selectedDeliveryInvoiceId: id,
        });
    }, []);
    const closeModal = useCallback(() => {
        setState({
            isOpen: false,
            selectedDeliveryInvoiceId: null,
        });
    }, []);
    return {
        isOpen: state.isOpen,
        selectedDeliveryInvoiceId: state.selectedDeliveryInvoiceId,
        openModal,
        closeModal,
    };
};
export default useViewDeliveryInvoiceModal;
