declare global {
  interface Window {
    particlesJS?: {
      load: (id: string, path: string, cb?: () => void) => void;
    };
  }
}

// This makes the file a module so the global augmentation is applied
export {};
