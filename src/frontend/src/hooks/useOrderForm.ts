import { useState, FormEvent, ChangeEvent } from 'react';
import { useActor } from './useActor';
import type { ProductId, OrderId } from '../backend';

interface OrderFormData {
  productId: string;
  quantity: string;
  customerEmail: string;
}

interface FormErrors {
  productId?: string;
  quantity?: string;
  customerEmail?: string;
}

export function useOrderForm() {
  const { actor } = useActor();
  const [formData, setFormData] = useState<OrderFormData>({
    productId: '',
    quantity: '',
    customerEmail: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [orderId, setOrderId] = useState<OrderId | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.productId) {
      newErrors.productId = 'Please select a powder type';
    }

    if (!formData.quantity.trim()) {
      newErrors.quantity = 'Quantity is required';
    } else {
      const qty = parseInt(formData.quantity, 10);
      if (isNaN(qty) || qty <= 0) {
        newErrors.quantity = 'Quantity must be a positive number';
      }
    }

    if (!formData.customerEmail.trim()) {
      newErrors.customerEmail = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.customerEmail)) {
        newErrors.customerEmail = 'Please enter a valid email address';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    // Clear success and error messages when user starts editing again
    if (isSuccess) {
      setIsSuccess(false);
      setOrderId(null);
    }
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    if (!actor) {
      setErrorMessage('Unable to connect to the backend. Please try again.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const productIdBigInt = BigInt(formData.productId);
      const quantityBigInt = BigInt(formData.quantity);

      const resultOrderId = await actor.createOrder(
        productIdBigInt,
        quantityBigInt,
        formData.customerEmail
      );

      setIsSubmitting(false);
      setIsSuccess(true);
      setOrderId(resultOrderId);

      // Reset form
      setFormData({
        productId: '',
        quantity: '',
        customerEmail: ''
      });

      // Clear success message after 10 seconds
      setTimeout(() => {
        setIsSuccess(false);
        setOrderId(null);
      }, 10000);
    } catch (error) {
      setIsSubmitting(false);
      const errorMsg = error instanceof Error ? error.message : 'Failed to create order. Please try again.';
      setErrorMessage(errorMsg);
    }
  };

  const reset = () => {
    setFormData({
      productId: '',
      quantity: '',
      customerEmail: ''
    });
    setErrors({});
    setIsSuccess(false);
    setErrorMessage('');
    setOrderId(null);
  };

  return {
    formData,
    errors,
    isSubmitting,
    isSuccess,
    errorMessage,
    orderId,
    handleChange,
    handleSubmit,
    reset
  };
}
