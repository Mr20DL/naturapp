# NaturApp

Aplicación móvil de comercio electrónico de productos naturales, desarrollada con **React Native (Expo SDK 54)** e integración con **Firebase**.

## Tecnologías

- **Frontend:** React Native + Expo SDK 54 + Expo Router (file-based routing)
- **Backend:** Firebase (Authentication, Cloud Firestore, Cloud Storage)
- **Patrón:** MVVM adaptado (Custom Hooks como ViewModels)

## Creación del proyecto

```bash
# 1. Crear proyecto con Expo
npx create-expo-app@latest NaturApp_S11_Firebase --template blank

# 2. Instalar dependencias principales
cd NaturApp_S11_Firebase
npx expo install expo-router expo-status-bar expo-linking expo-constants
npx expo install expo-image-picker expo-asset expo-font
npx expo install @expo/vector-icons
npx expo install react-native-screens react-native-safe-area-context
npx expo install react-native-gesture-handler react-native-reanimated
npx expo install @react-native-async-storage/async-storage

# 3. Instalar Firebase
npm install firebase

# 4. Configurar app.json para Expo Router
#    - "main": "expo-router/entry"
#    - "scheme": "naturapp"
#    - "plugins": ["expo-router", "expo-image-picker"]

# 5. Estructurar carpetas: app/, src/services/, src/hooks/, src/components/

# 6. Crear archivos de servicios Firebase (firebaseConfig.js, firestoreService.js, storageService.js)

# 7. Crear hooks/ViewModels (useAuth, useProducts, useCart, useOrders)

# 8. Crear componentes (ProductCard, CartItemRow, CategoryChips)

# 9. Crear layouts y pantallas (app/_layout.js, app/(tabs)/, app/auth/, app/product/[id].js, app/checkout.js)

# 10. Poblar Firestore con datos iniciales
node scripts/seedFirestore.js
```

## Configurar Firebase

1. Ir a [Firebase Console](https://console.firebase.google.com/)
2. Crear proyecto y agregar app web
3. Habilitar **Authentication** → Email/Password
4. Crear **Cloud Firestore** (modo producción o prueba)
5. Copiar credenciales a `src/services/firebaseConfig.js`

## Ejecutar

```bash
cd NaturApp_S11_Firebase
npx expo start
```

Escanea el QR con **Expo Go** (Android/iOS) o presiona `a` (Android emulator) / `i` (iOS simulator).

## Estructura del proyecto

```
NaturApp_S11_Firebase/
├── app/
│   ├── _layout.js              # Stack Navigator
│   ├── index.js                # Redirección a home
│   ├── checkout.js             # Pantalla de pago
│   ├── (tabs)/                 # Bottom Tab Navigator
│   │   ├── _layout.js
│   │   ├── home.js             # Catálogo
│   │   ├── search.js           # Búsqueda
│   │   ├── cart.js             # Carrito
│   │   ├── orders.js           # Pedidos
│   │   └── profile.js          # Perfil
│   ├── product/[id].js         # Detalle de producto
│   └── auth/
│       ├── login.js            # Inicio de sesión
│       └── register.js         # Registro
├── src/
│   ├── services/
│   │   ├── firebaseConfig.js   # Config Firebase
│   │   ├── firestoreService.js # CRUD Firestore + fallback
│   │   └── storageService.js   # Imágenes
│   ├── hooks/                  # ViewModels (MVVM)
│   │   ├── useAuth.js
│   │   ├── useProducts.js
│   │   ├── useCart.js
│   │   └── useOrders.js
│   └── components/
│       ├── ProductCard.js
│       ├── CartItemRow.js
│       └── CategoryChips.js
├── scripts/
│   └── seedFirestore.js
├── package.json
└── app.json
```

## Funcionalidades

- Catálogo de productos con filtro por categorías
- Búsqueda de productos
- Carrito de compras persistente por usuario (Firestore subcollection)
- Procesamiento de pedidos
- Perfil de usuario
- Autenticación (registro/inicio de sesión) con Firebase Auth
- Middleware de fallback local (funciona sin Firebase configurado)
