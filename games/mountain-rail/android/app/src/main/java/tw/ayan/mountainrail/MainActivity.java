package tw.ayan.mountainrail;

import android.os.Build;
import android.os.Bundle;
import android.os.PowerManager;
import android.view.Display;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        WindowManager.LayoutParams a = getWindow().getAttributes();
        if (Build.VERSION.SDK_INT >= 28) a.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
        sixty(a);
        getWindow().setAttributes(a);
        // 長時間玩：請系統給穩定、不會先快後慢的時脈（有支援的手機才開）
        try {
            PowerManager p = (PowerManager) getSystemService(POWER_SERVICE);
            if (p != null && p.isSustainedPerformanceModeSupported()) getWindow().setSustainedPerformanceMode(true);
        } catch (RuntimeException e) { /* 個別機型會丟例外，不影響遊戲 */ }
        hide();
    }
    /** 遊戲只畫 60 格：螢幕也用 60 Hz，節拍最平均，也省電。同解析度沒有 60 Hz 就不動 */
    private void sixty(WindowManager.LayoutParams a) {
        Display d = getWindowManager().getDefaultDisplay();
        if (d == null) return;
        Display.Mode now = d.getMode();
        for (Display.Mode m : d.getSupportedModes())
            if (m.getPhysicalWidth() == now.getPhysicalWidth() && m.getPhysicalHeight() == now.getPhysicalHeight() && Math.abs(m.getRefreshRate() - 60f) < 1.5f) { a.preferredDisplayModeId = m.getModeId(); return; }
    }
    @Override
    public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) hide(); }
    private void hide() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.hide(WindowInsetsCompat.Type.systemBars());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    }
}
