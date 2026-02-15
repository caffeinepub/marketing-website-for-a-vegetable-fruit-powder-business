import { useOwnerOrders } from '@/hooks/useOwnerOrders';
import { useIsOwner } from '@/hooks/useIsOwner';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Package, AlertCircle, Lock } from 'lucide-react';
import { products } from '@/data/products';
import { OrderStatus } from '@/backend';

export default function OrdersSection() {
  const { identity } = useInternetIdentity();
  const { isOwner, isLoading: isOwnerLoading } = useIsOwner();
  const { orders, isLoading: ordersLoading, error } = useOwnerOrders();

  const isAuthenticated = !!identity;

  // Helper to get product name from productId
  const getProductName = (productId: bigint): string => {
    const product = products.find(p => p.backendId === productId);
    return product?.name || `Product #${productId.toString()}`;
  };

  // Helper to format timestamp
  const formatDate = (timestamp: bigint): string => {
    const date = new Date(Number(timestamp) / 1_000_000); // Convert nanoseconds to milliseconds
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Helper to format status
  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.pending:
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">Pending</Badge>;
      case OrderStatus.completed:
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">Completed</Badge>;
      case OrderStatus.cancelled:
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-300">Cancelled</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  // Show access denied message if not authenticated or not owner
  if (!isAuthenticated || (!isOwnerLoading && !isOwner)) {
    return (
      <section id="orders" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Orders Dashboard
            </h2>
            <p className="text-muted-foreground text-lg">
              View and manage all customer orders
            </p>
          </div>

          <Card className="shadow-lg">
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center text-center space-y-4">
                <Lock className="h-16 w-16 text-muted-foreground/50" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Access Restricted</h3>
                  <p className="text-muted-foreground max-w-md">
                    This page is for the site owner. Please sign in with the owner account to view orders.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="orders" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Orders Dashboard
          </h2>
          <p className="text-muted-foreground text-lg">
            View and manage all customer orders
          </p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-brand-primary" />
              All Orders
            </CardTitle>
            <CardDescription>
              Complete list of orders placed by customers
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error Loading Orders</AlertTitle>
                <AlertDescription>
                  {error instanceof Error ? error.message : 'Failed to load orders. Please try again.'}
                </AlertDescription>
              </Alert>
            )}

            {ordersLoading || isOwnerLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Orders Yet</h3>
                <p className="text-muted-foreground">
                  Orders placed by customers will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Product</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Customer Email</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((order) => (
                      <TableRow key={order.id.toString()}>
                        <TableCell className="font-medium">#{order.id.toString()}</TableCell>
                        <TableCell>{getProductName(order.productId)}</TableCell>
                        <TableCell>{order.quantity.toString()}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{order.customerEmail}</TableCell>
                        <TableCell>${(Number(order.totalCents) / 100).toFixed(2)}</TableCell>
                        <TableCell>{getStatusBadge(order.status)}</TableCell>
                        <TableCell className="whitespace-nowrap">{formatDate(order.createdTime)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
