import { ChangeEvent } from 'react';
import { products } from '@/data/products';
import { useOrderForm } from '@/hooks/useOrderForm';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle2, AlertCircle, ShoppingCart } from 'lucide-react';

export default function OrderSection() {
  const {
    formData,
    errors,
    isSubmitting,
    isSuccess,
    errorMessage,
    orderId,
    handleChange,
    handleSubmit
  } = useOrderForm();

  return (
    <section id="order" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Place Your Order
          </h2>
          <p className="text-muted-foreground text-lg">
            Select your favorite powder and quantity to get started
          </p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-brand-primary" />
              Order Form
            </CardTitle>
            <CardDescription>
              Choose the powder type and enter the quantity you'd like to order
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isSuccess && orderId !== null && (
              <Alert className="mb-6 border-brand-primary bg-brand-primary/10">
                <CheckCircle2 className="h-4 w-4 text-brand-primary" />
                <AlertTitle className="text-brand-primary">Order Placed Successfully!</AlertTitle>
                <AlertDescription>
                  Your order has been created with ID: <strong>#{orderId.toString()}</strong>. We'll process it shortly.
                </AlertDescription>
              </Alert>
            )}

            {errorMessage && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{errorMessage}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Product Selection */}
              <div className="space-y-2">
                <Label htmlFor="productId">Powder Type *</Label>
                <Select
                  name="productId"
                  value={formData.productId}
                  onValueChange={(value) => {
                    handleChange({
                      target: { name: 'productId', value }
                    } as ChangeEvent<HTMLSelectElement>);
                  }}
                  disabled={isSubmitting}
                >
                  <SelectTrigger id="productId" className={errors.productId ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select a powder type" />
                  </SelectTrigger>
                  <SelectContent>
                    {products.map((product) => (
                      <SelectItem key={product.id} value={product.backendId.toString()}>
                        {product.name}
                        {product.badge && (
                          <span className="ml-2 text-xs text-brand-primary">
                            ({product.badge})
                          </span>
                        )}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.productId && (
                  <p className="text-sm text-destructive">{errors.productId}</p>
                )}
              </div>

              {/* Quantity Input */}
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity (units) *</Label>
                <Input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="Enter quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={errors.quantity ? 'border-destructive' : ''}
                />
                {errors.quantity && (
                  <p className="text-sm text-destructive">{errors.quantity}</p>
                )}
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <Label htmlFor="customerEmail">Email *</Label>
                <Input
                  id="customerEmail"
                  name="customerEmail"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.customerEmail}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={errors.customerEmail ? 'border-destructive' : ''}
                />
                {errors.customerEmail && (
                  <p className="text-sm text-destructive">{errors.customerEmail}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting}
                size="lg"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin mr-2">⏳</span>
                    Processing Order...
                  </>
                ) : (
                  <>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Place Order
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
