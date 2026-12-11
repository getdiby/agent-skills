import SwiftUI

struct OrdersView: View {
    @EnvironmentObject private var orders: OrderHistory
    @EnvironmentObject private var cart: Cart

    var body: some View {
        List(orders.past) { order in
            VStack(alignment: .leading, spacing: 6) {
                Text(order.restaurant.name).font(.headline)
                Text("\(order.items.count) items · \(order.total.formatted(.currency(code: "EUR")))")
                    .foregroundStyle(.secondary)
                Button("Order again") { cart.replace(with: order.items, from: order.restaurant) }
                    .buttonStyle(.bordered)
            }
        }
        .navigationTitle("Orders")
    }
}
