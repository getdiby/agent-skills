import SwiftUI

struct RestaurantView: View {
    let restaurant: Restaurant
    @State private var startingGroup = false

    var body: some View {
        List {
            RestaurantHeader(restaurant: restaurant)
            GroupOrderBanner { startingGroup = true }
            Section("Popular") {
                ForEach(restaurant.popular) { dish in
                    DishRow(dish: dish)
                }
            }
        }
        .navigationTitle(restaurant.name)
        .sheet(isPresented: $startingGroup) { GroupOrderSetupView(restaurant: restaurant) }
    }
}

struct GroupOrderBanner: View {
    let onStart: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text("Lunch for the team?").font(.headline)
            Text("Start a group order. Everyone adds their own food.")
                .font(.subheadline)
                .foregroundStyle(.secondary)
            Button("Start a group order", action: onStart)
                .buttonStyle(.borderedProminent)
        }
        .padding(.vertical, 4)
    }
}
