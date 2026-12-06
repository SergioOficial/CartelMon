package de.limbusdev.guardianmonsters

import android.os.Bundle
import com.badlogic.gdx.backends.android.AndroidApplication
import com.badlogic.gdx.backends.android.AndroidApplicationConfiguration
import java.util.Locale

class AndroidLauncher : AndroidApplication()
{
    override fun onCreate(savedInstanceState: Bundle?)
    {
        super.onCreate(savedInstanceState)
        Locale.setDefault(Locale("es", "ES"))
        val config = AndroidApplicationConfiguration()
        initialize(GuardianMonsters(), config)
    }
}
