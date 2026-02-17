import { create } from 'zustand';
import { check, request, PERMISSIONS, RESULTS, PermissionStatus } from 'react-native-permissions';
import { Platform } from 'react-native';

export type AppPermissionType = 'location' | 'camera' | 'photoLibrary';

interface PermissionState {
  statuses: Record<AppPermissionType, PermissionStatus>;
  checkAllPermissions: () => Promise<void>;
  requestPermission: (type: AppPermissionType) => Promise<PermissionStatus>;
}

const getNativePermission = (type: AppPermissionType) => {
  if (Platform.OS === 'ios') {
    switch (type) {
      case 'location': return PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;
      case 'camera': return PERMISSIONS.IOS.CAMERA;
      case 'photoLibrary': return PERMISSIONS.IOS.PHOTO_LIBRARY;
    }
  } else {
    switch (type) {
      case 'location': return PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
      case 'camera': return PERMISSIONS.ANDROID.CAMERA;
      case 'photoLibrary':
        // Android 13 (API 33) and above
        if (Number(Platform.Version) >= 33) {
          return PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;
        }
        return PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
    }
  }
};

export const usePermissionStore = create<PermissionState>((set, get) => ({
  statuses: {
    location: RESULTS.DENIED,
    camera: RESULTS.DENIED,
    photoLibrary: RESULTS.DENIED,
  },

  checkAllPermissions: async () => {
    const types: AppPermissionType[] = ['location', 'camera', 'photoLibrary'];
    const newStatuses = { ...get().statuses };

    for (const type of types) {
      const nativePermission = getNativePermission(type);
      if (nativePermission) {
        newStatuses[type] = await check(nativePermission);
      }
    }

    set({ statuses: newStatuses });
  },

  requestPermission: async (type: AppPermissionType) => {
    const nativePermission = getNativePermission(type);
    if (!nativePermission) return RESULTS.UNAVAILABLE;

    const result = await request(nativePermission);
    set((state) => ({
      statuses: { ...state.statuses, [type]: result },
    }));
    return result;
  },
}));
