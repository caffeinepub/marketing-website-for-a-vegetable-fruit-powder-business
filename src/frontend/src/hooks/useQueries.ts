import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import type { Order } from '../backend';

// Hook to check if the current user is the owner/admin
export function useIsOwner() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  const query = useQuery<boolean>({
    queryKey: ['isOwner', identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      try {
        return await actor.isCallerAdmin();
      } catch (error) {
        // If authorization fails, treat as not owner
        console.error('Failed to check owner status:', error);
        return false;
      }
    },
    enabled: !!actor && !!identity && !actorFetching,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return {
    ...query,
    isOwner: query.data ?? false,
    isLoading: actorFetching || query.isLoading,
  };
}

// Hook to fetch all orders (owner only)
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
