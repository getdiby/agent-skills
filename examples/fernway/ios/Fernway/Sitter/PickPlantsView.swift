import SwiftUI

// Partly built. Not yet: each plant's watering rhythm, and Next, which opens the invite.
struct PickPlantsView: View {
    @EnvironmentObject private var plants: PlantStore
    @Environment(\.dismiss) private var dismiss
    @State private var picked: Set<Plant.ID> = []
    @State private var from = Date.now
    @State private var to = Date.now.addingTimeInterval(9 * 86_400)

    var body: some View {
        NavigationStack {
            Form {
                Section("Which plants need a sitter?") {
                    ForEach(plants.all) { plant in
                        Button { toggle(plant.id) } label: {
                            HStack {
                                Text("\(plant.emoji) \(plant.name)")
                                Spacer()
                                Image(systemName: picked.contains(plant.id) ? "checkmark.circle.fill" : "circle")
                            }
                        }
                    }
                }
                Section("Away") {
                    DatePicker("From", selection: $from, displayedComponents: .date)
                    DatePicker("To", selection: $to, in: from..., displayedComponents: .date)
                }
            }
            .navigationTitle("Plant sitter")
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
            }
            .onAppear { picked = Set(plants.all.filter { !$0.lastsDays(9) }.map(\.id)) }
        }
    }

    private func toggle(_ id: Plant.ID) {
        if picked.contains(id) { picked.remove(id) } else { picked.insert(id) }
    }
}
