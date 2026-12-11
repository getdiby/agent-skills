import Foundation

/// One cart per person, from one restaurant at a time.
@MainActor
final class Cart: ObservableObject {
    @Published private(set) var restaurant: Restaurant
    @Published private(set) var items: [CartItem] = []
    @Published var group: GroupOrder?
    @Published var promoCode: String?
    @Published var tip: Decimal = 0

    init(restaurant: Restaurant) { self.restaurant = restaurant }

    /// Food from another restaurant asks first: "Start a new cart?"
    func add(_ dish: Dish, from place: Restaurant) -> AddResult {
        if place.id != restaurant.id && !items.isEmpty { return .needsNewCart(current: restaurant) }
        restaurant = place
        items.append(CartItem(dish: dish))
        return .added
    }

    func replace(with dishes: [CartItem], from place: Restaurant) {
        restaurant = place
        items = dishes
    }
}
