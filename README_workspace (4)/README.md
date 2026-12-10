# Og LM - Ứng dụng học tập thông minh (React Native)

## Giới thiệu
Og LM là ứng dụng hỗ trợ học tập thông minh giúp người dùng dễ dàng quản lý kiến thức, ôn tập và nâng cao kỹ năng học tập. Ứng dụng được thiết kế với giao diện hiện đại, thân thiện và tích hợp nhiều tính năng hữu ích.

## Tính năng chính
- Quản lý kiến thức cá nhân
- Tạo flashcard học tập
- Theo dõi tiến độ học tập
- Ghi chú và tổ chức tài liệu
- Hỗ trợ học tập theo chủ đề

## Cài đặt và chạy ứng dụng

### Yêu cầu hệ thống
- Node.js phiên bản 16 trở lên
- npm hoặc yarn
- Android Studio (để build APK)
- React Native CLI

### Cài đặt
```bash
# Clone repository
git clone https://github.com/og-lm/og-lm.git
cd og-lm

# Cài đặt dependencies
npm install
```

### Chạy ứng dụng trên thiết bị hoặc emulator
```bash
# Chạy trong môi trường phát triển
npx react-native run-android
```

### Tạo APK cho Android
```bash
# Di chuyển đến thư mục android
cd android

# Tạo keystore (nếu chưa có)
keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000

# Build release APK
./gradlew assembleRelease
```

## Cấu trúc dự án
```
og-lm/
├── src/
│   ├── components/          # Các component UI
│   ├── screens/             # Các trang chính
│   ├── navigation/          # Cấu hình điều hướng
│   └── App.jsx              # Component chính
├── android/                 # Android build files
├── ios/                     # iOS build files (nếu có)
├── public/
│   └── index.html           # File HTML chính
└── package.json             # Dependencies và scripts
```

## Công nghệ sử dụng
- React.js - Framework UI
- React Native - Framework mobile
- React Navigation - Điều hướng
- Redux Toolkit - Quản lý trạng thái (nếu cần)
- Tailwind CSS - Styling (nếu có)
- Firebase - Backend và authentication (nếu có)

## Hướng dẫn tạo APK cho Android

### Bước 1: Cài đặt môi trường React Native
```bash
# Cài đặt React Native CLI
npm install -g react-native-cli

# Tạo project mới (nếu cần)
react-native init OgLMApp
```

### Bước 2: Di chuyển code từ dự án hiện tại
Sao chép các file component và logic từ dự án React.js sang project React Native:
- `src/components/` → `src/components/`
- `src/pages/` → `src/screens/` (trong React Native)
- `src/App.jsx` → `App.js`

### Bước 3: Cấu hình Android
```bash
# Di chuyển đến thư mục android
cd android

# Tạo keystore (nếu chưa có)
keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

### Bước 4: Build APK
```bash
# Trở lại thư mục gốc
cd ..

# Build release APK
cd android && ./gradlew assembleRelease
```

### Bước 5: Tìm APK đã build
APK sẽ được tạo tại:
```
android/app/build/outputs/apk/release/app-release.apk
```

## Yêu cầu hệ thống cho build APK
- Node.js phiên bản 16 trở lên
- Android Studio với SDK
- Java Development Kit (JDK) 8 hoặc 11
- React Native CLI
- Gradle

## Tài liệu tham khảo
- [React Native Documentation](https://reactnative.dev/)
- [Android Build Guide](https://developer.android.com/studio/build)
- [React Native CLI Guide](https://reactnative.dev/docs/environment-setup)
