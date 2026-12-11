package example.lunchbell.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val Light = lightColorScheme(
    primary = Color(0xFFC9461D),
    onPrimary = Color(0xFFFFFFFF),
    background = Color(0xFFFFF8F2),
    surfaceContainer = Color(0xFFFBEDE3),
    outline = Color(0xFFF0E0D4),
)

@Composable
fun LunchbellTheme(content: @Composable () -> Unit) {
    MaterialTheme(colorScheme = Light, content = content)
}
