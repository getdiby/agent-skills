package example.fernway.home

import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp
import example.fernway.plants.Plant
import example.fernway.plants.PlantRow

@Composable
fun HomeScreen(plants: List<Plant>, onPlant: (Plant) -> Unit) {
    LazyColumn(contentPadding = PaddingValues(16.dp)) {
        item { Text("Home", style = MaterialTheme.typography.headlineSmall) }
        item { Text("Needs water soon", style = MaterialTheme.typography.labelMedium) }
        items(plants.filter { it.dueInDays <= 1 }) { plant ->
            PlantRow(plant, trailing = "Today", onClick = { onPlant(plant) })
        }
    }
}
