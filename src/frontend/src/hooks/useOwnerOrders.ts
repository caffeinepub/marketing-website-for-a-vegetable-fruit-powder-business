import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useIsOwner } from './useIsOwner';
import type { Order } from '../backend';

export function useOwnerOrders() {
  const { actor, isFetching: actorFetching } = useActor();
  const { isOwner, isLoading: isOwnerLoading } = useIsOwner();

  const query = useQuery<Order[]>({
    queryKey: ['ownerOrders'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      try {
        return await actor.getAllOrders();
      } catch (error) {
        console.error('Failed to fetch orders:', error);
        throw error;
      }
    },
    enabled: !!actor && !actorFetching && isOwner && !isOwnerLoading,
    retry: false,
    staleTime: 30 * 1000, // 30 seconds
  });

  return {
    ...query,
    orders: query.data ?? [],
  };
}
