import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

// Migrate smart contract data automatically on upgrade

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type Product = {
    id : Nat;
    name : Text;
    priceCents : Nat;
    available : Bool;
  };

  type Order = {
    id : Nat;
    productId : Nat;
    quantity : Nat;
    totalCents : Nat;
    status : OrderStatus;
    customerEmail : Text;
    createdTime : Time.Time;
  };

  type OrderStatus = {
    #pending;
    #completed;
    #cancelled;
  };

  type ProductId = Nat;
  type OrderId = Nat;

  var nextOrderId = 0;
  let products = Map.empty<ProductId, Product>();
  let orders = Map.empty<OrderId, Order>();

  public shared ({ caller }) func addProduct(id : ProductId, name : Text, priceCents : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only the store owner can add products");
    };

    let product : Product = {
      id;
      name;
      priceCents;
      available = true;
    };
    products.add(id, product);
  };

  public shared ({ caller }) func createOrder(productId : ProductId, quantity : Nat, customerEmail : Text) : async OrderId {
    let product = products.get(productId);
    let checkedProduct = switch (product) {
      case (null) { Runtime.trap("Product not found") };
      case (?prod) { prod };
    };

    if (not checkedProduct.available) {
      Runtime.trap("Product is not available");
    };

    let totalCents = checkedProduct.priceCents * quantity;
    let orderId = nextOrderId;

    let newOrder : Order = {
      id = orderId;
      productId;
      quantity;
      totalCents;
      status = #pending;
      customerEmail;
      createdTime = Time.now();
    };

    orders.add(orderId, newOrder);
    nextOrderId += 1;
    orderId;
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only the store owner can access all orders");
    };

    orders.values().toArray();
  };

  public query ({ caller }) func getOrdersByStatus(status : OrderStatus) : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only the store owner can access filtered orders");
    };

    let filtered = List.fromIter<Order>(orders.values().filter(func(order) { order.status == status }));
    filtered.toArray();
  };
};
