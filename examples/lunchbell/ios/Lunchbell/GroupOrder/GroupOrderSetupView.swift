import SwiftUI

// Partly built. Not yet: the cap per person, and Start, which opens the share link.
struct GroupOrderSetupView: View {
    let restaurant: Restaurant
    @Environment(\.dismiss) private var dismiss
    @State private var closesAt = Calendar.current.date(bySettingHour: 11, minute: 30, second: 0, of: .now) ?? .now

    var body: some View {
        NavigationStack {
            Form {
                LabeledContent("Restaurant", value: restaurant.name)
                DatePicker("Orders close at", selection: $closesAt, displayedComponents: .hourAndMinute)
                LabeledContent("Who pays", value: "Me, for everyone")
            }
            .navigationTitle("Group order")
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
            }
        }
    }
}
