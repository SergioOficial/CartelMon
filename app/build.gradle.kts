plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val signingStoreFile = System.getenv("CUBALIFE_SIGNING_STORE_FILE") ?: "missing-keystore.jks"
val signingStorePassword = System.getenv("CUBALIFE_KEYSTORE_PASSWORD") ?: ""
val signingKeyAlias = System.getenv("CUBALIFE_KEY_ALIAS") ?: ""
val signingKeyPassword = System.getenv("CUBALIFE_KEY_PASSWORD") ?: ""

android {
    namespace = "com.sergio.cartelmon"
    compileSdk = 35

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }

    signingConfigs {
        create("release") {
            storeFile = file(signingStoreFile)
            storePassword = signingStorePassword
            keyAlias = signingKeyAlias
            keyPassword = signingKeyPassword
        }
    }

    defaultConfig {
        applicationId = "com.sergio.cubalife"
        minSdk = 23
        targetSdk = 28
        versionCode = 7
        versionName = "1.2.3"
    }

    buildTypes {
        getByName("release") {
            signingConfig = signingConfigs.getByName("release")
            isMinifyEnabled = false
        }
    }
}
