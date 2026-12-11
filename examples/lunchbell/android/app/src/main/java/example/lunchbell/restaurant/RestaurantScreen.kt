package example.lunchbell.restaurant

import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp

@Composable
fun RestaurantScreen(restaurant: Restaurant, onDish: (Dish) -> Unit) {
    LazyColumn(contentPadding = PaddingValues(16.dp)) {
        item { Text(restaurant.name, style = MaterialTheme.typography.headlineSmall) }
        item { Text("${restaurant.cuisine} · ${restaurant.eta}", style = MaterialTheme.typography.bodyMedium) }
        item { Text("Popular", style = MaterialTheme.typography.labelMedium) }
        items(restaurant.popular) { dish ->
            DishRow(dish, onClick = { onDish(dish) })
        }
    }
}
