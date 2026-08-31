import axiosClient from './axiosClient.js';

export const paymentService = {
  // Get wallet balance (/api/v1/payments/wallet)
  getWallet: async (userId) => {
    try {
      const res = await axiosClient.get(`/payments/wallet?userId=${userId}`);
      return res;
    } catch (error) {
      console.error(`[PAYMENT-SERVICE] getWallet(${userId}) failed:`, error);
      throw error;
    }
  },

  // Get payment history (/api/v1/payments/history)
  getPaymentHistory: async (userId) => {
    try {
      const res = await axiosClient.get(`/payments/history?userId=${userId}`);
      return res;
    } catch (error) {
      console.error(`[PAYMENT-SERVICE] getPaymentHistory(${userId}) failed:`, error);
      throw error;
    }
  },

  // Create payment (/api/v1/payments)
  createPayment: async (paymentData) => {
    try {
      const res = await axiosClient.post('/payments', paymentData);
      return res;
    } catch (error) {
      console.error('[PAYMENT-SERVICE] createPayment failed:', error);
      throw error;
    }
  },

  // Confirm payment (/api/v1/payments/{paymentId}/confirm)
  confirmPayment: async (paymentId) => {
    try {
      const res = await axiosClient.post(`/payments/${paymentId}/confirm`);
      return res;
    } catch (error) {
      console.error(`[PAYMENT-SERVICE] confirmPayment(${paymentId}) failed:`, error);
      throw error;
    }
  },

  // Create invoice (/api/v1/payments/invoice)
  createInvoice: async (invoiceData) => {
    try {
      const res = await axiosClient.post('/payments/invoice', invoiceData);
      return res;
    } catch (error) {
      console.error('[PAYMENT-SERVICE] createInvoice failed:', error);
      throw error;
    }
  },

  // Get invoices (/api/v1/payments/invoices)
  getInvoices: async (userId) => {
    try {
      const res = await axiosClient.get(`/payments/invoices?userId=${userId}`);
      return res;
    } catch (error) {
      console.error(`[PAYMENT-SERVICE] getInvoices(${userId}) failed:`, error);
      throw error;
    }
  },

  // Get escrow details (/api/v1/payments/escrow/{projectId})
  getEscrow: async (projectId) => {
    try {
      const res = await axiosClient.get(`/payments/escrow/${projectId}`);
      return res;
    } catch (error) {
      console.error(`[PAYMENT-SERVICE] getEscrow(${projectId}) failed:`, error);
      throw error;
    }
  },

  // Release escrow payment (/api/v1/payments/escrow/{escrowId}/release)
  releaseEscrow: async (escrowId) => {
    try {
      const res = await axiosClient.post(`/payments/escrow/${escrowId}/release`);
      return res;
    } catch (error) {
      console.error(`[PAYMENT-SERVICE] releaseEscrow(${escrowId}) failed:`, error);
      throw error;
    }
  }
};
