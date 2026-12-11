import SwiftUI

struct HomeView: View {
    @EnvironmentObject private var plants: PlantStore
    @State private var pickingPlants = false

    var body: some View {
        NavigationStack {
            List {
                if plants.all.count >= 3 && plants.activeSitting == nil {
                    GoingAwayCard { pickingPlants = true }
                }
                Section("Needs water soon") {
                    ForEach(plants.dueSoon) { plant in
                        PlantRow(plant: plant, trailing: "Today")
                    }
                }
            }
            .navigationTitle("Home")
            .sheet(isPresented: $pickingPlants) { PickPlantsView() }
        }
    }
}

struct GoingAwayCard: View {
    let onFind: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text("Going away?").font(.headline)
            Text("A friend can water your plants. They don't need the app.")
                .font(.subheadline)
                .foregroundStyle(.secondary)
            Button("Find a sitter", action: onFind)
                .buttonStyle(.borderedProminent)
                .buttonBorderShape(.capsule)
        }
        .padding(.vertical, 4)
    }
}
