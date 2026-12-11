import SwiftUI

struct CheckoutView: View {
    @EnvironmentObject private var cart: Cart

    var body: some View {
        List {
            Section(cart.restaurant.name) {
                if let group = cart.group {
                    // Partly built: one line for the whole group. Not yet: the order closing at the deadline.
                    LabeledContent("\(group.people.count) people · \(group.dishCount) dishes", value: group.foodTotal.formatted(.currency(code: "EUR")))
                } else {
                    ForEach(cart.items) { item in CartRow(item: item) }
                }
                LabeledContent("Delivery", value: cart.delivery.formatted(.currency(code: "EUR")))
                TipPicker(tip: $cart.tip)
                PromoCodeField(code: $cart.promoCode)
            }
            AddressRow(address: cart.address)
            PayButton(total: cart.total)
        }
        .navigationTitle("Checkout")
    }
}
