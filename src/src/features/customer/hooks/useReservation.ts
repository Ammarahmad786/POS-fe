'use client';

import { useState, useCallback } from 'react';
import { Reservation } from '@/types';

export function useReservation() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const createReservation = useCallback(async (reservationData: Partial<Reservation>): Promise<Reservation> => {
    setIsLoading(true);
    try {
      // Mock API call - in real app, this would call your API
      const reservation: Reservation = {
        id: Math.random().toString(36).substr(2, 9),
        ...reservationData,
        status: 'pending'
      } as Reservation;

      setReservations(prev => [...prev, reservation]);
      return reservation;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getReservations = useCallback(async (): Promise<Reservation[]> => {
    setIsLoading(true);
    try {
      // Mock API call
      return reservations;
    } finally {
      setIsLoading(false);
    }
  }, [reservations]);

  const cancelReservation = useCallback(async (reservationId: string): Promise<void> => {
    setIsLoading(true);
    try {
      setReservations(prev =>
        prev.map(res =>
          res.id === reservationId ? { ...res, status: 'cancelled' } : res
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    reservations,
    isLoading,
    createReservation,
    getReservations,
    cancelReservation
  };
}